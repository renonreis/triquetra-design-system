import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '../box/index.js';
import { Card } from '../card/index.js';
import { Container } from '../container/index.js';
import { Flex } from '../flex/index.js';
import { Text, type TextProps } from './text.js';
import * as styles from './text.variants.js';

const ELEMENTS = ['span', 'p', 'div', 'strong'] satisfies TextProps['as'][];
const { weight, tone } = styles.textVariants.variants;

const FILES = [
  {
    name: 'Notes from the interviews with the support team about the new search page.pdf',
    date: 'Yesterday',
    size: '2.4 MB',
  },
  { name: 'Logo.svg', date: 'March 3', size: '12 KB' },
  { name: 'Budget for next year.xlsx', date: 'February 18', size: '86 KB' },
];

const meta = {
  title: 'Components/Text',
  component: Text,
  tags: ['autodocs', 'visual'],
  parameters: { layout: 'fullscreen' },
  args: { as: 'p', size: 'md' },
  argTypes: {
    as: { control: 'inline-radio', options: ELEMENTS },
    size: { control: 'inline-radio', options: Object.keys(styles.size) },
    weight: { control: 'inline-radio', options: Object.keys(weight) },
    tone: { control: 'inline-radio', options: Object.keys(tone) },
  },
  render: (args) => (
    <Container size="sm" py="6">
      <Text {...args}>
        Your export is <Text as="strong">ready</Text>. It has every project that was open in March,
        with the people who worked on each one. <Text tone="muted">We keep it for 7 days.</Text>
      </Text>
    </Container>
  ),
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A paragraph. The parts inside it change one thing and keep the rest. */
export const Default: Story = { tags: ['visual-brand'] };

/** A list. The name takes the space the others leave, and what does not fit is cut. */
export const List: Story = {
  render: () => (
    <Container size="sm" py="6">
      <Card.Root>
        <Flex as="ul" direction="column" gap="4" aria-label="Files">
          {FILES.map(({ name, date, size }) => (
            <Flex key={name} as="li" align="center" gap="4">
              <Box grow>
                <Text as="p" size="sm" weight="medium" truncate>
                  {name}
                </Text>
                <Text as="p" size="xs" tone="muted">
                  {date}
                </Text>
              </Box>
              <Text size="sm">{size}</Text>
            </Flex>
          ))}
        </Flex>
      </Card.Root>
    </Container>
  ),
};

/** A price is large, but it is not a title. Around it, the text is small and muted. */
export const Price: Story = {
  tags: ['!visual'],
  render: () => (
    <Container size="sm" py="6">
      <Card.Root>
        <Card.Title>Team</Card.Title>
        <Text as="p" size="sm" tone="muted">
          <Text size="4xl" weight="bold" tone="default">
            $12
          </Text>{' '}
          per person, each month
        </Text>
      </Card.Root>
    </Container>
  ),
};
