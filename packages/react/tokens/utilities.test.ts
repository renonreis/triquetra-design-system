import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { compile } from 'tailwindcss';
import { describe, expect, it } from 'vitest';
import resolved from '../src/styles/generated/tokens.json' with { type: 'json' };
import { tv } from '../src/tv.js';

/** The utility of each semantic group and the property it sets (the table in AGENTS.md). */
const UTILITIES: Record<string, [utility: string, property: string]> = {
  color: ['bg', 'background-color'],
  shadow: ['shadow', '--tw-shadow'],
  space: ['p', 'padding'],
  radius: ['rounded', 'border-radius'],
  'size.container': ['max-w', 'max-width'],
  'font.family': ['font', 'font-family'],
  'font.weight': ['font', 'font-weight'],
  'font.size': ['text', 'font-size'],
  'font.line-height': ['leading', 'line-height'],
  'motion.duration': ['duration', 'transition-duration'],
  'motion.easing': ['ease', 'transition-timing-function'],
  'border-width': ['border', 'border-width'],
  'z-index': ['z', 'z-index'],
};

const tokens = Object.keys(resolved['triquetra/default/light']).map((path) => {
  const [group, entry] = Object.entries(UTILITIES).find(([g]) => path.startsWith(`${g}.`)) ?? [];
  if (!group || !entry) throw new Error(`${path}: add its group to UTILITIES.`);
  const [prefix, property] = entry;
  return {
    path,
    group,
    prefix,
    utility: `${prefix}-${path.slice(group.length + 1).replaceAll('.', '-')}`,
    declaration: `${property}: var(--tq-${path.replaceAll('.', '-')});`,
  };
});

// A key in theme.css is only a request: Tailwind ignores a namespace it does not read, and its docs
// do not list `--transition-duration-*`. So this checks the CSS that comes out.
const theme = readFileSync(join(import.meta.dirname, '../src/styles/generated/theme.css'), 'utf8');
const tailwind = await compile(`${theme}@tailwind utilities;`);
const css = tailwind.build(tokens.map(({ utility }) => utility));

describe('Tailwind utilities (spec 0001)', () => {
  it.each(tokens)('$path gives $utility', ({ utility, declaration }) => {
    const rule = new RegExp(`^\\.${utility} \\{[^}]*\\}`, 'm').exec(css)?.[0];
    expect(rule).toContain(declaration);
  });
});

// The merge drops a class only when it knows that another one sets the same property. With both, the
// order of the CSS decides, not the app.
describe('Merge with the classes of the app (src/tv.ts)', () => {
  it.each(tokens)('replaces $utility', ({ group, prefix, utility }) => {
    const [other = `${prefix}-10`] = tokens
      .filter((token) => token.group === group && token.utility !== utility)
      .map((token) => token.utility);
    expect(tv({ base: utility })({ class: other })).toBe(other);
  });
});
