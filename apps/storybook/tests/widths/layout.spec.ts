import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { expect, test, type Page } from '@playwright/test';
import { Box, Container, Flex, Grid } from '@renonreis/triquetra';
import { createElement, type ElementType, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

// The layout components at each side of every width where a value may change. The images of
// tests/visual show only 1024 px. This keeps no image: it measures what the browser computes, with the
// JavaScript and the CSS of the built package.

// One worker for the file, so it loads the package once.
test.describe.configure({ mode: 'default' });

const COMPONENTS: Record<string, ElementType> = { Box, Container, Flex, Grid };

const read = (file: string) =>
  readFileSync(fileURLToPath(import.meta.resolve(`@renonreis/triquetra/${file}`)), 'utf8');
/** The CSS of the package, and a text that stays on one line, cut where its box ends. */
const css = `${read('styles.css')} p { overflow: hidden; white-space: nowrap }`;

/** Opens a page as a server sends it: no JavaScript, and a policy that ignores any `style=""`. */
async function open(page: Page, ...elements: ReactElement[]) {
  await page.route('http://layout.test/**', (route) =>
    route.request().url().endsWith('.css')
      ? route.fulfill({ contentType: 'text/css', body: css })
      : route.fulfill({
          contentType: 'text/html',
          headers: { 'content-security-policy': "default-src 'none'; style-src 'self'" },
          body:
            '<!doctype html><link rel="stylesheet" href="/styles.css">' +
            elements.map((element) => renderToStaticMarkup(element)).join(''),
        }),
  );
  await page.goto('http://layout.test/');
}

const resize = (page: Page, width: number) => page.setViewportSize({ width, height: 600 });

/** Where each of these elements starts, and how wide it is. */
const places = (page: Page, selector: string) =>
  page.locator(selector).evaluateAll((all) =>
    all.map((one) => {
      const { x, width } = one.getBoundingClientRect();
      return [x, width];
    }),
  );

/**
 * What the browser computes for a property of each element, and for the same element with no class and
 * that CSS. Browsers write some values in their own way, such as `flow-start`.
 */
const compute = (page: Page, property: string, values: string[]) =>
  page.locator('body > *').evaluateAll(
    (all, { property, values }) => {
      const valueOf = (one: Element) => getComputedStyle(one).getPropertyValue(property);
      const plain = all.map((one, index) => {
        const { display } = getComputedStyle(one);
        const copy = document.createElement('div');
        copy.style.display = display;
        copy.style.setProperty(property, values[index] ?? '');
        one.after(copy);
        const value = valueOf(copy);
        copy.remove();
        return value;
      });
      return { found: all.map(valueOf), plain };
    },
    { property, values },
  );

const WIDTHS = ['initial', 'sm', 'md', 'lg', 'xl'];
/** The last pixel of each width and the first one of the next, with their place in `WIDTHS`. */
const EDGES = [
  [639, 0],
  [640, 1],
  [767, 1],
  [768, 2],
  [1023, 2],
  [1024, 3],
  [1279, 3],
  [1280, 4],
] as const;

const tokens = JSON.parse(read('tokens.json')) as Record<string, Record<string, { value: string }>>;
/** Every step of the scale: `{ '4': '1rem' }`. */
const SPACE = Object.fromEntries(
  Object.entries(tokens['triquetra/default/light'] ?? {})
    .filter(([path]) => path.startsWith('space.'))
    .map(([path, { value }]) => [path.replace('space.', ''), value]),
);
const ITEMS = {
  start: 'flex-start',
  center: 'center',
  end: 'flex-end',
  baseline: 'baseline',
  stretch: 'stretch',
};
const COLUMNS = {
  '1': 'repeat(1, minmax(0, 1fr))',
  '2': 'repeat(2, minmax(0, 1fr))',
  '3': 'repeat(3, minmax(0, 1fr))',
  '4': 'repeat(4, minmax(0, 1fr))',
  '2fr 1fr': 'minmax(0, 2fr) minmax(0, 1fr)',
  '5fr 4fr': 'minmax(0, 5fr) minmax(0, 4fr)',
};

/** Who takes the prop, the CSS property it sets and the CSS of each value. */
const PROPS: [component: string, prop: string, property: string, values: object][] = [
  ['Flex', 'direction', 'flex-direction', { row: 'row', column: 'column' }],
  ['Flex', 'align', 'align-items', ITEMS],
  [
    'Flex',
    'justify',
    'justify-content',
    { start: 'flex-start', center: 'center', end: 'flex-end', between: 'space-between' },
  ],
  ['Flex', 'wrap', 'flex-wrap', { nowrap: 'nowrap', wrap: 'wrap' }],
  ['Flex', 'gap', 'gap', SPACE],
  ['Grid', 'columns', 'grid-template-columns', COLUMNS],
  ['Grid', 'align', 'align-items', ITEMS],
  ['Grid', 'gap', 'gap', SPACE],
  [
    'Box',
    'span',
    'grid-column',
    { '1': 'span 1 / span 1', '2': 'span 2 / span 2', '3': 'span 3 / span 3', full: '1 / -1' },
  ],
  ['Container', 'py', 'padding-block', SPACE],
  ['Container', 'pt', 'padding-top', SPACE],
  ['Container', 'pb', 'padding-bottom', SPACE],
];

for (const [name, prop, property, values] of PROPS) {
  test(`${name}: ${prop} sets ${property}, with every value at every width`, async ({ page }) => {
    const entries = Object.entries(values as Record<string, string>);
    /** The nth element starts at the nth value and takes the next one at each width. */
    const at = (nth: number, width: number) => entries[(nth + width) % entries.length] ?? [];
    const elements = entries.map((_, nth) =>
      createElement(COMPONENTS[name] ?? '', {
        [prop]: Object.fromEntries(WIDTHS.map((width, index) => [width, at(nth, index)[0]])),
      }),
    );
    await open(page, ...elements);
    for (const [px, width] of EDGES) {
      await resize(page, px);
      const wanted = entries.map((_, nth) => at(nth, width)[1] ?? '');
      const { found, plain } = await compute(page, property, wanted);
      expect(found, `${String(px)} px`).toEqual(plain);
    }
  });
}

for (const [name, display] of [
  ['Flex', 'flex'],
  ['Grid', 'grid'],
  ['Box', 'block'],
  ['Container', 'block'],
] as const) {
  test(`${name}: hideBelow and hideFrom hide it on one side of each width`, async ({ page }) => {
    const screens = WIDTHS.slice(1);
    const element = (prop: string) => (screen: string) =>
      createElement(COMPONENTS[name] ?? '', { [prop]: screen });
    await open(page, ...screens.map(element('hideBelow')), ...screens.map(element('hideFrom')));
    for (const [px, width] of EDGES) {
      await resize(page, px);
      const found = await page
        .locator('body > *')
        .evaluateAll((all) => all.map((one) => getComputedStyle(one).display));
      expect(found, `${String(px)} px`).toEqual([
        ...screens.map((_, index) => (width > index ? display : 'none')),
        ...screens.map((_, index) => (width > index ? 'none' : display)),
      ]);
    }
  });
}

test('Container: pt wins over py from its width up', async ({ page }) => {
  await open(page, createElement(Container, { py: '6', pt: { lg: '12' } }));
  for (const [px, padding] of [
    [390, '24px'],
    [1023, '24px'],
    [1024, '48px 24px'],
  ] as const) {
    await resize(page, px);
    await expect(page.locator('div'), `${String(px)} px`).toHaveCSS('padding-block', padding);
  }
});

/** The place of a page at each width of the screen, and the one of the text inside. */
const PAGES = {
  lg: [
    [390, [0, 390], [20, 350]],
    [767, [0, 767], [20, 727]],
    [768, [0, 768], [32, 704]],
    [1023, [0, 1023], [32, 959]],
    [1024, [0, 1024], [64, 896]],
    [1440, [0, 1440], [64, 1312]],
    [1920, [240, 1440], [304, 1312]],
  ],
  sm: [
    [390, [0, 390], [20, 350]],
    [768, [64, 640], [84, 600]],
    [1440, [400, 640], [420, 600]],
    [1920, [640, 640], [660, 600]],
  ],
} as const;

for (const size of ['lg', 'sm'] as const) {
  test(`Container: ${size} has space at its sides and stops growing`, async ({ page }) => {
    await open(page, createElement(Container, { size }, createElement('p', null, 'Text')));
    for (const [px, ...expected] of PAGES[size]) {
      await resize(page, px);
      expect(await places(page, 'div, p'), `${String(px)} px`).toEqual(expected);
    }
  });
}

const text = (content: string) => createElement('p', { key: 'text' }, content);
const LONG = 'A long text. '.repeat(50);

test('Grid: a long text does not make a column wider, or the page', async ({ page }) => {
  // Inside another element, as in a card. A text that is itself the item never makes it wider.
  const item = createElement(Box, null, text(LONG));
  await open(
    page,
    createElement(Grid, null, item),
    createElement(Grid, { columns: '2' }, item, item),
    createElement(Grid, { columns: '2fr 1fr' }, item, item),
    createElement(Grid, { columns: '5fr 4fr' }, item, item),
  );
  await resize(page, 360);
  expect(await places(page, 'p')).toEqual([
    [0, 360],
    [0, 180],
    [180, 180],
    [0, 240],
    [240, 120],
    [0, 200],
    [200, 160],
  ]);
});

test('Box: grow takes the space the others leave, and a long text does not push them', async ({
  page,
}) => {
  const other = createElement('canvas', { key: 'other', width: 100, height: 40 });
  const row = (content: string) =>
    createElement(Flex, { gap: '4' }, createElement(Box, { grow: true }, text(content)), other);
  await open(page, row('Short'), row(LONG));
  await resize(page, 360);
  expect(await places(page, 'p, canvas')).toEqual([
    [0, 244],
    [260, 100],
    [0, 244],
    [260, 100],
  ]);
});
