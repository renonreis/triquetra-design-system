import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import ts from 'typescript';
import {
  componentDocs,
  componentFiles,
} from '../../../../packages/react/scripts/component-docs.ts';

// The built Storybook, as published. The text itself is checked in packages/react
// (scripts/component-docs.test.ts); this checks that it reaches the page.
const { entries } = JSON.parse(readFileSync('storybook-static/index.json', 'utf8')) as {
  entries: Record<string, { id: string; title: string; type: 'story' | 'docs' }>;
};
const pages = Object.values(entries).filter(({ type }) => type === 'docs');

for (const { id, title } of pages) {
  test(`${title} renders its stories`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${id}&viewMode=docs`);
    await expect(page.locator('.sbdocs-content')).toBeVisible();
    await page.waitForLoadState('networkidle');
    // Storybook puts the error of a story in its place, and the page still loads.
    for (const story of await page.locator('.sb-story').all()) {
      await expect(story.locator('> *').first()).toBeAttached();
    }
    await expect(page.locator('.sb-story > pre')).toHaveCount(0);
  });
}

for (const { id, title } of pages.filter(({ title }) => title.startsWith('Components/'))) {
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

/** What an app can import: `Button`, `Card.Root`… */
const exported = componentFiles()
  .map((file) => componentDocs(file))
  .flatMap(({ name, parts }) => [name, ...parts.map((part) => `${name}.${part.name}`)]);

const syntaxErrors = (code: string) =>
  ts
    .transpileModule(code, {
      fileName: 'example.tsx',
      reportDiagnostics: true,
      compilerOptions: { jsx: ts.JsxEmit.Preserve, target: ts.ScriptTarget.ESNext },
    })
    .diagnostics?.map(({ messageText }) => ts.flattenDiagnosticMessageText(messageText, ' '));

for (const { id, title } of pages.filter(({ title }) => title.startsWith('Components/'))) {
  test(`${title} has examples to copy`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${id}&viewMode=docs`);
    const examples = page.locator('.sb-anchor');
    await expect(examples.last()).toBeVisible();
    await page.waitForLoadState('networkidle');

    for (const example of await examples.all()) {
      await example.locator('.docblock-code-toggle').click({ force: true });
      const block = example.locator('pre').last();
      await expect(block).toBeVisible();
      const code = await block.innerText();
      expect(syntaxErrors(code), code).toEqual([]);

      const tags = [
        ...new Set([...code.matchAll(/<([A-Za-z][\w.]*)/g)].map(([, tag]) => tag ?? '')),
      ];
      expect(tags.length, code).toBeGreaterThan(0);
      const unknown = await page.evaluate(
        (elements) =>
          elements.filter((tag) => document.createElement(tag) instanceof HTMLUnknownElement),
        tags.filter((tag) => /^[a-z]/.test(tag)),
      );
      // Icons come from `@remixicon/react`.
      const components = tags.filter((tag) => /^(?!Ri[A-Z])[A-Z]/.test(tag));
      unknown.push(...components.filter((tag) => !exported.includes(tag)));
      expect(unknown, code).toEqual([]);
    }
  });
}
