import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test';
import { Button } from '../button/index.js';
import { Dialog } from '../dialog/index.js';
import { Field } from '../field/index.js';
import { Toast } from './toast.js';
import { createToaster } from './toaster.js';

let toaster = createToaster();
const restore = fn();
const retry = fn();

const meta = {
  title: 'Components/Toast',
  component: Toast.Toaster,
  tags: ['autodocs', 'visual'],
  parameters: {
    // A toast opens over the page, so in the docs each story gets a frame of its own. The code of
    // the story is what shows how to call it.
    docs: { story: { inline: false, height: '360px' }, source: { type: 'code' } },
  },
  // A story starts with no toast of the one before it.
  beforeEach: () => {
    toaster = createToaster();
  },
} satisfies Meta<typeof Toast.Toaster>;

export default meta;
type Story = StoryObj<typeof Toast.Toaster>;

/** Presses with no focus: in the docs, a frame that takes the focus scrolls the page to it. */
const open = (name: string) => {
  screen.getByRole('button', { name }).click();
};

const press = (name: string) => userEvent.click(screen.getByRole('button', { name }));

/** Waits until every toast is in its place, with its final colors. */
const settled = (count: number) =>
  waitFor(async () => {
    const toasts = screen.getAllByRole('status');
    await expect(toasts).toHaveLength(count);
    for (const toast of toasts) {
      await expect(getComputedStyle(toast).opacity).toBe('1');
      await expect(toast.getAnimations()).toHaveLength(0);
    }
    return toasts;
  });

/** With the pointer over it a toast does not leave, so an image never races its 5 seconds. */
const hold = async () => {
  const [toast] = await settled(1);
  await userEvent.hover(toast as HTMLElement);
};

export const Success: Story = {
  render: () => (
    <>
      <Button
        onClick={() => {
          toaster.success({ title: 'Link copied' });
        }}
      >
        Copy link
      </Button>
      <Toast.Toaster toaster={toaster} />
    </>
  ),
  play: async () => {
    open('Copy link');
    await hold();
  },
};

/** A failure stays until someone acts on it or closes it. */
export const Failure: Story = {
  render: () => (
    <>
      <Button
        onClick={() => {
          toaster.error({
            title: 'The file was not saved',
            description: 'Check your connection and try again.',
            action: { label: 'Try again', onClick: retry },
          });
        }}
      >
        Save
      </Button>
      <Toast.Toaster toaster={toaster} />
    </>
  ),
  play: async () => {
    open('Save');
    await settled(1);
  },
};

export const Information: Story = {
  render: () => (
    <>
      <Button
        onClick={() => {
          toaster.info({
            title: 'Export started',
            description: 'We send it to your email when it is ready.',
          });
        }}
      >
        Export
      </Button>
      <Toast.Toaster toaster={toaster} />
    </>
  ),
  play: async () => {
    open('Export');
    await hold();
  },
};

/** A toast with an action stays too: nobody loses the way back. */
export const WithAction: Story = {
  render: () => (
    <>
      <Button
        onClick={() => {
          toaster.info({
            title: 'Project archived',
            action: { label: 'Undo', onClick: restore },
          });
        }}
      >
        Archive
      </Button>
      <Toast.Toaster toaster={toaster} />
    </>
  ),
  play: async () => {
    open('Archive');
    await settled(1);
  },
};

const save = (name: string) => {
  toaster.error({ title: `${name} was not saved` });
};

/** Three show at a time, the newest at the bottom. The others wait for a place. */
export const Several: Story = {
  render: () => (
    <>
      <Button
        onClick={() => {
          ['Budget', 'Contract', 'Invoice', 'Receipt'].forEach(save);
        }}
      >
        Save all
      </Button>
      <Toast.Toaster toaster={toaster} />
    </>
  ),
  play: async () => {
    open('Save all');
    const boxes = (await settled(3)).map((toast) => toast.getBoundingClientRect());
    // 16 px between them, and to the edge of the screen.
    await expect(Math.round(window.innerHeight - (boxes[0]?.bottom ?? 0))).toBe(16);
    await expect(Math.round((boxes[0]?.top ?? 0) - (boxes[1]?.bottom ?? 0))).toBe(16);
    await expect(Math.round((boxes[1]?.top ?? 0) - (boxes[2]?.bottom ?? 0))).toBe(16);
  },
};

/** Alt+T goes to the newest toast, Tab to its buttons, and Escape closes it. */
export const Keyboard: Story = {
  tags: ['!visual', '!autodocs'],
  render: () => (
    <>
      <Button
        onClick={() => {
          ['Budget', 'Contract', 'Invoice', 'Receipt'].forEach(save);
        }}
      >
        Save all
      </Button>
      <Toast.Toaster toaster={toaster} />
    </>
  ),
  play: async () => {
    await press('Save all');
    await settled(3);
    const button = screen.getByRole('button', { name: 'Save all' });
    await expect(button).toHaveFocus();
    const toast = (name: string) => screen.getByRole('status', { name: `${name} was not saved` });

    await userEvent.keyboard('{Alt>}t{/Alt}');
    await waitFor(() => expect(toast('Invoice')).toHaveFocus());
    await expect(getComputedStyle(toast('Invoice')).outlineStyle).toBe('solid');
    await userEvent.tab();
    await expect(within(toast('Invoice')).getByRole('button', { name: 'Close' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(toast('Contract')).toHaveFocus());
    await waitFor(() => expect(toast('Receipt')).toBeVisible());
    for (let left = 3; left > 0; left -= 1) {
      await settled(left);
      await userEvent.keyboard('{Escape}');
    }
    await waitFor(() => expect(button).toHaveFocus());
  },
};

/** A press outside takes the focus where the person pressed, not back to where it was before. */
export const PressOutside: Story = {
  tags: ['!visual', '!autodocs'],
  render: () => (
    <div className="flex flex-col items-start gap-4">
      <Button
        onClick={() => {
          toaster.error({ title: 'The file was not saved' });
        }}
      >
        Save
      </Button>
      <Field.Root>
        <Field.Label>Name</Field.Label>
        <Field.Input />
      </Field.Root>
      <Toast.Toaster toaster={toaster} />
    </div>
  ),
  play: async () => {
    await press('Save');
    const [toast] = await settled(1);
    await userEvent.keyboard('{Alt>}t{/Alt}');
    await waitFor(() => expect(toast).toHaveFocus());
    const field = screen.getByRole('textbox', { name: 'Name' });
    await userEvent.click(field);
    await userEvent.keyboard('Ada');
    await new Promise((resolve) => setTimeout(resolve, 50));
    await expect(field).toHaveFocus();
    await expect(field).toHaveValue('Ada');
  },
};

/** At 320 px wide (WCAG 1.4.10) it takes the whole width, and the page does not scroll sideways. */
export const Narrow: Story = {
  tags: ['!visual', '!autodocs'],
  parameters: {
    viewport: {
      options: { narrow: { name: 'Narrow', styles: { width: '320px', height: '568px' } } },
    },
  },
  globals: { viewport: { value: 'narrow', isRotated: false } },
  render: () => (
    <>
      <Button
        onClick={() => {
          toaster.error({
            title: 'The file was not saved',
            description:
              'https://triquetra.renon.dev/files/averylongaddresswithnoplaceatalltobreaktheline',
            action: { label: 'Try again', onClick: retry },
          });
        }}
      >
        Save
      </Button>
      <Toast.Toaster toaster={toaster} />
    </>
  ),
  play: async () => {
    await expect(window.innerWidth).toBe(320);
    await press('Save');
    const [toast] = await settled(1);
    const box = (toast as HTMLElement).getBoundingClientRect();
    await expect(box.left).toBe(16);
    await expect(box.right).toBe(304);
    await expect(toast?.scrollWidth).toBeLessThanOrEqual(toast?.clientWidth ?? 0);
    await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth);
  },
};

/**
 * Over an open dialog the toast can be read and pressed, and the dialog stays open. The dialog keeps
 * the keyboard, so Alt+T works after it closes.
 */
export const OverDialog: Story = {
  tags: ['!visual', '!autodocs'],
  render: () => (
    <>
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <Button>Share</Button>
        </Dialog.Trigger>
        <Dialog.Content>
          <Dialog.Title>Share project</Dialog.Title>
          <Button
            onClick={() => {
              toaster.info({
                title: 'Person removed',
                action: { label: 'Undo', onClick: restore },
              });
            }}
          >
            Remove person
          </Button>
        </Dialog.Content>
      </Dialog.Root>
      <Toast.Toaster toaster={toaster} />
    </>
  ),
  play: async () => {
    await press('Share');
    await userEvent.click(await screen.findByRole('button', { name: 'Remove person' }));
    const [toast] = await settled(1);
    const undo = within(toast as HTMLElement).getByRole('button', { name: 'Undo' });
    const { left, top, width, height } = undo.getBoundingClientRect();
    await expect(undo).toContainElement(
      document.elementFromPoint(left + width / 2, top + height / 2) as HTMLElement,
    );
    // The backdrop lets the pointer through, so only the layer tells what is seen on top.
    const layerOf = (part: string) =>
      Number(getComputedStyle(document.querySelector(part) as Element).zIndex);
    await expect(layerOf('[data-scope="toast"][data-part="group"]')).toBeGreaterThan(
      layerOf('[data-scope="dialog"][data-part="positioner"]'),
    );
    restore.mockClear();
    await userEvent.click(undo);
    await expect(restore).toHaveBeenCalledOnce();
    await waitFor(() => expect(screen.queryByRole('status')).not.toBeInTheDocument());
    const dialog = screen.getByRole('dialog', { name: 'Share project' });
    await expect(dialog).toBeVisible();

    await press('Remove person');
    const [second] = await settled(1);
    await userEvent.keyboard('{Alt>}t{/Alt}');
    await waitFor(() => expect(dialog).toContainElement(document.activeElement as HTMLElement));
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(second).toBeVisible();
    await userEvent.keyboard('{Alt>}t{/Alt}');
    await waitFor(() => expect(second).toHaveFocus());
  },
};
