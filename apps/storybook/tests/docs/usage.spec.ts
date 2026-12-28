import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';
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

interface Preview {
  storyRenders: { phase?: string }[];
  currentRender?: { phase?: string };
}

/**
 * Waits until every story of a docs page has finished, then until the page stops changing.
 *
 * Not `networkidle`: Playwright can lose track of an idle iframe and wait for it forever, with no
 * request open. The Dialog page has five iframes.
 */
async function storiesSettled(page: Page) {
  await expect(page.locator('.sbdocs-content')).toBeVisible();
  await page.waitForFunction(() => {
    const preview = (view: Window | null) =>
      (view as { __STORYBOOK_PREVIEW__?: Preview } | null)?.__STORYBOOK_PREVIEW__;
    // A story that failed is done too: the tests look for its error.
    const done = (render?: { phase?: string }) =>
      render?.phase === 'finished' || render?.phase === 'errored';

    const inline = preview(window)?.storyRenders ?? [];
    const frames = [...document.querySelectorAll<HTMLIFrameElement>('.sb-story iframe')];
    return (
      inline.length === document.querySelectorAll('.sb-story').length - frames.length &&
      inline.every(done) &&
      frames.every((frame) => done(preview(frame.contentWindow)?.currentRender))
    );
  });
  // A story can still fail or open after it finishes: half a second with no change in the page,
  // the same window as `networkidle`. Each change starts it again.
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        const settle = () => {
          observer.disconnect();
          resolve();
        };
        let timer = setTimeout(settle, 500);
        const observer = new MutationObserver(() => {
          clearTimeout(timer);
          timer = setTimeout(settle, 500);
        });
        observer.observe(document, {
          attributes: true,
          characterData: true,
          childList: true,
          subtree: true,
        });
      }),
  );
}

for (const { id, title } of pages) {
  test(`${title} renders its stories`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${id}&viewMode=docs`);
    await storiesSettled(page);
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
    await storiesSettled(page);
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
    await storiesSettled(page);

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

test('the table of props names the values of a prop', async ({ page }) => {
  await page.goto('/iframe.html?id=components-grid--docs&viewMode=docs');
  const columns = page.locator('.docblock-argstable tr', { hasText: /^columns/ });
  await expect(columns.getByText("'2fr 1fr'", { exact: true })).toBeVisible();
});

test('an example has the widths of a value from the narrowest up', async ({ page }) => {
  await page.goto('/iframe.html?id=components-grid--docs&viewMode=docs');
  const example = page.locator('#anchor--components-grid--default');
  await expect(example).toBeVisible();
  await storiesSettled(page);
  await example.locator('.docblock-code-toggle').click({ force: true });
  await expect(example.locator('pre').last()).toContainText(
    "columns={{ initial: '1', sm: '2', lg: '3' }}",
  );
});
