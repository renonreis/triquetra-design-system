/**
 * Rules across the token files (spec 0001). Pure functions, no I/O.
 *
 * `tokens/contract.schema.json` checks the shape of one file. These rules check the rest: where each
 * token points, whether it reaches the code, whether it says when to use it and whether two files
 * agree. `validate()` runs them, so a wrong token stops the build, not later in the Paper payload.
 */
import { isDeepStrictEqual } from 'node:util';

export type TokenTree = Record<string, unknown>;

/**
 * Where the tokens of each group may point. A token in a group that is not listed fails. In these
 * tables, `*` is the name of a component.
 */
const TARGETS: Record<string, string[]> = {
  'brand.color': ['primitive.color.'],
  'brand.font.family': ['primitive.font.family.'],
  'brand.radius': ['primitive.radius.'],
  color: ['brand.color.', 'color.'],
  shadow: ['brand.color.', 'color.'],
  space: ['primitive.space.'],
  radius: ['brand.radius.', 'primitive.radius.'],
  'size.container': ['primitive.size.'],
  'font.family': ['brand.font.family.'],
  'font.weight': ['primitive.font.weight.'],
  'font.size': ['primitive.font.size.'],
  'font.line-height': ['primitive.font.line-height.'],
  'font.letter-spacing': ['primitive.font.letter-spacing.'],
  'motion.duration': ['primitive.duration.'],
  'motion.easing': ['primitive.easing.'],
  'border-width': ['primitive.border-width.'],
  'z-index': ['primitive.z-index.'],
  'component.*.radius': ['radius.', 'primitive.radius.'],
  'component.*.height': ['space.', 'primitive.space.'],
};

/**
 * The Tailwind theme namespace of each semantic group. A token in no listed group fails. The name of
 * the token goes after the namespace, or in the place of its `*`.
 */
const NAMESPACES: Record<string, string> = {
  color: 'color',
  shadow: 'shadow',
  space: 'spacing',
  radius: 'radius',
  'size.container': 'container',
  'font.family': 'font',
  'font.weight': 'font-weight',
  'font.size': 'text',
  'font.line-height': 'leading',
  'font.letter-spacing': 'text-*--letter-spacing',
  // Missing from the list in Tailwind's docs: utilities.test.ts proves it still works.
  'motion.duration': 'transition-duration',
  'motion.easing': 'ease',
  'border-width': 'border-width',
  'z-index': 'z-index',
  'component.*.radius': 'radius',
  'component.*.height': 'height',
};

/** The only tokens above the primitives that may hold a literal value. */
const LITERALS = [/^color\.bg\.overlay$/, /^shadow\./];

/** The only groups that may change between light and dark. */
const PER_MODE = ['color', 'shadow'];

/** What a token says besides its value. Light and dark say the same. */
const METADATA = ['$description', '$extensions', '$deprecated'];

/** A token as written, its group and the `$type` it has: its own, or the one of the nearest group. */
export interface TokenNode {
  token: TokenTree;
  group: TokenTree;
  type?: string;
}

/** The tokens of a file, by path (`color.bg.surface`). */
export function tokensIn(
  tree: TokenTree,
  prefix: string[] = [],
  inherited?: string,
): Map<string, TokenNode> {
  const typeOf = (node: TokenTree, above?: string) =>
    typeof node.$type === 'string' ? node.$type : above;
  const tokens = new Map<string, TokenNode>();
  const groupType = typeOf(tree, inherited);
  for (const [key, child] of Object.entries(tree)) {
    if (key.startsWith('$') || typeof child !== 'object' || child === null) continue;
    const node = child as TokenTree;
    const path = [...prefix, key];
    if ('$value' in node) {
      tokens.set(path.join('.'), { token: node, group: tree, type: typeOf(node, groupType) });
    } else {
      for (const [p, t] of tokensIn(node, path, groupType)) tokens.set(p, t);
    }
  }
  return tokens;
}

/** The name of a token inside a group, if it is there: `font.size.sm` in `font.size` → `sm`. */
function nameIn(group: string, path: string): string | undefined {
  const [names, segments] = [group.split('.'), path.split('.')];
  if (names.some((name, i) => name !== '*' && name !== segments[i])) return undefined;
  return segments.filter((_, i) => (names[i] ?? '*') === '*').join('-') || undefined;
}

/** The entry of a table for a token, by its group: `font.size.sm` → `['font.size', …, 'sm']`. */
function entryOf<T>(
  table: Record<string, T>,
  path: string,
): [group: string, entry: T, name: string] | undefined {
  for (const [group, entry] of Object.entries(table)) {
    const name = nameIn(group, path);
    if (name) return [group, entry, name];
  }
  return undefined;
}

/**
 * The roles that carry a meaning: the ones with a `color.status` group. A color named after one
 * uses that role or `neutral`. Read them from the `default` theme, never from the file under check:
 * a theme with overrides only may hold `color.border.negative` and no `color.status` group.
 */
export const statusRolesIn = (tree: TokenTree): string[] => [
  ...new Set(
    [...tokensIn(tree).keys()].flatMap((path) => /^color\.status\.([^.]+)\./.exec(path)?.[1] ?? []),
  ),
];

/** Every alias in a `$value`: the value itself, or a field of a composite one (a shadow color). */
const aliasesIn = (value: unknown) =>
  [...JSON.stringify(value).matchAll(/"\{([^"{}]+)\}"/g)].map(([, target = '']) => target);

/**
 * Checks where the tokens of one brand or theme file point. `statusRoles`: the ones of the `default`
 * theme (`statusRolesIn`). `perMode`: the file holds one mode.
 */
export function checkTargets(tree: TokenTree, statusRoles: string[], perMode = false): string[] {
  const errors: string[] = [];
  const tokens = tokensIn(tree);
  for (const [path, { token }] of tokens) {
    const value = token.$value;
    const [group, allowed] = entryOf(TARGETS, path) ?? [];
    if (!group || !allowed) {
      errors.push(`"${path}" is in a group with no target rule.`);
      continue;
    }
    if (perMode && !PER_MODE.includes(group)) {
      errors.push(`"${path}" may not change per mode. Move it to base.tokens.json.`);
    }
    const isAlias = typeof value === 'string' && /^\{[^{}]+\}$/.test(value);
    if (!isAlias && !LITERALS.some((literal) => literal.test(path))) {
      errors.push(`"${path}" must be an alias, not a literal value.`);
    }
    const role = path.split('.').find((segment) => statusRoles.includes(segment));
    for (const target of aliasesIn(value)) {
      const used = /^brand\.color\.([^.]+)\./.exec(target)?.[1];
      if (!allowed.some((prefix) => target.startsWith(prefix))) {
        const targets = allowed.map((prefix) => `${prefix}*`).join(' or ');
        errors.push(`"${path}" may not point to "{${target}}". Use ${targets}.`);
      } else if (target.startsWith('color.') && !tokens.has(target)) {
        errors.push(`"${path}" points to "{${target}}", which this file does not define.`);
      } else if (role && used && used !== role && used !== 'neutral') {
        errors.push(`"${path}" must use the "${role}" or "neutral" role, not "{${target}}".`);
      }
    }
  }
  return errors;
}

/**
 * The Tailwind theme key that gives a semantic token its utilities: `font.size.sm` → `--text-sm`,
 * `font.letter-spacing.sm` → `--text-sm--letter-spacing`, `component.button.radius` →
 * `--radius-button`, `component.button.height.lg` → `--height-button-lg`.
 */
export function themeKey(path: string): string | undefined {
  const [, namespace, name] = entryOf(NAMESPACES, path) ?? [];
  if (!namespace || !name) return undefined;
  return namespace.includes('*') ? `--${namespace.replace('*', name)}` : `--${namespace}-${name}`;
}

/** Checks that every token of a theme file reaches a Tailwind utility. */
export const checkUtilities = (tree: TokenTree): string[] =>
  [...tokensIn(tree).keys()]
    .filter((path) => !themeKey(path))
    .map(
      (path) =>
        `"${path}" has no Tailwind utility. Map its group in NAMESPACES (scripts/token-rules.ts).`,
    );

/**
 * Checks that every token of a theme file says when to use it. A color or a shadow says it itself;
 * in a scale, such as `space`, its group may say it for all the steps.
 */
export const checkDescriptions = (tree: TokenTree): string[] =>
  [...tokensIn(tree)].flatMap(([path, { token, group }]) => {
    const says = ({ $description: text }: TokenTree) => typeof text === 'string' && text.trim();
    const isScale = !/^(color|shadow)\./.test(path);
    if (says(token) || (isScale && says(group))) return [];
    const where = isScale ? ", its own or its group's" : '';
    return [`"${path}" needs a $description${where}. Say when to use it.`];
  });

/** A file to compare with another one: its name in the messages and its tokens (`tokensIn`). */
export interface TokenFile {
  name: string;
  tokens: Map<string, TokenNode>;
}

/** Tokens that `a` has and `b` does not. Call it both ways when the files mirror each other. */
export const checkPaths = (a: TokenFile, b: TokenFile): string[] =>
  [...a.tokens.keys()]
    .filter((path) => !b.tokens.has(path))
    .map((path) => `"${path}" exists in ${a.name} but not in ${b.name}.`);

/** Tokens with one `$type` in `a` and another in `b`. With none, they fail in `checkGrammar`. */
export const checkTypes = (a: TokenFile, b: TokenFile): string[] =>
  [...a.tokens].flatMap(([path, { type }]) => {
    const other = b.tokens.get(path)?.type;
    return type && other && type !== other
      ? [`"${path}" has the $type "${type}" in ${a.name} but "${other}" in ${b.name}.`]
      : [];
  });

/**
 * Tokens that say one thing in `a` and another in `b`. With `overrides`, `a` is a theme on top of
 * `b`: it may leave out what it does not change, and what it repeats is the same.
 */
export const checkMetadata = (a: TokenFile, b: TokenFile, overrides = false): string[] =>
  [...a.tokens].flatMap(([path, { token }]) => {
    const other = b.tokens.get(path)?.token;
    if (!other) return [];
    return METADATA.filter((key) => !(overrides && token[key] === undefined))
      .filter((key) => !isDeepStrictEqual(token[key], other[key]))
      .map((key) => `"${path}" does not have the same ${key} in ${a.name} and ${b.name}.`);
  });
