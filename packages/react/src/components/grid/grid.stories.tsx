import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from '../card/index.js';
import * as flex from '../flex/flex.variants.js';
import { Flex } from '../flex/index.js';
import { Grid } from './grid.js';
import * as styles from './grid.variants.js';

const card = (title: string, description: string) => (
  <Card.Root key={title}>
    <Card.Header>
      <Card.Title>{title}</Card.Title>
      <Card.Description>{description}</Card.Description>
    </Card.Header>
  </Card.Root>
);

const meta = {
  title: 'Components/Grid',
  component: Grid,
  tags: ['autodocs', 'visual'],
  // The props of `Box` are on its own page.
  parameters: { controls: { exclude: ['as', 'grow', 'span', 'hideBelow', 'hideFrom'] } },
  args: { columns: { initial: '1', sm: '2', lg: '3' }, gap: '4' },
  argTypes: {
    columns: { control: 'select', options: Object.keys(styles.columns) },
    align: { control: 'inline-radio', options: Object.keys(flex.align) },
    gap: { control: 'select', options: Object.keys(flex.gap) },
  },
  render: (args) => (
    <Grid {...args}>
      {card('Reports', 'What changed in the last month.')}
      {card('Members', 'Who can open each project, who can edit it and who left the team.')}
      {card('Billing', 'Invoices and payment methods.')}
      {card('Settings', 'The name and the address of the workspace.')}
    </Grid>
  ),
} satisfies Meta<typeof Grid>;

export default meta;
type Story = StoryObj<typeof meta>;

/** One column on a phone, two from 640 px and three from 1024 px. */
export const Default: Story = {};

/** Two parts of a page side by side from 1024 px, in the two proportions. */
export const Proportion: Story = {
  render: () => (
    <Flex direction="column" gap="4">
      <Grid columns={{ initial: '1', lg: '2fr 1fr' }} gap="4">
        {card('Release notes', 'The main part, twice as wide as the other: 2fr 1fr.')}
        {card('In this version', 'The smaller part.')}
      </Grid>
      <Grid columns={{ initial: '1', lg: '5fr 4fr' }} gap="4">
        {card('Your plan', 'The main part, a little wider than the other: 5fr 4fr.')}
        {card('Payment', 'The other part.')}
      </Grid>
    </Flex>
  ),
};
