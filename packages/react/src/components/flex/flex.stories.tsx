import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../badge/index.js';
import { Box } from '../box/index.js';
import { Button } from '../button/index.js';
import { Card } from '../card/index.js';
import { Flex } from './flex.js';
import * as styles from './flex.variants.js';

const PROJECTS = [
  { name: 'Website', tone: 'positive', status: 'Active' },
  { name: 'Reports for the support team', tone: 'warning', status: 'Pending' },
  { name: 'Help center', tone: 'neutral', status: 'Draft' },
] as const;

const meta = {
  title: 'Components/Flex',
  component: Flex,
  tags: ['autodocs', 'visual'],
  // The props of `Box` are on its own page.
  parameters: { controls: { exclude: ['as', 'grow', 'span', 'hideBelow', 'hideFrom'] } },
  args: { align: 'center', gap: '3' },
  argTypes: {
    direction: { control: 'inline-radio', options: Object.keys(styles.direction) },
    align: { control: 'inline-radio', options: Object.keys(styles.align) },
    justify: { control: 'inline-radio', options: Object.keys(styles.justify) },
    wrap: { control: 'inline-radio', options: Object.keys(styles.wrap) },
    gap: { control: 'select', options: Object.keys(styles.gap) },
  },
  render: (args) => (
    <Flex {...args}>
      <Button>Save</Button>
      <Button variant="ghost">Cancel</Button>
      <Badge>Draft</Badge>
    </Flex>
  ),
} satisfies Meta<typeof Flex>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** A list of cards. In each one, the name takes the space the others leave. */
export const List: Story = {
  render: () => (
    <Flex as="ul" direction="column" gap="4" aria-label="Projects">
      {PROJECTS.map(({ name, tone, status }) => (
        <Box key={name} as="li">
          <Card.Root size="sm">
            <Flex align="center" gap="3">
              <Box grow>
                <Card.Title>{name}</Card.Title>
              </Box>
              <Badge tone={tone}>{status}</Badge>
              <Button size="sm" variant="ghost" aria-label={`Open ${name}`}>
                Open
              </Button>
            </Flex>
          </Card.Root>
        </Box>
      ))}
    </Flex>
  ),
};

/** One below the other on a phone, side by side from 768 px. Change the width of the screen to see it. */
export const Responsive: Story = {
  tags: ['!visual'],
  render: () => (
    <Card.Root>
      <Flex direction={{ initial: 'column', md: 'row' }} align={{ md: 'center' }} gap="4">
        <Box grow>
          <Card.Title>Weekly summary</Card.Title>
          <Card.Description>What changed in your projects, by email on Mondays.</Card.Description>
        </Box>
        <Button>Subscribe</Button>
      </Flex>
    </Card.Root>
  ),
};
