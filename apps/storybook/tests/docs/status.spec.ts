import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

// packages/react counts what each component has by reading its files (scripts/component-status.ts).
// This checks that it reaches the page, and that Storybook finds the same stories.
const { entries } = JSON.parse(readFileSync('storybook-static/index.json', 'utf8')) as {
  entries: Record<string, { title: string; type: 'story' | 'docs'; tags?: string[] }>;
};

test('Component status has every component, with its stories', async ({ page }) => {
  const expected = Object.entries(entries)
    .filter(([, { title, type }]) => type === 'docs' && title.startsWith('Components/'))
    .map(([id, { title }]) => {
      const stories = Object.values(entries).filter(
        (entry) => entry.type === 'story' && entry.title === title,
      );
      return {
        name: title.replace('Components/', ''),
        href: `?path=/docs/${id}`,
        state: 'Ready',
        stories: stories.length,
        images: stories.filter(({ tags }) => tags?.includes('visual')).length,
      };
    });

  await page.goto('/iframe.html?id=component-status--docs&viewMode=docs');
  const rows = page.locator('.sbdocs-content tbody tr');
  await expect(rows).toHaveCount(expected.length);
  const found = await rows.evaluateAll((all: HTMLTableRowElement[]) =>
    all.map(({ cells }) => ({
      name: cells[0]?.innerText,
      href: cells[0]?.querySelector('a')?.getAttribute('href'),
      state: cells[1]?.innerText,
      stories: Number(cells[4]?.innerText),
      images: Number(cells[5]?.innerText),
    })),
  );
  expect(found).toEqual(expected);
});
