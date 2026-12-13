import { create } from 'storybook/theming/create';
import primitives from '../../../packages/react/tokens/primitives/color.tokens.json' with { type: 'json' };

// Storybook's theming can't parse `oklch()` or CSS variables, so it takes the hex of each primitive.
const { grey, blue } = primitives.primitive.color;

const shared = {
  brandTitle: 'Triquetra DS',
  brandUrl: './',
  brandTarget: '_self',
  fontBase: "'Geist', ui-sans-serif, system-ui, sans-serif",
  appBorderRadius: 8,
  inputBorderRadius: 6,
};

export const light = create({
  ...shared,
  base: 'light',
  brandImage: './brand/logo-short-small.svg',
  colorPrimary: grey[900].$value.hex,
  colorSecondary: blue[600].$value.hex,
  appBg: grey[100].$value.hex,
  appContentBg: grey[0].$value.hex,
  appPreviewBg: grey[0].$value.hex,
  appBorderColor: grey[200].$value.hex,
  textColor: grey[900].$value.hex,
  textMutedColor: grey[600].$value.hex,
  barBg: grey[0].$value.hex,
  barTextColor: grey[600].$value.hex,
  barHoverColor: blue[600].$value.hex,
  barSelectedColor: blue[600].$value.hex,
});

export const dark = create({
  ...shared,
  base: 'dark',
  brandImage: './brand/logo-short-small-white.svg',
  colorPrimary: grey[0].$value.hex,
  colorSecondary: blue[400].$value.hex,
  appBg: grey[800].$value.hex,
  appContentBg: grey[900].$value.hex,
  appPreviewBg: grey[0].$value.hex,
  appBorderColor: grey[700].$value.hex,
  textColor: grey[0].$value.hex,
  textInverseColor: grey[900].$value.hex,
  textMutedColor: grey[300].$value.hex,
  barBg: grey[900].$value.hex,
  barTextColor: grey[300].$value.hex,
  barHoverColor: blue[300].$value.hex,
  barSelectedColor: blue[300].$value.hex,
});
