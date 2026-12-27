import { Dialog as ArkDialog, Portal } from '@ark-ui/react';
import { ark, type HTMLArkProps } from '@ark-ui/react/factory';
import { createContext, forwardRef, useContext, useId, useRef, type RefObject } from 'react';
import { dialogVariants, type DialogVariants } from './dialog.variants.js';
import { Icon } from '../../icons/icons.js';

type DialogStyles = ReturnType<typeof dialogVariants>;
const DialogStylesContext = createContext<DialogStyles>(dialogVariants());
const useStyles = () => useContext(DialogStylesContext);

const PositionerRefContext = createContext<RefObject<HTMLDivElement | null> | null>(null);

export interface DialogRootProps extends ArkDialog.RootProps, DialogVariants {}

function Root({ size, lazyMount = true, unmountOnExit = true, ...props }: DialogRootProps) {
  const positionerRef = useRef<HTMLDivElement>(null);
  // Ark focuses the close trigger of an alert dialog by its id, which each `CloseTrigger` replaces.
  const focusCloseTrigger = () =>
    positionerRef.current?.querySelector<HTMLElement>('[data-part="close-trigger"]') ?? null;
  return (
    <DialogStylesContext.Provider value={dialogVariants({ size })}>
      <PositionerRefContext.Provider value={positionerRef}>
        <ArkDialog.Root
          lazyMount={lazyMount}
          unmountOnExit={unmountOnExit}
          initialFocusEl={props.role === 'alertdialog' ? focusCloseTrigger : undefined}
          {...props}
        />
      </PositionerRefContext.Provider>
    </DialogStylesContext.Provider>
  );
}

export type DialogTriggerProps = ArkDialog.TriggerProps;
const Trigger = ArkDialog.Trigger;

export interface DialogContentProps extends ArkDialog.ContentProps {
  /** Renders a backdrop behind the dialog. Defaults to `true`. */
  backdrop?: boolean;
}

const Content = forwardRef<HTMLDivElement, DialogContentProps>(function DialogContent(
  { className, backdrop = true, ...props },
  ref,
) {
  const styles = useStyles();
  return (
    <Portal>
      {backdrop ? <ArkDialog.Backdrop className={styles.backdrop()} /> : null}
      <ArkDialog.Positioner ref={useContext(PositionerRefContext)} className={styles.positioner()}>
        <ArkDialog.Content ref={ref} className={styles.content({ className })} {...props} />
      </ArkDialog.Positioner>
    </Portal>
  );
});

export type DialogHeaderProps = HTMLArkProps<'div'>;
const Header = forwardRef<HTMLDivElement, DialogHeaderProps>(function DialogHeader(
  { className, ...props },
  ref,
) {
  return <ark.div ref={ref} className={useStyles().header({ className })} {...props} />;
});

export type DialogTitleProps = ArkDialog.TitleProps;
const Title = forwardRef<HTMLHeadingElement, DialogTitleProps>(function DialogTitle(
  { className, ...props },
  ref,
) {
  return <ArkDialog.Title ref={ref} className={useStyles().title({ className })} {...props} />;
});

export type DialogDescriptionProps = ArkDialog.DescriptionProps;
const Description = forwardRef<HTMLParagraphElement, DialogDescriptionProps>(
  function DialogDescription({ className, ...props }, ref) {
    return (
      <ArkDialog.Description
        ref={ref}
        className={useStyles().description({ className })}
        {...props}
      />
    );
  },
);

export type DialogBodyProps = HTMLArkProps<'div'>;
const Body = forwardRef<HTMLDivElement, DialogBodyProps>(function DialogBody(
  { className, ...props },
  ref,
) {
  return <ark.div ref={ref} className={useStyles().body({ className })} {...props} />;
});

export type DialogFooterProps = HTMLArkProps<'div'>;
const Footer = forwardRef<HTMLDivElement, DialogFooterProps>(function DialogFooter(
  { className, ...props },
  ref,
) {
  return <ark.div ref={ref} className={useStyles().footer({ className })} {...props} />;
});

export type DialogCloseTriggerProps = ArkDialog.CloseTriggerProps;
const CloseTrigger = forwardRef<HTMLButtonElement, DialogCloseTriggerProps>(
  function DialogCloseTrigger({ className, children, asChild, ...props }, ref) {
    const styles = useStyles();
    // Ark gives every close trigger of a dialog the same id, and "Cancel" often sits next to the "×".
    const id = useId();
    if (asChild) {
      return (
        <ArkDialog.CloseTrigger ref={ref} id={id} asChild className={className} {...props}>
          {children}
        </ArkDialog.CloseTrigger>
      );
    }
    return (
      <ArkDialog.CloseTrigger
        ref={ref}
        id={id}
        aria-label="Close"
        className={styles.closeTrigger({ className })}
        {...props}
      >
        {children ?? <CloseIcon />}
      </ArkDialog.CloseTrigger>
    );
  },
);

function CloseIcon() {
  return <Icon name="close-line" width={16} height={16} />;
}

/**
 * A window over the page that must be answered or closed before going on.
 *
 * ## When to use
 *
 * - To confirm an action that cannot be undone, such as deleting a project.
 * - For a short task that starts and ends in the same place, such as inviting a person.
 *
 * ## When not to use
 *
 * - For content next to a control while the page stays usable. Use `Popover`.
 * - For a list of actions. Use `Menu`.
 * - For a message that needs no answer. Use `Alert`.
 * - For a long form, or one with steps. Use a page.
 *
 * ## Good to know
 *
 * - Always render `Dialog.Title`: it names the dialog.
 * - To confirm a destructive action, pass `role="alertdialog"` to `Dialog.Root`, repeat the action
 *   in the button ("Delete project", not "Yes") and give it `variant="negative"`.
 * - `size="sm"` fits a question, `md` (default) a short form and `lg` wider content.
 */
export const Dialog = {
  /**
   * Modal dialog. Ark UI handles focus trapping, restoring focus, Escape, outside click, scroll
   * locking and `aria-modal`. Content is mounted lazily and unmounted on close.
   */
  Root,
  /**
   * Opens the dialog. Usually rendered with `asChild` around a `Button`. With more than one
   * trigger, give each a `value`.
   */
  Trigger,
  /** Backdrop, positioner and content, rendered in a portal. */
  Content,
  /** Groups the title and the description. Leaves room for the corner close button. */
  Header,
  /** Required: it names the dialog (`aria-labelledby`). */
  Title,
  /** Says what will happen. Describes the dialog (`aria-describedby`). */
  Description,
  /** The main content, such as a form. */
  Body,
  /** The actions, aligned to the end: the way out first, the main action last. */
  Footer,
  /**
   * Without children, renders the corner "×" icon button labelled "Close". With `asChild`, wraps
   * your own element (for example a "Cancel" Button).
   */
  CloseTrigger,
};
