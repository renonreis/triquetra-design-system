import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test';
import { Button } from '../button/index.js';
import { Dialog } from '../dialog/index.js';
import { Icon } from '../../icons/icons.js';
import { Menu, type MenuRootProps } from './menu.js';

const actionsContent = ({ first = 'Edit' }: { first?: string } = {}) => (
  <Menu.Content>
    <Menu.Item value="edit">{first}</Menu.Item>
    <Menu.Item value="duplicate">Duplicate</Menu.Item>
    <Menu.Item value="archive" disabled>
      Archive
    </Menu.Item>
    <Menu.Separator />
    <Menu.Item value="delete">Delete</Menu.Item>
  </Menu.Content>
);

const example = (props: MenuRootProps) => (
  <Menu.Root {...props}>
    <Menu.Trigger asChild>
      <Button variant="neutral">Actions</Button>
    </Menu.Trigger>
    {actionsContent()}
  </Menu.Root>
);

const LONG_LABEL = 'Edit the project settings and every member permission at once';

const longExample = (props: MenuRootProps) => (
  <Menu.Root {...props}>
    <Menu.Trigger asChild>
      <Button variant="neutral">Actions</Button>
    </Menu.Trigger>
    {actionsContent({ first: LONG_LABEL })}
  </Menu.Root>
);

const menuTrigger = () => {
  const trigger = document.querySelector('[data-scope="menu"][data-part="trigger"]');
  if (!trigger) throw new Error('Menu trigger not found');
  return trigger;
};

/**
 * Waits until Ark has positioned the open list, so the screenshot never races it: the placement
 * attribute is set before Floating UI computes the position, so this also checks the list sits
 * 8 px (the gutter) below the trigger. `startEdge` also checks it is aligned with the trigger's
 * start edge (off in `Narrow`, where Floating UI's shift moves it).
 */
const waitForPlacement =
  ({ startEdge = true } = {}) =>
  async () => {
    await waitFor(async () => {
      const list = screen.getByRole('menu');
      const l = list.getBoundingClientRect();
      const t = menuTrigger().getBoundingClientRect();
      await expect(list).toHaveAttribute('data-placement', 'bottom-start');
      await expect(l.top - t.bottom).toBeGreaterThanOrEqual(7);
      await expect(l.top - t.bottom).toBeLessThanOrEqual(9);
      if (startEdge) await expect(Math.abs(l.left - t.left)).toBeLessThanOrEqual(1);
    });
  };

/**
 * Visual stories show the menu as a pointer opens it. Ark focuses the list on open, even when
 * `open` is set from the first render, and with no pointer event before it Chromium shows the
 * list's keyboard focus ring. So, once placed, wait for that focus and blur the list: `open` is
 * controlled, so the menu stays open and keeps its highlight.
 */
const pointerOpened = async () => {
  await waitForPlacement()();
  const list = screen.getByRole('menu');
  await waitFor(() => expect(list).toHaveFocus());
  list.blur();
  await expect(list).not.toHaveFocus();
  await expect(list).toBeVisible();
};

const meta = {
  title: 'Components/Menu',
  component: Menu.Root,
  tags: ['autodocs', 'visual'],
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div className="flex min-h-dvh items-center justify-center">
        <Story />
      </div>
    ),
  ],
  render: example,
} satisfies Meta<typeof Menu.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { open: true }, play: pointerOpened };

/** Pointer hover and the keyboard highlight look the same. */
export const Highlighted: Story = {
  args: { open: true, defaultHighlightedValue: 'duplicate' },
  play: pointerOpened,
};

const groupsExample = (props: MenuRootProps) => (
  <Menu.Root {...props}>
    <Menu.Trigger asChild>
      <Button variant="neutral">Project</Button>
    </Menu.Trigger>
    <Menu.Content>
      <Menu.ItemGroup>
        <Menu.ItemGroupLabel>Project</Menu.ItemGroupLabel>
        <Menu.Item value="rename">Rename</Menu.Item>
        <Menu.Item value="duplicate">Duplicate</Menu.Item>
      </Menu.ItemGroup>
      <Menu.Separator />
      <Menu.ItemGroup>
        <Menu.ItemGroupLabel>Share</Menu.ItemGroupLabel>
        <Menu.Item value="copy-link">Copy link</Menu.Item>
        <Menu.Item value="invite">Invite people</Menu.Item>
      </Menu.ItemGroup>
    </Menu.Content>
  </Menu.Root>
);

export const Groups: Story = {
  tags: ['visual-brand'],
  args: { open: true },
  render: groupsExample,
  play: pointerOpened,
};

/** The list hugs its items up to 320 px; a longer label wraps, never truncated. */
export const LongLabel: Story = {
  args: { open: true },
  render: longExample,
  play: pointerOpened,
};

const iconsExample = (props: MenuRootProps) => (
  <Menu.Root {...props}>
    <Menu.Trigger asChild>
      <Button variant="neutral">
        Actions
        <Menu.Indicator />
      </Button>
    </Menu.Trigger>
    <Menu.Content>
      <Menu.Item value="approve">
        <Icon name="check-line" />
        Approve
      </Menu.Item>
      <Menu.Item value="reject">
        <Icon name="close-line" />
        Reject
      </Menu.Item>
    </Menu.Content>
  </Menu.Root>
);

const indicator = () => {
  const node = document.querySelector('[data-scope="menu"][data-part="indicator"]');
  if (!node) throw new Error('Menu indicator not found');
  return node;
};

/** The trigger's chevron (`Menu.Indicator`) while closed. */
export const IndicatorClosed: Story = {
  render: iconsExample,
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', { name: 'Actions' });
    await expect(indicator()).toHaveAttribute('data-state', 'closed');
    await expect(indicator()).toHaveAttribute('aria-hidden', 'true');
    await expect(trigger.contains(indicator())).toBe(true);
  },
};

/** Open: the chevron turns, and each item has a 16 px icon before its label. */
export const WithIcons: Story = {
  args: { open: true },
  render: iconsExample,
  play: async () => {
    await pointerOpened();
    await expect(indicator()).toHaveAttribute('data-state', 'open');
    const icon = screen.getByRole('menuitem', { name: 'Approve' }).querySelector('svg');
    await expect(icon?.getBoundingClientRect().width).toBe(16);
  },
};

const negativeExample = (props: MenuRootProps) => (
  <Menu.Root {...props}>
    <Menu.Trigger asChild>
      <Button variant="neutral">Project</Button>
    </Menu.Trigger>
    <Menu.Content>
      <Menu.Item value="rename">Rename</Menu.Item>
      <Menu.Item value="archive" disabled>
        Archive
      </Menu.Item>
      <Menu.Separator />
      <Menu.Item value="remove-members" tone="negative" disabled>
        <Icon name="subtract-line" />
        Remove members
      </Menu.Item>
      <Menu.Item value="delete" tone="negative">
        <Icon name="close-line" />
        Delete project
      </Menu.Item>
    </Menu.Content>
  </Menu.Root>
);

/** The color of a token as the browser computes it, to compare with an element's. */
const tokenColor = (token: string) => {
  const probe = document.createElement('span');
  probe.style.color = `var(--tq-color-${token})`;
  document.body.append(probe);
  const { color } = getComputedStyle(probe);
  probe.remove();
  return color;
};

const expectItemColor = async (name: string, token: string) => {
  const node = screen.getByRole('menuitem', { name });
  await expect(getComputedStyle(node).color).toBe(tokenColor(token));
  const path = node.querySelector('svg path');
  if (path) await expect(getComputedStyle(path).fill).toBe(tokenColor(token));
};

/**
 * `tone="negative"` marks an action that destroys something. Color alone is not enough, so the
 * label names the action. A disabled item keeps the disabled color.
 */
export const Negative: Story = {
  args: { open: true },
  render: negativeExample,
  play: async () => {
    await pointerOpened();
    await expectItemColor('Rename', 'fg-default');
    await expectItemColor('Archive', 'fg-disabled');
    await expectItemColor('Remove members', 'fg-disabled');
    await expectItemColor('Delete project', 'status-negative-fg');
  },
};

/** The highlight is the same in both tones; the label and the icon keep the negative color. */
export const NegativeHighlighted: Story = {
  tags: ['visual-brand'],
  args: { open: true, defaultHighlightedValue: 'delete' },
  render: negativeExample,
  play: async () => {
    await pointerOpened();
    await expectItemColor('Delete project', 'status-negative-fg');
    const item = screen.getByRole('menuitem', { name: 'Delete project' });
    await expect(getComputedStyle(item).backgroundColor).toBe(tokenColor('bg-subtle'));
  },
};

const closed = () => waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
const highlighted = () => document.querySelector('[data-scope="menu"][data-highlighted]');
const expectHighlight = (name: string) =>
  waitFor(() => expect(highlighted()).toBe(screen.getByRole('menuitem', { name })));

/** Enter opens on the first item; arrows skip "Archive" and stop at the ends; Tab stays. */
export const Keyboard: Story = {
  tags: ['!visual'],
  args: { onSelect: fn() },
  play: async ({ args, canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', { name: 'Actions' });
    trigger.focus();
    await userEvent.keyboard('{Enter}');
    const menu = await screen.findByRole('menu', { name: 'Actions' });
    await expectHighlight('Edit');
    await waitFor(() => expect(menu).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    await expectHighlight('Delete');
    await userEvent.keyboard('{ArrowDown}');
    await expectHighlight('Delete');
    await userEvent.keyboard('{Home}');
    await expectHighlight('Edit');
    await userEvent.keyboard('{End}');
    await expectHighlight('Delete');
    await userEvent.keyboard('d');
    await expectHighlight('Duplicate');
    await userEvent.tab();
    await expect(menu).toHaveFocus();
    await userEvent.tab({ shift: true });
    await expect(menu).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onSelect).toHaveBeenCalledWith(
      expect.objectContaining({ value: 'duplicate' }),
    );
    await closed();
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

/** ArrowDown opens on the first item, ArrowUp on the last, Space on the first. */
export const ArrowOpen: Story = {
  tags: ['!visual'],
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', { name: 'Actions' });
    trigger.focus();
    await userEvent.keyboard('{ArrowDown}');
    await screen.findByRole('menu');
    await expectHighlight('Edit');
    await userEvent.keyboard('{Escape}');
    await closed();
    await waitFor(() => expect(trigger).toHaveFocus());
    await userEvent.keyboard('{ArrowUp}');
    await screen.findByRole('menu');
    await expectHighlight('Delete');
    await userEvent.keyboard('{Escape}');
    await closed();
    await waitFor(() => expect(trigger).toHaveFocus());
    await userEvent.keyboard(' ');
    await screen.findByRole('menu');
    await expectHighlight('Edit');
  },
};

/** A click opens with no highlight; a disabled item does nothing; an item runs and closes. */
export const Pointer: Story = {
  tags: ['!visual'],
  args: { onSelect: fn() },
  play: async ({ args, canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', { name: 'Actions' });
    await userEvent.click(trigger);
    await screen.findByRole('menu');
    await expect(highlighted()).toBeNull();
    await userEvent.click(screen.getByRole('menuitem', { name: 'Archive' }));
    await expect(args.onSelect).not.toHaveBeenCalled();
    await expect(screen.getByRole('menu')).toBeVisible();
    await userEvent.click(screen.getByRole('menuitem', { name: 'Duplicate' }));
    await expect(args.onSelect).toHaveBeenCalledWith(
      expect.objectContaining({ value: 'duplicate' }),
    );
    await closed();
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

/** `closeOnSelect={false}` on one item keeps the menu open after it runs. */
export const KeepOpen: Story = {
  tags: ['!visual'],
  args: { onSelect: fn() },
  render: (args) => (
    <Menu.Root {...args}>
      <Menu.Trigger asChild>
        <Button variant="neutral">Actions</Button>
      </Menu.Trigger>
      <Menu.Content>
        <Menu.Item value="edit">Edit</Menu.Item>
        <Menu.Item value="duplicate" closeOnSelect={false}>
          Duplicate
        </Menu.Item>
        <Menu.Item value="delete">Delete</Menu.Item>
      </Menu.Content>
    </Menu.Root>
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Actions' }));
    await userEvent.click(await screen.findByRole('menuitem', { name: 'Duplicate' }));
    await expect(args.onSelect).toHaveBeenCalledWith(
      expect.objectContaining({ value: 'duplicate' }),
    );
    await expect(screen.getByRole('menu')).toBeVisible();
  },
};

/** A press outside closes the menu. */
export const OutsideClick: Story = {
  tags: ['!visual'],
  render: (args) => (
    <div className="flex gap-4">
      {example(args)}
      <Button variant="ghost">Elsewhere</Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Actions' }));
    // Ark listens for outside presses once focus has moved into the list.
    const menu = await screen.findByRole('menu');
    await waitFor(() => expect(menu).toHaveFocus());
    await userEvent.click(canvas.getByRole('button', { name: 'Elsewhere' }));
    await closed();
  },
};

/** In a dialog, Escape closes only the menu, then the dialog. */
export const Nested: Story = {
  tags: ['!visual'],
  render: (args) => (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Button>Settings</Button>
      </Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Title>Settings</Dialog.Title>
        {example(args)}
      </Dialog.Content>
    </Dialog.Root>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Settings' }));
    const dialog = await screen.findByRole('dialog', { name: 'Settings' });
    const trigger = within(dialog).getByRole('button', { name: 'Actions' });
    await userEvent.click(trigger);
    await screen.findByRole('menu');
    await userEvent.keyboard('{Escape}');
    await closed();
    await expect(dialog).toBeVisible();
    await waitFor(() => expect(trigger).toHaveFocus());
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  },
};

/** A list taller than the space left stays inside the viewport and scrolls to the highlight. */
export const Overflow: Story = {
  tags: ['!visual'],
  render: (args) => (
    <Menu.Root {...args}>
      <Menu.Trigger asChild>
        <Button variant="neutral">Projects</Button>
      </Menu.Trigger>
      <Menu.Content>
        {Array.from({ length: 40 }, (_, i) => (
          <Menu.Item key={i} value={`project-${String(i + 1)}`}>
            Project {i + 1}
          </Menu.Item>
        ))}
      </Menu.Content>
    </Menu.Root>
  ),
  play: async ({ canvasElement }) => {
    within(canvasElement).getByRole('button', { name: 'Projects' }).focus();
    await userEvent.keyboard('{Enter}');
    const menu = await screen.findByRole('menu', { name: 'Projects' });
    await waitFor(async () => {
      const box = menu.getBoundingClientRect();
      await expect(box.top).toBeGreaterThanOrEqual(0);
      await expect(box.bottom).toBeLessThanOrEqual(window.innerHeight);
      await expect(menu.scrollHeight).toBeGreaterThan(menu.clientHeight);
    });
    await userEvent.keyboard('{End}');
    await expectHighlight('Project 40');
    await waitFor(async () => {
      const list = menu.getBoundingClientRect();
      const last = screen.getByRole('menuitem', { name: 'Project 40' }).getBoundingClientRect();
      await expect(last.top).toBeGreaterThanOrEqual(list.top);
      await expect(last.bottom).toBeLessThanOrEqual(list.bottom);
    });
  },
};

/** At 320 px wide (WCAG 1.4.10) the list shrinks and the page does not scroll sideways. */
export const Narrow: Story = {
  tags: ['!visual'],
  args: { open: true },
  render: longExample,
  parameters: {
    viewport: {
      options: { narrow: { name: 'Narrow', styles: { width: '320px', height: '568px' } } },
    },
  },
  globals: { viewport: { value: 'narrow', isRotated: false } },
  play: async () => {
    await waitForPlacement({ startEdge: false })();
    const box = screen.getByRole('menu').getBoundingClientRect();
    await expect(window.innerWidth).toBe(320);
    await expect(box.width).toBe(304);
    await expect(box.left).toBe(8);
    await expect(window.innerWidth - box.right).toBe(8);
    await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth);
  },
};
