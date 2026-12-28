import { existsSync, globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import ts from 'typescript';
import {
  componentDocs,
  componentFiles,
  docsProblems,
  mentions,
  sectionsOf,
  type ComponentDocs,
} from './component-docs.ts';

/** What a component has, counted in its own files. */
export interface ComponentStatus {
  name: string;
  /** Tests without axe, and tests with it. One that repeats for several cases counts once. */
  behavior: number;
  axe: number;
  stories: number;
  /** Stories with the tag `visual`: tests/visual keeps an image of each, in light and dark. */
  images: number;
  /** What it lacks to be ready. */
  missing: string[];
}

/** The text of its files, and the "Why a component" section of every spec. */
interface Sources {
  tests: string;
  stories: string;
  reasons: string[];
}

const SPECS = join(import.meta.dirname, '../../../docs/specs');

/** The components from before "When to add a component" (AGENTS.md). A new one never enters here. */
const FIRST = [
  'Alert',
  'Badge',
  'Button',
  'Card',
  'Checkbox',
  'Dialog',
  'Field',
  'Input',
  'Menu',
  'Popover',
  'RadioGroup',
  'Select',
  'Switch',
  'Tabs',
  'Textarea',
  'Tooltip',
];

const parse = (source: string) =>
  ts.createSourceFile('source.tsx', source, ts.ScriptTarget.Latest, true);

const nodesIn = (node: ts.Node): ts.Node[] => {
  const nodes = [node];
  ts.forEachChild(node, (child) => {
    nodes.push(...nodesIn(child));
  });
  return nodes;
};

/** `it('…', () => …)` and `it.each([…])('…', () => …)`, but not `it.skip` or `it.todo`. */
const testsIn = (source: string) =>
  nodesIn(parse(source))
    .filter(ts.isCallExpression)
    .filter((call) => call.arguments.length > 1)
    .filter((call) => /^(it|test)(\.each\b|$)/.test(call.expression.getText()))
    .map((call) => call.getText());

/** A property written directly in the object of a `const`, such as the `tags` of a story. */
const propertyOf = (declaration: ts.VariableDeclaration | undefined, name: string) => {
  const value = declaration?.initializer;
  const object = value && ts.isSatisfiesExpression(value) ? value.expression : value;
  if (!object || !ts.isObjectLiteralExpression(object)) return '';
  return object.properties.find((one) => one.name?.getText() === name)?.getText() ?? '';
};

/** The tags of each story, as text: the ones of the meta and then its own. */
const storiesIn = (source: string) => {
  const statements = parse(source).statements.filter(ts.isVariableStatement);
  const declarationOf = (statement: ts.VariableStatement) =>
    statement.declarationList.declarations[0];
  const meta = statements
    .map(declarationOf)
    .find((declaration) => declaration?.name.getText() === 'meta');
  return statements
    .filter(({ modifiers }) => modifiers?.some(({ kind }) => kind === ts.SyntaxKind.ExportKeyword))
    .map((story) => propertyOf(meta, 'tags') + propertyOf(declarationOf(story), 'tags'));
};

/** Whether a story has its own rules of axe, or none (`a11y`), or never runs as a test (`!test`). */
const avoidsAxe = (source: string, tags: string[]) =>
  tags.some((one) => one.includes("'!test'")) ||
  nodesIn(parse(source)).some(
    (node) => ts.isPropertyAssignment(node) && node.name.getText() === 'a11y',
  );

/**
 * Whether a "Why a component" is about this one and answers the four questions of AGENTS.md. An
 * answer may cite other components, so the name counts only before them.
 */
const explains = (reason: string, name: string) =>
  mentions(reason.split(/^1\. /m)[0] ?? '', [name]).length > 0 &&
  ['1', '2', '3', '4'].every((question) => new RegExp(`^${question}\\. \\S`, 'm').test(reason));

/** Counts what a component has. `names` are all the components. */
export function componentStatus(
  docs: ComponentDocs,
  names: string[],
  { tests, stories, reasons }: Sources,
): ComponentStatus {
  const all = testsIn(tests);
  const axe = all.filter((test) => test.includes('axe(')).length;
  const tags = storiesIn(stories);
  const counts = {
    behavior: all.length - axe,
    axe,
    stories: tags.length,
    images: tags.filter((one) => one.includes("'visual'") && !one.includes("'!visual'")).length,
  };
  const lacks = {
    'behavior tests': counts.behavior === 0,
    'axe tests': counts.axe === 0,
    stories: counts.stories === 0,
    images: counts.images === 0,
    'the default axe rules in every story': avoidsAxe(stories, tags),
    'when to use it': docsProblems(docs, names).length > 0,
    'why it is a component':
      !FIRST.includes(docs.name) && !reasons.some((reason) => explains(reason, docs.name)),
  };
  return {
    name: docs.name,
    ...counts,
    missing: Object.entries(lacks).flatMap(([lack, isMissing]) => (isMissing ? [lack] : [])),
  };
}

/** The file with the tests of a component, or with its stories, next to its own. */
export const siblingOf = (file: string, kind: 'test' | 'stories') =>
  file.replace(/\.tsx$/, `.${kind}.tsx`);

/** The status of every component, in the order of `componentFiles()`. */
export function everyStatus(): ComponentStatus[] {
  const read = (file: string) => (existsSync(file) ? readFileSync(file, 'utf8') : '');
  const components = componentFiles().map((file) => ({ file, docs: componentDocs(file) }));
  const names = components.map(({ docs }) => docs.name);
  const reasons = globSync('*/index.md', { cwd: SPECS }).map(
    (spec) => sectionsOf(read(join(SPECS, spec))).get('Why a component') ?? '',
  );
  return components.map(({ file, docs }) =>
    componentStatus(docs, names, {
      tests: read(siblingOf(file, 'test')),
      stories: read(siblingOf(file, 'stories')),
      reasons,
    }),
  );
}
