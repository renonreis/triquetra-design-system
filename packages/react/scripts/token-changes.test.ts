import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { BUILD_TIMEOUT } from './test-build.ts';
import { checkRemoved, isMajor, toMarkdown, type Values } from './token-changes.ts';

describe('checkRemoved', () => {
  const file = (tokens: Record<string, object>) => ({ color: { $type: 'color', ...tokens } });
  const token = (keys: object = {}) => ({ $value: '{brand.color.neutral.900}', ...keys });
  /** What it says when `color.old` leaves after a release where it had these keys. */
  const removing = (keys: object, major: boolean) =>
    checkRemoved(
      { version: '0.13.0', files: [file({ fg: token(), old: token(keys) })] },
      [file({ fg: token(), new: token() })],
      major,
    );

  it.each([false, true])('stops a token that leaves without notice (major: %j)', (major) => {
    expect(removing({}, major)).toEqual([
      expect.stringMatching(/^"color\.old" is in 0\.13\.0 and apps may use it\. Keep it/),
    ]);
  });

  it.each([true, 'Use color.new.'])('lets a deprecated token leave in a major only: %j', (says) => {
    expect(removing({ $deprecated: says }, true)).toEqual([]);
    expect(removing({ $deprecated: says }, false)).toEqual([
      expect.stringMatching(/^"color\.old" is deprecated in 0\.13\.0.* only in a major/),
    ]);
  });

  it('reads every file, and says it once for a color of both modes', () => {
    const base = file({ fg: token() });
    const files = [base, file({ old: token() }), file({ old: token() })];
    expect(checkRemoved({ version: '0.13.0', files }, [base], false)).toHaveLength(1);
  });
});

describe('isMajor', () => {
  const pkg = { name: '@renonreis/triquetra', version: '0.13.0' };
  const changeset = (line: string, text = 'Text.') => `---\n${line}\n---\n\n${text}\n`;

  it.each([
    ["'@renonreis/triquetra': major", true],
    ['"@renonreis/triquetra": "major"', true],
    ["'@renonreis/triquetra': minor", false],
    ["'@renonreis/triquetra-icons': major", false],
  ])('reads %s in a changeset', (line, major) => {
    expect(isMajor(pkg, '0.13.0', [changeset(line)])).toBe(major);
  });

  it('does not read the text of a changeset', () => {
    const line = "'@renonreis/triquetra'";
    expect(isMajor(pkg, '0.13.0', [changeset(`${line}: minor`, `${line}: major`)])).toBe(false);
  });

  it.each([
    ['0.14.0', false],
    ['1.0.0', true],
  ])('reads the version of the release PR, which has no changesets: %s', (version, major) => {
    expect(isMajor({ ...pkg, version }, '0.13.0', [])).toBe(major);
  });
});

describe('toMarkdown', () => {
  const color = (value: string, deprecated?: string) => ({ value, type: 'color', deprecated });
  const size = (value: string) => ({ value, type: 'dimension' });
  const modes = (name: string, light: Values[string], dark: Values[string]): Values => ({
    [`${name}/light`]: light,
    [`${name}/dark`]: dark,
  });
  const rows = (before: Values, after: Values) =>
    toMarkdown(before, after)
      .split('\n')
      .filter((line) => line.startsWith('| `'));

  it('is empty for a value written in another way and for a notice given before', () => {
    const white = { bg: color('oklch(1 0 0)', 'Use fg.') };
    const same = { bg: color('oklch(1.0000 0.0000 260.00)', 'Use fg.') };
    const both = (tokens: Values[string]) => modes('triquetra/default', tokens, tokens);
    expect(toMarkdown(both(white), both(same))).toBe('');
  });

  it('shows what leaves, changes and arrives, each color as GitHub draws it', () => {
    const before = modes(
      'triquetra/default',
      { old: size('4px'), bg: color('oklch(1 0 0)'), veil: color('oklch(0 0 0 / 0.5)') },
      { old: size('4px'), bg: color('oklch(0 0 0)'), veil: color('oklch(0 0 0 / 0.5)') },
    );
    const after = modes(
      'triquetra/default',
      {
        bg: color('oklch(0 0 0)', 'Use veil.'),
        veil: color('oklch(0 0 0 / 0.6)'),
        new: size('8px'),
      },
      {
        bg: color('oklch(1 0 0)', 'Use veil.'),
        veil: color('oklch(0 0 0 / 0.6)'),
        new: size('8px'),
      },
    );
    expect(toMarkdown(before, after, '0.13.0')).toBe(`### Token changes since 0.13.0

#### Removed

| Token | Where | Value |
| --- | --- | --- |
| \`old\` | all | \`4px\` |

#### Changed

| Token | Where | Before | After |
| --- | --- | --- | --- |
| \`bg\` | light | \`#ffffff\` | \`#000000\` |
| \`bg\` | dark | \`#000000\` | \`#ffffff\` |
| \`veil\` | all | \`rgba(0, 0, 0, 0.5)\` | \`rgba(0, 0, 0, 0.6)\` |

#### Added

| Token | Where | Value |
| --- | --- | --- |
| \`new\` | all | \`8px\` |

#### Deprecated

| Token | Notice |
| --- | --- |
| \`bg\` | Use veil. |
`);
  });

  it('shows a notice that says something else, in one cell', () => {
    const notice = (says: string) => {
      const tokens = { bg: color('oklch(1 0 0)', says) };
      return modes('triquetra/default', tokens, tokens);
    };
    expect(rows(notice('Use veil.'), notice('Use `veil | fg`.\nOr none.'))).toEqual([
      '| `bg` | Use `veil \\| fg`. Or none. |',
    ]);
  });

  it.each([
    ['triquetra/campaign', 'campaign'],
    ['acme/default', 'acme'],
  ])('compares %s, when new, with the default, which the page had until then', (name, where) => {
    const old = { control: size('6px'), bg: color('oklch(1 0 0)') };
    const before = modes('triquetra/default', old, old);
    const after = {
      ...before,
      ...modes(
        name,
        { control: size('4px'), bg: color('oklch(0 0 0)') },
        { control: size('4px'), bg: color('oklch(1 0 0)') },
      ),
    };
    expect(rows(before, after)).toEqual([
      `| \`control\` | ${where} | \`6px\` | \`4px\` |`,
      `| \`bg\` | ${where} light | \`#ffffff\` | \`#000000\` |`,
    ]);
    expect(rows(after, before)).toEqual([
      `| \`control\` | ${where} | \`4px\` | \`6px\` |`,
      `| \`bg\` | ${where} light | \`#000000\` | \`#ffffff\` |`,
    ]);
  });

  it('names each combination when no shorter name covers only them', () => {
    const [small, large] = [{ gap: size('4px') }, { gap: size('8px') }];
    const values = (first: Values[string]) => ({
      ...modes('triquetra/default', first, small),
      ...modes('triquetra/campaign', small, first),
    });
    expect(rows(values(small), values(large))).toEqual([
      '| `gap` | triquetra default light, triquetra campaign dark | `4px` | `8px` |',
    ]);
  });
});

describe('tokens:diff', { timeout: BUILD_TIMEOUT }, () => {
  // In a repository of its own, with one release and a change after it. The scripts of our last
  // release never change, so a test that ran them would stop an upgrade of Style Dictionary.
  const ROOT = resolve(import.meta.dirname, '..');
  let repository: string;

  // A hook that runs the tests points git at our repository, and a person may sign every commit.
  const env = {
    ...Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith('GIT_'))),
    GIT_CONFIG_GLOBAL: '/dev/null',
    GIT_CONFIG_NOSYSTEM: '1',
  };
  const git = (...args: string[]) => {
    const author = ['-c', 'user.name=Test', '-c', 'user.email=test@example.com'];
    execFileSync('git', [...author, ...args], { cwd: repository, env, stdio: 'pipe' });
  };
  const diff = (...args: string[]) => {
    const script = join(repository, 'packages/react/scripts/tokens-diff.ts');
    return spawnSync(process.execPath, [script, ...args], { env, encoding: 'utf8' });
  };

  beforeAll(() => {
    // Inside the package, so it resolves the same node_modules.
    repository = mkdtempSync(join(ROOT, '.token-build-'));
    const copy = join(repository, 'packages/react');
    for (const folder of ['scripts', 'tokens'])
      cpSync(join(ROOT, folder), join(copy, folder), { recursive: true });
    git('init');
    git('add', '.');
    git('commit', '--message', 'release');
    git('tag', '@renonreis/triquetra@1.2.3');
    const base = join(copy, 'tokens/themes/default/base.tokens.json');
    const tokens = readFileSync(base, 'utf8');
    writeFileSync(base, tokens.replace('{primitive.space.4}', '{primitive.space.5}'));
    git('commit', '--all', '--message', 'change');
    // The release of another package is not the last one of ours.
    git('tag', '@renonreis/triquetra-icons@2.0.0');
  });
  afterAll(() => {
    rmSync(repository, { recursive: true, force: true });
  });

  it('prints what changes since the last release, which it finds by its tag', () => {
    const { stdout, stderr } = diff();
    expect(stdout, stderr).toBe(`### Token changes since 1.2.3

#### Changed

| Token | Where | Before | After |
| --- | --- | --- | --- |
| \`space.4\` | all | \`1rem\` | \`1.25rem\` |
`);
  });

  it('exits 2 on a commit that does not exist', () => {
    const { status, stderr } = diff('no-such-commit');
    expect(status).toBe(2);
    expect(stderr).toContain('no-such-commit');
  });
});
