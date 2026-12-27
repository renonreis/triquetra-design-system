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
import { checkTargets, statusRolesIn, type TokenTree } from './token-rules.ts';

const ROOT = resolve(import.meta.dirname, '..');
const alias = (path: string) => `{${path}}`;
const literal = { colorSpace: 'oklch', components: [0.2, 0.01, 250] };
const readTree = (path: string) => JSON.parse(readFileSync(path, 'utf8')) as TokenTree;

/** Sets tokens in a token file, new by default: `file({ 'radius.sm': '{primitive.radius.sm}' })`. */
function file(tokens: Record<string, unknown>, tree: TokenTree = {}): TokenTree {
  for (const [path, $value] of Object.entries(tokens)) {
    let node = tree;
    for (const key of path.split('.')) node = (node[key] ??= {}) as TokenTree;
    node.$value = $value;
  }
  return tree;
}

/** Checks a file with only the given tokens, with the status roles of the real default theme. */
const statusRoles = statusRolesIn(readTree(join(ROOT, 'tokens/themes/default/light.tokens.json')));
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

  /** Runs the real build with the given tokens set in theme files, such as `default/light`. */
  function buildWith(themeFiles: string[], tokens: Record<string, unknown>) {
    // A copy of the build inside the package, so it resolves the same node_modules.
    const dir = mkdtempSync(join(ROOT, '.token-rules-'));
    try {
      for (const f of ['build-tokens.ts', 'paper-tokens.ts', 'token-rules.ts'])
        cpSync(join(ROOT, 'scripts', f), join(dir, 'scripts', f));
      cpSync(join(ROOT, 'tokens'), join(dir, 'tokens'), {
        recursive: true,
        filter: (path) => !path.endsWith('.test.ts'),
      });
      for (const name of themeFiles) {
        const path = join(dir, `tokens/themes/${name}.tokens.json`);
        mkdirSync(dirname(path), { recursive: true });
        writeFileSync(path, JSON.stringify(file(tokens, existsSync(path) ? readTree(path) : {})));
      }
      return spawnSync(process.execPath, [join(dir, 'scripts/build-tokens.ts')], {
        encoding: 'utf8',
      });
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }

  // The first two used to fail only by way of the Paper payload and its tests.
  it.each([
    ['default/base', 'radius.control', 'primitive.space.4', 'may not point to'],
    ['default/light', 'font.size.md', 'primitive.font.size.16', 'may not change per mode'],
    ['default/light', 'color.status.notice.fg', 'brand.color.primary.700', 'must use the "notice"'],
  ])('stops the build on a wrong token in %s.tokens.json: %s', (name, path, target, message) => {
    const run = buildWith([name], { [path]: alias(target) });
    expect(run.status).toBe(1);
    expect(run.stderr).toContain('Token validation failed');
    expect(run.stderr).toContain(`${name}.tokens.json: "${path}" ${message}`);
  });

  it('protects the status roles in a theme with overrides only', () => {
    const campaign = (target: string) =>
      buildWith(['campaign/light', 'campaign/dark'], { 'color.border.negative': alias(target) });
    expect(campaign('brand.color.negative.700').status).toBe(0);
    const run = campaign('brand.color.primary.600');
    expect(run.status).toBe(1);
    for (const mode of ['light', 'dark'])
      expect(run.stderr).toContain(
        `campaign/${mode}.tokens.json: "color.border.negative" must use the "negative" or "neutral"`,
      );
  });
});
