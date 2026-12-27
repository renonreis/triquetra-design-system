import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

// The built Storybook, as published. The text itself is checked in packages/react
// (scripts/component-docs.test.ts); this checks that it reaches the page.
const { entries } = JSON.parse(readFileSync('storybook-static/index.json', 'utf8')) as {
  entries: Record<string, { id: string; title: string; type: 'story' | 'docs' }>;
};
const pages = Object.values(entries).filter(
  ({ title, type }) => type === 'docs' && title.startsWith('Components/'),
);

for (const { id, title } of pages) {
  test(`${title} says when to use it`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${id}&viewMode=docs`);
    const use = page.locator('h2', { hasText: /When to use$/ });
    const avoid = page.locator('h2', { hasText: /When not to use$/ });
    // Every story has rendered, so one that opens over the page or takes the focus shows up here.
    await expect(page.locator('.sbdocs-preview').last()).toBeVisible();
    await page.waitForLoadState('networkidle');
    await expect(use).toBeInViewport();
    await use.click({ trial: true });

    const links = avoid.locator('xpath=following-sibling::ul[1]').getByRole('link');
    expect(await links.count()).toBeGreaterThan(0);
    for (const link of await page.locator('a[href^="?path=/docs/"]').all()) {
      const target = (await link.getAttribute('href'))?.replace('?path=/docs/', '') ?? '';
      expect(Object.keys(entries), `link to ${target}`).toContain(target);
    }
  });
}
