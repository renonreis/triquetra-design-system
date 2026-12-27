import { spawnSync } from 'node:child_process';
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContrast, contrastPairs, measure } from './token-contrast.ts';
import {
  checkDescriptions,
  checkMetadata,
  checkPaths,
  checkTargets,
  checkTypes,
  checkUtilities,
  statusRolesIn,
  tokensIn,
  type TokenTree,
} from './token-rules.ts';

const ROOT = resolve(import.meta.dirname, '..');
const alias = (path: string) => `{${path}}`;
const literal = { colorSpace: 'oklch', components: [0.2, 0.01, 250] };
const readTree = (path: string) => JSON.parse(readFileSync(path, 'utf8')) as TokenTree;

/**
 * Sets tokens in a token file, new by default: `file({ 'radius.sm': '{primitive.radius.sm}' })`.
 * Instead of a `$value`, a token may take `$` keys (`{ $type: 'color' }`), or `undefined` to go away.
 */
function file(tokens: Record<string, unknown>, tree: TokenTree = {}): TokenTree {
  const isKeys = (change: unknown): change is TokenTree =>
    typeof change === 'object' && Object.keys(change ?? {}).some((key) => key.startsWith('$'));
  for (const [path, change] of Object.entries(tokens)) {
    const groups = path.split('.');
    const name = groups.pop() ?? '';
    let group = tree;
    for (const key of groups) group = (group[key] ??= {}) as TokenTree;
    const keys = isKeys(change) ? change : { $value: change };
    group[name] = change === undefined ? undefined : { ...(group[name] as TokenTree), ...keys };
  }
  return tree;
}

/** The keys that declare the contrast of a color. */
const contrast = (declared: unknown) => ({
  $extensions: { 'dev.renon.triquetra': { contrast: declared } },
});

/** Checks a file with only the given tokens, with the status roles of the real default theme. */
const light = readTree(join(ROOT, 'tokens/themes/default/light.tokens.json'));
const statusRoles = statusRolesIn(light);
const check = (tokens: Record<string, unknown>, perMode = false) =>
  checkTargets(file(tokens), statusRoles, perMode);

describe('token targets (spec 0001)', () => {
  it.each([
    ['brand.color.primary.600', 'primitive.space.4'],
    ['brand.radius.surface', 'primitive.space.4'],
    ['color.fg.default', 'primitive.color.grey.900'],
    ['color.fg.default', 'brand.radius.control'],
    ['radius.control', 'primitive.space.4'],
    ['font.size.lg', 'primitive.space.5'],
    ['font.weight.bold', 'primitive.space.4'],
    ['motion.duration.fast', 'primitive.space.4'],
  ])('rejects %s pointing to %s', (path, target) => {
    expect(check({ [path]: alias(target) })).toEqual([
      expect.stringContaining(`"${path}" may not point to "{${target}}"`),
    ]);
  });

  it('rejects a primitive inside a shadow', () => {
    const shadow = [{ color: alias('primitive.color.grey.900') }];
    expect(check({ 'shadow.md': shadow })).toEqual([
      expect.stringContaining('"shadow.md" may not point to "{primitive.color.grey.900}"'),
    ]);
  });

  it('accepts a literal value only in color.bg.overlay and shadow', () => {
    expect(check({ 'color.bg.overlay': literal, 'shadow.md': [{ color: literal }] })).toEqual([]);
  });

  it.each([
    ['color.fg.default', literal],
    ['brand.radius.control', { value: 6, unit: 'px' }],
    ['font.family.body', 'Geist'],
    ['space.4', '{primitive.space.4}px'],
  ])('rejects a literal value in %s', (path, value) => {
    expect(check({ [path]: value })).toEqual([
      expect.stringContaining(`"${path}" must be an alias`),
    ]);
  });

  it('accepts only colors and shadows in a mode file', () => {
    const size = { 'font.size.md': alias('primitive.font.size.16') };
    expect(check(size)).toEqual([]);
    expect(check(size, true)).toEqual([
      expect.stringContaining('"font.size.md" may not change per mode'),
    ]);
  });

  it.each(['color.status.negative.fg', 'color.action.negative.bg', 'color.border.negative'])(
    'keeps %s on the negative role or on neutral',
    (path) => {
      expect(check({ [path]: alias('brand.color.negative.700') })).toEqual([]);
      expect(check({ [path]: alias('brand.color.neutral.0') })).toEqual([]);
      expect(check({ [path]: alias('brand.color.positive.700') })).toEqual([
        expect.stringContaining(`"${path}" must use the "negative" or "neutral" role`),
      ]);
    },
  );

  it.each([
    ['color.status.notice.fg', 'brand.color.primary.700', 'notice'],
    ['color.status.highlight.fg', 'brand.color.negative.700', 'highlight'],
    ['color.border.negative', 'brand.color.primary.600', 'negative'],
  ])('rejects %s pointing to %s, even as the only token of its file', (path, target, role) => {
    expect(check({ [path]: alias(target) }, true)).toEqual([
      expect.stringContaining(`"${path}" must use the "${role}" or "neutral" role`),
    ]);
  });

  it('lets a theme give an action without a status meaning any brand role', () => {
    const bg = { 'color.action.primary.bg': alias('brand.color.secondary.600') };
    expect(check(bg, true)).toEqual([]);
  });

  it('accepts a color alias only to a color the same file defines', () => {
    const link = { 'color.fg.link': alias('color.fg.default') };
    expect(check(link)).toEqual([
      expect.stringContaining('"{color.fg.default}", which this file does not define'),
    ]);
    expect(check({ ...link, 'color.fg.default': alias('brand.color.neutral.900') })).toEqual([]);
  });

  it('rejects a group with no rule', () => {
    expect(check({ 'opacity.disabled': alias('primitive.opacity.50') })).toEqual([
      expect.stringContaining('"opacity.disabled" is in a group with no target rule'),
    ]);
  });
});

describe('token reach and parity (spec 0001)', () => {
  const named = (name: string, tree: TokenTree) => ({ name, tokens: tokensIn(tree) });

  it('rejects a token with no Tailwind utility and says where to map it', () => {
    expect(checkUtilities(file({ 'opacity.disabled': 0.5, 'motion.duration.fast': 1 }))).toEqual([
      '"opacity.disabled" has no Tailwind utility. Map its group in NAMESPACES (scripts/token-rules.ts).',
    ]);
  });

  it('finds the tokens one file has and the other does not', () => {
    const [light, dark] = [
      named('light', file({ 'color.fg.default': 1, 'color.fg.muted': 1 })),
      named('dark', file({ 'color.fg.default': 1 })),
    ];
    expect(checkPaths(light, dark)).toEqual(['"color.fg.muted" exists in light but not in dark.']);
    expect(checkPaths(dark, light)).toEqual([]);
  });

  it('compares the $type a token has, its own or from a group', () => {
    const light = named('light', { color: { $type: 'color', fg: { $value: 1 } } });
    const dark = ($type?: string) => named('dark', file({ 'color.fg': { $value: 1, $type } }));
    expect(checkTypes(light, dark('color'))).toEqual([]);
    expect(checkTypes(light, dark())).toEqual([]); // checkGrammar rejects a token with no $type.
    expect(checkTypes(light, dark('dimension'))).toEqual([
      '"color.fg" has the $type "color" in light but "dimension" in dark.',
    ]);
  });

  it('asks when to use a token: the token itself, or its group in a scale', () => {
    const tree = {
      color: { $description: 'Colors.', fg: { $value: 1 }, bg: { $value: 1, $description: ' ' } },
      space: { $description: 'Gaps.', '4': { $value: 1 } },
      radius: { control: { $value: 1, $description: 'Buttons.' }, full: { $value: 1 } },
    };
    expect(checkDescriptions(tree)).toEqual([
      '"color.fg" needs a $description. Say when to use it.',
      '"color.bg" needs a $description. Say when to use it.',
      `"radius.full" needs a $description, its own or its group's. Say when to use it.`,
    ]);
  });

  it('compares what two files say about a token', () => {
    const says = {
      $description: 'Links.',
      $deprecated: true,
      $extensions: { tool: { a: 1, b: 2 } },
    };
    const link = (name: string, keys: TokenTree) =>
      named(name, file({ 'color.fg.link': { $value: name, ...keys } }));
    const light = link('light', says);
    const reordered = { ...says, $extensions: { tool: { b: 2, a: 1 } } };
    expect(checkMetadata(light, link('dark', reordered))).toEqual([]);
    expect(checkMetadata(light, link('dark', { ...says, $description: 'Text.' }))).toEqual([
      '"color.fg.link" does not have the same $description in light and dark.',
    ]);
    // Dark may not leave anything out. A theme on top of the default one may.
    expect(checkMetadata(light, link('dark', {}))).toHaveLength(3);
    expect(checkMetadata(link('dark', {}), light)).toHaveLength(3);
    expect(checkMetadata(link('campaign', {}), light, true)).toEqual([]);
    expect(
      checkMetadata(link('campaign', { $deprecated: 'Use fg.default.' }), light, true),
    ).toEqual(['"color.fg.link" does not have the same $deprecated in campaign and light.']);
  });
});

describe('declared contrast (spec 0001)', () => {
  it('accepts a color with a pair, the background of another one and an exempt one', () => {
    const tree = file({
      'color.fg.default': { $value: 1, ...contrast({ min: 4.5, on: ['bg.canvas'] }) },
      'color.fg.disabled': { $value: 1, ...contrast({ exempt: 'disabled' }) },
      'color.bg.canvas': 1,
    });
    expect(checkContrast(tree)).toEqual([]);
    expect(contrastPairs(tree)).toEqual([{ fg: 'fg.default', bg: 'bg.canvas', min: 4.5 }]);
  });

  it.each([undefined, {}, { min: 4.5 }, { on: ['bg.canvas'] }, { min: 4.5, on: 'bg.canvas' }])(
    'rejects a color that declares %j',
    (declared) => {
      expect(checkContrast(file({ 'color.fg.new': { $value: 1, ...contrast(declared) } }))).toEqual(
        [expect.stringContaining('"color.fg.new" has no contrast pair')],
      );
    },
  );

  it('rejects a background that does not exist', () => {
    const pair = contrast({ min: 4.5, on: ['bg.card'] });
    expect(checkContrast(file({ 'color.fg.muted': { $value: 1, ...pair } }))).toEqual([
      '"color.fg.muted" is read on "bg.card", but there is no "color.bg.card".',
    ]);
  });
});

describe('token build (spec 0001)', () => {
  /** tokens.json: every token of each `brand/theme/mode`. */
  type Values = Record<string, Record<string, { value: unknown } | undefined> | undefined>;

  /**
   * Runs the real build with tokens set in some files, by path from tokens/themes:
   * `{ 'default/dark': { 'color.fg.muted': … } }`.
   */
  function buildWith(files: Record<string, Record<string, unknown>>) {
    // A copy of the build inside the package, so it resolves the same node_modules.
    const dir = mkdtempSync(join(ROOT, '.token-rules-'));
    try {
      for (const folder of ['scripts', 'tokens'])
        cpSync(join(ROOT, folder), join(dir, folder), {
          recursive: true,
          filter: (path) => !path.endsWith('.test.ts'),
        });
      for (const [name, tokens] of Object.entries(files)) {
        const path = join(dir, `tokens/themes/${name}.tokens.json`);
        mkdirSync(dirname(path), { recursive: true });
        writeFileSync(path, JSON.stringify(file(tokens, existsSync(path) ? readTree(path) : {})));
      }
      const run = spawnSync(process.execPath, [join(dir, 'scripts/build-tokens.ts')], {
        encoding: 'utf8',
      });
      const output = join(dir, 'src/styles/generated/tokens.json');
      return { ...run, values: (existsSync(output) ? readTree(output) : {}) as Values };
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }

  /** The same colors in both mode files of a theme. */
  function inBothModes(theme: string, colors: Record<string, unknown>) {
    const tokens = { color: { $type: 'color' }, ...colors };
    return { [`${theme}/light`]: tokens, [`${theme}/dark`]: tokens };
  }

  // The first two used to fail only by way of the Paper payload and its tests.
  it.each([
    ['default/base', 'radius.control', 'primitive.space.4', 'may not point to'],
    ['default/light', 'font.size.md', 'primitive.font.size.16', 'may not change per mode'],
    ['default/light', 'color.status.notice.fg', 'brand.color.primary.700', 'must use the "notice"'],
  ])('stops the build on a wrong token in %s.tokens.json: %s', (name, path, target, message) => {
    const run = buildWith({ [name]: { [path]: alias(target) } });
    expect(run.status).toBe(1);
    expect(run.stderr).toContain('Token validation failed');
    expect(run.stderr).toContain(`${name}.tokens.json: "${path}" ${message}`);
  });

  const themes = (name: string) => `tokens/themes/${name}.tokens.json`;
  const neutral = alias('brand.color.neutral.900');

  it.each<[error: string, files: Parameters<typeof buildWith>[0], message: string]>([
    // The next one used to fail only in the Paper payload, before contract.test.ts could run.
    [
      'a dimension in em',
      { '../primitives/dimension': { 'primitive.space.4': { value: 1, unit: 'em' } } },
      'tokens/primitives/dimension.tokens.json: primitive.space.4.unit: expected one of ["px","rem"], got "em"',
    ],
    [
      'a name out of the pattern',
      inBothModes('default', { 'color.bg.Card': neutral }),
      `${themes('default/light')}: $.color.bg: unknown key "Card"`,
    ],
    [
      'an alias to a token that does not exist',
      { 'default/light': { 'color.fg.default': alias('brand.color.neutral.950') } },
      '{color.fg.default} tries to reference {brand.color.neutral.950}, which is not defined.',
    ],
    [
      'a circular alias',
      {
        'default/light': {
          'color.fg.default': alias('color.fg.muted'),
          'color.fg.muted': alias('color.fg.default'),
        },
      },
      'Circular definition cycle for {color.fg.default} => {color.fg.default}, {color.fg.muted}',
    ],
    [
      'a token missing from dark',
      { 'default/dark': { 'color.fg.muted': undefined } },
      `"color.fg.muted" exists in ${themes('default/light')} but not in ${themes('default/dark')}.`,
    ],
    [
      'a token only dark has',
      { 'default/dark': { 'color.fg.extra': neutral } },
      `"color.fg.extra" exists in ${themes('default/dark')} but not in ${themes('default/light')}.`,
    ],
    [
      'a token with no utility',
      { 'default/base': { 'opacity.disabled': alias('primitive.space.4') } },
      `${themes('default/base')}: "opacity.disabled" has no Tailwind utility.`,
    ],
    [
      'a $type that changes per mode',
      { 'default/dark': { 'color.fg.default': { $type: 'dimension' } } },
      `"color.fg.default" has the $type "color" in ${themes('default/light')} but "dimension" in ${themes('default/dark')}.`,
    ],
    [
      'a $type a theme changes',
      inBothModes('campaign', { 'color.fg.default': { $value: neutral, $type: 'dimension' } }),
      `"color.fg.default" has the $type "dimension" in ${themes('campaign/dark')} but "color" in ${themes('default/dark')}.`,
    ],
    [
      'a token only a theme has',
      inBothModes('campaign', { 'color.action.promo.bg': neutral }),
      `"color.action.promo.bg" exists in ${themes('campaign/light')} but not in ${themes('default/light')}.`,
    ],
    [
      'a color with no $description',
      inBothModes('default', { 'color.fg.default': { $description: undefined } }),
      `${themes('default/light')}: "color.fg.default" needs a $description.`,
    ],
    [
      'a $description that changes per mode',
      { 'default/dark': { 'color.fg.default': { $description: 'Text.' } } },
      `"color.fg.default" does not have the same $description in ${themes('default/light')} and ${themes('default/dark')}.`,
    ],
    [
      'a color with no contrast pair',
      inBothModes('default', { 'color.fg.default': contrast(undefined) }),
      `${themes('default/light')}: "color.fg.default" has no contrast pair.`,
    ],
    [
      'a color on a background that does not exist',
      inBothModes('default', { 'color.fg.default': contrast({ min: 4.5, on: ['bg.card'] }) }),
      '"color.fg.default" is read on "bg.card", but there is no "color.bg.card".',
    ],
    [
      'a contrast pair only a theme declares, since nobody would measure it',
      inBothModes('campaign', {
        'color.fg.muted': { $value: neutral, ...contrast({ min: 4.5, on: ['bg.muted'] }) },
      }),
      `"color.fg.muted" does not have the same $extensions in ${themes('campaign/light')} and ${themes('default/light')}.`,
    ],
  ])('stops the build on %s', (_, files, message) => {
    const run = buildWith(files);
    expect(run.status).toBe(1);
    expect(run.stderr).toContain(message);
    expect(run.stderr).not.toContain('Paper payload');
  });

  it('compares every brand with the default one, paths and $type', () => {
    const run = buildWith({
      '../brands/acme': {
        'brand.color.primary.600': { $value: alias('primitive.color.red.600'), $type: 'dimension' },
        'brand.color.promo.600': alias('primitive.color.red.600'),
      },
    });
    const [acme, triquetra] = [
      'tokens/brands/acme.tokens.json',
      'tokens/brands/triquetra.tokens.json',
    ];
    expect(run.status).toBe(1);
    for (const message of [
      `"brand.color.primary.700" exists in ${triquetra} but not in ${acme}.`,
      `"brand.color.promo.600" exists in ${acme} but not in ${triquetra}.`,
      `"brand.color.primary.600" has the $type "color" in ${triquetra} but "dimension" in ${acme}.`,
    ])
      expect(run.stderr).toContain(message);
  });

  // The build lets these through: tokens/contrast.test.ts measures the pairs, as here.
  it.each([
    [
      'a color below the minimum',
      { 'default/light': { 'color.fg.muted': alias('brand.color.neutral.400') } },
      'triquetra/default/light',
      ['fg.muted on bg.canvas', 'fg.muted on bg.surface', 'fg.muted on bg.subtle'],
    ],
    [
      'a background that gets too close to its text',
      { 'default/light': { 'color.bg.muted': alias('brand.color.neutral.700') } },
      'triquetra/default/light',
      ['fg.default on bg.muted'],
    ],
    [
      'a color another theme changes, by the pairs of the default theme',
      inBothModes('campaign', { 'color.fg.default': alias('brand.color.neutral.500') }),
      'triquetra/campaign/light',
      ['bg.canvas', 'bg.surface', 'bg.subtle', 'bg.muted'].map((bg) => `fg.default on ${bg}`),
    ],
  ])('finds %s', (_, files, name, expected) => {
    const run = buildWith(files);
    expect(run.status, run.stderr).toBe(0);
    const values = run.values[name] ?? {};
    const failing = contrastPairs(light).filter((pair) => measure(values, pair) < pair.min);
    expect(failing.map(({ fg, bg }) => `${fg} on ${bg}`)).toEqual(expected);
  });

  it('says the same about a token in tokens.json when a theme overrides it', () => {
    const run = buildWith({
      ...inBothModes('default', { 'color.fg.link': { $deprecated: 'Use fg.default.' } }),
      ...inBothModes('campaign', { 'color.fg.link': neutral }),
    });
    const campaign = run.values['triquetra/campaign/light'];
    expect(campaign?.['color.fg.link']).toEqual({
      ...campaign?.['color.fg.default'], // The value it now has: neutral.900.
      description: 'Links.',
      deprecated: 'Use fg.default.',
    });
  });

  it('protects the status roles in a theme with overrides only', () => {
    const campaign = (target: string) =>
      buildWith(inBothModes('campaign', { 'color.border.negative': alias(target) }));
    expect(campaign('brand.color.negative.700').status).toBe(0);
    const run = campaign('brand.color.primary.600');
    expect(run.status).toBe(1);
    for (const mode of ['light', 'dark'])
      expect(run.stderr).toContain(
        `campaign/${mode}.tokens.json: "color.border.negative" must use the "negative" or "neutral"`,
      );
  });
});
