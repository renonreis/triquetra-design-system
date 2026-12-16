import { formatHex } from 'culori';
import { describe, expect, it } from 'vitest';
import primitives from './primitives/color.tokens.json' with { type: 'json' };

type Color = { colorSpace: string; components: number[]; hex: string };
type Palette = Record<string, { $value: Color }>;

const color = primitives.primitive.color as unknown as Record<string, Palette | string>;
const palettes = Object.entries(color).filter(
  (entry): entry is [string, Palette] => typeof entry[1] !== 'string',
);
const byHue = new Map(palettes);

/**
 * The CSS uses the OKLCH components and the hex is the fallback, so both must name the same
 * 8-bit color (spec 0010, AC-3).
 */
describe('primitive colors', () => {
  it.each(palettes)('%s: OKLCH components convert back to the hex fallback', (_, palette) => {
    for (const [step, { $value }] of Object.entries(palette)) {
      const [l = 0, c = 0, h = 0] = $value.components;
      expect($value.colorSpace, step).toBe('oklch');
      expect(formatHex({ mode: 'oklch', l, c, h }), step).toBe($value.hex.toLowerCase());
    }
  });

  // Brand anchors (spec 0010): the brand hex sits at 500, yellow at 300, the dark variants at 400.
  it.each([
    ['blue', '500', '#2c84ff'],
    ['orange', '500', '#d26600'],
    ['green', '500', '#00a453'],
    ['red', '500', '#ed4042'],
    ['yellow', '300', '#e0b600'],
    ['grey', '900', '#1a1d21'],
    ['purple', '500', '#9a70db'],
    ['blue', '400', '#6ea8ff'],
    ['orange', '400', '#fd801a'],
    ['green', '400', '#45c473'],
  ])('%s.%s is the brand color %s', (hue, step, hex) => {
    expect(byHue.get(hue)?.[step]?.$value.hex).toBe(hex);
  });
});
