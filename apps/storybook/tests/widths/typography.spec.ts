import { expect, test, type Page } from '@playwright/test';
import { Box, Flex, Heading, Text, type TextProps } from '@renonreis/triquetra';
import { createElement } from 'react';
import { EDGES, open, resize, tokens, WIDTHS } from './page.ts';

// `Text` and `Heading` at each side of every width where the size may change. A size comes with the
// height of its line and the space between its letters, so each check reads the three. In the default
// theme that space is zero, and a mistake in it shows in no image. The theme of aesquina changes the
// three.

// One worker for the file, so it loads the package once.
test.describe.configure({ mode: 'default' });

/** The names of the sizes: `xs`, `sm`… */
const SIZES = Object.keys(tokens['triquetra/default/light'] ?? {}).flatMap(
  (path) => /^font\.size\.(.+)$/.exec(path)?.[1] ?? [],
);

/** The size, the height of the line and the space between the letters, in px. */
type Look = [size: number, line: number, letters: number];

const round = (px: number) => Number(px.toFixed(3));

const valueOf = (theme: string, path: string) =>
  Number.parseFloat(String(tokens[`${theme}/light`]?.[path]?.value));

/** What a size gives in a theme. A title has a tight line, and a text the normal one. */
function lookOf(theme: string, size: string, line: 'tight' | 'normal'): Look {
  const px = valueOf(theme, `font.size.${size}`) * 16;
  return [
    round(px),
    round(px * valueOf(theme, `font.line-height.${line}`)),
    round(valueOf(theme, `font.letter-spacing.${size}`) * 16),
  ];
}

/** What the browser computes for each of these elements. */
const looks = async (page: Page, selector: string): Promise<Look[]> => {
  const found = await page.locator(selector).evaluateAll((all) =>
    all.map((one) => {
      const { fontSize, lineHeight, letterSpacing } = getComputedStyle(one);
      return [fontSize, lineHeight, letterSpacing] as const;
    }),
  );
  // For no space between the letters, the browser says `normal`.
  const px = (value: string) => (value === 'normal' ? 0 : round(Number.parseFloat(value)));
  return found.map(([size, line, letters]) => [px(size), px(line), px(letters)]);
};

/** Sets the brand and the theme on `<html>`, as an app does. */
const setTheme = (page: Page, theme: string) => {
  const [brand, name] = theme.split('/');
  return page.evaluate((axes) => Object.assign(document.documentElement.dataset, axes), {
    brand,
    theme: name,
  });
};

const AESQUINA = 'aesquina/aesquina';
const THEMES = ['triquetra/default', AESQUINA];

// No image shows this theme, and the other tests compare it with its own tokens.
test('aesquina has bolder titles, closer lines and, in large sizes, closer letters', () => {
  expect(valueOf(AESQUINA, 'font.weight.semibold')).toBe(700);
  expect(valueOf(AESQUINA, 'font.line-height.normal')).toBe(1.375);
  const letters = SIZES.map((size) => lookOf(AESQUINA, size, 'tight')[2]);
  expect(letters).toEqual([0, 0, 0, 0, 0, -0.2, -0.45, -0.88]);
});

for (const theme of THEMES) {
  for (const [name, component, line] of [
    ['Text', Text, 'normal'],
    ['Heading', Heading, 'tight'],
  ] as const) {
    test(`${name}: every size at every width, in ${theme}`, async ({ page }) => {
      /** The nth element starts at the nth size and takes the next one at each width. */
      const at = (nth: number, width: number) => SIZES[(nth + width) % SIZES.length] ?? '';
      const elements = SIZES.map((_, nth) =>
        createElement(component as typeof Text, {
          size: Object.fromEntries(WIDTHS.map((width, index) => [width, at(nth, index)])),
        }),
      );
      await open(page, ...elements);
      await setTheme(page, theme);
      for (const [px, width] of EDGES) {
        await resize(page, px);
        expect(await looks(page, 'body > *'), `${String(px)} px`).toEqual(
          SIZES.map((_, nth) => lookOf(theme, at(nth, width), line)),
        );
      }
    });
  }

  test(`a Text keeps what it does not get, in ${theme}`, async ({ page }) => {
    const title = lookOf(theme, '4xl', 'tight');
    const small = lookOf(theme, 'sm', 'normal');
    await open(
      page,
      createElement(
        Heading,
        { as: 'h1', size: '4xl' },
        createElement(Text, null, 'No size'),
        createElement(Text, { size: 'sm' }, 'A size'),
        createElement(Text, { size: { lg: 'sm' } }, 'A size on wide screens'),
      ),
      createElement(Heading, { as: 'h2', size: { lg: '3xl' } }, 'A size on wide screens'),
      createElement('p', null, 'Not ours'),
    );
    await setTheme(page, theme);
    for (const [px, ofText, ofHeading] of [
      [1023, title, 'xl'],
      [1024, small, '3xl'],
    ] as const) {
      await resize(page, px);
      expect(await looks(page, 'h1, h1 *, h2, p'), `${String(px)} px`).toEqual([
        title,
        title,
        small,
        ofText,
        lookOf(theme, ofHeading, 'tight'),
        // The page gives every text the line of the theme.
        lookOf(theme, 'md', 'normal'),
      ]);
    }
  });
}

for (const theme of THEMES) {
  test(`the weight of a title and of a text, in ${theme}`, async ({ page }) => {
    const text = (weight?: TextProps['weight']) => createElement(Text, { weight }, 'A text');
    await open(
      page,
      createElement(Heading, { as: 'h1' }, text(), text('regular')),
      text(),
      text('medium'),
      text('bold'),
    );
    await setTheme(page, theme);
    const weights = page.locator('h1, span');
    expect(
      await weights.evaluateAll((all) =>
        all.map((one) => Number(getComputedStyle(one).fontWeight)),
      ),
    ).toEqual(
      ['semibold', 'semibold', 'regular', 'regular', 'medium', 'bold'].map((weight) =>
        valueOf(theme, `font.weight.${weight}`),
      ),
    );
  });
}

test('truncate keeps one line, and never makes the page wider', async ({ page }) => {
  const long = 'A long text. '.repeat(50);
  const cut = createElement(Text, { key: 'cut', truncate: true }, long);
  const other = createElement('canvas', { key: 'other', width: 100, height: 40 });
  await open(
    page,
    createElement(Text, { truncate: true, as: 'p' }, long),
    createElement(Heading, { as: 'h1', truncate: true }, long),
    createElement(Flex, { gap: '4' }, createElement(Box, { grow: true }, cut), other),
    createElement(Flex, { gap: '4' }, cut, other),
    createElement(Flex, { direction: 'column' }, cut),
  );
  await resize(page, 320);
  const found = await page.locator('p, h1, span').evaluateAll((all) =>
    all.map((one) => {
      const text = document.createRange();
      text.selectNodeContents(one);
      return {
        width: one.clientWidth,
        // The browser splits a text where it cuts it, so one line may have two boxes.
        lines: new Set([...text.getClientRects()].map(({ top }) => top)).size,
        isCut: one.scrollWidth > one.clientWidth,
      };
    }),
  );
  expect(found).toEqual(
    [320, 320, 204, 204, 320].map((width) => ({ width, lines: 1, isCut: true })),
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});
