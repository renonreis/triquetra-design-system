import { expect, test, type Page } from '@playwright/test';
import { BUILD_TIMEOUT, buildMatrix } from '../../../../packages/react/scripts/test-build.ts';

// Switching brand, theme and mode, in the ways "Runtime selection" in AGENTS.md allows. The brands
// and themes of the package follow their products, so the CSS comes from a build with one more of
// each, made for the tests: alone in a plain page, to check the variables, and on top of the one of
// Storybook, to check what the components read.

const AXES = ['brand', 'theme', 'mode'] as const;
const BRANDS = ['triquetra', 'acme'];
const THEMES = ['default', 'campaign'];
const MODES = ['light', 'dark'] as const;

/** The `data-brand`, `data-theme` and `data-mode` of an element. */
type Attributes = Partial<Record<(typeof AXES)[number], string>>;
type Options = readonly (string | undefined)[];

const combine = (brands: Options, themes: Options, modes: Options): Attributes[] =>
  brands.flatMap((brand) =>
    themes.flatMap((theme) => modes.map((mode) => ({ brand, theme, mode }))),
  );
const complete = combine(BRANDS, THEMES, MODES);
const optional = combine([undefined, ...BRANDS], [undefined, ...THEMES], [undefined, ...MODES]);

const situations: Record<string, { html: Attributes; section?: Attributes }[]> = {
  'the three attributes on <html>': complete.map((html) => ({ html })),
  'some of the attributes on <html>, or none': optional.map((html) => ({ html })),
  'only data-mode on a section': complete.flatMap((html) =>
    MODES.map((mode) => ({ html, section: { mode } })),
  ),
  'the three attributes on a section': complete.flatMap((html) =>
    complete.map((section) => ({ html, section })),
  ),
};

let build: ReturnType<typeof buildMatrix>;
// One worker for the file, so it builds once.
test.describe.configure({ mode: 'default' });
test.beforeAll(() => {
  test.setTimeout(BUILD_TIMEOUT);
  build = buildMatrix();
});

/** A start tag, such as `<html data-brand="acme">`. */
const tag = (name: string, attributes: Attributes) =>
  `<${name}${AXES.map((axis) => (attributes[axis] ? ` data-${axis}="${attributes[axis]}"` : '')).join('')}>`;

/** Opens a page with a section in it, and returns their tags, to name them when a check fails. */
async function open(page: Page, html: Attributes, section: Attributes = {}) {
  const markup = tag('html', html) + tag('section', section);
  await page.setContent(`<!doctype html>${markup}<style>${build.css}</style>`);
  return markup;
}

const property = (path: string) => `--tq-${path.replaceAll('.', '-')}`;

/** What a combination has in tokens.json, by CSS property. */
function expected(brand: string, theme: string, mode: string) {
  const tokens = build.values[`${brand}/${theme}/${mode}`];
  if (!tokens) throw new Error(`tokens.json has no ${brand}/${theme}/${mode}.`);
  const properties: Record<string, string> = { 'color-scheme': mode };
  for (const [path, { value }] of Object.entries(tokens))
    properties[property(path)] = String(value).replace(/\s+/g, ' ');
  return properties;
}

/** What the section gets for the same properties. */
const computed = (page: Page, names: string[]) =>
  page.locator('section').evaluate((section, names) => {
    const style = getComputedStyle(section);
    return Object.fromEntries(
      names.map((name) => [name, style.getPropertyValue(name).replace(/\s+/g, ' ')]),
    );
  }, names);

for (const [situation, pages] of Object.entries(situations)) {
  for (const system of MODES) {
    test(`${situation}, system in ${system}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: system });
      for (const { html, section } of pages) {
        const markup = await open(page, html, section);
        const properties = expected(
          section?.brand ?? html.brand ?? 'triquetra',
          section?.theme ?? html.theme ?? 'default',
          section?.mode ?? html.mode ?? system,
        );
        expect(await computed(page, Object.keys(properties)), markup).toEqual(properties);
      }
    });
  }
}

/** Checks the same values for these properties in all the situations above. */
async function expectInAll(page: Page, properties: Record<string, string>) {
  for (const { html, section } of Object.values(situations).flat()) {
    const markup = await open(page, html, section);
    expect(await computed(page, Object.keys(properties)), markup).toEqual(properties);
  }
}

test('with reduced motion, every duration is zero in all of them', async ({ page }) => {
  const durations = Object.entries(build.values['triquetra/default/light'] ?? {})
    .filter(([, { type }]) => type === 'duration')
    .map(([path]) => property(path));
  expect(durations).toContain('--tq-motion-duration-fast');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expectInAll(page, Object.fromEntries(durations.map((name) => [name, '0ms'])));
});

test('in high contrast, a disabled text is gray in all of them', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' });
  await expectInAll(page, { '--tq-color-fg-disabled': 'GrayText' });
});

// The tests above pass even when a component reads the wrong variable. These stories show every size
// and, for Button, every variant, because one of them alone could keep the corners of the controls.
for (const [story, element, token] of [
  ['components-button--sizes', 'button', 'component.button.radius'],
  ['components-input--sizes', 'input', 'radius.control'],
  ['components-checkbox--sizes', '[data-part="control"]', 'component.checkbox.radius'],
] as const) {
  test(`${story} takes its corners from ${token}`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${story}&viewMode=story`);
    const elements = page.locator(`#storybook-root ${element}`);
    await expect(elements.first()).toBeVisible();
    await page.addStyleTag({ content: build.css });
    for (const { brand = '', theme = '' } of combine(BRANDS, THEMES, ['light'])) {
      await page.evaluate((axes) => Object.assign(document.documentElement.dataset, axes), {
        brand,
        theme,
      });
      const corners = await elements.evaluateAll((all) =>
        all.map((one) => getComputedStyle(one).borderRadius),
      );
      const corner = build.values[`${brand}/${theme}/light`]?.[token]?.value;
      expect([...new Set(corners)], `${brand}/${theme}`).toEqual([corner]);
    }
  });
}
