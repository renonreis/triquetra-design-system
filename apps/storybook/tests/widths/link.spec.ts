import { expect, test, type Locator, type Page } from '@playwright/test';
import { Box, Flex, Grid, Link, Text, type LinkProps, type TextProps } from '@renonreis/triquetra';
import { createElement, type ReactNode } from 'react';
import { AESQUINA, open, resize, setTheme, SIZES, THEMES } from './page.ts';

// A `Link` in a text and on its own. An image shows it still, in one place and in one size. In the theme
// of aesquina it has the color of the text, so there only the line tells it apart.

// One worker for the file, so it loads the package once.
test.describe.configure({ mode: 'default' });

const link = (props?: Partial<LinkProps>, children: ReactNode = 'Guide') =>
  createElement(Link, { href: '/guide', ...props } as LinkProps, children);

/** The line under a link, its thickness and its distance from the letters. */
const lineOf = (one: Locator) =>
  one.evaluate((element) => {
    const style = getComputedStyle(element);
    return [style.textDecorationLine, style.textDecorationThickness, style.textUnderlineOffset];
  });

/** Takes the pointer off the links. On Linux it starts in the corner of the page, over the first one. */
const leave = (page: Page) => page.mouse.move(0, 500);

const colorsOf = (all: Locator) =>
  all.evaluateAll((elements) => elements.map((element) => getComputedStyle(element).color));

for (const theme of THEMES) {
  test(`the line gets thicker under the pointer, at every size, in ${theme}`, async ({ page }) => {
    // Left alone, the browser draws a thicker line on a larger text: 2 px at 20 px, as in the hover.
    const text = (size: string) =>
      createElement(Text, { as: 'p', size: size as TextProps['size'] }, link());
    await open(page, ...SIZES.map(text));
    await setTheme(page, theme);
    await leave(page);
    const links = await page.getByRole('link').all();
    expect(links).toHaveLength(SIZES.length);
    for (const [index, one] of links.entries()) {
      expect(await lineOf(one), SIZES[index]).toEqual(['underline', '1px', '2px']);
      await one.hover();
      expect(await lineOf(one), SIZES[index]).toEqual(['underline', '2px', '2px']);
    }
  });

  test(`with underline="hover" the line comes with the pointer, in ${theme}`, async ({ page }) => {
    await open(page, link({ underline: 'hover' }));
    await setTheme(page, theme);
    await leave(page);
    const one = page.getByRole('link');
    expect(await lineOf(one)).toContain('none');
    await one.hover();
    expect(await lineOf(one)).toContain('underline');
  });

  // WCAG 2.5.8 asks for 24 px, except in a sentence.
  test(`on its own, a link is 24 px tall and as wide as its text, in ${theme}`, async ({
    page,
  }) => {
    const tall = createElement('canvas', { width: 40, height: 80 });
    await open(
      page,
      createElement(
        Text,
        // The smallest size.
        { as: 'div', size: 'xs' },
        createElement('p', null, link({ underline: 'hover' })),
        createElement(Flex, null, link(), tall),
        createElement(Flex, { align: 'center' }, link(), tall),
        createElement(Flex, { direction: 'column' }, link(), link({ underline: 'hover' })),
        createElement(Grid, { columns: '2' }, link(), tall),
      ),
    );
    await setTheme(page, theme);
    const boxes = await page.getByRole('link').evaluateAll((all) =>
      all.map((one) => {
        const range = document.createRange();
        range.selectNodeContents(one);
        const text = range.getBoundingClientRect();
        const box = one.getBoundingClientRect();
        return {
          height: box.height,
          // The space that is left at each side of the text, and between its middle and the one of the box.
          beside: Math.round(box.width - text.width),
          off: Math.round(box.top + box.height / 2 - (text.top + text.height / 2)),
        };
      }),
    );
    expect(boxes).toEqual(Array.from({ length: 6 }, () => ({ height: 24, beside: 0, off: 0 })));
  });

  test(`inside a sentence, a link moves nothing, in ${theme}`, async ({ page }) => {
    const words = 'how to plan a project with the people who work on it '.repeat(4);
    const sentence = (part: ReactNode) =>
      createElement(Text, { as: 'p', size: 'xs' }, 'Read ', part, ' first.');
    await open(page, sentence(words), sentence(link({}, words)));
    await setTheme(page, theme);
    await resize(page, 320);
    const [plain, linked] = await page
      .locator('p')
      .evaluateAll((all) => all.map((one) => one.getBoundingClientRect().height));
    expect(linked).toBe(plain);
    // It starts on the line of the text before it, and goes on to the next ones.
    const lines = await page.getByRole('link').evaluate((one) => one.getClientRects().length);
    expect(lines).toBeGreaterThan(2);
  });

  test(`the color of a link, in ${theme}`, async ({ page }) => {
    // With no transition, the colors are the final ones.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(
      page,
      createElement(Text, { tone: 'default' }, 'Text'),
      createElement(Text, { tone: 'muted' }, 'Text'),
      link(),
      link({ tone: 'muted' }),
    );
    for (const mode of ['light', 'dark']) {
      await setTheme(page, theme, mode);
      await leave(page);
      const [text, muted] = await colorsOf(page.locator('span'));
      const [color, supporting] = await colorsOf(page.locator('a'));
      expect(muted, mode).not.toBe(text);
      expect(supporting, mode).toBe(muted);
      // The maintainer chose the color of the text for the links of aesquina.
      if (theme === AESQUINA) expect(color, mode).toBe(text);
      else expect([text, muted], mode).not.toContain(color);
      await page.locator('a').last().hover();
      expect((await colorsOf(page.locator('a')))[1], mode).toBe(text);
    }
  });
}

test('a Text around a long link cuts it, and it never makes the page wider', async ({ page }) => {
  const long = 'A long link. '.repeat(50);
  const cut = createElement(Text, { key: 'cut', asChild: true, truncate: true }, link({}, long));
  const other = createElement('canvas', { key: 'other', width: 100, height: 40 });
  await open(
    page,
    cut,
    createElement(Flex, { gap: '4' }, createElement(Box, { grow: true }, cut), other),
    createElement(Flex, { gap: '4' }, cut, other),
    createElement(Flex, { direction: 'column' }, cut),
  );
  await resize(page, 320);
  const found = await page
    .getByRole('link')
    .evaluateAll((all) =>
      all.map((one) => ({ width: one.clientWidth, isCut: one.scrollWidth > one.clientWidth })),
    );
  expect(found).toEqual([320, 204, 204, 320].map((width) => ({ width, isCut: true })));
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

/** The words outside the link that its ring touches. */
const touched = (one: Locator) =>
  one.evaluate((element) => {
    const { outlineWidth, outlineOffset } = getComputedStyle(element);
    const reach = Number.parseFloat(outlineWidth) + Number.parseFloat(outlineOffset);
    const boxes = [...element.getClientRects()];
    const words: string[] = [];
    const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (texts.nextNode()) {
      const text = texts.currentNode as Text;
      if (element.contains(text)) continue;
      for (const { 0: word, index } of text.data.matchAll(/\S+/g)) {
        const range = document.createRange();
        range.setStart(text, index);
        range.setEnd(text, index + word.length);
        const isTouched = [...range.getClientRects()].some((rect) =>
          boxes.some(
            (box) =>
              rect.right > box.left - reach &&
              rect.left < box.right + reach &&
              rect.bottom > box.top - reach &&
              rect.top < box.bottom + reach,
          ),
        );
        if (isTouched) words.push(word);
      }
    }
    return words;
  });

/** Opens the story, with the font of the brand: the space between two words is the one of the font. */
async function openStory(page: Page, theme: string) {
  const [brand = '', name = ''] = theme.split('/');
  await page.goto(
    `/iframe.html?id=components-link--default&viewMode=story&globals=brand:${brand};theme:${name}`,
  );
  await expect(page.locator('html')).toHaveAttribute('data-theme', name);
  await expect(page.getByRole('link').first()).toBeVisible();
  const font = theme === AESQUINA ? 'Archivo' : 'Geist';
  const files = await page.evaluate(
    async (family) => (await document.fonts.load(`1em ${family}`)).length,
    font,
  );
  expect(files, `the page has no font called ${font}`).toBeGreaterThan(0);
}

for (const theme of THEMES) {
  test(`the ring of the keyboard touches no other word, in ${theme}`, async ({ page }) => {
    await openStory(page, theme);
    await resize(page, 320);
    const one = page.getByRole('link').first();
    await page.keyboard.press('Tab');
    await expect(one).toBeFocused();
    await expect(one).toHaveCSS('outline-style', 'solid');
    await expect(one).toHaveCSS('outline-width', '2px');
    // Further in, or with round corners, it would cover the letters of the link.
    await expect(one).toHaveCSS('outline-offset', '0px');
    await expect(one).toHaveCSS('border-radius', '0px');

    for (const size of ['xs', 'sm', 'md']) {
      await one.evaluate((element, size) => {
        element.parentElement?.style.setProperty('font-size', `var(--tq-font-size-${size})`);
      }, size);
      for (const [text, lines] of [
        ['guide', 1],
        ['how to plan a project with all the people who are going to work on it', 2],
      ] as const) {
        await one.evaluate((element, text) => (element.textContent = text), text);
        const found = await one.evaluate((element) => element.getClientRects().length);
        expect(found, `${size}, "${text}"`).toBeGreaterThanOrEqual(lines);
        expect(await touched(one), `${size}, "${text}"`).toEqual([]);
      }
    }
  });
}
