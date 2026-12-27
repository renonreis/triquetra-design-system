import type { Plugin } from 'vite';
import {
  componentDocs,
  componentFiles,
  linkComponents,
  type ComponentDocs,
} from '../../../packages/react/scripts/component-docs.ts';

const ID = 'virtual:component-docs';

/** The docs page of a component: Storybook builds the id from its title, `Components/<Name>`. */
const docsHref = (name: string) => `?path=/docs/components-${name.toLowerCase()}--docs`;

/**
 * Serves the comments of the components, the same ones the published types carry, to the docs
 * page. The names of other components become links to their pages.
 */
export const componentDocsPlugin = (): Plugin => ({
  name: 'triquetra:component-docs',
  resolveId: (id) => (id === ID ? `\0${ID}` : undefined),
  load(id) {
    if (id !== `\0${ID}`) return undefined;
    const files = componentFiles();
    for (const file of files) this.addWatchFile(file);
    const docs = files.map((file) => componentDocs(file));
    const names = docs.map(({ name }) => name);
    const linked = docs.map(({ name, text, parts }): ComponentDocs => {
      const link = (markdown: string) => linkComponents(markdown, names, name, docsHref);
      return {
        name,
        text: link(text),
        parts: parts.map((part) => ({ name: part.name, text: link(part.text) })),
      };
    });
    return `export default ${JSON.stringify(linked)};`;
  },
});
