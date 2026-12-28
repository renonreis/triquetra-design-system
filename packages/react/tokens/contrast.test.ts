import { describe, expect, it } from 'vitest';
import { contrastPairs, measure } from '../scripts/token-contrast.ts';
import resolved from '../src/styles/generated/tokens.json' with { type: 'json' };
import base from './themes/default/base.tokens.json' with { type: 'json' };
import light from './themes/default/light.tokens.json' with { type: 'json' };

/**
 * WCAG 2.2 AA: 4.5:1 for text (1.4.3), 3:1 for UI components and focus indicators (1.4.11). Each
 * color declares its pairs, and every brand × theme × mode is measured on the ones of `default`.
 */
const pairs = contrastPairs(base, light);

describe.each(Object.entries(resolved))('contrast · %s', (_name, values) => {
  it.each(pairs)('$fg on $bg ≥ $min:1', (pair) => {
    expect(measure(values, pair)).toBeGreaterThanOrEqual(pair.min);
  });
});

// The text of `Link` says that it can be read inside an `Alert`, so on every background of the `soft`
// emphasis. The pairs above cannot ask for this: they hold for each brand in each theme, and the lime of
// aesquina, which is the link of that brand in the `default` theme, does not get there.
describe.each([
  'triquetra/default/light',
  'triquetra/default/dark',
  'aesquina/aesquina/light',
  'aesquina/aesquina/dark',
] as const)('contrast of a link inside an Alert · %s', (name) => {
  const statuses = Object.keys(light.color.status).filter((key) => !key.startsWith('$'));
  it.each(['bg.subtle', ...statuses.map((status) => `status.${status}.bg`)])('%s', (bg) => {
    const pair = { fg: 'fg.link', bg, min: 4.5 };
    expect(measure(resolved[name], pair)).toBeGreaterThanOrEqual(pair.min);
  });
});

it('does not measure a translucent color, since the ratio would ignore its alpha', () => {
  const pair = { fg: 'fg.inverse', bg: 'bg.overlay', min: 4.5 };
  expect(() => measure(resolved['triquetra/default/light'], pair)).toThrow(/is translucent/);
});
