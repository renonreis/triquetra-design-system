import { spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkTargets, type TokenTree } from './token-rules.ts';

const ROOT = resolve(import.meta.dirname, '..');
const alias = (path: string) => `{${path}}`;
const literal = { colorSpace: 'oklch', components: [0.2, 0.01, 250] };

/** A token file with the given tokens: `file({ 'radius.control': '{brand.radius.control}' })`. */
function file(tokens: Record<string, unknown>): TokenTree {
  const tree: TokenTree = {};
  for (const [path, $value] of Object.entries(tokens)) {
    let node = tree;
    for (const key of path.split('.')) node = (node[key] ??= {}) as TokenTree;
    node.$value = $value;
  }
  return tree;
}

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
    expect(checkTargets(file({ [path]: alias(target) }))).toEqual([
      expect.stringContaining(`"${path}" may not point to "{${target}}"`),
    ]);
  });

  it('rejects a primitive inside a shadow', () => {
    const shadow = [{ color: alias('primitive.color.grey.900') }];
    expect(checkTargets(file({ 'shadow.md': shadow }))).toEqual([
      expect.stringContaining('"shadow.md" may not point to "{primitive.color.grey.900}"'),
    ]);
  });

  it('accepts a literal value only in color.bg.overlay and shadow', () => {
    expect(
      checkTargets(file({ 'color.bg.overlay': literal, 'shadow.md': [{ color: literal }] })),
    ).toEqual([]);
  });

  it.each([
    ['color.fg.default', literal],
    ['brand.radius.control', { value: 6, unit: 'px' }],
    ['font.family.body', 'Geist'],
    ['space.4', '{primitive.space.4}px'],
  ])('rejects a literal value in %s', (path, value) => {
    expect(checkTargets(file({ [path]: value }))).toEqual([
      expect.stringContaining(`"${path}" must be an alias`),
    ]);
  });

  it('accepts only colors and shadows in a mode file', () => {
    const size = file({ 'font.size.md': alias('primitive.font.size.16') });
    expect(checkTargets(size)).toEqual([]);
    expect(checkTargets(size, true)).toEqual([
      expect.stringContaining('"font.size.md" may not change per mode'),
    ]);
  });

  it.each(['color.status.negative.fg', 'color.action.negative.bg', 'color.border.negative'])(
    'keeps %s on the negative role or on neutral',
    (path) => {
      expect(checkTargets(file({ [path]: alias('brand.color.negative.700') }))).toEqual([]);
      expect(checkTargets(file({ [path]: alias('brand.color.neutral.0') }))).toEqual([]);
      expect(checkTargets(file({ [path]: alias('brand.color.positive.700') }))).toEqual([
        expect.stringContaining(`"${path}" must use the "negative" or "neutral" role`),
      ]);
    },
  );

  it('lets a theme give an action without a status meaning any brand role', () => {
    const bg = { 'color.action.primary.bg': alias('brand.color.secondary.600') };
    expect(checkTargets(file(bg), true)).toEqual([]);
  });

  it('accepts a color alias only to a color the same file defines', () => {
    const link = { 'color.fg.link': alias('color.fg.default') };
    expect(checkTargets(file(link))).toEqual([
      expect.stringContaining('"{color.fg.default}", which this file does not define'),
    ]);
    expect(
      checkTargets(file({ ...link, 'color.fg.default': alias('brand.color.neutral.900') })),
    ).toEqual([]);
  });

  it('rejects a group with no rule', () => {
    expect(checkTargets(file({ 'opacity.disabled': alias('primitive.opacity.50') }))).toEqual([
      expect.stringContaining('"opacity.disabled" is in a group with no target rule'),
    ]);
  });

  // These two used to fail only by way of the Paper payload and its tests.
  it.each([
    ['base', { 'radius.control': alias('primitive.space.4') }, 'may not point to'],
    ['light', { 'font.size.md': alias('primitive.font.size.16') }, 'may not change per mode'],
  ])('stops the build on a wrong token in %s.tokens.json', (layer, tokens, message) => {
    // A copy of the build inside the package, so it resolves the same node_modules.
    const dir = mkdtempSync(join(ROOT, '.token-rules-'));
    try {
      for (const f of ['build-tokens.ts', 'paper-tokens.ts', 'token-rules.ts'])
        cpSync(join(ROOT, 'scripts', f), join(dir, 'scripts', f));
      cpSync(join(ROOT, 'tokens'), join(dir, 'tokens'), {
        recursive: true,
        filter: (path) => !path.endsWith('.test.ts'),
      });
      const path = join(dir, `tokens/themes/default/${layer}.tokens.json`);
      const tree = JSON.parse(readFileSync(path, 'utf8')) as TokenTree;
      writeFileSync(path, JSON.stringify({ ...tree, ...file(tokens) }));
      const run = spawnSync(process.execPath, [join(dir, 'scripts/build-tokens.ts')], {
        encoding: 'utf8',
      });
      expect(run.status).toBe(1);
      expect(run.stderr).toContain('Token validation failed');
      expect(run.stderr).toContain(`${layer}.tokens.json: "${Object.keys(tokens).join()}"`);
      expect(run.stderr).toContain(message);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
