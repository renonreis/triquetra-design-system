import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button/index.js';
import { Card } from '../card/index.js';
import { Field } from '../field/index.js';
import { Flex } from '../flex/index.js';
import { Grid } from '../grid/index.js';
import { Container } from './container.js';
import * as styles from './container.variants.js';

const SPACE = { control: 'select', options: Object.keys(styles.pt) } as const;

const card = (title: string, description: string) => (
  <Card.Root>
    <Card.Header>
      <Card.Title>{title}</Card.Title>
      <Card.Description>{description}</Card.Description>
    </Card.Header>
  </Card.Root>
);

const meta = {
  title: 'Components/Container',
  component: Container,
  tags: ['autodocs', 'visual'],
  parameters: { layout: 'fullscreen' },
  args: { size: 'lg', py: '8' },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'lg'] },
    py: SPACE,
    pt: SPACE,
    pb: SPACE,
  },
  render: (args) => (
    <Container {...args}>
      <Flex direction="column" gap="4">
        {card('Weekly summary', 'What changed in your projects since Monday.')}
        <Grid columns={{ initial: '1', md: '2' }} gap="4">
          {card('Reports', 'What changed in the last month.')}
          {card('Members', 'Who can open each project.')}
        </Grid>
      </Flex>
    </Container>
  ),
} satisfies Meta<typeof Container>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A page. The space at its sides is 20 px on a phone, 32 px from 768 px and 64 px from 1024 px. */
export const Default: Story = {};

/** A form alone in the page: in the middle, up to 640 px wide. */
export const Small: Story = {
  tags: ['!visual'],
  args: { size: 'sm' },
  render: (args) => (
    <Container {...args}>
      <Card.Root asChild variant="elevated" size="lg">
        <form
          aria-labelledby="sign-in-title"
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <Card.Title id="sign-in-title">Sign in</Card.Title>
          <Flex direction="column" gap="4">
            <Field.Root>
              <Field.Label>Email</Field.Label>
              <Field.Input type="email" autoComplete="email" />
            </Field.Root>
            <Field.Root>
              <Field.Label>Password</Field.Label>
              <Field.Input type="password" autoComplete="current-password" />
            </Field.Root>
            <Button type="submit">Sign in</Button>
          </Flex>
        </form>
      </Card.Root>
    </Container>
  ),
};
