import tailwindcss from '@tailwindcss/vite';
import type { StorybookConfig } from '@storybook/react-vite';
import { componentDocsPlugin } from './component-docs-plugin.ts';

const config: StorybookConfig & { title: string } = {
  title: 'Triquetra DS',
  stories: [
    '../src/**/*.mdx',
    '../src/**/*.stories.@(ts|tsx)',
    // Component stories live next to their components in packages/react.
    '../../../packages/react/src/**/*.stories.@(ts|tsx)',
  ],
  addons: [
    '@storybook/addon-docs',
    '@storybook/addon-a11y',
    '@storybook/addon-vitest',
    'storybook-addon-pseudo-states',
  ],
  framework: '@storybook/react-vite',
  // Used by the Storybook UI itself (manager.ts, theme.ts). Stories import the files directly.
  staticDirs: [
    { from: '../../../assets/brand', to: '/brand' },
    { from: '../../../assets/icon.svg', to: '/favicon.svg' },
    { from: '../../../packages/react/src/styles/generated/fonts', to: '/fonts' },
  ],
  viteFinal: (config) => {
    config.plugins = [...(config.plugins ?? []), tailwindcss(), componentDocsPlugin()];
    return config;
  },
};

export default config;
