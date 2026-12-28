import type { Meta, StoryObj } from '@storybook/react-vite';
import { Alert } from '../alert/index.js';
import { Container } from '../container/index.js';
import { Flex } from '../flex/index.js';
import { Text } from '../text/index.js';
import { Link, type LinkProps } from './link.js';

const HREF = 'https://triquetra.renon.dev';

const text = (args: LinkProps) => (
  <Container size="sm" py="6">
    <Flex direction="column" gap="4">
      <Text as="p">
        Every project has a page of its own, with the people who work on it. To start one, read{' '}
        <Link {...args} /> first.
      </Text>
      <Text as="p" size="sm" tone="muted">
        This page is from March 3.{' '}
        <Link href={HREF} tone="muted">
          See what changed
        </Link>
      </Text>
    </Flex>
  </Container>
);

const footer = () => (
  <Container as="footer" size="sm" py="6">
    <Text asChild size="sm" tone="muted">
      <Flex justify="between" align="baseline" gap="4" wrap="wrap">
        <Text>A project of the design team</Text>
        <Flex as="ul" gap="4" wrap="wrap">
          {['Help', 'Terms', 'Privacy'].map((page) => (
            <li key={page}>
              <Link href={HREF} tone="muted" underline="hover">
                {page}
              </Link>
            </li>
          ))}
        </Flex>
      </Flex>
    </Text>
  </Container>
);

const meta = {
  title: 'Components/Link',
  component: Link,
  tags: ['autodocs', 'visual'],
  parameters: { layout: 'fullscreen' },
  args: { href: HREF, children: 'how to plan a project' },
  argTypes: {
    tone: { control: 'inline-radio', options: ['default', 'muted'] },
    underline: { control: 'inline-radio', options: ['always', 'hover'] },
    asChild: { table: { disable: true } },
  },
  render: text,
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Links in a text. Each one has the size of the text around it, and the muted one its color. */
export const Default: Story = { tags: ['visual-brand'] };

/** Links on their own. Their place says what they are, so the line shows only with the pointer on one. */
export const Footer: Story = { render: footer };

/** Inside an `Alert`, the link keeps its default tone. */
export const InAlert: Story = {
  tags: ['!visual'],
  render: () => (
    <Container size="sm" py="6">
      <Alert.Root tone="warning">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>Your trial ends in 3 days</Alert.Title>
          <Alert.Description>
            To keep your projects, <Link href={HREF}>choose a plan</Link>.
          </Alert.Description>
        </Alert.Content>
      </Alert.Root>
    </Container>
  ),
};

/** The line gets thicker. A muted link also gets the color of the text, and one with no line gets one. */
export const Hover: Story = {
  tags: ['!visual'],
  parameters: { pseudo: { hover: true } },
  render: (args) => (
    <>
      {text(args)}
      {footer()}
    </>
  ),
};

/** The ring of the keyboard goes around the link and does not cover the words next to it. */
export const FocusVisible: Story = {
  ...Hover,
  // Storybook reads the tags in this file without running it, so the ones of `Hover` do not come along.
  tags: ['!visual'],
  parameters: { pseudo: { focusVisible: true } },
};
