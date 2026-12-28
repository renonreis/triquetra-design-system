import type { ReactElement } from 'react';
import * as triquetra from '../../../packages/react/src/index.js';
import { Icon, ICON_PATHS } from '../../../packages/react/src/icons/icons.js';

const isComponent = (value: object) => typeof value === 'function' || '$$typeof' in value;

/** The name each public component has in the code of an app: `Button`, `Card.Root`… */
const names = new Map<unknown, string>();
// `<object>`: without it, TypeScript compares the types of every export, and `pnpm lint` runs out of memory.
const exported = Object.entries<object>(triquetra).filter(([name]) => /^[A-Z]/.test(name));
for (const [name, value] of exported) if (isComponent(value)) names.set(value, name);
for (const [name, value] of exported) {
  if (isComponent(value)) continue;
  for (const [part, component] of Object.entries(value)) {
    // `Field.Input` is `Input`.
    if (!names.has(component)) names.set(component, `${name}.${part}`);
  }
}

const pascal = (name: string) => name.replace(/(?:^|-)(\w)/g, (_, c: string) => c.toUpperCase());

/** Off is the default of these. The stories pass `false` only to show a control in the docs. */
const OFF = ['disabled', 'dot', 'invalid', 'loading', 'multiple', 'readOnly', 'required'];

const isSpy = (value: unknown) => typeof value === 'function' && 'mock' in value;

interface Collection {
  items: Iterable<unknown>;
  options: { groupBy?: unknown };
}

/** The collections of the examples, by the text Storybook writes for each one. */
const collections = new Map<string, Collection>();

const literal = (value: unknown) =>
  typeof value === 'string' ? `'${value}'` : JSON.stringify(value);

const item = (value: unknown) =>
  typeof value === 'object' && value !== null
    ? `{ ${Object.entries(value)
        .map(([key, field]) => `${key}: ${literal(field)}`)
        .join(', ')} }`
    : literal(value);

const collectionCode = ({ items, options }: Collection) =>
  [
    'const collection = createListCollection({',
    '  items: [',
    ...[...items].map((value) => `    ${item(value)},`),
    '  ],',
    ...(options.groupBy ? ['  groupBy: (item) => item.group,'] : []),
    '});',
  ].join('\n');

/**
 * How Storybook writes the code of an example (`parameters.jsx`). By default the parts of a
 * component appear as `React.ForwardRef`, and the build shortens the other names.
 */
export const storyCode = {
  displayName: ({ type, props }: ReactElement<{ name?: string }>) => {
    if (typeof type === 'string') return type;
    // The library keeps its icons to itself. Apps take the same ones from `@remixicon/react`.
    if (type === Icon) return `Ri${pascal(props.name ?? '')}`;
    // `tests/docs` fails on this name, because an app cannot import the component.
    return names.get(type) ?? 'NotExported';
  },
  filterProps: (value: unknown, key: string) => {
    if (key === 'collection') collections.set(String(value), value as Collection);
    if (key === 'name' && typeof value === 'string' && value in ICON_PATHS) return false;
    return value !== undefined && !isSpy(value) && !(value === false && OFF.includes(key));
  },
  functionValue: () => '() => {}',
};

/** Completes the code (`parameters.docs.source.transform`). */
export const completeCode = (code: string) => {
  // An example with state (`type: 'code'`) comes as the whole story. Only its component matters.
  if (code.startsWith('{')) {
    return code
      .replace(/^[\s\S]*?\n {2}render: /, '')
      .replace(/(,\n {2}play: [\s\S]*)?\n\}$/, '')
      .replace(/^ {2}/gm, '');
  }
  for (const [text, collection] of collections) {
    const prop = `collection={${text}}`;
    if (!code.includes(prop)) continue;
    return `${collectionCode(collection)}\n\n${code.replaceAll(prop, 'collection={collection}')}`;
  }
  return code;
};
