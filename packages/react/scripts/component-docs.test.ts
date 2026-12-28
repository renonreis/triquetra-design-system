import { basename } from 'node:path';
import { describe, expect, it } from 'vitest';
import * as api from '../src/index.js';
import {
  componentDocs,
  componentFiles,
  docsProblems,
  linkComponents,
  lostComments,
} from './component-docs.js';

const docs = componentFiles().map((file) => componentDocs(file));
const names = docs.map(({ name }) => name);
const EXPORTED = Object.keys(api).filter((name) => /^[A-Z]/.test(name));

describe('documentation of the components', () => {
  it.each(EXPORTED)('%s says when to use it, when not to and what to use instead', (name) => {
    const found = docs.find((component) => component.name === name);
    expect(found, `${name} has no src/components/<name>/<name>.tsx`).toBeDefined();
    if (found) expect(docsProblems(found, names)).toEqual([]);
  });

  it.each(componentFiles().map((file) => [basename(file), file]))(
    '%s has no comment that the published types would lose',
    (_name, file) => {
      expect(lostComments(file)).toEqual([]);
    },
  );
});

const file = 'radio-group.tsx';
const source = `
/** Lost. */
const Root = forwardRef();
/** Kept. */
export type RootProps = object;
/**
 * Picks one.
 *
 * ## When to use
 *
 * - Always.
 *
 * ## When not to use
 *
 * - For more. Use \`Checkbox\`.
 */
export const RadioGroup = {
  /** Holds it. */
  Root,
  Label: Other,
};`;

describe('componentDocs', () => {
  it('reads the component and its parts', () => {
    expect(componentDocs(file, source)).toEqual({
      name: 'RadioGroup',
      text: 'Picks one.\n\n## When to use\n\n- Always.\n\n## When not to use\n\n- For more. Use `Checkbox`.',
      parts: [
        { name: 'Root', text: 'Holds it.' },
        { name: 'Label', text: '' },
      ],
    });
  });

  it('fails on a file that does not export its component', () => {
    expect(() => componentDocs('card.tsx', source)).toThrow('does not export "Card"');
  });

  it('finds the comments the types would lose', () => {
    expect(lostComments(file, source)).toEqual(['Root']);
  });
});

describe('docsProblems', () => {
  const text = componentDocs(file, source).text;
  const problems = (changed: string) =>
    docsProblems({ name: 'RadioGroup', text: changed, parts: [] }, ['RadioGroup', 'Checkbox']);

  it('accepts a complete text', () => {
    expect(problems(text)).toEqual([]);
  });

  it.each([
    ['no text', '', 'has no "## When to use" section'],
    ['no lead', text.replace('Picks one.', ''), 'says nothing before its first section'],
    ['no "When to use"', text.replace('## When to use', ''), 'has no "## When to use" section'],
    ['an empty section', text.replace('- Always.', ''), 'has no "## When to use" section'],
    [
      'no "When not to use"',
      text.replace('## When not to use', ''),
      'has no "## When not to use" section',
    ],
    ['no alternative', text.replace('`Checkbox`', 'another'), 'names no other component'],
    ['only itself', text.replace('`Checkbox`', '`RadioGroup`'), 'names no other component'],
  ])('rejects %s', (_case, changed, message) => {
    expect(problems(changed).join('\n')).toContain(message);
  });

  it('rejects a part with no comment', () => {
    expect(docsProblems(componentDocs(file, source), ['Checkbox'])).toEqual([
      'RadioGroup has no comment on "Label" in the exported object.',
    ]);
  });
});

describe('linkComponents', () => {
  it('links the other components and leaves the rest', () => {
    const link = (markdown: string) =>
      linkComponents(markdown, ['Card', 'Alert'], 'Card', (name) => `#${name}`);
    expect(link('`Alert`, `Card`, `Alert.Root` and Alert')).toBe(
      '[`Alert`](#Alert), `Card`, `Alert.Root` and Alert',
    );
    const block = '```tsx\nconst name = `Alert`;\n```\n\n';
    expect(link(`${block}\`Alert\``)).toBe(`${block}[\`Alert\`](#Alert)`);
  });
});
