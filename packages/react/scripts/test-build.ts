/**
 * Runs the real token build on a copy of its files. The tests break a token there, or add a brand and
 * a theme that the package must not ship. tokens-diff.ts builds the files of another commit.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { PaperToken } from './paper-tokens.ts';
import type { Values } from './token-changes.ts';
import type { TokenTree } from './token-rules.ts';

const ROOT = resolve(import.meta.dirname, '..');
const FIXTURES = join(import.meta.dirname, '__fixtures__');

/** The limit for a test that runs a build. On a busy machine, one takes more than 5 seconds. */
export const BUILD_TIMEOUT = 30_000;

export const readTree = (path: string) => JSON.parse(readFileSync(path, 'utf8')) as TokenTree;

/** Builds a copy of the tokens. Before that, `change` gets the path of its `tokens` folder. */
export const buildCopy = (change: (tokens: string) => void) =>
  build((dir) => {
    for (const folder of ['scripts', 'tokens'])
      cpSync(join(ROOT, folder), join(dir, folder), {
        recursive: true,
        filter: (path) => !path.endsWith('.test.ts'),
      });
    change(join(dir, 'tokens'));
  });

/** Builds the tokens of a commit with its own scripts, so a rule that came later does not stop it. */
export const buildCommit = (commit: string) =>
  build((dir) => {
    const git = ['archive', commit, 'scripts', 'tokens'];
    const input = execFileSync('git', git, { cwd: ROOT, stdio: 'pipe', maxBuffer: 2 ** 26 });
    execFileSync('tar', ['-xf', '-', '-C', dir], { input });
  });

/** Runs the token build on the files that `fill` puts in a temporary folder. */
function build(fill: (dir: string) => void) {
  // Inside the package, so it resolves the same node_modules.
  const dir = mkdtempSync(join(ROOT, '.token-build-'));
  /** A generated file, or `empty` when the build stopped before it. */
  const output = (file: string, empty: string) => {
    const path = join(dir, 'src/styles/generated', file);
    return existsSync(path) ? readFileSync(path, 'utf8') : empty;
  };
  try {
    fill(dir);
    const { status, stderr } = spawnSync(process.execPath, [join(dir, 'scripts/build-tokens.ts')], {
      encoding: 'utf8',
    });
    return {
      status,
      stderr,
      css: output('tokens.css', ''),
      values: JSON.parse(output('tokens.json', '{}')) as Values,
      paper: JSON.parse(output('paper-tokens.json', '[]')) as PaperToken[],
    };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

/** Puts `changes` on top of `tree`. */
function merge(tree: TokenTree, changes: TokenTree): TokenTree {
  const isTree = (value: unknown): value is TokenTree =>
    typeof value === 'object' && value !== null;
  for (const [key, change] of Object.entries(changes)) {
    const own = tree[key];
    tree[key] = isTree(own) && isTree(change) ? merge(own, change) : change;
  }
  return tree;
}

/**
 * The build with one more brand, `acme`, and one more theme, `campaign`, so tests can switch both.
 * Four things to keep when you change them:
 *
 * - `acme` sorts before `triquetra`. With a brand after it, tests would pass on a build that writes
 *   the brands in alphabetical order, where the last one wins.
 * - Both change a color and a base token, and `acme` also changes base tokens that `campaign` does
 *   not. The CSS writes each of these cases in a different block.
 * - `campaign` changes a duration. Without it, tests would pass on a build where a theme takes back
 *   the time that reduced motion removes.
 * - `campaign` gives `Button` and `Checkbox` corners of their own, different from `radius.control`,
 *   and makes the large `Button` taller than the large `Input`. With one value for all, tests would
 *   pass on a `Button` that still follows the other controls.
 */
export function buildMatrix() {
  const { status, stderr, css, values } = buildCopy((tokens) => {
    cpSync(join(FIXTURES, 'campaign'), join(tokens, 'themes/campaign'), { recursive: true });
    // The fixture has only what `acme` changes, so a new role in the default brand needs no change.
    const brand = (name: string) => join(tokens, `brands/${name}.tokens.json`);
    const acme = merge(readTree(brand('triquetra')), readTree(join(FIXTURES, 'acme.tokens.json')));
    writeFileSync(brand('acme'), JSON.stringify(acme));
  });
  if (status !== 0) throw new Error(stderr);
  return { css, values };
}
