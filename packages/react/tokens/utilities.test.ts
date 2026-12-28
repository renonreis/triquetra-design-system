import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { compile } from 'tailwindcss';
import { describe, expect, it } from 'vitest';
import { usedClasses } from '../scripts/class-rules.ts';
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
  'font.letter-spacing': ['text', 'letter-spacing'],
  'motion.duration': ['duration', 'transition-duration'],
  'motion.easing': ['ease', 'transition-timing-function'],
  'border-width': ['border', 'border-width'],
  'z-index': ['z', 'z-index'],
  'component.button.radius': ['rounded-button', 'border-radius'],
  'component.button.height': ['h-button', 'height'],
  'component.checkbox.radius': ['rounded-checkbox', 'border-radius'],
  'component.tabs.radius': ['rounded-tabs', 'border-radius'],
};

const tokens = Object.keys(resolved['triquetra/default/light']).map((path) => {
  const [group, entry] =
    Object.entries(UTILITIES).find(([g]) => `${path}.`.startsWith(`${g}.`)) ?? [];
  if (!group || !entry) throw new Error(`${path}: add its group to UTILITIES.`);
  const [prefix, property] = entry;
  return {
    path,
    prefix,
    property,
    utility: `${prefix}${path.slice(group.length).replaceAll('.', '-')}`,
    // The size sets the space too, and a `tracking-*` of the app still wins.
    declaration:
      property === 'letter-spacing'
        ? `${property}: var(--tw-tracking, var(--tq-${path.replaceAll('.', '-')}));`
        : `${property}: var(--tq-${path.replaceAll('.', '-')});`,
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

  // Without its own, a small text inside a large title would take the one of the title.
  it('gives every size the space between its letters', () => {
    const utilities = (group: string) =>
      tokens.filter(({ path }) => path.startsWith(`${group}.`)).map(({ utility }) => utility);
    expect(utilities('font.letter-spacing')).toEqual(utilities('font.size'));
  });
});

// The merge drops a class only when it knows that another one sets the same property. With both, the
// order of the CSS decides, not the app.
describe('Merge with the classes of the app (src/tv.ts)', () => {
  it.each(tokens)('replaces $utility', ({ prefix, property, utility }) => {
    const [other = `${prefix}-10`] = tokens
      .filter((token) => token.property === property && token.utility !== utility)
      .map((token) => token.utility);
    expect(tv({ base: utility })({ class: other })).toBe(other);
  });

  // The font sizes of Tailwind set a line height too, so by default the merge takes them for one.
  // Ours do not: without its own, the text would get the one of the page.
  it.each(tokens.filter(({ path }) => path.startsWith('font.size.')))(
    'does not take $utility for a line height',
    ({ utility }) => {
      const title = tv({ base: 'leading-tight', variants: { size: { any: utility } } });
      expect(title({ size: 'any' })).toBe(`leading-tight ${utility}`);
      expect(title({ size: 'any', class: 'leading-normal' })).toBe(`${utility} leading-normal`);
      // This one sets both.
      expect(title({ size: 'any', class: 'text-md/normal' })).toBe('text-md/normal');
    },
  );
});

// A theme that changes a token nobody reads changes nothing, and in the default theme it looks right.
describe('The shape of a component', () => {
  const shapes = tokens.filter(({ path }) => path.startsWith('component.'));

  it.each(shapes)('$path reaches its component', ({ path, utility }) => {
    const [, component = ''] = path.split('.');
    const folder = join(import.meta.dirname, '../src/components', component);
    const file = join(folder, `${component}.variants.ts`);
    const used = usedClasses(file, readFileSync(file, 'utf8')).map(({ name }) => name);
    expect(used).toContain(utility);
  });
});
