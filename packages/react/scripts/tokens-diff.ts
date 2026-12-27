/**
 * Prints in Markdown what changes in the tokens since the last release, or since a commit:
 *
 *   pnpm --filter @renonreis/triquetra tokens:diff [commit]
 *
 * Prints nothing when no token changes. Exit codes: 0 done · 2 git or build error.
 */
import { buildCommit, buildCopy } from './test-build.ts';
import { toMarkdown } from './token-changes.ts';
import { lastRelease } from './token-history.ts';

try {
  const [commit] = process.argv.slice(2);
  const { tag, version } = commit ? { tag: commit } : lastRelease();
  const before = buildCommit(tag);
  if (before.status !== 0) throw new Error(`${tag} does not build here:\n${before.stderr}`);
  const after = buildCopy(() => undefined);
  if (after.status !== 0) throw new Error(after.stderr);
  process.stdout.write(toMarkdown(before.values, after.values, version));
} catch (error) {
  console.error(`✖ ${(error as Error).message}`);
  process.exit(2);
}
