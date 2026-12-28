import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { compile } from 'tailwindcss';
import colors from 'tailwindcss/colors';
import ts from 'typescript';
import primitives from '../tokens/primitives/color.tokens.json' with { type: 'json' };
import base from '../tokens/themes/default/base.tokens.json' with { type: 'json' };

/** A class written in the source of a component, and where. */
export interface UsedClass {
  name: string;
  line: number;
}

/** `group`, `peer` and their named forms only mark an element for other classes: they have no CSS. */
const MARKER = /^(group|peer)(\/[\w-]+)?$/;

const palettes = new Set([
  ...Object.keys(primitives.primitive.color),
  ...Object.entries(colors).flatMap(([name, value]) => (typeof value === 'object' ? [name] : [])),
]);
const PALETTE_COLOR = new RegExp(`-(${[...palettes].join('|')})-\\d+(/|$)`);

/** Utilities that take any number, even with the default theme off. */
const LOOSE_NUMBER = /^[!-]*(duration|delay|z|outline)-\d/;

const shaped = Object.keys(base.component).filter((name) => !name.startsWith('$'));
/**
 * A corner or a height with the whole name of a component, such as `rounded-button`,
 * `rounded-t-button` or `h-button-lg`. So `rounded-button-group` is not the shape of `button`, nor
 * `cursor-progress` the one of `progress`.
 */
const COMPONENT_SHAPE = new RegExp(
  `^!?(?:rounded-(?:[a-z]{1,2}-)?|h-)(${shaped.join('|')})(?:-(?:sm|md|lg))?!?$`,
);

/** Splits `data-[state=open]:p-1` into variants and utility, leaving `:` inside brackets alone. */
const splitClass = (name: string) => {
  const parts = name.match(/(?:\[[^\]]*\]|\([^)]*\)|[^:])+/g) ?? [name];
  return { variants: parts.slice(0, -1), utility: parts.at(-1) ?? name };
};

const theme = readFileSync(join(import.meta.dirname, '../src/styles/generated/theme.css'), 'utf8');
const tailwind = await compile(`${theme}@tailwind utilities;`);
let css = tailwind.build([]);
const known = new Map<string, boolean>();

/** Tailwind answers with the CSS of every class so far, so a class without CSS changes nothing. */
const generatesCss = (name: string) => {
  const cached = known.get(name);
  if (cached !== undefined) return cached;
  const next = tailwind.build([name]);
  const generates = next !== css;
  css = next;
  known.set(name, generates);
  return generates;
};

/** What is wrong with a class of a component (the name of its folder), or `undefined`. */
export function classProblem(name: string, component?: string): string | undefined {
  if (MARKER.test(name)) return undefined;
  const { variants, utility } = splitClass(name);
  // Brackets in a variant select a state (`data-[state=open]:`), except in a breakpoint.
  if (/[[(]/.test(utility) || variants.some((variant) => /^(min|max)-\[/.test(variant))) {
    return `"${name}" is an arbitrary value. Use the utility of a token, such as "p-3".`;
  }
  if (LOOSE_NUMBER.test(utility)) {
    return `"${name}" is a number no token controls. Use "duration-fast", "z-overlay" or "focus-ring".`;
  }
  if (PALETTE_COLOR.test(utility)) {
    return `"${name}" is a palette color. Use a semantic one, such as "bg-bg-surface".`;
  }
  // In the default theme it looks right, because both tokens have the same value.
  const owner = COMPONENT_SHAPE.exec(utility)?.[1];
  if (owner && owner !== component) {
    return `"${name}" is the shape of "${owner}" only. Use a shared one, such as "rounded-control" or "h-10".`;
  }
  if (!generatesCss(name)) {
    return `"${name}" generates no CSS. Check its name: the tokens are in src/styles/generated/theme.css.`;
  }
  return undefined;
}

/**
 * The classes in a source file: every string of a `*.variants.ts`, except the variant names in
 * `defaultVariants` and in the conditions of `compoundVariants`; in the other files, the strings
 * of each `className`.
 */
export function usedClasses(file: string, source: string): UsedClass[] {
  const root = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);
  const found: UsedClass[] = [];

  const collect = (node: ts.Node): void => {
    if (ts.isImportDeclaration(node) || ts.isTypeNode(node)) return;
    // `useCardStyles('Header')` names a part, not a class.
    if (ts.isCallExpression(node) && /^use[A-Z]/.test(node.expression.getText(root))) return;
    if (ts.isPropertyAssignment(node)) {
      const key = node.name.getText(root);
      if (key === 'defaultVariants') return;
      if (key === 'compoundVariants') {
        collectClassKeys(node.initializer);
        return;
      }
      // Only the value: a quoted key is a name.
      collect(node.initializer);
      return;
    }
    if (ts.isStringLiteralLike(node) || ts.isTemplateLiteralToken(node)) {
      const start = node.getStart(root);
      for (const { 0: name, index } of node.text.matchAll(/\S+/g)) {
        found.push({ name, line: root.getLineAndCharacterOfPosition(start + index).line + 1 });
      }
      return;
    }
    ts.forEachChild(node, collect);
  };

  const collectClassKeys = (node: ts.Node): void => {
    if (ts.isPropertyAssignment(node)) {
      if (/^(class|className)$/.test(node.name.getText(root))) collect(node.initializer);
      return;
    }
    ts.forEachChild(node, collectClassKeys);
  };

  const collectClassNames = (node: ts.Node): void => {
    if (ts.isJsxAttribute(node) && node.name.getText(root) === 'className' && node.initializer) {
      collect(node.initializer);
      return;
    }
    ts.forEachChild(node, collectClassNames);
  };

  if (file.endsWith('.variants.ts')) collect(root);
  else collectClassNames(root);
  return found;
}
