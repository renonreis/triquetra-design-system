import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { Icon } from '../../icons/icons.js';
import { Badge, type BadgeProps } from './badge.js';

const TONES = [
  ['neutral', 'Draft'],
  ['positive', 'Active'],
  ['warning', 'Pending'],
  ['negative', 'Failed'],
  ['informative', 'New'],
  ['notice', 'Updated'],
  ['highlight', 'Featured'],
] as const;
const sizes = ['sm', 'md'] as const;
const emphases = ['soft', 'strong'] as const;

const meta = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs', 'visual'],
  args: { tone: 'neutral', size: 'md', emphasis: 'soft', dot: false, children: 'Draft' },
  argTypes: {
    tone: { control: 'inline-radio', options: TONES.map(([tone]) => tone) },
    size: { control: 'inline-radio', options: sizes },
    emphasis: { control: 'inline-radio', options: emphases },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Positive: Story = { args: { tone: 'positive', children: 'Active' } };

export const Warning: Story = { args: { tone: 'warning', children: 'Pending' } };

export const Negative: Story = { args: { tone: 'negative', children: 'Failed' } };

export const Informative: Story = { args: { tone: 'informative', children: 'New' } };

export const Notice: Story = { args: { tone: 'notice', children: 'Updated' } };

export const Highlight: Story = { args: { tone: 'highlight', children: 'Featured' } };

export const Sizes: Story = {
  tags: ['visual-brand'],
  render: (args: BadgeProps) => (
    <div className="flex flex-col gap-3">
      {sizes.map((size) => (
        <div key={size} className="flex items-center gap-2">
          {TONES.map(([tone, label]) => (
            <Badge key={tone} {...args} tone={tone} size={size}>
              {label}
            </Badge>
          ))}
        </div>
      ))}
    </div>
  ),
};

const COUNTS = [
  ['neutral', '3', 'unread messages'],
  ['negative', '12', 'failed jobs'],
  ['informative', '99+', 'new comments'],
] as const;

export const Count: Story = {
  render: (args: BadgeProps) => (
    <div className="flex items-center gap-2">
      {COUNTS.map(([tone, count, context]) => (
        <Badge key={tone} {...args} tone={tone}>
          {count}
          <span className="sr-only"> {context}</span>
        </Badge>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('3').textContent).toBe('3 unread messages');
  },
};

/** The filled look, for a status that must stand out. Every tone in both sizes. */
export const Strong: Story = {
  args: { emphasis: 'strong' },
  render: (args: BadgeProps) => (
    <div className="flex flex-col gap-3">
      {sizes.map((size) => (
        <div key={size} className="flex items-center gap-2">
          {TONES.map(([tone, label]) => (
            <Badge key={tone} {...args} tone={tone} size={size}>
              {label}
            </Badge>
          ))}
        </div>
      ))}
    </div>
  ),
};

/** A decorative dot in the text color, soft and strong, in both sizes. */
export const Dot: Story = {
  tags: ['visual-brand'],
  args: { dot: true },
  render: (args: BadgeProps) => (
    <div className="flex flex-col gap-3">
      {(['md', 'sm'] as const).flatMap((size) =>
        emphases.map((emphasis) => (
          <div key={`${size}-${emphasis}`} className="flex items-center gap-2">
            {TONES.map(([tone, label]) => (
              <Badge key={tone} {...args} tone={tone} emphasis={emphasis} size={size}>
                {label}
              </Badge>
            ))}
          </div>
        )),
      )}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const dot = within(canvasElement).getAllByText('Failed')[0]?.querySelector('[data-part="dot"]');
    await expect(dot).toHaveAttribute('aria-hidden', 'true');
  },
};

/** An `svg` passed as a direct child is 12 px (`sm`) or 16 px (`md`). */
export const WithIcon: Story = {
  render: (args: BadgeProps) => (
    <div className="flex flex-col gap-3">
      {(['md', 'sm'] as const).map((size) => (
        <div key={size} data-size={size} className="flex items-center gap-2">
          <Badge {...args} tone="informative" emphasis="strong" size={size}>
            <Icon name="information-line" />
            Info
          </Badge>
          <Badge {...args} tone="positive" size={size}>
            <Icon name="check-line" />
            Done
          </Badge>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    for (const [size, width] of [
      ['md', 16],
      ['sm', 12],
    ] as const) {
      for (const svg of canvasElement.querySelectorAll(`[data-size="${size}"] svg`)) {
        await expect(svg.getBoundingClientRect().width).toBe(width);
      }
    }
  },
};
