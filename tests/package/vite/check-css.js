// The app's Tailwind build must generate Triquetra's component classes from the packed dist.
import { readdirSync, readFileSync } from 'node:fs';

const dir = 'dist/assets';
const css = readdirSync(dir)
  .filter((file) => file.endsWith('.css'))
  .map((file) => readFileSync(`${dir}/${file}`, 'utf8'))
  .join('\n');

const expected = [
  '--tq-color-bg-canvas',
  '.bg-action-secondary-bg',
  '.rounded-control',
  // A layout component, at one width. Tailwind has neither of these names without our theme.
  '.lg\\:grid-cols-2-1',
  '.max-w-page',
  // The size of a Text or a Heading brings the space between its letters.
  'letter-spacing:var(--tw-tracking,var(--tq-font-letter-spacing-2xl))',
  'font-family:Geist',
];
const missing = expected.filter((needle) => !css.includes(needle));
if (missing.length > 0) {
  console.error(`Missing from the built CSS: ${missing.join(', ')}`);
  process.exit(1);
}
console.log('CSS check passed.');
