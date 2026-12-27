import {
  Controls,
  Description,
  Heading,
  Markdown,
  Primary,
  Stories,
  Subtitle,
  Title,
  useOf,
} from '@storybook/addon-docs/blocks';
import components from 'virtual:component-docs';

/**
 * Storybook's default page, plus what the comments of the component say: when to use it, before
 * the first example, and its parts, after the controls.
 */
export function DocsPage() {
  const { preparedMeta } = useOf('meta', ['meta']);
  const docs = components.find(({ name }) => preparedMeta.title === `Components/${name}`);
  return (
    <>
      <Title />
      <Subtitle />
      {docs ? <Markdown>{docs.text}</Markdown> : <Description />}
      <Primary />
      <Controls />
      {docs && docs.parts.length > 0 ? (
        <>
          <Heading>Parts</Heading>
          <Markdown>
            {docs.parts
              .map(
                ({ name, text }) => `- **\`${docs.name}.${name}\`**: ${text.replace(/\s+/g, ' ')}`,
              )
              .join('\n')}
          </Markdown>
        </>
      ) : null}
      <Stories />
    </>
  );
}
