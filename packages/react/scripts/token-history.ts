/** Finds the last release and reads its token files, from git: for the checks that compare versions. */
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import type { TokenTree } from './token-rules.ts';

const ROOT = resolve(import.meta.dirname, '..');
const TAG = '@renonreis/triquetra@';

const git = (...args: string[]) =>
  execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });

/** The last version published from the history of this branch. Changesets tags every one. */
export function lastRelease(): { tag: string; version: string } {
  try {
    const tag = git('describe', '--tags', '--abbrev=0', `--match=${TAG}*`).trim();
    return { tag, version: tag.slice(TAG.length) };
  } catch (error) {
    throw new Error(
      `No tag of a release in this clone. Run "git fetch --tags", with "--unshallow" if it is shallow.\n${(error as Error).message}`,
    );
  }
}

/** The token files of the default theme in a commit. */
export const filesAt = (commit: string): TokenTree[] =>
  ['base', 'light', 'dark'].map(
    (layer) =>
      JSON.parse(
        git('show', `${commit}:./tokens/themes/default/${layer}.tokens.json`),
      ) as TokenTree,
  );
