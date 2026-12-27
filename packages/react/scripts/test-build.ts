/** Runs the real token build on a copy of its files, for tests that change the tokens. */
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { PaperToken } from './paper-tokens.ts';
import type { TokenTree } from './token-rules.ts';

const ROOT = resolve(import.meta.dirname, '..');

/** The limit for a test that runs a build. On a busy machine, one takes more than 5 seconds. */
export const BUILD_TIMEOUT = 30_000;

/** tokens.json: every token of each `brand/theme/mode`. */
type Values = Record<string, Record<string, { value: unknown }>>;

export const readTree = (path: string) => JSON.parse(readFileSync(path, 'utf8')) as TokenTree;

/** Builds a copy of the tokens. Before that, `change` gets the path of its `tokens` folder. */
export function buildCopy(change: (tokens: string) => void) {
  // Inside the package, so it resolves the same node_modules.
  const dir = mkdtempSync(join(ROOT, '.token-build-'));
  /** A generated file, or `empty` when the build stopped before it. */
  const output = (file: string, empty: string) => {
    const path = join(dir, 'src/styles/generated', file);
    return existsSync(path) ? readFileSync(path, 'utf8') : empty;
  };
  try {
    for (const folder of ['scripts', 'tokens'])
      cpSync(join(ROOT, folder), join(dir, folder), {
        recursive: true,
        filter: (path) => !path.endsWith('.test.ts'),
      });
    change(join(dir, 'tokens'));
    const { status, stderr } = spawnSync(process.execPath, [join(dir, 'scripts/build-tokens.ts')], {
      encoding: 'utf8',
    });
    return {
      status,
      stderr,
      values: JSON.parse(output('tokens.json', '{}')) as Values,
      paper: JSON.parse(output('paper-tokens.json', '[]')) as PaperToken[],
    };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
