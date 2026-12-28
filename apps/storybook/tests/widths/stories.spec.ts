import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

// The stories of the layout components, and of the texts and the links that go in them, are the pages
// that people copy. None of them may scroll sideways, from the narrowest screen (320 px, WCAG 1.4.10) to
// a wide one.

const { entries } = JSON.parse(readFileSync('storybook-static/index.json', 'utf8')) as {
  entries: Record<string, { id: string; title: string; name: string; type: 'story' | 'docs' }>;
};
const stories = Object.values(entries).filter(
  ({ type, title }) =>
    type === 'story' && /^Components\/(Box|Container|Flex|Grid|Heading|Link|Text)$/.test(title),
);

for (const { id, title, name } of stories) {
  test(`${title} › ${name} never scrolls sideways`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${id}&viewMode=story`);
    await expect(page.locator('#storybook-root > *').first()).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    for (const width of [320, 390, 640, 768, 1024, 1280, 1920]) {
      await page.setViewportSize({ width, height: 600 });
      const content = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(content, `${String(width)} px`).toBe(width);
    }
  });
}
