import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';

const read = (path: string) => readFileSync(join(import.meta.dirname, path), 'utf8');
const bodyRule = (text: string) => /@layer base \{\n {2}body \{[^}]*\}\n\}/.exec(text)?.[0];

// An app with its own Tailwind does not load styles.css, so it copies this rule from the README.
it('the Tailwind setup in the README paints the body like styles.css', () => {
  const rule = bodyRule(read('./index.css'));
  expect(rule).toBeDefined();
  expect(bodyRule(read('../../README.md'))).toBe(rule);
});
