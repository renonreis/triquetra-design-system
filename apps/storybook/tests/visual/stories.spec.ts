import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

interface IndexEntry {
  id: string;
  title: string;
  name: string;
  type: 'story' | 'docs';
  tags?: string[];
}

const index = JSON.parse(readFileSync('storybook-static/index.json', 'utf8')) as {
  entries: Record<string, IndexEntry>;
};

const stories = Object.values(index.entries).filter((entry) => entry.type === 'story');
const tagged = (tag: string) => stories.filter(({ tags }) => tags?.includes(tag));

/**
 * What each image shows. The default brand has one of every story with the tag `visual`, in both
 * modes. Another brand has only the stories with `visual-brand`. Together they read every token it
 * changes that some story of a component reads. The modes are the ones someone designed: `aesquina`
 * was made for the dark one.
 */
const looks = [
  { tag: 'visual', brand: 'triquetra', theme: 'default', mode: 'light', font: 'Geist' },
  { tag: 'visual', brand: 'triquetra', theme: 'default', mode: 'dark', font: 'Geist' },
  { tag: 'visual-brand', brand: 'aesquina', theme: 'aesquina', mode: 'dark', font: 'Archivo' },
];

for (const { tag, brand, theme, mode, font } of looks) {
  const names = brand === 'triquetra' ? [mode] : [brand, mode];
  for (const story of tagged(tag)) {
    test(`${story.title} › ${story.name} (${names.join(', ')})`, async ({ page }) => {
      const globals = `brand:${brand};theme:${theme};mode:${mode}`;
      await page.goto(`/iframe.html?id=${story.id}&viewMode=story&globals=${globals}`);
      await page.locator('#storybook-root > *').first().waitFor();
      // Wait for the story to finish, including its play function, so interactions never race
      // the screenshot. Fail fast (instead of hanging) if Storybook reports another state.
      await page.waitForFunction(
        () =>
          (window as { __STORYBOOK_PREVIEW__?: { currentRender?: { phase?: string } } })
            .__STORYBOOK_PREVIEW__?.currentRender?.phase === 'finished',
        undefined,
        { timeout: 10_000 },
      );
      // Storybook ignores a global it does not know, and the image would show the default brand.
      const html = page.locator('html');
      await expect(html).toHaveAttribute('data-brand', brand);
      await expect(html).toHaveAttribute('data-theme', theme);
      await expect(html).toHaveAttribute('data-mode', mode);
      // `fonts.ready` alone also resolves when the file of the font fails, and the image would show
      // the font of the system. `load` rejects then, and gives an empty list for an unknown font.
      const loaded = await page.evaluate(
        async (font) => (await document.fonts.load(`1em ${font}`)).length,
        font,
      );
      expect(loaded, `the page has no font called ${font}`).toBeGreaterThan(0);
      await page.evaluate(() => document.fonts.ready);
      await expect(page).toHaveScreenshot(`${[story.id, ...names].join('--')}.png`, {
        fullPage: true,
      });
    });
  }
}

test('every component has an image in the other brands', () => {
  // These only put things in place, with tokens that no brand changes.
  const layout = ['Components/Container', 'Components/Flex', 'Components/Grid'];
  const covered = new Set([...layout, ...tagged('visual-brand').map(({ title }) => title)]);
  const missing = tagged('visual')
    .map(({ title }) => title)
    .filter((title) => title.startsWith('Components/') && !covered.has(title));
  expect([...new Set(missing)], 'add the tag `visual-brand` to a story of each').toEqual([]);
});
