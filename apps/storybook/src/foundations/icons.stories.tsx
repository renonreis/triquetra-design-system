import type { Meta, StoryObj } from '@storybook/react-vite';
import { ICON_PATHS, Icon, type IconName } from '../../../../packages/react/src/icons/icons.js';

const meta = {
  title: 'Foundations/Icons',
  parameters: { layout: 'padded' },
  tags: ['!autodocs', 'visual'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/** Where each icon is drawn (spec 0011). */
const USES: Record<IconName, string> = {
  'arrow-down-s-line': 'Select indicator, Menu.Indicator',
  'check-line': 'Select item, Checkbox',
  'subtract-line': 'Checkbox indeterminate',
  'close-line': 'Select clear, Dialog, Popover and Toast close',
  'information-line': 'Alert informative and neutral, Toast info',
  'checkbox-circle-line': 'Alert positive, Toast success',
  'alert-line': 'Alert warning',
  'close-circle-line': 'Alert negative, Toast error',
  'megaphone-line': 'Alert notice',
  'star-line': 'Alert highlight',
};

/** The icons the components draw, from Remix Icon, at 16 and 20 px. */
export const Set: Story = {
  render: () => (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(16rem,1fr))] gap-6 font-body">
      {(Object.keys(ICON_PATHS) as IconName[]).map((name) => (
        <li key={name} className="flex items-center gap-3 text-fg-default">
          <span className="flex shrink-0 items-center gap-2">
            <Icon name={name} width={16} height={16} />
            <Icon name={name} width={20} height={20} />
          </span>
          <span className="flex flex-col">
            <code className="font-mono text-sm">{name}</code>
            <span className="text-xs text-fg-muted">{USES[name]}</span>
          </span>
        </li>
      ))}
    </ul>
  ),
};
