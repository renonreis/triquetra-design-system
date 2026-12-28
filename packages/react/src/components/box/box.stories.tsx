import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button/index.js';
import { Card } from '../card/index.js';
import { Flex } from '../flex/index.js';
import { Grid } from '../grid/index.js';
import { Input } from '../input/index.js';
import { Box, type BoxProps } from './box.js';
import * as styles from './box.variants.js';

const ELEMENTS = [
  'div',
  'span',
  'main',
  'header',
  'footer',
  'nav',
  'section',
  'article',
  'aside',
  'ul',
  'ol',
  'li',
] satisfies BoxProps['as'][];
const WIDTHS = { control: 'inline-radio', options: ['sm', 'md', 'lg', 'xl'] } as const;

const meta = {
  title: 'Components/Box',
  component: Box,
  tags: ['autodocs', 'visual'],
  args: { grow: true },
  argTypes: {
    as: { control: 'select', options: ELEMENTS },
    span: { control: 'inline-radio', options: Object.keys(styles.span) },
    hideBelow: WIDTHS,
    hideFrom: WIDTHS,
    role: { table: { disable: true } },
  },
  render: (args) => (
    <Flex asChild gap="2">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <Box {...args}>
          <Input type="search" aria-label="Search projects" placeholder="Search projects" />
        </Box>
        <Button type="submit">Search</Button>
      </form>
    </Flex>
  ),
} satisfies Meta<typeof Box>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The field takes the space the button leaves. */
export const Default: Story = { tags: ['visual-brand'] };

/** The first card takes the whole row from 640 px, and two of the three columns from 1024 px. */
export const Span: Story = {
  tags: ['!visual'],
  render: () => (
    <Grid columns={{ initial: '1', sm: '2', lg: '3' }} gap="4">
      <Box asChild span={{ sm: 'full', lg: '2' }}>
        <Card.Root>
          <Card.Title>Weekly summary</Card.Title>
        </Card.Root>
      </Box>
      <Card.Root>
        <Card.Title>Reports</Card.Title>
      </Card.Root>
      <Card.Root>
        <Card.Title>Members</Card.Title>
      </Card.Root>
    </Grid>
  ),
};

/** One button on a phone, and the links from 768 px. Change the width of the screen to see it. */
export const HideByWidth: Story = {
  tags: ['!visual'],
  render: () => (
    <Flex as="header" align="center" justify="between" gap="4">
      <Button asChild variant="ghost">
        <a href="https://triquetra.renon.dev">Triquetra</a>
      </Button>
      <Box hideFrom="md">
        <Button variant="neutral">Menu</Button>
      </Box>
      <Box as="nav" aria-label="Main" hideBelow="md">
        <Flex as="ul" gap="2">
          {['Projects', 'Reports', 'Members'].map((name) => (
            <Box key={name} as="li">
              <Button asChild variant="ghost">
                <a href="https://triquetra.renon.dev">{name}</a>
              </Button>
            </Box>
          ))}
        </Flex>
      </Box>
    </Flex>
  ),
};
