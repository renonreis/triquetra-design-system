/**
 * What changes in the tokens from one version to another (spec 0001). Pure functions, no I/O.
 *
 * `checkRemoved` protects the apps, which use a token by its name: a published one leaves only after
 * a notice. tokens/published.test.ts runs it. `toMarkdown` shows people what a branch does to the
 * values: tokens-diff.ts prints it and CI comments it on the pull request.
 */
import { formatHex, formatRgb, parse } from 'culori';
import { tokensIn, type TokenTree } from './token-rules.ts';

// ───────────────────────────── removal ─────────────────────────────

/** Whether the next release is a major: a changeset asks for it, or the release PR already set it. */
export function isMajor(
  { name, version }: { name: string; version: string },
  published: string,
  changesets: string[],
): boolean {
  const major = (v: string) => Number(v.split('.')[0]);
  const asks = new RegExp(`^["']?${name}["']?:\\s*["']?major["']?\\s*$`, 'm');
  return (
    major(version) > major(published) ||
    changesets.some((changeset) => asks.test(changeset.split('---')[1] ?? ''))
  );
}

/**
 * The tokens of the last release that are gone without notice. A token leaves in two steps:
 * `$deprecated` in one release, and out in a later `major`. A rename is a new token plus that.
 */
export function checkRemoved(
  published: { version: string; files: TokenTree[] },
  files: TokenTree[],
  major: boolean,
): string[] {
  const kept = new Set(files.flatMap((file) => [...tokensIn(file).keys()]));
  // By path, so a color of both modes counts once.
  const before = new Map(published.files.flatMap((file) => [...tokensIn(file)]));
  return [...before]
    .filter(([path]) => !kept.has(path))
    .flatMap(([path, { token }]) => {
      if (!token.$deprecated)
        return `"${path}" is in ${published.version} and apps may use it. Keep it, with $deprecated saying what to use instead. After a release with that notice, it may leave in a major.`;
      return major
        ? []
        : `"${path}" is deprecated in ${published.version}, so it may leave, but only in a major. Set the changeset to major.`;
    });
}

// ───────────────────────────── report ─────────────────────────────

/** tokens.json: every token of each `brand/theme/mode`. */
export type Values = Record<
  string,
  Record<string, { value: unknown; type: string; deprecated?: unknown }>
>;

/** A token that changes the same way in the combinations of `where`. New: no `before`. */
interface Change {
  path: string;
  where: string;
  before?: string;
  after?: string;
}

const DEFAULT_BRAND = 'triquetra';
const DEFAULT_THEME = 'default';

/** The tokens of a combination. The CSS of an unknown brand or theme is the one of the default. */
function tokensOf(values: Values, name: string) {
  const [brand = '', theme = '', mode = ''] = name.split('/');
  const known = (b: string, t: string) => `${b}/${t}/${mode}` in values;
  return values[
    [
      known(brand, DEFAULT_THEME) ? brand : DEFAULT_BRAND,
      known(DEFAULT_BRAND, theme) ? theme : DEFAULT_THEME,
      mode,
    ].join('/')
  ];
}

/** A value as the report shows it. GitHub draws the color next to a hex or an rgba(), not an oklch(). */
function show(token?: { value: unknown; type: string }): string | undefined {
  if (!token) return undefined;
  const color = token.type === 'color' ? parse(String(token.value)) : undefined;
  if (!color) return String(token.value);
  return (color.alpha ?? 1) < 1 ? formatRgb(color) : formatHex(color);
}

/**
 * What some combinations of `all` have in common. A part with every option says nothing: both modes
 * of `campaign`, in every brand, are just `campaign`.
 */
function whereOf(names: string[], all: string[]): string {
  const options = (list: string[], part: number) => [
    ...new Set(list.map((n) => n.split('/')[part])),
  ];
  const parts = [0, 1, 2].map((part) => options(names, part));
  if (parts.reduce((count, found) => count * found.length, 1) !== names.length)
    return names.map((name) => name.replaceAll('/', ' ')).join(', ');
  const some = parts.filter((found, part) => found.length < options(all, part).length);
  return some.map((found) => found.join(' and ')).join(' ') || 'all';
}

/** Every token with another value in `after`. What changes the same way in many places is one row. */
function changesBetween(before: Values, after: Values): Change[] {
  const names = [...new Set([...Object.keys(before), ...Object.keys(after)])];
  const paths = new Set(
    [...Object.values(before), ...Object.values(after)].flatMap((tokens) => Object.keys(tokens)),
  );
  return [...paths].flatMap((path) => {
    const groups = new Map<string, { change: Omit<Change, 'where'>; found: string[] }>();
    for (const name of names) {
      const change = {
        path,
        before: show(tokensOf(before, name)?.[path]),
        after: show(tokensOf(after, name)?.[path]),
      };
      if (change.before === change.after) continue;
      const key = JSON.stringify(change);
      const group = groups.get(key) ?? { change, found: [] };
      group.found.push(name);
      groups.set(key, group);
    }
    return [...groups.values()].map(({ change, found }) => ({
      ...change,
      where: whereOf(found, names),
    }));
  });
}

/** The tokens that get a `$deprecated` in `after`, or another text in it, with what it says. */
function deprecatedBetween(before: Values, after: Values): [path: string, says: string][] {
  const tokens = (values: Values) => values[`${DEFAULT_BRAND}/${DEFAULT_THEME}/light`] ?? {};
  return Object.entries(tokens(after))
    .filter(([path, { deprecated: now }]) => now && now !== tokens(before)[path]?.deprecated)
    .map(([path, { deprecated }]) => [path, typeof deprecated === 'string' ? deprecated : '']);
}

/** The report in Markdown, or nothing when no token changes. `release`: the one it compares with. */
export function toMarkdown(before: Values, after: Values, release?: string): string {
  const changes = changesBetween(before, after);
  const deprecated = deprecatedBetween(before, after);
  const code = (text = '') => `\`${text}\``;
  const section = (title: string, head: string[], rows: string[][]) => {
    if (rows.length === 0) return [];
    // In a notice, a line break or a bar would end the row or the cell.
    const text = (cell: string) => cell.replace(/\s+/g, ' ').replaceAll('|', '\\|');
    const line = (cells: string[]) => `| ${cells.map(text).join(' | ')} |`;
    return [`#### ${title}\n\n${[head, head.map(() => '---'), ...rows].map(line).join('\n')}`];
  };
  const sections = [
    ...section(
      'Removed',
      ['Token', 'Where', 'Value'],
      changes
        .filter((c) => c.after === undefined)
        .map((c) => [code(c.path), c.where, code(c.before)]),
    ),
    ...section(
      'Changed',
      ['Token', 'Where', 'Before', 'After'],
      changes
        .filter((c) => c.before !== undefined && c.after !== undefined)
        .map((c) => [code(c.path), c.where, code(c.before), code(c.after)]),
    ),
    ...section(
      'Added',
      ['Token', 'Where', 'Value'],
      changes
        .filter((c) => c.before === undefined)
        .map((c) => [code(c.path), c.where, code(c.after)]),
    ),
    ...section(
      'Deprecated',
      ['Token', 'Notice'],
      deprecated.map(([path, says]) => [code(path), says]),
    ),
  ];
  if (sections.length === 0) return '';
  return (
    [`### Token changes${release ? ` since ${release}` : ''}`, ...sections].join('\n\n') + '\n'
  );
}
