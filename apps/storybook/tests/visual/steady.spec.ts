// Temporary: how many different images each story gives, plain and after a full repaint.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const { entries } = JSON.parse(readFileSync('storybook-static/index.json', 'utf8')) as {
  entries: Record<string, { id: string; type: string; tags?: string[] }>;
};
const ids = Object.values(entries)
  .filter(({ type, tags }) => type === 'story' && tags?.includes('visual-brand'))
  .map(({ id }) => id);
const focus = 'components-tabs--focus-visible';
const fixed = '[role=tabpanel]{border-radius:6px!important}';
const cases = [
  { id: focus, css: fixed, times: 15 },
  { id: focus, css: '', times: 15 },
  ...ids.map((id) => ({ id, css: '', times: id.includes('-tabs-') ? 15 : 5 })),
].sort((a, b) => b.times - a.times);
for (const { id, css, times } of cases) {
  for (const repaint of [false, true]) {
    for (let run = 0; run < times; run++) {
      test(`${id} ${css ? 'fixed ' : ''}${repaint ? 'repaint' : 'plain'} ${String(run)}`, async ({
        page,
      }) => {
        await page.goto(
          `/iframe.html?id=${id}&viewMode=story&globals=brand:aesquina;theme:aesquina;mode:dark`,
        );
        await page.waitForFunction(
          () =>
            (window as { __STORYBOOK_PREVIEW__?: { currentRender?: { phase?: string } } })
              .__STORYBOOK_PREVIEW__?.currentRender?.phase === 'finished',
        );
        if (css) await page.addStyleTag({ content: css });
        await page.evaluate(() => document.fonts.load('1em Archivo'));
        await page.evaluate(() => document.fonts.ready);
        if (repaint)
          await page.evaluate(async () => {
            const frames = () =>
              new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
            document.body.style.opacity = '0.99';
            await frames();
            document.body.style.opacity = '';
            await frames();
          });
        const options = { animations: 'disabled', caret: 'hide', scale: 'css' } as const;
        await page.screenshot({ ...options, fullPage: true });
        const image = await page.screenshot({ ...options, fullPage: true });
        const hash = createHash('sha1').update(image).digest('hex').slice(0, 8);
        mkdirSync('test-results/steady', { recursive: true });
        const look = `${css ? 'fixed' : 'now'}-${repaint ? 'repaint' : 'plain'}`;
        writeFileSync(`test-results/steady/${id}--${look}--${hash}.png`, image);
        console.log(
          `STEADY ${id} ${css ? 'fixed' : 'now'} ${repaint ? 'repaint' : 'plain'} ${hash}`,
        );
      });
    }
  }
}

// CI keeps the images only when something fails.
test('keep the images', () => {
  expect(false).toBe(true);
});
