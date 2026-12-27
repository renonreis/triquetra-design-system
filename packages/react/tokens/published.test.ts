import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import pkg from '../package.json' with { type: 'json' };
import { checkRemoved, isMajor } from '../scripts/token-changes.ts';
import { filesAt, lastRelease } from '../scripts/token-history.ts';
import base from './themes/default/base.tokens.json' with { type: 'json' };
import dark from './themes/default/dark.tokens.json' with { type: 'json' };
import light from './themes/default/light.tokens.json' with { type: 'json' };

const CHANGESETS = join(import.meta.dirname, '../../../.changeset');

// Compared with the last release, not with `main`: a token nobody received may still change its name.
const { tag, version } = lastRelease();
const files = filesAt(tag);

it('keeps every token of the last release, except the ones that left with notice', () => {
  const changesets = readdirSync(CHANGESETS)
    .filter((file) => file.endsWith('.md'))
    .map((file) => readFileSync(join(CHANGESETS, file), 'utf8'));
  const problems = checkRemoved(
    { version, files },
    [base, light, dark],
    isMajor(pkg, version, changesets),
  );
  expect(problems, problems.join('\n')).toEqual([]);
});

// Without one of the files, the test above would pass whatever leaves from it.
it('reads the base tokens and the colors of both modes from the last release', () => {
  expect(files.map((file) => Object.keys(file))).toEqual([
    expect.arrayContaining(['space']),
    expect.arrayContaining(['color']),
    expect.arrayContaining(['color']),
  ]);
});
