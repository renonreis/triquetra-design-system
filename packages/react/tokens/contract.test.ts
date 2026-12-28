import { readFileSync, readdirSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { describe, expect, it } from 'vitest';
import { check, checkGrammar } from '../scripts/schema-check.ts';
import type { TokenTree } from '../scripts/token-rules.ts';
import schema from './contract.schema.json' with { type: 'json' };

const TOKENS = resolve(import.meta.dirname);

/** Every *.tokens.json under tokens/, recursively. */
function tokenFiles(dir = TOKENS): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const path = join(dir, e.name);
    if (e.isDirectory()) return tokenFiles(path);
    return e.name.endsWith('.tokens.json') ? [path] : [];
  });
}

/** Which contract file kind a path is, or null when it sits outside the contract's locations. */
function kindOf(file: string): 'primitive' | 'brand' | 'theme' | null {
  const parts = relative(TOKENS, file).split(sep);
  if (parts.length === 2 && parts[0] === 'primitives') return 'primitive';
  if (parts.length === 2 && parts[0] === 'brands') return 'brand';
  if (
    parts.length === 3 &&
    parts[0] === 'themes' &&
    /^(base|light|dark)\.tokens\.json$/.test(parts[2] ?? '')
  )
    return 'theme';
  return null;
}

describe('token contract (spec 0001)', () => {
  const files = tokenFiles();

  it('finds token files only in the contract locations', () => {
    expect(files.length).toBeGreaterThan(0);
    for (const f of files) expect(kindOf(f), relative(TOKENS, f)).not.toBeNull();
  });

  it.each(files.map((f) => [relative(TOKENS, f), f] as const))(
    '%s follows the contract',
    (_, f) => {
      const kind = kindOf(f);
      if (!kind) throw new Error('unknown location');
      const file = JSON.parse(readFileSync(f, 'utf8')) as TokenTree;
      expect(checkGrammar(schema, kind, file)).toEqual([]);
    },
  );

  const space = (value: unknown, extra: TokenTree = {}) => ({
    space: { $type: 'dimension', '4': { $value: value, ...extra } },
  });
  const color = (extension: TokenTree) => ({
    color: {
      $type: 'color',
      fg: { $value: '{brand.color.a}', $extensions: { 'dev.renon.triquetra': extension } },
    },
  });

  it.each([
    ['an unknown $type', { space: { $type: 'size', '4': { $value: 1 } } }, /expected one of/],
    ['a dimension in em', space({ value: 1, unit: 'em' }), /expected one of \["px","rem"\]/],
    ['a malformed alias', space('{brand.color}x'), /does not match/],
    ['an unknown $ key', space({ value: 1, unit: 'rem' }, { $foo: true }), /unknown key "\$foo"/],
    [
      'a bad segment name',
      { space: { $type: 'dimension', Bg: { $value: { value: 1, unit: 'rem' } } } },
      /unknown key "Bg"/,
    ],
    ['a token with no type', { space: { '4': { $value: 1 } } }, /no \$type/],
    ['an unknown root group', { colour: {} }, /unknown key "colour"/],
    ['$deprecated: false', space('{primitive.space.4}', { $deprecated: false }), /expected true/],
    ['an empty $deprecated', space('{primitive.space.4}', { $deprecated: '' }), /\$deprecated: /],
    [
      '$deprecated on a group',
      { space: { ...space('{primitive.space.4}').space, $deprecated: true } },
      /unknown key "\$deprecated"/,
    ],
    [
      'a contrast minimum WCAG does not have',
      color({ contrast: { min: 4, on: ['bg.canvas'] } }),
      /min: expected one of \[4\.5,3\]/,
    ],
    [
      'a background with its `color.`',
      color({ contrast: { min: 3, on: ['color.bg.canvas'] } }),
      /on\[0\]: "color\.bg\.canvas" does not match/,
    ],
    [
      'a background as an alias',
      color({ contrast: { min: 3, on: ['{color.bg.canvas}'] } }),
      /on\[0\]: "\{color\.bg\.canvas\}" does not match/,
    ],
    ['a pair with no background', color({ contrast: { min: 3, on: [] } }), /on: too few items/],
    [
      'an unknown exemption',
      color({ contrast: { exempt: 'legacy' } }),
      /exempt: expected one of \["disabled","decorative"\]/,
    ],
    [
      'an exempt color with a pair',
      color({ contrast: { exempt: 'disabled', min: 3, on: ['bg.canvas'] } }),
      /unknown key/,
    ],
    ['an unknown key of ours', color({ contrats: {} }), /unknown key "contrats"/],
    [
      'a color in the shape of a component',
      { component: { button: { bg: { $type: 'color', $value: '{color.bg.surface}' } } } },
      /component\.button: unknown key "bg"/,
    ],
    [
      'a radius with the $type of a color',
      { component: { button: { radius: { $type: 'color', $value: '{radius.full}' } } } },
      /radius\.\$type: expected "dimension"/,
    ],
    [
      'a radius that inherits the $type of a color',
      { component: { button: { $type: 'color', radius: { $value: '{radius.full}' } } } },
      /button\.\$type: expected "dimension"/,
    ],
    [
      'one height for all the sizes',
      { component: { button: { height: { $type: 'dimension', $value: '{space.12}' } } } },
      /button\.height: unknown key "\$value"/,
    ],
    [
      'a height for a size that no component has',
      { component: { button: { height: { xl: { $type: 'dimension', $value: '{space.16}' } } } } },
      /button\.height: unknown key "xl"/,
    ],
    [
      'a height with the $type of a color',
      { component: { button: { height: { lg: { $type: 'color', $value: '{space.12}' } } } } },
      /height\.lg\.\$type: expected "dimension"/,
    ],
  ])('rejects %s', (_, file, message) => {
    expect(checkGrammar(schema, 'theme', file).join('\n')).toMatch(message);
  });

  it('accepts in the groups of `component` the keys of any other group', () => {
    const keys = {
      $type: 'dimension',
      $description: 'Shape.',
      $extensions: { 'com.example.tool': { id: 1 } },
    };
    const height = { ...keys, lg: { $value: '{space.12}' } };
    const button = { ...keys, radius: { $value: '{radius.full}' }, height };
    expect(checkGrammar(schema, 'theme', { component: { ...keys, button } })).toEqual([]);
  });

  it('accepts anything another tool writes in $extensions', () => {
    const file = space('{primitive.space.4}', { $extensions: { 'com.example.tool': { id: [1] } } });
    expect(checkGrammar(schema, 'theme', file)).toEqual([]);
  });

  it.each([true, 'Use space.5.'])('accepts $deprecated on a token: %j', (deprecated) => {
    const file = space('{primitive.space.4}', { $deprecated: deprecated });
    expect(checkGrammar(schema, 'theme', file)).toEqual([]);
  });

  it('fails on a schema keyword the checker does not support', () => {
    expect(() => check(schema, { format: 'email' }, 'x')).toThrow(
      /Unsupported schema keyword "format"/,
    );
  });
});
