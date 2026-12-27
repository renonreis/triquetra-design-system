import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, type ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { axe } from '../../test/axe.js';
import { Button } from '../button/index.js';
import { Menu, type MenuItemProps, type MenuRootProps } from './menu.js';
import { menuVariants } from './menu.variants.js';
import { Icon, ICON_PATHS } from '../../icons/icons.js';

const Example = ({
  duplicate,
  ...props
}: MenuRootProps & { duplicate?: Partial<MenuItemProps> }) => (
  <>
    <Menu.Root {...props}>
      <Menu.Trigger asChild>
        <Button variant="neutral">Actions</Button>
      </Menu.Trigger>
      <Menu.Content>
        <Menu.Item value="edit">Edit</Menu.Item>
        <Menu.Item value="duplicate" {...duplicate}>
          Duplicate
        </Menu.Item>
        <Menu.Item value="archive" disabled>
          Archive
        </Menu.Item>
        <Menu.Separator />
        <Menu.Item value="delete">Delete</Menu.Item>
      </Menu.Content>
    </Menu.Root>
    <button type="button">Elsewhere</button>
  </>
);

const trigger = () => screen.getByRole('button', { name: 'Actions' });
const opened = () => screen.findByRole('menu', { name: 'Actions' });
const closed = () => waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
const item = (name: string) => screen.getByRole('menuitem', { name });
const highlighted = () => document.querySelector('[data-part="item"][data-highlighted]');
// Ark moves focus and the highlight in the next frame.
const frames = () => act(() => new Promise((resolve) => setTimeout(resolve, 60)));
const content = () => document.querySelector('[data-scope="menu"][data-part="content"]');

describe('Menu', () => {
  it('renders nothing of the list while closed (AC-6, AC-7, AC-8)', () => {
    render(<Example />);
    expect(content()).not.toBeInTheDocument();
    expect(trigger()).toHaveAttribute('aria-haspopup', 'menu');
    expect(trigger()).toHaveAttribute('aria-expanded', 'false');
    expect(trigger()).not.toHaveAttribute('aria-controls');
  });

  it('opens and closes on trigger click, with no item highlighted, and reports each change (AC-7)', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(<Example onOpenChange={onOpenChange} />);
    await user.click(trigger());
    await opened();
    await frames();
    expect(highlighted()).toBeNull();
    expect(onOpenChange).toHaveBeenLastCalledWith(expect.objectContaining({ open: true }));
    await user.click(trigger());
    await closed();
    expect(onOpenChange).toHaveBeenLastCalledWith(expect.objectContaining({ open: false }));
  });

  it.each(['{Enter}', ' ', '{ArrowDown}'])(
    'opens with the key "%s" on the first enabled item (AC-7)',
    async (key) => {
      const user = userEvent.setup();
      render(<Example />);
      await user.tab();
      await user.keyboard(key);
      const menu = await opened();
      await waitFor(() => {
        expect(highlighted()).toBe(item('Edit'));
      });
      await waitFor(() => expect(menu).toHaveFocus());
      expect(menu).toHaveAttribute('aria-activedescendant', item('Edit').id);
    },
  );

  it('opens with ArrowUp on the last enabled item (AC-7)', async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.tab();
    await user.keyboard('{ArrowUp}');
    await opened();
    await waitFor(() => {
      expect(highlighted()).toBe(item('Delete'));
    });
  });

  it('respects a controlled open (AC-7)', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(<Example open={false} onOpenChange={onOpenChange} />);
    await user.click(trigger());
    expect(onOpenChange).toHaveBeenCalledWith(expect.objectContaining({ open: true }));
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('moves with the arrows, skips disabled items, does not wrap, and supports Home, End and typeahead (AC-7)', async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.tab();
    await user.keyboard('{Enter}');
    await opened();
    await waitFor(() => {
      expect(highlighted()).toBe(item('Edit'));
    });
    await user.keyboard('{ArrowDown}');
    expect(highlighted()).toBe(item('Duplicate'));
    await user.keyboard('{ArrowDown}');
    expect(highlighted()).toBe(item('Delete'));
    await user.keyboard('{ArrowDown}');
    expect(highlighted()).toBe(item('Delete'));
    await user.keyboard('{Home}');
    expect(highlighted()).toBe(item('Edit'));
    await user.keyboard('{ArrowUp}');
    expect(highlighted()).toBe(item('Edit'));
    await user.keyboard('{End}');
    expect(highlighted()).toBe(item('Delete'));
    await user.keyboard('d');
    expect(highlighted()).toBe(item('Duplicate'));
  });

  it('runs an item with Enter: onSelect gets its value, the item onSelect runs, focus returns (AC-7)', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    const onItemSelect = vi.fn();
    render(<Example onSelect={onSelect} duplicate={{ onSelect: onItemSelect }} />);
    await user.tab();
    await user.keyboard('{Enter}');
    await opened();
    await waitFor(() => {
      expect(highlighted()).toBe(item('Edit'));
    });
    await user.keyboard('{ArrowDown}{Enter}');
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ value: 'duplicate' }));
    expect(onItemSelect).toHaveBeenCalledOnce();
    await closed();
    await waitFor(() => expect(trigger()).toHaveFocus());
  });

  it('runs an item on click and closes (AC-7)', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<Example onSelect={onSelect} />);
    await user.click(trigger());
    await opened();
    await user.click(item('Duplicate'));
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ value: 'duplicate' }));
    await closed();
  });

  it('stays open with closeOnSelect off on Root or on one Item (AC-7)', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    const { unmount } = render(<Example onSelect={onSelect} closeOnSelect={false} />);
    await user.click(trigger());
    await opened();
    await user.click(item('Edit'));
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ value: 'edit' }));
    await frames();
    expect(screen.getByRole('menu')).toBeInTheDocument();
    unmount();

    render(<Example onSelect={onSelect} duplicate={{ closeOnSelect: false }} />);
    await user.click(trigger());
    await opened();
    await user.click(item('Duplicate'));
    expect(onSelect).toHaveBeenLastCalledWith(expect.objectContaining({ value: 'duplicate' }));
    await frames();
    expect(screen.getByRole('menu')).toBeInTheDocument();
    await user.click(item('Edit'));
    await closed();
  });

  it('ignores a click on a disabled item and stays open (AC-7)', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<Example onSelect={onSelect} />);
    await user.click(trigger());
    await opened();
    await user.click(item('Archive'));
    await frames();
    expect(onSelect).not.toHaveBeenCalled();
    expect(screen.getByRole('menu')).toBeInTheDocument();
  });

  it('closes on Escape, returning focus to the trigger, and on an outside press (AC-7)', async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.click(trigger());
    await opened();
    await frames();
    await user.keyboard('{Escape}');
    await closed();
    await waitFor(() => expect(content()).not.toBeInTheDocument());
    await waitFor(() => expect(trigger()).toHaveFocus());

    await user.click(trigger());
    await opened();
    await frames();
    await user.click(screen.getByRole('button', { name: 'Elsewhere' }));
    await closed();
  });

  it('has the menu roles, names and states (AC-8)', async () => {
    const user = userEvent.setup();
    render(
      <Menu.Root>
        <Menu.Trigger>Project</Menu.Trigger>
        <Menu.Content>
          <Menu.ItemGroup>
            <Menu.ItemGroupLabel>Share</Menu.ItemGroupLabel>
            <Menu.Item value="copy-link">Copy link</Menu.Item>
            <Menu.Item value="invite" disabled>
              Invite people
            </Menu.Item>
          </Menu.ItemGroup>
          <Menu.Separator />
          <Menu.Item value="rename">Rename</Menu.Item>
        </Menu.Content>
      </Menu.Root>,
    );
    const button = screen.getByRole('button', { name: 'Project' });
    await user.click(button);
    const menu = await screen.findByRole('menu', { name: 'Project' });
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(button).toHaveAttribute('aria-controls', menu.id);
    const group = within(menu).getByRole('group', { name: 'Share' });
    expect(within(group).getAllByRole('menuitem')).toHaveLength(2);
    expect(screen.getByRole('menuitem', { name: 'Invite people' })).toHaveAttribute(
      'aria-disabled',
      'true',
    );
    const separator = within(menu).getByRole('separator');
    expect(separator.tagName).toBe('HR');
    for (const menuitem of within(menu).getAllByRole('menuitem')) {
      expect(menuitem).toHaveAttribute('tabindex', '-1');
    }
  });

  it('renders a link item with asChild, never a Tab stop, and blocks a disabled link (AC-6, AC-7, AC-8)', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const clicks: MouseEvent[] = [];
    const record = (event: MouseEvent) => clicks.push(event);
    document.addEventListener('click', record);
    render(
      <Menu.Root>
        <Menu.Trigger>Go to</Menu.Trigger>
        <Menu.Content>
          <Menu.Item value="docs" asChild>
            <a href="#docs">Docs</a>
          </Menu.Item>
          <Menu.Item value="billing" asChild disabled onClick={onClick}>
            <a href="#billing">Billing</a>
          </Menu.Item>
        </Menu.Content>
      </Menu.Root>,
    );
    await user.click(screen.getByRole('button', { name: 'Go to' }));
    const menu = await screen.findByRole('menu', { name: 'Go to' });
    const docs = screen.getByRole('menuitem', { name: 'Docs' });
    expect(docs.tagName).toBe('A');
    expect(docs).toHaveAttribute('href', '#docs');
    expect(docs).toHaveAttribute('tabindex', '-1');
    await waitFor(() => expect(menu).toHaveFocus());
    await user.tab();
    expect(menu).toHaveFocus();
    await user.tab({ shift: true });
    expect(menu).toHaveFocus();
    expect(screen.getByRole('menu')).toBeInTheDocument();

    await user.click(screen.getByRole('menuitem', { name: 'Billing' }));
    document.removeEventListener('click', record);
    expect(onClick).toHaveBeenCalledOnce();
    expect(clicks.at(-1)?.defaultPrevented).toBe(true);
    expect(screen.getByRole('menu')).toBeInTheDocument();
  });

  it('renders the list in a portal in document.body (AC-6)', () => {
    const { container } = render(<Example open />);
    const menu = screen.getByRole('menu');
    expect(container).not.toContainElement(menu);
    expect(document.body).toContainElement(menu);
  });

  it('defaults to bottom-start and lets the caller override it (AC-6)', async () => {
    const { unmount } = render(<Example open />);
    await waitFor(() =>
      expect(screen.getByRole('menu')).toHaveAttribute('data-placement', 'bottom-start'),
    );
    unmount();
    render(<Example open positioning={{ placement: 'top-end' }} />);
    await waitFor(() =>
      expect(screen.getByRole('menu')).toHaveAttribute('data-placement', 'top-end'),
    );
  });

  it('limits the list to the space left by default, and not when fitViewport is off (AC-9)', () => {
    const { unmount } = render(<Example open />);
    const positioner = () => screen.getByRole('menu').parentElement;
    expect(positioner()?.getAttribute('style')).toContain('max-width');
    unmount();
    render(<Example open positioning={{ fitViewport: false }} />);
    expect(positioner()?.getAttribute('style')).not.toContain('max-width');
  });

  it('lets the caller override lazyMount and unmountOnExit (AC-6)', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<Example lazyMount={false} />);
    expect(content()).toBeInTheDocument();
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    unmount();
    render(<Example unmountOnExit={false} />);
    await user.click(trigger());
    await opened();
    await user.keyboard('{Escape}');
    await closed();
    expect(content()).toBeInTheDocument();
  });

  it('forwards refs, spreads props and merges className on every part (AC-6, AC-9)', () => {
    const refs = {
      trigger: createRef<HTMLButtonElement>(),
      content: createRef<HTMLDivElement>(),
      item: createRef<HTMLDivElement>(),
      group: createRef<HTMLDivElement>(),
      label: createRef<HTMLDivElement>(),
      separator: createRef<HTMLHRElement>(),
    };
    render(
      <Menu.Root open>
        <Menu.Trigger ref={refs.trigger} data-extra="trigger" className="mt-2">
          Open
        </Menu.Trigger>
        <Menu.Content ref={refs.content} data-extra="content" className="w-md max-w-md">
          <Menu.ItemGroup ref={refs.group} data-extra="group" className="gap-2">
            <Menu.ItemGroupLabel ref={refs.label} data-extra="label" className="text-sm">
              Group
            </Menu.ItemGroupLabel>
            <Menu.Item ref={refs.item} value="one" data-extra="item" className="min-h-10">
              One
            </Menu.Item>
          </Menu.ItemGroup>
          <Menu.Separator ref={refs.separator} data-extra="separator" className="my-1" />
        </Menu.Content>
      </Menu.Root>,
    );
    for (const [name, ref] of Object.entries(refs)) {
      expect(ref.current).toHaveAttribute('data-extra', name);
    }
    expect(refs.trigger.current).toHaveClass('mt-2', 'focus-visible:focus-ring');
    expect(refs.content.current).toHaveClass('w-md', 'max-w-md', 'bg-bg-surface');
    expect(refs.content.current).not.toHaveClass('max-w-xs');
    expect(refs.group.current).toHaveClass('gap-2');
    expect(refs.group.current).not.toHaveClass('gap-1');
    expect(refs.label.current).toHaveClass('text-sm');
    expect(refs.label.current).not.toHaveClass('text-xs');
    expect(refs.item.current).toHaveClass('min-h-10', 'rounded-control');
    expect(refs.item.current).not.toHaveClass('min-h-8');
    expect(refs.separator.current).toHaveClass('my-1', 'bg-border-default');
  });

  it('lets the caller set the tabIndex of an item (AC-6)', () => {
    render(
      <Menu.Root open>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Content>
          <Menu.Item value="one" tabIndex={0}>
            One
          </Menu.Item>
        </Menu.Content>
      </Menu.Root>,
    );
    expect(screen.getByRole('menuitem', { name: 'One' })).toHaveAttribute('tabindex', '0');
  });

  it('exposes every slot in menuVariants (AC-6, AC-10)', () => {
    const styles = menuVariants();
    expect(styles.positioner()).toContain('min-w-0!');
    expect(styles.content()).toContain('min-w-24');
    expect(styles.content()).toContain('max-w-xs');
    expect(styles.item()).toContain('data-highlighted:bg-bg-subtle');
    expect(styles.itemGroup()).toContain('gap-1');
    expect(styles.itemGroupLabel()).toContain('text-fg-muted');
    expect(styles.separator()).toContain('-mx-1');
    expect(styles.trigger()).toContain('focus-visible:focus-ring');
  });

  describe('tone of an item', () => {
    const ToneExample = (props: MenuRootProps) => (
      <Menu.Root {...props}>
        <Menu.Trigger>Project</Menu.Trigger>
        <Menu.Content>
          <Menu.Item value="rename">Rename</Menu.Item>
          <Menu.Item value="duplicate" tone="neutral">
            Duplicate
          </Menu.Item>
          <Menu.Separator />
          <Menu.Item value="leave" tone="negative" disabled>
            Leave project
          </Menu.Item>
          <Menu.Item value="delete" tone="negative" className="min-h-10">
            <Icon name="close-line" />
            Delete project
          </Menu.Item>
        </Menu.Content>
      </Menu.Root>
    );

    it('is neutral by default and colors only the negative items', () => {
      render(<ToneExample open />);
      expect(item('Rename')).toHaveClass('text-fg-default');
      expect(item('Rename').className).toBe(item('Duplicate').className);
      expect(item('Delete project')).toHaveClass('text-status-negative-fg', 'text-sm', 'min-h-10');
      expect(item('Delete project')).not.toHaveClass('text-fg-default');
      expect(item('Delete project')).not.toHaveAttribute('tone');
    });

    it('keeps the disabled color on a disabled negative item', () => {
      render(<ToneExample open />);
      expect(item('Leave project')).toHaveAttribute('data-disabled');
      expect(item('Leave project')).toHaveClass('data-disabled:text-fg-disabled');
    });

    it('runs a negative item like any other, and not a disabled one', async () => {
      const user = userEvent.setup();
      const onSelect = vi.fn();
      render(<ToneExample onSelect={onSelect} />);
      await user.click(screen.getByRole('button', { name: 'Project' }));
      await screen.findByRole('menu');
      await user.click(item('Leave project'));
      expect(onSelect).not.toHaveBeenCalled();
      await user.click(item('Delete project'));
      expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ value: 'delete' }));
      await closed();
    });

    it('has no axe violations', async () => {
      const { container } = render(<ToneExample open />);
      const menu = await screen.findByRole('menu');
      expect(await axe(container)).toHaveNoViolations();
      expect(await axe(menu)).toHaveNoViolations();
    });
  });

  it('throws outside Menu.Root, as Ark does (AC-6)', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() => render(<Menu.Trigger>Open</Menu.Trigger>)).toThrow();
    error.mockRestore();
  });

  it('has no axe violations closed and open (AC-11)', async () => {
    const { container, unmount } = render(<Example />);
    expect(await axe(container)).toHaveNoViolations();
    unmount();
    const open = render(
      <Menu.Root open>
        <Menu.Trigger>Project</Menu.Trigger>
        <Menu.Content>
          <Menu.ItemGroup>
            <Menu.ItemGroupLabel>Project</Menu.ItemGroupLabel>
            <Menu.Item value="rename">Rename</Menu.Item>
            <Menu.Item value="archive" disabled>
              Archive
            </Menu.Item>
          </Menu.ItemGroup>
          <Menu.Separator />
          <Menu.Item value="delete">Delete</Menu.Item>
        </Menu.Content>
      </Menu.Root>,
    );
    const menu = await screen.findByRole('menu');
    expect(await axe(open.container)).toHaveNoViolations();
    expect(await axe(menu)).toHaveNoViolations();
  });

  describe('Indicator and item icons (spec 0011)', () => {
    const IconsExample = (props: MenuRootProps & { indicator?: ReactNode }) => {
      const { indicator, ...rootProps } = props;
      return (
        <Menu.Root {...rootProps}>
          <Menu.Trigger asChild>
            <Button variant="neutral">
              Actions
              {indicator ?? <Menu.Indicator data-testid="indicator" />}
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
    };
    const indicator = () => screen.getByTestId('indicator');

    it('renders the chevron, decorative, inside the trigger (AC-9)', () => {
      render(<IconsExample />);
      const node = indicator();
      expect(node).toHaveAttribute('data-scope', 'menu');
      expect(node).toHaveAttribute('data-part', 'indicator');
      expect(node).toHaveAttribute('aria-hidden', 'true');
      expect(trigger()).toContainElement(node);
      const svg = node.querySelector('svg');
      expect(svg).toHaveAttribute('data-icon', 'arrow-down-s-line');
      expect(svg?.querySelector('path')).toHaveAttribute('d', ICON_PATHS['arrow-down-s-line']);
      expect(node).toHaveClass('size-4', 'shrink-0', 'data-[state=open]:rotate-180');
    });

    it('keeps the trigger named by its text (AC-9)', () => {
      render(<IconsExample />);
      expect(screen.getByRole('button', { name: 'Actions' })).toBe(trigger());
    });

    it('follows the open state with data-state (AC-9)', async () => {
      const user = userEvent.setup();
      render(<IconsExample />);
      expect(indicator()).toHaveAttribute('data-state', 'closed');
      await user.click(trigger());
      await opened();
      expect(indicator()).toHaveAttribute('data-state', 'open');
      await user.keyboard('{Escape}');
      await closed();
      expect(indicator()).toHaveAttribute('data-state', 'closed');
    });

    it('forwards its ref, spreads props, merges className and stays hidden (AC-9)', () => {
      const ref = createRef<HTMLDivElement>();
      render(
        <IconsExample
          indicator={
            <Menu.Indicator
              ref={ref}
              data-testid="indicator"
              id="chevron"
              className="ms-auto size-5"
              aria-hidden="false"
            />
          }
        />,
      );
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
      expect(ref.current).toHaveAttribute('id', 'chevron');
      expect(ref.current).toHaveClass('ms-auto', 'size-5');
      expect(ref.current).not.toHaveClass('size-4');
      expect(ref.current).toHaveAttribute('aria-hidden', 'true');
    });

    it('renders its children in place of the chevron (AC-9)', () => {
      render(
        <IconsExample
          indicator={
            <Menu.Indicator data-testid="indicator">
              <Icon name="check-line" />
            </Menu.Indicator>
          }
        />,
      );
      const icons = indicator().querySelectorAll('svg');
      expect(icons).toHaveLength(1);
      expect(icons[0]).toHaveAttribute('data-icon', 'check-line');
    });

    it('takes asChild (AC-9)', () => {
      render(
        <IconsExample
          indicator={
            <Menu.Indicator asChild>
              <span data-testid="indicator" />
            </Menu.Indicator>
          }
        />,
      );
      expect(indicator().tagName).toBe('SPAN');
      expect(indicator()).toHaveAttribute('data-part', 'indicator');
      expect(indicator()).toHaveAttribute('aria-hidden', 'true');
    });

    it('sizes a direct svg child of an item to 16 px and keeps the item name (AC-9)', async () => {
      render(<IconsExample open />);
      await opened();
      const approve = item('Approve');
      expect(approve).toHaveClass('[&>svg]:size-4', '[&>svg]:shrink-0');
      expect(approve.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
      expect(approve.firstElementChild?.tagName.toLowerCase()).toBe('svg');
    });

    it('exposes the indicator slot in menuVariants (AC-9)', () => {
      expect(menuVariants().indicator()).toContain('rotate-180');
    });

    it('has no axe violations closed and open with icons (AC-11)', async () => {
      const { container, unmount } = render(<IconsExample />);
      expect(await axe(container)).toHaveNoViolations();
      unmount();
      const open = render(<IconsExample open />);
      const menu = await screen.findByRole('menu');
      expect(await axe(open.container)).toHaveNoViolations();
      expect(await axe(menu)).toHaveNoViolations();
    });
  });
});
