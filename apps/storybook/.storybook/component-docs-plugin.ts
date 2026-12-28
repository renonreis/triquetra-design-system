import type { Plugin } from 'vite';
import {
  componentDocs,
  componentFiles,
  linkComponents,
  type ComponentDocs,
} from '../../../packages/react/scripts/component-docs.ts';
import {
  everyStatus,
  siblingOf,
  type ComponentStatus,
} from '../../../packages/react/scripts/component-status.ts';

const ID = 'virtual:component-docs';

/** The docs page of a component: Storybook builds the id from its title, `Components/<Name>`. */
const docsHref = (name: string) => `?path=/docs/components-${name.toLowerCase()}--docs`;

interface Component extends ComponentDocs {
  href: string;
  status: ComponentStatus | undefined;
}

/**
 * Serves the comments of the components, the same ones the published types carry, to the docs
 * page, and what each one has to the page "Component status". The names of other components become
 * links to their pages.
 */
export const componentDocsPlugin = (): Plugin => ({
  name: 'triquetra:component-docs',
  resolveId: (id) => (id === ID ? `\0${ID}` : undefined),
  load(id) {
    if (id !== `\0${ID}`) return undefined;
    const files = componentFiles();
    for (const file of files) {
      for (const read of [file, siblingOf(file, 'test'), siblingOf(file, 'stories')])
        this.addWatchFile(read);
    }
    const docs = files.map((file) => componentDocs(file));
    const names = docs.map(({ name }) => name);
    const statuses = everyStatus();
    const linked = docs.map(({ name, text, parts }): Component => {
      const link = (markdown: string) => linkComponents(markdown, names, name, docsHref);
      return {
        name,
        text: link(text),
        parts: parts.map((part) => ({ name: part.name, text: link(part.text) })),
        href: docsHref(name),
        status: statuses.find((status) => status.name === name),
      };
    });
    return `export default ${JSON.stringify(linked)};`;
  },
});
