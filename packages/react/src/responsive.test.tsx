import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createElement, type ElementType, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Box } from './components/box/index.js';
import * as box from './components/box/box.variants.js';
import { Container } from './components/container/index.js';
import * as container from './components/container/container.variants.js';
import { Flex } from './components/flex/index.js';
import * as flex from './components/flex/flex.variants.js';
import { Grid } from './components/grid/index.js';
import * as grid from './components/grid/grid.variants.js';
import { Heading } from './components/heading/index.js';
import { Text } from './components/text/index.js';
import * as text from './components/text/text.variants.js';
import { widths } from './responsive.js';
import tokens from './styles/generated/tokens.json' with { type: 'json' };

/** The names of the tokens of a scale: `stepsOf('space')` gives `['0', '1', …]`. */
const stepsOf = (group: string) =>
  Object.keys(tokens['triquetra/default/light'])
    .filter((path) => path.startsWith(`${group}.`))
    .map((path) => path.slice(group.length + 1));
const SPACE = stepsOf('space');
const SIZES = stepsOf('font.size');

/** `gap` and `4` give `gap-4`. */
const named = (utility: string, values: string[]) =>
  Object.fromEntries(values.map((value) => [value, `${utility}-${value}`]));

/** A class at each width: `gap-4`, `sm:gap-4`, `md:gap-4`… */
const atEachWidth = (name: string) =>
  widths.map((width) => (width === 'initial' ? name : `${width}:${name}`));

/** Every prop with a value per width: who takes it, its table and the class each value has to give. */
const PROPS: [prop: string, component: ElementType, table: object, classes: object][] = [
  ['direction', Flex, flex.direction, { row: 'flex-row', column: 'flex-col' }],
  ['align', Flex, flex.align, named('items', ['start', 'center', 'end', 'baseline', 'stretch'])],
  ['justify', Flex, flex.justify, named('justify', ['start', 'center', 'end', 'between'])],
  ['wrap', Flex, flex.wrap, named('flex', ['wrap', 'nowrap'])],
  ['gap', Flex, flex.gap, named('gap', SPACE)],
  ['align', Grid, flex.align, named('items', ['start', 'center', 'end', 'baseline', 'stretch'])],
  ['gap', Grid, flex.gap, named('gap', SPACE)],
  [
    'columns',
    Grid,
    grid.columns,
    {
      ...named('grid-cols', ['1', '2', '3', '4']),
      '2fr 1fr': 'grid-cols-2-1',
      '5fr 4fr': 'grid-cols-5-4',
    },
  ],
  ['span', Box, box.span, named('col-span', ['1', '2', '3', 'full'])],
  ['pt', Container, container.pt, named('pt', SPACE)],
  ['pb', Container, container.pb, named('pb', SPACE)],
  ['size', Text, text.size, named('text', SIZES)],
  ['size', Heading, text.size, named('text', SIZES)],
];

/** An element with classes and nothing else, whatever its tag. */
const ONLY_CLASSES = /^<(\w+) class="[^"]+"><\/\1>$/;

// A wrong class in a table passes the tests of the classes, because it exists too: `md:gap-5` where
// `md:gap-6` should be. So each table has to be what its rule gives.
describe('tables of the values per width', () => {
  it.each(PROPS)(
    '%s has the class of each value at each width',
    (_prop, _component, table, classes) => {
      expect(table).toEqual(
        Object.fromEntries(
          Object.entries(classes).map(([value, name]) => [value, atEachWidth(String(name))]),
        ),
      );
    },
  );

  it('the line of a Text has the class of each width', () => {
    expect(text.line).toEqual(atEachWidth('leading-normal'));
  });

  it('hideBelow and hideFrom have the class of each width', () => {
    const [, ...screens] = widths;
    const { hideBelow, hideFrom } = box.boxVariants.variants;
    const hidden = (prefix: string) =>
      Object.fromEntries(screens.map((width) => [width, `${prefix}${width}:hidden`]));
    expect({ hideBelow, hideFrom }).toEqual({ hideBelow: hidden('max-'), hideFrom: hidden('') });
  });

  it('the widths are the breakpoints of the theme, from the narrowest up', () => {
    const theme = readFileSync(join(import.meta.dirname, 'styles/generated/theme.css'), 'utf8');
    const breakpoints = [...theme.matchAll(/--breakpoint-(\w+): (\d+)rem;/g)]
      .sort(([, , a], [, , b]) => Number(a) - Number(b))
      .map(([, name]) => name);
    // `Container` stops growing before `2xl`, so nothing changes there.
    expect(breakpoints).toEqual([...widths.slice(1), '2xl']);
  });
});

// With `style-src 'self'` in the Content-Security-Policy, the browser ignores a `style` that comes in
// the HTML of the server, and the layout would be gone.
describe('HTML of the server', () => {
  it.each(PROPS)('no value of %s becomes a style', (prop, component, table) => {
    for (const value of Object.keys(table)) {
      const perWidth = Object.fromEntries(widths.map((width) => [width, value]));
      for (const given of [value, perWidth]) {
        const html = renderToStaticMarkup(createElement(component, { [prop]: given }));
        expect(html).toMatch(ONLY_CLASSES);
      }
    }
  });

  it.each<[string, ReactElement]>([
    ['Box', <Box key="box" grow hideBelow="sm" hideFrom="xl" />],
    ['a small Container', <Container key="container" size="sm" py="6" />],
    ['Text', <Text key="text" as="p" weight="bold" tone="muted" truncate />],
    ['Heading', <Heading key="heading" as="h1" truncate />],
  ])('no other prop of %s becomes a style', (_name, element) => {
    expect(renderToStaticMarkup(element)).toMatch(ONLY_CLASSES);
  });

  // It is what a template with no type checking passes for data that is missing.
  it.each(PROPS)('%s takes null as no value', (prop, component) => {
    const html = (value?: unknown) =>
      renderToStaticMarkup(createElement(component, { [prop]: value }));
    expect(html(null)).toBe(html());
    expect(html({ initial: null, lg: null })).toBe(html());
  });
});
