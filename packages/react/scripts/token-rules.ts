/**
 * Alias rules across the token layers (spec 0001). Pure functions, no I/O.
 *
 * `tokens/contract.schema.json` checks the shape of one file. These rules check where each token
 * points, so a wrong alias stops the build in `validate()`, not later in the Paper payload.
 */

export type TokenTree = Record<string, unknown>;

/** Where the tokens of each group may point. A token in a group that is not listed fails. */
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
  'motion.duration': ['primitive.duration.'],
  'motion.easing': ['primitive.easing.'],
};

/** The only tokens above the primitives that may hold a literal value. */
const LITERALS = [/^color\.bg\.overlay$/, /^shadow\./];

/** The only groups that may change between light and dark. */
const PER_MODE = ['color', 'shadow'];

/** The tokens of a file, as `[path, $value]`. */
function tokensIn(tree: TokenTree, prefix: string[] = []): [string, unknown][] {
  return Object.entries(tree).flatMap(([key, child]): [string, unknown][] => {
    if (key.startsWith('$') || typeof child !== 'object' || child === null) return [];
    const node = child as TokenTree;
    const path = [...prefix, key];
    return '$value' in node ? [[path.join('.'), node.$value]] : tokensIn(node, path);
  });
}

/**
 * The roles that carry a meaning: the ones with a `color.status` group. A color named after one
 * uses that role or `neutral`. Read them from the `default` theme, never from the file under check:
 * a theme with overrides only may hold `color.border.negative` and no `color.status` group.
 */
export const statusRolesIn = (tree: TokenTree): string[] => [
  ...new Set(tokensIn(tree).flatMap(([path]) => /^color\.status\.([^.]+)\./.exec(path)?.[1] ?? [])),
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
  const tokens = new Map(tokensIn(tree));
  for (const [path, value] of tokens) {
    const group = Object.keys(TARGETS).find((g) => path.startsWith(`${g}.`));
    const allowed = TARGETS[group ?? ''];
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
