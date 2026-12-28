import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// Browser errors of the current test, collected from before the page loads.
let errors: string[];

test.beforeEach(async ({ page }) => {
  errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Triquetra Sample' })).toBeVisible();
  // Hydration and runtime errors would show up here.
  expect(errors).toEqual([]);
});

test('has no axe violations', async ({ page }) => {
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test('applies Triquetra styles to components', async ({ page }) => {
  // Proves the app's Tailwind build scanned the package and generated component classes.
  const subscribe = page.getByRole('button', { name: 'Subscribe' });
  const background = await subscribe.evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(background).not.toBe('rgba(0, 0, 0, 0)');
  const radius = await subscribe.evaluate((el) => getComputedStyle(el).borderTopLeftRadius);
  expect(radius).not.toBe('0px');
});

test('a button focused with the keyboard has the focus ring', async ({ page }) => {
  // The ring is a utility of `theme.css`. Without it, the browser draws a thinner one of its own.
  const button = page.getByRole('button', { name: 'System' });
  await page.getByRole('link', { name: '@renonreis/triquetra' }).focus();
  await page.keyboard.press('Tab');
  await expect(button).toBeFocused();
  await expect(button).toHaveCSS('outline-style', 'solid');
  await expect(button).toHaveCSS('outline-width', '2px');
  await expect(button).toHaveCSS('outline-offset', '2px');
});

test('a button rendered as a link reacts to the pointer', async ({ page }) => {
  // The pseudo-states addon draws this in Storybook; only a real pointer proves it.
  const link = page.getByRole('link', { name: 'Open the Storybook' });
  // The color of a token as the browser computes it, to compare with the link's background.
  const colorOf = (token: string) =>
    page.evaluate((name) => {
      const probe = document.createElement('span');
      probe.style.backgroundColor = `var(${name})`;
      document.body.append(probe);
      const { backgroundColor } = getComputedStyle(probe);
      probe.remove();
      return backgroundColor;
    }, `--tq-color-action-secondary-${token}`);

  await expect(link).toHaveCSS('background-color', await colorOf('bg'));
  await link.hover();
  await expect(link).toHaveCSS('background-color', await colorOf('bg-hover'));
  await page.mouse.down();
  await expect(link).toHaveCSS('background-color', await colorOf('bg-active'));
  // Release away from the link, so the page does not navigate.
  await page.mouse.move(0, 0);
  await page.mouse.up();
});

test('the link of Next.js has the look of Link, in a Server Component', async ({ page }) => {
  // The child of `asChild` comes from the server, so only a real page proves that it gets the classes.
  const link = page.getByRole('link', { name: 'Back to the top' });
  await expect(link).toHaveAttribute('href', '#top');
  await expect(link).toHaveCSS('text-decoration-line', 'none');
  expect((await link.boundingBox())?.height).toBe(24);
  await link.hover();
  await expect(link).toHaveCSS('text-decoration-line', 'underline');
  await link.click();
  await expect(page).toHaveURL(/#top$/);
  expect(errors).toEqual([]);
});

test('loads the Geist font shipped by the package', async ({ page }) => {
  const loaded = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].some((font) => font.family === 'Geist' && font.status === 'loaded');
  });
  expect(loaded).toBe(true);
  const family = await page
    .getByRole('heading', { name: 'Triquetra Sample' })
    .evaluate((el) => getComputedStyle(el).fontFamily);
  expect(family).toMatch(/^Geist\b/);
});

test('validates the email field', async ({ page }) => {
  const email = page.getByRole('textbox', { name: 'Email' });
  await page.getByRole('button', { name: 'Subscribe' }).click();
  await expect(email).toHaveAttribute('aria-invalid', 'true');
  await expect(email).toHaveAccessibleDescription(/Enter a valid email address/);

  await email.fill('ada@example.com');
  await page.getByRole('button', { name: 'Subscribe' }).click();
  await expect(page.getByRole('status')).toContainText('ada@example.com');
});

test('subscribes with an empty message', async ({ page }) => {
  const message = page.getByRole('textbox', { name: 'Message', exact: true });
  await expect(message).toHaveValue('');
  await expect(message).not.toHaveAttribute('required');

  await page.getByRole('textbox', { name: 'Email' }).fill('ada@example.com');
  await page.getByRole('button', { name: 'Subscribe' }).click();
  await expect(message).toBeDisabled();
  await expect(page.getByRole('status')).toContainText('ada@example.com');
});

test('grows the message field with its content, without browser errors', async ({ page }) => {
  const message = page.getByRole('textbox', { name: 'Message', exact: true });
  const heightOf = () => message.evaluate((el) => el.getBoundingClientRect().height);
  const before = await heightOf();

  await message.click();
  for (let line = 1; line <= 6; line++) {
    await page.keyboard.type(`Line ${String(line)}`);
    await page.keyboard.press('Enter');
  }
  await expect(message).toHaveValue(/Line 1\n[^]*Line 6\n/);
  await expect.poll(heightOf).toBeGreaterThan(before);
  // Hydration errors, and errors caused by typing, would show up here.
  expect(errors).toEqual([]);
});

test('confirms in a dialog and restores focus', async ({ page }) => {
  const trigger = page.getByRole('button', { name: 'Delete workspace' });
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: 'Delete workspace?' });
  await expect(dialog).toBeVisible();
  expect((await new AxeBuilder({ page }).include('[role="dialog"]').analyze()).violations).toEqual(
    [],
  );
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();

  await trigger.click();
  await page.getByRole('dialog').getByRole('button', { name: 'Delete', exact: true }).click();

  // The toast comes from code outside the component that shows it, and stays until it is used.
  const toast = page.getByRole('status', { name: 'Workspace deleted' });
  await expect(toast).toBeVisible();
  await expect(trigger).toBeDisabled();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await toast.getByRole('button', { name: 'Undo' }).click();
  await expect(toast).toBeHidden();
  await expect(trigger).toBeEnabled();
  expect(errors).toEqual([]);
});

test('switches and remembers the color mode', async ({ page }) => {
  const html = page.locator('html');
  await expect(html).not.toHaveAttribute('data-mode');

  await page.getByRole('button', { name: 'Dark' }).click();
  await expect(html).toHaveAttribute('data-mode', 'dark');
  await expect(page.getByRole('button', { name: 'Dark' })).toHaveAttribute('aria-pressed', 'true');

  await page.reload();
  await expect(html).toHaveAttribute('data-mode', 'dark');
  await expect(page.getByRole('button', { name: 'Dark' })).toHaveAttribute('aria-pressed', 'true');

  await page.getByRole('button', { name: 'System' }).click();
  await expect(html).not.toHaveAttribute('data-mode');
});
