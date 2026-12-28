interface ImportMetaEnv {
  /** Set by vitest.config.ts to run story tests in a given color mode. */
  readonly STORYBOOK_TEST_MODE?: 'light' | 'dark';
}

/** The comments and the status of the components (component-docs-plugin.ts). */
declare module 'virtual:component-docs' {
  // The shape of `Component` there: an ambient module cannot import a relative path. Only
  // component-status.mdx reads `href` and `status`, and no type reaches an MDX file.
  const components: { name: string; text: string; parts: { name: string; text: string }[] }[];
  export default components;
}
