import { globSync, readFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import ts from 'typescript';

/** The comment of an exported component and of its parts, as Markdown. */
export interface ComponentDocs {
  name: string;
  text: string;
  parts: { name: string; text: string }[];
}

const COMPONENTS = join(import.meta.dirname, '../src/components');

/** The sections every component has. The others are free. */
export const SECTIONS = ['When to use', 'When not to use'];

/** The `<name>/<name>.tsx` of every component. */
export const componentFiles = () =>
  globSync('*/*.tsx', { cwd: COMPONENTS })
    .filter((file) => basename(file, '.tsx') === dirname(file))
    .sort()
    .map((file) => join(COMPONENTS, file));

/** `radio-group.tsx` exports `RadioGroup`. */
const exportName = (file: string) =>
  basename(file, '.tsx').replace(/(?:^|-)(\w)/g, (_, letter: string) => letter.toUpperCase());

/** The last `/** *\/` before a node, without the comment marks. */
const commentOf = (node: ts.Node) => {
  const source = node.getSourceFile();
  const comment = ts
    .getLeadingCommentRanges(source.text, node.getFullStart())
    ?.map(({ pos, end }) => source.text.slice(pos, end))
    .findLast((text) => text.startsWith('/**'));
  return (comment ?? '')
    .replace(/^\/\*\*|\*\/$/g, '')
    .replace(/^[ \t]*\* ?/gm, '')
    .trim();
};

const parse = (file: string, source: string) =>
  ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);

/** Reads the comment of the component a file exports, and of each part of a compound one. */
export function componentDocs(file: string, source = readFileSync(file, 'utf8')): ComponentDocs {
  const name = exportName(file);
  for (const statement of parse(file, source).statements) {
    if (!ts.isVariableStatement(statement)) continue;
    const [declaration] = statement.declarationList.declarations;
    if (declaration?.name.getText() !== name) continue;
    const value = declaration.initializer;
    return {
      name,
      text: commentOf(statement),
      parts:
        value && ts.isObjectLiteralExpression(value)
          ? value.properties.map((part) => ({
              name: part.name?.getText() ?? '',
              text: commentOf(part),
            }))
          : [],
    };
  }
  throw new Error(`${file}: does not export "${name}".`);
}

/** Splits a text into its lead (under `''`) and its `##` sections. */
export const sectionsOf = (text: string) =>
  new Map(
    `\n${text}`.split(/\n## /).map((section, index) => {
      if (index === 0) return ['', section.trim()] as const;
      const [title = '', ...body] = section.split('\n');
      return [title.trim(), body.join('\n').trim()] as const;
    }),
  );

/** The names that a text cites in code marks. */
export const mentions = (text: string, names: string[]) =>
  names.filter((name) => new RegExp(`\`${name}\\b`).test(text));

/** What is missing from the text of a component. `names` are all the components. */
export function docsProblems({ name, text, parts }: ComponentDocs, names: string[]): string[] {
  const sections = sectionsOf(text);
  const others = names.filter((other) => other !== name);
  const problems: string[] = [];
  if (!sections.get('')) problems.push('says nothing before its first section');
  for (const title of SECTIONS) {
    if (!sections.get(title)) problems.push(`has no "## ${title}" section`);
  }
  const avoid = sections.get('When not to use');
  if (avoid && mentions(avoid, others).length === 0) {
    problems.push('names no other component in "When not to use"');
  }
  for (const part of parts) {
    if (!part.text) problems.push(`has no comment on "${part.name}" in the exported object`);
  }
  return problems.map((problem) => `${name} ${problem}.`);
}

/**
 * Comments on parts that are not exported. TypeScript leaves them out of the published types, so
 * they belong in the exported object.
 */
export function lostComments(file: string, source = readFileSync(file, 'utf8')): string[] {
  return parse(file, source).statements.flatMap((statement) => {
    const isPart = ts.isVariableStatement(statement) || ts.isFunctionDeclaration(statement);
    const exported = ts.canHaveModifiers(statement)
      ? ts.getModifiers(statement)?.some(({ kind }) => kind === ts.SyntaxKind.ExportKeyword)
      : false;
    const name = ts.isVariableStatement(statement)
      ? statement.declarationList.declarations[0]?.name.getText()
      : ts.isFunctionDeclaration(statement)
        ? statement.name?.text
        : undefined;
    return isPart && !exported && name && /^[A-Z][a-z]/.test(name) && commentOf(statement)
      ? [name]
      : [];
  });
}

/** Turns the names of the other components in code marks into links, outside code samples. */
export const linkComponents = (
  markdown: string,
  names: string[],
  self: string,
  href: (name: string) => string,
) =>
  // A block of code (three marks) counts as one, or its marks would pair with the ones after it.
  markdown.replace(/```[^]*?```|`([^`]+)`/g, (code, content: string | undefined) =>
    content && content !== self && names.includes(content) ? `[${code}](${href(content)})` : code,
  );
