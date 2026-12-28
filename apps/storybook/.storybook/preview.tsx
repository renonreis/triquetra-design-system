import type { Decorator, Preview } from '@storybook/react-vite';
import tokens from '../../../packages/react/src/styles/generated/tokens.json' with { type: 'json' };
import { DocsPage } from './docs-page';
import { completeCode, storyCode } from './story-code';
import { light } from './theme';
import './preview.css';

const permutations = Object.keys(tokens).map((key) => key.split('/'));
const unique = (index: number) => [...new Set(permutations.map((p) => p[index] ?? ''))];

/** Applies brand, theme and mode to <html>, the same way consuming apps do. */
const withTokens: Decorator = (Story, { globals }) => {
  const root = document.documentElement;
  root.dataset.brand = String(globals.brand);
  root.dataset.theme = String(globals.theme);
  root.dataset.mode = String(globals.mode);
  return <Story />;
};

/**
 * Fails a story that ends with an id used twice. axe reports it only when `aria-*` or a label
 * points at the id, but a repeated id also breaks `getElementById`, which Ark UI relies on. A docs
 * page is left out: it renders many stories at once.
 */
const checkRepeatedIds: Preview['afterEach'] = ({ viewMode }) => {
  if (viewMode === 'docs') return;
  const ids = [...document.querySelectorAll('[id]')].map(({ id }) => id);
  const repeated = new Set(ids.filter((id, index) => ids.indexOf(id) !== index));
  if (repeated.size > 0) throw new Error(`Repeated id in the page: ${[...repeated].join(', ')}`);
};

/**
 * For a prop that takes a list of values, the table of props would say only `union`. This writes the
 * values, which the control has.
 */
const nameValues: NonNullable<Preview['argTypesEnhancers']>[number] = ({ argTypes }) =>
  Object.fromEntries(
    Object.entries(argTypes).map(([name, argType]) => {
      const { options, table } = argType;
      if (!options || !table?.type) return [name, argType];
      const summary = options.map((value) => `'${String(value)}'`).join(' | ');
      return [name, { ...argType, table: { ...table, type: { summary } } }];
    }),
  );

const preview: Preview = {
  globalTypes: {
    brand: {
      description: 'Brand',
      toolbar: { title: 'Brand', icon: 'flag', items: unique(0), dynamicTitle: true },
    },
    theme: {
      description: 'Theme',
      toolbar: { title: 'Theme', icon: 'paintbrush', items: unique(1), dynamicTitle: true },
    },
    mode: {
      description: 'Color mode',
      toolbar: {
        title: 'Mode',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    brand: 'triquetra',
    theme: 'default',
    // Story tests run once per mode (see vitest.config.ts).
    mode: import.meta.env.STORYBOOK_TEST_MODE ?? 'light',
  },
  decorators: [withTokens],
  argTypesEnhancers: [nameValues],
  afterEach: checkRepeatedIds,
  parameters: {
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
    // Accessibility violations fail story tests (CI blocks the merge).
    a11y: { test: 'error' },
    backgrounds: { disable: true },
    // `dynamic`: the code comes from what the story renders, not from the text of its file.
    docs: { theme: light, page: DocsPage, source: { type: 'dynamic', transform: completeCode } },
    jsx: storyCode,
    options: {
      storySort: {
        order: [
          'Introduction',
          'Component status',
          'Brand',
          ['Guide'],
          'Foundations',
          'Components',
        ],
      },
    },
  },
  tags: ['autodocs'],
};

export default preview;
