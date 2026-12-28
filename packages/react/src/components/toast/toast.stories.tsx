import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fireEvent, screen, userEvent, waitFor, within } from 'storybook/test';
import { Button } from '../button/index.js';
import { Dialog } from '../dialog/index.js';
import { Toast } from './toast.js';
import { createToaster } from './toaster.js';

// An app creates one, in a file of its own. Here each story starts with a new one, so the toasts of
// a story never show up in the next.
let toaster = createToaster();

const meta = {
  title: 'Components/Toast',
  component: Toast,
  tags: ['autodocs', 'visual'],
  args: { toaster },
  argTypes: { toaster: { control: false } },
  parameters: {
    docs: {
      // A toast would cover the docs page, so there each story gets a frame of its own. The code is
      // the one of the file, because what matters is the call.
      story: { inline: false, height: '320px' },
      source: { type: 'code' },
    },
  },
  beforeEach: () => {
    toaster = createToaster();
  },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Presses the button and leaves the pointer on the toast. It stops the timer, so the toast never
 * leaves before the screenshot. `fireEvent` does not move the focus, which would scroll the docs page
 * to the frame of the story.
 */
const show = async (canvasElement: HTMLElement, text: string) => {
  await fireEvent.click(within(canvasElement).getByRole('button'));
  const toast = (await screen.findByText(text)).closest<HTMLElement>('[role="status"]');
  if (!toast) throw new Error(`Toast "${text}" not found`);
  await userEvent.hover(toast);
  await waitFor(() => expect(toast).toHaveAttribute('data-paused'));
  return toast;
};

// A story that moves the focus is `!autodocs`: the docs page would scroll to its frame.

/** Something worked. It leaves after 8 seconds. */
export const Success: Story = {
  render: () => (
    <>
      <Button onClick={() => toaster.success({ title: 'File saved' })}>Save file</Button>
      <Toast toaster={toaster} />
    </>
  ),
  play: async ({ canvasElement }) => {
    const toast = await show(canvasElement, 'File saved');
    const box = toast.getBoundingClientRect();
    // 16 px from both edges, on top of the page.
    await expect(document.documentElement.clientWidth - box.right).toBe(16);
    await expect(window.innerHeight - box.bottom).toBe(16);
  },
};

/** Something failed. It stays until the person closes it. */
export const Failure: Story = {
  tags: ['visual-brand'],
  render: () => (
    <>
      <Button
        onClick={() =>
          toaster.error({
            title: 'Payment failed',
            description: 'Your card was declined. Nothing was charged.',
          })
        }
      >
        Pay
      </Button>
      <Toast toaster={toaster} />
    </>
  ),
  play: async ({ canvasElement }) => {
    await show(canvasElement, 'Payment failed');
  },
};

/** Just information, neither good nor bad. It leaves after 8 seconds. */
export const Info: Story = {
  render: () => (
    <>
      <Button
        onClick={() =>
          toaster.info({
            title: 'Export started',
            description: 'We will send the file to your email.',
          })
        }
      >
        Export
      </Button>
      <Toast toaster={toaster} />
    </>
  ),
  play: async ({ canvasElement }) => {
    await show(canvasElement, 'Export started');
  },
};

/** One action, such as "Undo". The toast stays until the person uses it or closes the toast. */
export const Action: Story = {
  render: () => (
    <>
      <Button
        onClick={() =>
          toaster.success({
            title: 'Project archived',
            action: { label: 'Undo', onClick: () => toaster.info({ title: 'Project restored' }) },
          })
        }
      >
        Archive project
      </Button>
      <Toast toaster={toaster} />
    </>
  ),
  play: async ({ canvasElement }) => {
    await show(canvasElement, 'Project archived');
  },
};

/** The newest one is on top. Each keeps its own time. */
export const Several: Story = {
  tags: ['visual-brand'],
  render: () => (
    <>
      <Button
        onClick={() => {
          toaster.error({
            title: 'Upload failed',
            description: 'The file is larger than 20 MB. Choose a smaller one.',
          });
          toaster.success({ title: 'Link copied' });
          toaster.info({ title: 'Project moved', action: { label: 'Undo', onClick: () => {} } });
        }}
      >
        Show three
      </Button>
      <Toast toaster={toaster} />
    </>
  ),
  play: async ({ canvasElement }) => {
    await show(canvasElement, 'Project moved');
    const boxes = screen.getAllByRole('status').map((toast) => toast.getBoundingClientRect());
    await expect(boxes).toHaveLength(3);
    for (const [index, box] of boxes.slice(1).entries()) {
      await expect(Math.round(box.top - (boxes[index]?.bottom ?? 0))).toBe(12);
    }
  },
};

/** Alt+T goes to the toasts, Tab goes through them, and Escape closes one and goes to the next. */
export const Keyboard: Story = {
  tags: ['!visual', '!autodocs'],
  render: Several.render,
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Show three' });
    button.focus();
    // With no toast, there is nowhere to go.
    await userEvent.keyboard('{Alt>}t{/Alt}');
    await expect(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await screen.findByText('Project moved');
    await expect(button).toHaveFocus();

    await userEvent.keyboard('{Alt>}t{/Alt}');
    const region = screen.getByRole('region', { name: 'Notifications (Alt+T)' });
    await waitFor(() => expect(region).toHaveFocus());
    const [moved, copied, failed] = screen.getAllByRole('status');
    await userEvent.tab();
    await expect(moved).toHaveFocus();
    await expect(moved).toHaveAttribute('data-paused');
    await userEvent.tab();
    await expect(screen.getByRole('button', { name: 'Undo' })).toHaveFocus();

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(moved).not.toBeInTheDocument());
    await expect(copied).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(copied).not.toBeInTheDocument());
    await expect(failed).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(failed).not.toBeInTheDocument());
    await expect(button).toHaveFocus();
    await userEvent.keyboard('{Alt>}t{/Alt}');
    await expect(button).toHaveFocus();
  },
};

const viewport = (width: number, height: number) => ({
  parameters: {
    viewport: {
      options: {
        narrow: {
          name: 'Narrow',
          styles: { width: `${String(width)}px`, height: `${String(height)}px` },
        },
      },
    },
  },
  globals: { viewport: { value: 'narrow', isRotated: false } },
});

/** At 320 px wide (WCAG 1.4.10) a toast takes the width, and even a long word stays inside. */
export const Narrow: Story = {
  ...viewport(320, 568),
  tags: ['!visual'],
  render: () => (
    <>
      <Button
        onClick={() =>
          toaster.error({
            title: 'Upload failed',
            description: `quarterly-report-${'final-'.repeat(10)}${'x'.repeat(60)}.pdf`,
            action: { label: 'Try again', onClick: () => {} },
          })
        }
      >
        Upload
      </Button>
      <Toast toaster={toaster} />
    </>
  ),
  play: async ({ canvasElement }) => {
    await expect(window.innerWidth).toBe(320);
    const toast = await show(canvasElement, 'Upload failed');
    const box = toast.getBoundingClientRect();
    await expect([box.left, box.right]).toEqual([16, 304]);
    await expect(toast.scrollWidth).toBeLessThanOrEqual(toast.clientWidth);
    for (const button of within(toast).getAllByRole('button')) {
      await expect(button.getBoundingClientRect().right).toBeLessThanOrEqual(box.right);
    }
    await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth);
  },
};

/** More errors than the screen fits: none is lost, the keyboard and the scroll reach them all. */
export const Overflow: Story = {
  ...viewport(320, 256),
  tags: ['!visual', '!autodocs'],
  render: () => (
    <>
      <Button
        onClick={() => {
          for (const file of ['one', 'two', 'three', 'four', 'five', 'six']) {
            toaster.error({ title: `Could not upload ${file}.pdf` });
          }
        }}
      >
        Upload all
      </Button>
      <Toast toaster={toaster} />
    </>
  ),
  play: async ({ canvasElement }) => {
    await show(canvasElement, 'Could not upload six.pdf');
    const toasts = screen.getAllByRole('status');
    await expect(toasts).toHaveLength(6);
    const region = screen.getByRole('region');
    await expect(region.getBoundingClientRect().top).toBeGreaterThanOrEqual(0);
    await expect(toasts[0]?.getBoundingClientRect().top).toBeGreaterThanOrEqual(0);
    const last = toasts.at(-1);
    last?.focus();
    await waitFor(() =>
      expect(last?.getBoundingClientRect().bottom).toBeLessThanOrEqual(window.innerHeight),
    );
  },
};

/**
 * Above an open Dialog. Closing a toast leaves the dialog open. The keyboard stays in the dialog, so
 * an error waits until it closes.
 */
export const OverDialog: Story = {
  tags: ['!visual', '!autodocs'],
  render: () => (
    <>
      <Dialog.Root defaultOpen>
        <Dialog.Content>
          <Dialog.Header>
            <Dialog.Title>Share project</Dialog.Title>
          </Dialog.Header>
          <Dialog.Footer>
            <Button onClick={() => toaster.error({ title: 'Could not copy the link' })}>
              Copy link
            </Button>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog.Root>
      <Toast toaster={toaster} />
    </>
  ),
  play: async () => {
    const dialog = await screen.findByRole('dialog', { name: 'Share project' });
    await userEvent.click(within(dialog).getByRole('button', { name: 'Copy link' }));
    await userEvent.click(within(dialog).getByRole('button', { name: 'Copy link' }));
    // Found by their role, so the dialog does not hide them from screen readers.
    await waitFor(() => expect(screen.getAllByRole('status')).toHaveLength(2));
    const [first, second] = screen.getAllByRole('status');
    if (!first || !second) throw new Error('Toasts not found');
    const close = within(first).getByRole('button', { name: 'Close' });
    const { left, top, width, height } = close.getBoundingClientRect();
    const onTop = document.elementFromPoint(left + width / 2, top + height / 2);
    await expect(close.contains(onTop)).toBe(true);
    await userEvent.click(close);
    await waitFor(() => expect(first).not.toBeInTheDocument());
    await expect(dialog).toBeVisible();

    within(dialog).getByRole('button', { name: 'Copy link' }).focus();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(second).toBeVisible();
    await userEvent.keyboard('{Alt>}t{/Alt}');
    await waitFor(() => expect(screen.getByRole('region')).toHaveFocus());
  },
};
