import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button/index.js';
import { Container } from '../container/index.js';
import { Flex } from '../flex/index.js';
import * as text from '../text/text.variants.js';
import { Text } from '../text/index.js';
import { Heading, type HeadingProps } from './heading.js';

const LEVELS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] satisfies HeadingProps['as'][];

const meta = {
  title: 'Components/Heading',
  component: Heading,
  tags: ['autodocs', 'visual'],
  parameters: { layout: 'fullscreen' },
  args: { as: 'h1', size: '2xl' },
  argTypes: {
    as: { control: 'inline-radio', options: LEVELS },
    size: { control: 'inline-radio', options: Object.keys(text.size) },
  },
  render: (args) => (
    <Container py="6">
      <Flex as="header" wrap="wrap" align="center" justify="between" gap="4">
        <Flex direction="column" gap="1">
          <Heading {...args}>
            Projects <Text tone="muted">12</Text>
          </Heading>
          <Text as="p" size="sm" tone="muted">
            What your team is working on.
          </Text>
        </Flex>
        <Button>New project</Button>
      </Flex>
    </Container>
  ),
} satisfies Meta<typeof Heading>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The top of a page that people work in. The count is a `Text`, which only changes the color. */
export const Default: Story = { tags: ['visual-brand'] };

/** A page that people read. Each level has a size, and each title is closer to its own text. */
export const Article: Story = {
  tags: ['visual-brand'],
  render: () => (
    <Container as="article" size="sm" py="8">
      <Flex direction="column" gap="8">
        <Flex as="header" direction="column" gap="2">
          <Heading as="h1" size="3xl">
            How we plan the work of the week, and how we change the plan
          </Heading>
          <Text as="p" size="lg" tone="muted">
            One meeting on Monday, and a short note every day.
          </Text>
        </Flex>
        <Flex as="section" direction="column" gap="6">
          <Flex direction="column" gap="2">
            <Heading as="h2">On Monday</Heading>
            <Text as="p" size="md">
              Each person says what they want to finish by Friday, and what may get in the way. We
              write it down in the project, so that nobody has to ask twice.
            </Text>
          </Flex>
          <Flex direction="column" gap="2">
            <Heading as="h3" size="lg">
              When the plan changes
            </Heading>
            <Text as="p" size="md">
              Say it on the same day. A plan that nobody updates is worse than no plan.
            </Text>
          </Flex>
        </Flex>
      </Flex>
    </Container>
  ),
};

/** Smaller on a phone, and larger from 1024 px. Change the width of the screen to see it. */
export const Responsive: Story = {
  tags: ['!visual'],
  args: { size: { initial: '2xl', lg: '4xl' }, children: 'Everything your team needs to ship' },
  render: (args) => (
    <Container py="8">
      <Heading {...args} />
    </Container>
  ),
};

/** The title of a bar keeps one line. The whole title is in the page below it. */
export const Truncate: Story = {
  tags: ['!visual'],
  args: {
    as: 'h2',
    size: 'lg',
    truncate: true,
    children:
      'How we plan the work of the week, and how we change the plan when something gets in the way',
  },
  render: (args) => (
    <Container size="sm" py="4">
      <Flex align="center" justify="between" gap="4">
        <Heading {...args} />
        <Button size="sm" variant="neutral">
          Share
        </Button>
      </Flex>
    </Container>
  ),
};
