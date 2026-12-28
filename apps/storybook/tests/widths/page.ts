import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { Page } from '@playwright/test';
import type { ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

// A page for the tests of this folder, with the JavaScript and the CSS of the built package.

const read = (file: string) =>
  readFileSync(fileURLToPath(import.meta.resolve(`@renonreis/triquetra/${file}`)), 'utf8');
const css = read('styles.css');

/** The values of the tokens, by brand, theme and mode: `tokens['triquetra/default/light']`. */
export const tokens = JSON.parse(read('tokens.json')) as Record<
  string,
  Record<string, { value: string | number }>
>;

/** Opens a page as a server sends it: no JavaScript, and a policy that ignores any `style=""`. */
export async function open(page: Page, ...elements: ReactElement[]) {
  await page.route('http://widths.test/**', (route) =>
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
  await page.goto('http://widths.test/');
}

export const resize = (page: Page, width: number) => page.setViewportSize({ width, height: 600 });

export const WIDTHS = ['initial', 'sm', 'md', 'lg', 'xl'];
/** The last pixel of each width and the first one of the next, with their place in `WIDTHS`. */
export const EDGES = [
  [639, 0],
  [640, 1],
  [767, 1],
  [768, 2],
  [1023, 2],
  [1024, 3],
  [1279, 3],
  [1280, 4],
] as const;
