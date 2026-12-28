import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen, userEvent, waitFor, within } from 'storybook/test';
import { Button } from '../button/index.js';
import { Field } from '../field/index.js';
import { Dialog, type DialogRootProps } from './dialog.js';

const example = (props: DialogRootProps) => (
  <Dialog.Root {...props}>
    <Dialog.Trigger asChild>
      <Button>Delete project</Button>
    </Dialog.Trigger>
    <Dialog.Content>
      <Dialog.Header>
        <Dialog.Title>Delete project?</Dialog.Title>
        <Dialog.Description>
          This permanently removes the project and its tokens. This cannot be undone.
        </Dialog.Description>
      </Dialog.Header>
      <Dialog.Footer>
        <Dialog.CloseTrigger asChild>
          <Button variant="ghost">Cancel</Button>
        </Dialog.CloseTrigger>
        <Button variant="negative">Delete</Button>
      </Dialog.Footer>
      <Dialog.CloseTrigger />
    </Dialog.Content>
  </Dialog.Root>
);

const meta = {
  title: 'Components/Dialog',
  component: Dialog.Root,
  tags: ['autodocs', 'visual'],
  args: { size: 'md' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  render: example,
} satisfies Meta<typeof Dialog.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', { name: 'Delete project' });
    await userEvent.click(trigger);
    const dialog = await screen.findByRole('dialog', { name: 'Delete project?' });
    await expect(dialog).toHaveAccessibleDescription(expect.stringContaining('permanently'));
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
  },
};

/** An open dialog would cover the docs page, so there each one gets a frame of its own. */
const framed = { docs: { story: { inline: false, height: '360px' } } };

export const Open: Story = {
  tags: ['visual-brand'],
  args: { defaultOpen: true },
  parameters: framed,
};
export const Small: Story = { args: { defaultOpen: true, size: 'sm' }, parameters: framed };
export const Large: Story = { args: { defaultOpen: true, size: 'lg' }, parameters: framed };

/** An alert dialog puts the focus on its first close button, even with a link before it. */
export const AlertDialog: Story = {
  args: { defaultOpen: true, role: 'alertdialog' },
  parameters: framed,
  tags: ['!visual'],
  render: (args) => (
    <Dialog.Root {...args}>
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>Delete project?</Dialog.Title>
        </Dialog.Header>
        <Dialog.Body>
          <a className="text-fg-link underline" href="https://triquetra.renon.dev">
            See what is removed
          </a>
        </Dialog.Body>
        <Dialog.Footer>
          <Dialog.CloseTrigger asChild>
            <Button variant="ghost">Cancel</Button>
          </Dialog.CloseTrigger>
          <Button variant="negative">Delete</Button>
        </Dialog.Footer>
        <Dialog.CloseTrigger />
      </Dialog.Content>
    </Dialog.Root>
  ),
  play: async () => {
    const dialog = await screen.findByRole('alertdialog', { name: 'Delete project?' });
    const cancel = within(dialog).getByRole('button', { name: 'Cancel' });
    await waitFor(() => expect(cancel).toHaveFocus());
  },
};

export const WithForm: Story = {
  args: { defaultOpen: true },
  parameters: framed,
  render: (args) => (
    <Dialog.Root {...args}>
      <Dialog.Trigger asChild>
        <Button>Invite</Button>
      </Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>Invite a teammate</Dialog.Title>
          <Dialog.Description>They will get access to every brand and theme.</Dialog.Description>
        </Dialog.Header>
        <Dialog.Body>
          <Field.Root required>
            <Field.Label>
              Email <Field.RequiredIndicator />
            </Field.Label>
            <Field.Input type="email" placeholder="you@example.com" />
          </Field.Root>
        </Dialog.Body>
        <Dialog.Footer>
          <Dialog.CloseTrigger asChild>
            <Button variant="ghost">Cancel</Button>
          </Dialog.CloseTrigger>
          <Button>Send invite</Button>
        </Dialog.Footer>
        <Dialog.CloseTrigger />
      </Dialog.Content>
    </Dialog.Root>
  ),
};
