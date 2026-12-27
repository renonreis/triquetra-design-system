import { Popover as ArkPopover, Portal, usePopoverContext } from '@ark-ui/react';
import { ark, type HTMLArkProps } from '@ark-ui/react/factory';
import { createContext, forwardRef, useContext } from 'react';
import { popoverVariants } from './popover.variants.js';
import { Icon } from '../../icons/icons.js';

type PopoverStyles = ReturnType<typeof popoverVariants>;
const PopoverStylesContext = createContext<PopoverStyles>(popoverVariants());
const useStyles = () => useContext(PopoverStylesContext);

export type PopoverRootProps = ArkPopover.RootProps;

function Root({ lazyMount = true, unmountOnExit = true, positioning, ...props }: PopoverRootProps) {
  return (
    <PopoverStylesContext.Provider value={popoverVariants()}>
      <ArkPopover.Root
        lazyMount={lazyMount}
        unmountOnExit={unmountOnExit}
        positioning={{ placement: 'bottom', fitViewport: true, ...positioning }}
        {...props}
      />
    </PopoverStylesContext.Provider>
  );
}

export type PopoverTriggerProps = ArkPopover.TriggerProps;
const Trigger = forwardRef<HTMLButtonElement, PopoverTriggerProps>(function PopoverTrigger(
  { className, ...props },
  ref,
) {
  return <ArkPopover.Trigger ref={ref} className={useStyles().trigger({ className })} {...props} />;
});

export type PopoverAnchorProps = ArkPopover.AnchorProps;
const Anchor = ArkPopover.Anchor;

export type PopoverContentProps = ArkPopover.ContentProps;
const Content = forwardRef<HTMLDivElement, PopoverContentProps>(function PopoverContent(
  { className, ...props },
  ref,
) {
  const styles = useStyles();
  return (
    <Portal>
      <ArkPopover.Positioner className={styles.positioner()}>
        <ArkPopover.Content ref={ref} className={styles.content({ className })} {...props} />
      </ArkPopover.Positioner>
    </Portal>
  );
});

export type PopoverHeaderProps = HTMLArkProps<'div'>;
const Header = forwardRef<HTMLDivElement, PopoverHeaderProps>(function PopoverHeader(
  { className, ...props },
  ref,
) {
  return <ark.div ref={ref} className={useStyles().header({ className })} {...props} />;
});

export type PopoverTitleProps = ArkPopover.TitleProps;
const Title = forwardRef<HTMLHeadingElement, PopoverTitleProps>(function PopoverTitle(
  { className, ...props },
  ref,
) {
  return <ArkPopover.Title ref={ref} className={useStyles().title({ className })} {...props} />;
});

export type PopoverDescriptionProps = ArkPopover.DescriptionProps;
const Description = forwardRef<HTMLDivElement, PopoverDescriptionProps>(function PopoverDescription(
  { className, ...props },
  ref,
) {
  return (
    <ArkPopover.Description
      ref={ref}
      className={useStyles().description({ className })}
      {...props}
    />
  );
});

export type PopoverBodyProps = HTMLArkProps<'div'>;
const Body = forwardRef<HTMLDivElement, PopoverBodyProps>(function PopoverBody(
  { className, ...props },
  ref,
) {
  return <ark.div ref={ref} className={useStyles().body({ className })} {...props} />;
});

export type PopoverFooterProps = HTMLArkProps<'div'>;
const Footer = forwardRef<HTMLDivElement, PopoverFooterProps>(function PopoverFooter(
  { className, ...props },
  ref,
) {
  return <ark.div ref={ref} className={useStyles().footer({ className })} {...props} />;
});

export type PopoverCloseTriggerProps = ArkPopover.CloseTriggerProps;
const CloseTrigger = forwardRef<HTMLButtonElement, PopoverCloseTriggerProps>(
  function PopoverCloseTrigger({ className, children, asChild, ...props }, ref) {
    const styles = useStyles();
    const popover = usePopoverContext();
    if (asChild) {
      // Ark's own part sets `aria-label="close"`, which would replace the child's visible name,
      // and one fixed id, which would repeat next to the corner button. Drop both.
      const closeProps = popover.getCloseTriggerProps();
      return (
        <ark.button
          {...closeProps}
          id={undefined}
          aria-label={undefined}
          {...props}
          ref={ref}
          asChild
          className={className}
          onClick={(event) => {
            props.onClick?.(event);
            closeProps.onClick?.(event);
          }}
        >
          {children}
        </ark.button>
      );
    }
    return (
      <ArkPopover.CloseTrigger
        ref={ref}
        aria-label="Close"
        className={styles.closeTrigger({ className })}
        {...props}
      >
        {children ?? <CloseIcon />}
      </ArkPopover.CloseTrigger>
    );
  },
);

function CloseIcon() {
  return <Icon name="close-line" width={16} height={16} />;
}

/**
 * A panel next to its trigger, opened by a click, for interactive content: text, links, a small
 * form.
 *
 * ## When to use
 *
 * - For details or a small task about a control, while the page stays usable: share a link, filter
 *   a list.
 *
 * ## When not to use
 *
 * - For a task that must block the page. Use `Dialog`.
 * - For a list of actions. Use `Menu`.
 * - For a short hint on hover and focus. Use `Tooltip`.
 * - To pick a value from a list. Use `Select`.
 *
 * ## Good to know
 *
 * - Name every popover: render `Popover.Title`, or pass `aria-label` to `Popover.Content`.
 * - Focus goes to the first focusable element. Pass `initialFocusEl` to choose another one, and
 *   keep `Popover.CloseTrigger` last so it is not the first one.
 * - Long text scrolls inside the panel, so give it a focusable element, such as
 *   `Popover.CloseTrigger`.
 * - The panel opens next to the trigger. To place it next to a larger element, such as the whole
 *   field around a small button, wrap that element in `Popover.Anchor`.
 */
export const Popover = {
  /**
   * Holds the state. Ark UI handles focus (it moves into the panel and returns to the trigger),
   * Escape, the outside click, `role="dialog"` and the ids that link trigger, panel, title and
   * description. It is not modal: Tab moves on after the panel. Defaults: placement `bottom`, never
   * larger than the space left in the viewport, and nothing in the DOM while closed (`lazyMount`,
   * `unmountOnExit`). Every default can be overridden.
   */
  Root,
  /**
   * Opens and closes the panel. Usually rendered with `asChild` around a `Button`. With more than
   * one trigger, give each a `value`.
   */
  Trigger,
  /**
   * Optional. Wraps the element the panel is positioned from, instead of the trigger, which can be
   * inside it. Focus still returns to the trigger, and a press on the anchor outside the trigger
   * closes the panel. Renders a `div`. Put it around a `Field.Root`, not on it with `asChild`: Ark
   * finds the anchor by its `id`, and `Field.Root` gives that `id` to its input.
   */
  Anchor,
  /** Positioner and panel, rendered in a portal. */
  Content,
  /** Groups the title and the description. Leaves room for the corner close button. */
  Header,
  /** Names the panel (`aria-labelledby`). Renders an `h2`; use `asChild` for another level. */
  Title,
  /** Describes the panel (`aria-describedby`). */
  Description,
  /** The main content. */
  Body,
  /** The actions, aligned to the end. */
  Footer,
  /**
   * Without children, renders the corner "×" icon button labelled "Close". With `asChild`, wraps
   * your own element (for example a "Cancel" Button), which keeps its name.
   */
  CloseTrigger,
};
