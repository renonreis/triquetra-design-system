import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Button } from '../button/index.js';
import { Alert, type AlertRootProps } from './alert.js';

const TONES = [
  'informative',
  'neutral',
  'positive',
  'warning',
  'negative',
  'notice',
  'highlight',
] as const;

const COPY: Record<(typeof TONES)[number], [title: string, description: string]> = {
  informative: [
    'New version available',
    'Version 2.4 adds dark mode to every report. Reload the page to start using it.',
  ],
  neutral: [
    'This project is archived',
    'Everyone can still read it, but nobody can change it. Restore it from the settings page.',
  ],
  positive: [
    'Payment received',
    'We sent the receipt to your email. It can take a few minutes to show up in your inbox.',
  ],
  warning: [
    'Your trial ends in 3 days',
    'Add a payment method before it ends to keep access to your projects and reports.',
  ],
  negative: [
    'Payment failed',
    'Your card was declined. Check the card details or try another card to finish the order.',
  ],
  notice: [
    'Our terms change on June 1',
    'The main change is how long we keep deleted files. You do not need to do anything.',
  ],
  highlight: [
    'Try the new report builder',
    'Turn any table into a chart in a few clicks. It is included in your plan at no extra cost.',
  ],
};

function render({ tone = 'informative', ...args }: AlertRootProps) {
  const [title, description] = COPY[tone];
  return (
    <Alert.Root tone={tone} {...args}>
      <Alert.Indicator />
      <Alert.Content>
        <Alert.Title>{title}</Alert.Title>
        <Alert.Description>{description}</Alert.Description>
      </Alert.Content>
    </Alert.Root>
  );
}

const meta = {
  title: 'Components/Alert',
  component: Alert.Root,
  tags: ['autodocs', 'visual'],
  args: { tone: 'informative', emphasis: 'soft' },
  argTypes: {
    tone: { control: 'inline-radio', options: TONES },
    emphasis: { control: 'inline-radio', options: ['soft', 'strong'] },
  },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
  render,
} satisfies Meta<typeof Alert.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('[data-scope="alert"][data-part="root"]');
    await expect(root).not.toBeNull();
    await expect(root).not.toHaveAttribute('role');
  },
};

export const Neutral: Story = { args: { tone: 'neutral' } };

export const Positive: Story = { args: { tone: 'positive' } };

export const Warning: Story = { args: { tone: 'warning' } };

export const Negative: Story = { args: { tone: 'negative' } };

export const Notice: Story = { args: { tone: 'notice' } };

export const Highlight: Story = { args: { tone: 'highlight' } };

export const TitleOnly: Story = {
  args: { tone: 'positive' },
  render: (args) => (
    <Alert.Root {...args}>
      <Alert.Indicator />
      <Alert.Content>
        <Alert.Title>Your changes were saved.</Alert.Title>
      </Alert.Content>
    </Alert.Root>
  ),
};

export const WithoutIndicator: Story = {
  args: { tone: 'warning' },
  render: (args) => (
    <Alert.Root {...args}>
      <Alert.Content>
        <Alert.Title>Some rows were skipped</Alert.Title>
        <Alert.Description>12 rows had no email address.</Alert.Description>
      </Alert.Content>
    </Alert.Root>
  ),
};

/** The filled look, for a status that must stand out, such as a blocking error. Every tone. */
export const Strong: Story = {
  tags: ['visual-brand'],
  args: { emphasis: 'strong' },
  render: (args) => (
    <div className="flex flex-col gap-3">
      {TONES.map((tone) => (
        <div key={tone}>{render({ ...args, tone })}</div>
      ))}
    </div>
  ),
};

function withActions({ tone = 'negative', ...args }: AlertRootProps) {
  const [title, description] = COPY[tone];
  const strong = args.emphasis === 'strong';
  const main = tone === 'neutral' && !strong ? 'secondary' : 'neutral';
  return (
    <Alert.Root tone={tone} {...args}>
      <Alert.Indicator />
      <Alert.Content>
        <Alert.Title>{title}</Alert.Title>
        <Alert.Description>{description}</Alert.Description>
        <Alert.Actions>
          <Button size="sm" variant={main}>
            Open settings
          </Button>
          <Button size="sm" variant={strong ? 'neutral' : 'ghost'}>
            Contact support
          </Button>
        </Alert.Actions>
      </Alert.Content>
    </Alert.Root>
  );
}

const box = (root: HTMLElement, part: string) => {
  const element = root.querySelector(`[data-scope="alert"][data-part="${part}"]`);
  if (!element) throw new Error(`Alert ${part} not found`);
  return element.getBoundingClientRect();
};

/** One or two buttons under the description, the main one first and the other one `ghost`. */
export const Actions: Story = {
  args: { tone: 'negative' },
  render: withActions,
  play: async ({ canvasElement }) => {
    const [first, second] = within(canvasElement).getAllByRole('button');
    const top = first?.getBoundingClientRect().top ?? 0;
    // 4 px between the parts, plus the 8 px of the actions.
    await expect(Math.round(top - box(canvasElement, 'description').bottom)).toBe(12);
    await expect(second?.getBoundingClientRect().top).toBe(top);
  },
};

const everyLook = () => (
  <div className="flex flex-col gap-3">
    {(['soft', 'strong'] as const).flatMap((emphasis) =>
      TONES.map((tone) => <div key={`${emphasis} ${tone}`}>{withActions({ tone, emphasis })}</div>),
    )}
  </div>
);

/**
 * Every tone, soft and strong. On a strong alert both buttons are `neutral`. The buttons look the
 * same as outside the alert.
 */
export const ActionsTones: Story = {
  tags: ['visual-brand'],
  render: everyLook,
  play: async ({ canvasElement }) => {
    const look = (element: Element) => {
      const { width, height } = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      const { color, backgroundColor, borderRadius, padding } = style;
      const { fontFamily, fontSize, fontWeight } = style;
      const font = [fontFamily, fontSize, fontWeight];
      return { width, height, color, backgroundColor, borderRadius, padding, font };
    };
    for (const button of within(canvasElement).getAllByRole('button')) {
      const outside = document.body.appendChild(button.cloneNode(true) as Element);
      const expected = look(outside);
      outside.remove();
      await expect(look(button)).toEqual(expected);
    }
  },
};

/**
 * The focus ring keeps its color on a soft alert and takes the color of the text on a strong one.
 * The contrast of both is measured in `tokens/contrast.test.ts`.
 */
export const ActionsFocus: Story = {
  tags: ['!visual'],
  render: everyLook,
  play: async ({ canvasElement }) => {
    const probe = document.body.appendChild(document.createElement('i'));
    probe.style.color = 'var(--tq-color-border-focus)';
    const focus = getComputedStyle(probe).color;
    probe.remove();
    const buttons = within(canvasElement).getAllByRole('button');
    await expect(buttons).toHaveLength(TONES.length * 4);
    for (const [index, button] of buttons.entries()) {
      await userEvent.tab();
      await expect(button).toHaveFocus();
      const alert = button.closest('[data-part="root"]') as Element;
      const ring = index < TONES.length * 2 ? focus : getComputedStyle(alert).color;
      // The color of the ring has a transition.
      await waitFor(() => expect(getComputedStyle(button).outlineColor).toBe(ring));
      await expect(getComputedStyle(button)).toMatchObject({
        outlineStyle: 'solid',
        outlineWidth: '2px',
        outlineOffset: '2px',
      });
    }
  },
};

/** At 320 px wide (WCAG 1.4.10) the buttons wrap and the page does not scroll sideways. */
export const ActionsNarrow: Story = {
  tags: ['!visual'],
  args: { tone: 'negative' },
  parameters: {
    viewport: {
      options: { narrow: { name: 'Narrow', styles: { width: '320px', height: '568px' } } },
    },
  },
  globals: { viewport: { value: 'narrow', isRotated: false } },
  // The margin of a page. Without it, the two buttons fit on one line with no pixel to spare.
  render: (args) => <div className="p-4">{withActions(args)}</div>,
  play: async ({ canvasElement }) => {
    await expect(window.innerWidth).toBe(320);
    const buttons = within(canvasElement).getAllByRole('button');
    const [first, second] = buttons.map((button) => button.getBoundingClientRect());
    await expect(second?.top).toBeGreaterThanOrEqual(first?.bottom ?? Infinity);
    for (const button of [first, second]) {
      await expect(button?.right).toBeLessThanOrEqual(box(canvasElement, 'content').right);
    }
    await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth);
  },
};
