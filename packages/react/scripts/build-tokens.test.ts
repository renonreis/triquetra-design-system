import { beforeAll, describe, expect, it } from 'vitest';
import published from '../src/styles/generated/tokens.json' with { type: 'json' };
import base from '../tokens/themes/default/base.tokens.json' with { type: 'json' };
import light from '../tokens/themes/default/light.tokens.json' with { type: 'json' };
import { BUILD_TIMEOUT, buildMatrix } from './test-build.ts';
import { contrastPairs, measure } from './token-contrast.ts';

// The values of tokens.json. apps/storybook/tests/tokens checks in a browser that the CSS of the
// same build gives them.
describe('one more brand and one more theme', () => {
  let values: ReturnType<typeof buildMatrix>['values'];
  beforeAll(() => {
    ({ values } = buildMatrix());
  }, BUILD_TIMEOUT);

  it('give 8 combinations with the default ones, all different', () => {
    const names = ['triquetra', 'acme'].flatMap((brand) =>
      ['default', 'campaign'].flatMap((theme) =>
        ['light', 'dark'].map((mode) => `${brand}/${theme}/${mode}`),
      ),
    );
    expect(Object.keys(values)).toEqual(expect.arrayContaining(names));
    expect(new Set(names.map((name) => JSON.stringify(values[name]))).size).toBe(8);
  });

  it('pass every contrast pair in all of them', () => {
    const pairs = contrastPairs(base, light);
    const failing = Object.entries(values).flatMap(([name, tokens]) =>
      pairs
        .filter((pair) => measure(tokens, pair) < pair.min)
        .map(({ fg, bg }) => `${name}: ${fg} on ${bg}`),
    );
    expect(failing).toEqual([]);
  });

  it('take Button and Checkbox along with the other controls, or change each one alone', () => {
    const corners = (name: string) =>
      ['component.button.radius', 'component.checkbox.radius', 'radius.control'].map(
        (path) => values[name]?.[path]?.value,
      );
    expect(corners('acme/default/light')).toEqual(['0px', '0px', '0px']);
    expect(corners('triquetra/campaign/light')).toEqual(['9999px', '2px', '4px']);
  });

  it('change the height of one size of Button, and not the scale it comes from', () => {
    const heights = (name: string) =>
      [
        'component.button.height.sm',
        'component.button.height.md',
        'component.button.height.lg',
        'space.12',
      ].map((path) => values[name]?.[path]?.value);
    expect(heights('acme/default/light')).toEqual(['2rem', '2.5rem', '3rem', '3rem']);
    expect(heights('triquetra/campaign/light')).toEqual(['2rem', '2.5rem', '4rem', '3rem']);
  });

  it('change nothing in the published ones', () => {
    for (const [name, tokens] of Object.entries(published))
      expect(values[name], name).toEqual(tokens);
  });
});
