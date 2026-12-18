import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactHooks from 'eslint-plugin-react-hooks';
import storybook from 'eslint-plugin-storybook';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: [
      '**/dist',
      '**/storybook-static',
      '**/coverage',
      '**/src/styles/generated',
      '**/playwright-report',
      '**/test-results',
      '**/.turbo',
      '**/.next',
      '**/next-env.d.ts',
      // Standalone fixtures, installed and built outside the workspace by tests/package/run.sh.
      'tests/package',
      // Frozen design studies (scripts and data kept as reviewed), see docs/studies/.
      'docs/studies',
      // Paper component exports (spec 0012), kept byte for byte as Paper exports them.
      'docs/specs/*/components',
      '!**/.storybook',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.strictTypeChecked,
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
  },
  { files: ['**/*.js'], extends: [tseslint.configs.disableTypeChecked] },
  reactHooks.configs.flat.recommended,
  jsxA11y.flatConfigs.strict,
  ...storybook.configs['flat/recommended'],
  {
    rules: {
      '@typescript-eslint/consistent-type-imports': 'error',
      'no-restricted-syntax': [
        'error',
        {
          selector: 'ExportDefaultDeclaration',
          message: 'Use named exports (default exports are only allowed in stories and config).',
        },
      ],
    },
  },
  {
    // Storybook meta, tool configs and Next.js route files require default exports.
    files: [
      '**/*.stories.tsx',
      '**/.storybook/**',
      '**/*.config.ts',
      '**/*.config.js',
      'apps/sample/src/app/**/{page,layout,not-found,error,loading}.tsx',
    ],
    rules: { 'no-restricted-syntax': 'off' },
  },
  prettier,
);
