import { readFileSync } from 'node:fs';
import { expect, test, type ElementHandle, type Page } from '@playwright/test';

// High contrast (forced colors, such as the contrast themes of Windows): the browser replaces every
// color with a few of its own and drops the shadows. What only a background or a shadow draws is gone,
// and a state that only a color tells looks like the others. No screenshot of tests/visual shows it.

const { entries } = JSON.parse(readFileSync('storybook-static/index.json', 'utf8')) as {
  entries: Record<string, { id: string; title: string; name: string; type: 'story' | 'docs' }>;
};
const stories = Object.values(entries).filter(
  ({ type, title }) => type === 'story' && title.startsWith('Components/'),
);

/** Opens a story in dark mode, where no surface has the color of the page. */
async function open(page: Page, id: string) {
  // With no transition, the styles are the final ones.
  await page.emulateMedia({ forcedColors: 'none', reducedMotion: 'reduce' });
  await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=mode:dark`);
  await page.waitForFunction(
    () =>
      (window as { __STORYBOOK_PREVIEW__?: { currentRender?: { phase?: string } } })
        .__STORYBOOK_PREVIEW__?.currentRender?.phase === 'finished',
    undefined,
    { timeout: 10_000 },
  );
  // A font that arrives between two screenshots would look like a change.
  await page.evaluate(() => document.fonts.ready);
}

/** Finds what a background or a shadow draws. `lost` tells which of it nothing draws any more. */
const findShapes = () => {
  // High contrast keeps the transparency of a color, not the color: also `rgba(255, 255, 255, 0)`.
  const isTransparent = (color: string) => /^rgba\(.*, 0\)$/.test(color);
  const backgroundOf = (element: Element): string => {
    const { backgroundColor } = getComputedStyle(element);
    const parent = element.parentElement;
    return isTransparent(backgroundColor) && parent ? backgroundOf(parent) : backgroundColor;
  };
  const look = (element: Element, pseudo: string) => {
    const style = getComputedStyle(element, pseudo);
    const color = style.backgroundColor;
    const behind = backgroundOf(pseudo ? element : (element.parentElement ?? element));
    return {
      fill: !isTransparent(color) && color !== behind,
      // Tailwind writes the shadows that a class does not set as transparent ones with no size.
      shadow: /[1-9]\d*px/.test(style.boxShadow),
      // An outline has a width even with no style.
      line: /[1-9]/.test(style.borderWidth) || style.outlineStyle !== 'none',
    };
  };
  const shapes = [...document.body.querySelectorAll('*')]
    .filter((element) => element.checkVisibility({ visibilityProperty: true }))
    // What covers the page, such as the backdrop of a Dialog, has no edge to show.
    .filter(
      ({ clientWidth, clientHeight }) => clientWidth < innerWidth || clientHeight < innerHeight,
    )
    .flatMap((element) =>
      ['', '::before', '::after']
        .filter((pseudo) => {
          const { content, display } = getComputedStyle(element, pseudo);
          return !pseudo || (content !== 'none' && display !== 'none');
        })
        .map((pseudo) => ({ element, pseudo })),
    )
    .filter(({ element, pseudo }) => {
      const { fill, shadow } = look(element, pseudo);
      return fill || shadow;
    });
  return {
    lost: () =>
      shapes
        .filter(({ element, pseudo }) => {
          const { fill, line } = look(element, pseudo);
          return !fill && !line;
        })
        .map(({ element, pseudo }) => {
          const part = element.closest('[data-part]')?.getAttribute('data-part');
          return `${element.localName}${pseudo} in ${part ?? 'the root'}`;
        }),
  };
};

for (const title of new Set(stories.map((story) => story.title))) {
  test(`${title} keeps its shapes in high contrast`, async ({ page }) => {
    test.slow();
    for (const { id, name } of stories.filter((story) => story.title === title)) {
      await open(page, id);
      const shapes = await page.evaluateHandle(findShapes);
      await page.emulateMedia({ forcedColors: 'active' });
      expect.soft(await shapes.evaluate(({ lost }) => lost()), name).toEqual([]);
    }
  });
}

// A state can lose its color and still pass above, such as a border that changes only its color. Here
// each one changes in high contrast, and has to look different.
const TAB = '[role="tab"][aria-selected="false"]';
// The browser gives what has the pointer or the focus a color of its own, so neither stays there.
const click = async (page: Page, element: ElementHandle) => {
  await element.dispatchEvent('click');
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
};
const arrowDown = (page: Page) =>
  page.locator('[role="menu"], [role="listbox"]').press('ArrowDown');
const hover = (_page: Page, element: ElementHandle) => element.hover();

for (const [story, selector, change] of [
  ['checkbox--default', '[data-part="control"]', click],
  ['radiogroup--default', '[data-part="item-control"]', click],
  ['switch--default', '[data-part="control"]', click],
  ['tabs--line', TAB, click],
  ['tabs--enclosed', TAB, click],
  ['tabs--vertical', TAB, click],
  ['tabs--vertical-enclosed', TAB, click],
  ['menu--default', '[role="menuitem"]', arrowDown],
  ['select--open', '[role="option"]', arrowDown],
  ['link--default', '#storybook-root a', hover],
  ['link--footer', '#storybook-root a', hover],
] as const) {
  test(`${story} shows its state in high contrast`, async ({ page }) => {
    await open(page, `components-${story}`);
    await page.emulateMedia({ forcedColors: 'active' });
    // Not a locator: after the click, the first tab that is not selected is another one.
    const element = await page.locator(selector).first().elementHandle();
    const before = await element.screenshot();
    await change(page, element);
    expect((await element.screenshot()).equals(before)).toBe(false);
  });
}
