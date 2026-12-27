import { Menu as ArkMenu, Portal } from '@ark-ui/react';
import { createContext, forwardRef, useContext } from 'react';
import { menuVariants } from './menu.variants.js';
import { Icon } from '../../icons/icons.js';

type MenuStyles = ReturnType<typeof menuVariants>;
const MenuStylesContext = createContext<MenuStyles>(menuVariants());
const useStyles = () => useContext(MenuStylesContext);

export type MenuRootProps = ArkMenu.RootProps;

function Root({ lazyMount = true, unmountOnExit = true, positioning, ...props }: MenuRootProps) {
  return (
    <MenuStylesContext.Provider value={menuVariants()}>
      <ArkMenu.Root
        lazyMount={lazyMount}
        unmountOnExit={unmountOnExit}
        positioning={{ placement: 'bottom-start', fitViewport: true, ...positioning }}
        {...props}
      />
    </MenuStylesContext.Provider>
  );
}

export type MenuTriggerProps = ArkMenu.TriggerProps;
const Trigger = forwardRef<HTMLButtonElement, MenuTriggerProps>(function MenuTrigger(
  { className, ...props },
  ref,
) {
  return <ArkMenu.Trigger ref={ref} className={useStyles().trigger({ className })} {...props} />;
});

export type MenuIndicatorProps = ArkMenu.IndicatorProps;
const Indicator = forwardRef<HTMLDivElement, MenuIndicatorProps>(function MenuIndicator(
  { className, children, ...props },
  ref,
) {
  return (
    <ArkMenu.Indicator
      ref={ref}
      className={useStyles().indicator({ className })}
      {...props}
      aria-hidden="true"
    >
      {children ?? <Icon name="arrow-down-s-line" />}
    </ArkMenu.Indicator>
  );
});

export type MenuContentProps = ArkMenu.ContentProps;
const Content = forwardRef<HTMLDivElement, MenuContentProps>(function MenuContent(
  { className, ...props },
  ref,
) {
  const styles = useStyles();
  return (
    <Portal>
      <ArkMenu.Positioner className={styles.positioner()}>
        <ArkMenu.Content ref={ref} className={styles.content({ className })} {...props} />
      </ArkMenu.Positioner>
    </Portal>
  );
});

export interface MenuItemProps extends ArkMenu.ItemProps {
  /**
   * `negative` colors the text and icon of a destructive action. The label must still name the
   * action.
   *
   * @default 'neutral'
   */
  tone?: 'neutral' | 'negative';
}
const Item = forwardRef<HTMLDivElement, MenuItemProps>(function MenuItem(
  { tone, className, onClick, ...props },
  ref,
) {
  return (
    <ArkMenu.Item
      ref={ref}
      tabIndex={-1}
      className={useStyles().item({ tone, className })}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        // Ark ignores the click on a disabled item but leaves the default, so a link would follow
        // its href.
        if (props.disabled) event.preventDefault();
      }}
    />
  );
});

export type MenuItemGroupProps = ArkMenu.ItemGroupProps;
const ItemGroup = forwardRef<HTMLDivElement, MenuItemGroupProps>(function MenuItemGroup(
  { className, ...props },
  ref,
) {
  return (
    <ArkMenu.ItemGroup ref={ref} className={useStyles().itemGroup({ className })} {...props} />
  );
});

export type MenuItemGroupLabelProps = ArkMenu.ItemGroupLabelProps;
const ItemGroupLabel = forwardRef<HTMLDivElement, MenuItemGroupLabelProps>(
  function MenuItemGroupLabel({ className, ...props }, ref) {
    return (
      <ArkMenu.ItemGroupLabel
        ref={ref}
        className={useStyles().itemGroupLabel({ className })}
        {...props}
      />
    );
  },
);

export type MenuSeparatorProps = ArkMenu.SeparatorProps;
const Separator = forwardRef<HTMLHRElement, MenuSeparatorProps>(function MenuSeparator(
  { className, ...props },
  ref,
) {
  return (
    <ArkMenu.Separator ref={ref} className={useStyles().separator({ className })} {...props} />
  );
});

/**
 * A list of actions opened from a button.
 *
 * ## When to use
 *
 * - For several actions on the same item, when they do not fit as buttons: Edit, Duplicate,
 *   Archive.
 *
 * ## When not to use
 *
 * - To pick a value. Use `Select`.
 * - For content or a form. Use `Popover`.
 * - For one or two actions. Use `Button`: they stay in sight.
 * - To move between views of the same content. Use `Tabs`.
 *
 * ## Which tone
 *
 * On a `Menu.Item`:
 *
 * - `neutral` (default): almost every action, also one that can be undone, such as Archive.
 * - `negative`: only an action that deletes something or cannot be undone, such as Delete. Color
 *   alone is not enough: the label must name the action, so write "Delete project", not "Continue".
 *
 * ## Good to know
 *
 * - The trigger's text names the menu: give it a visible label, or `aria-label` on an icon button.
 * - Put a destructive action last, after a `Menu.Separator`, and confirm it in a `Dialog`.
 * - Every `Menu.Item` needs a unique `value`; `onSelect` receives it.
 * - Items that are links take `asChild` around an `a` (pass `navigate` for a client router). A
 *   disabled link keeps its `href` but never navigates.
 */
export const Menu = {
  /**
   * Holds the state. Ark UI handles the keyboard (arrows, Home, End, typeahead, Enter, Escape),
   * moves focus into the list and back to the trigger, and sets the ARIA roles. Defaults: placement
   * `bottom-start`, never larger than the space left in the viewport (the list scrolls inside), and
   * nothing in the DOM while closed (`lazyMount`, `unmountOnExit`). Every default can be
   * overridden.
   */
  Root,
  /**
   * Opens and closes the menu. Usually rendered with `asChild` around a `Button`. With more than
   * one trigger, give each a `value`.
   */
  Trigger,
  /**
   * The chevron of the trigger: put it inside `Menu.Trigger` (or the `Button` it wraps), after the
   * label. Decorative (`aria-hidden`), so the trigger's name stays its text. It turns while the
   * menu is open. Renders the DS chevron, or your own icon as children.
   */
  Indicator,
  /** Positioner and list, rendered in a portal. */
  Content,
  /**
   * One action. An `svg` passed as a direct child, before the label, is 16 px; hide it from screen
   * readers (`aria-hidden`). Never a Tab stop (`tabIndex={-1}`), so a link item behaves like any
   * other item. When `disabled`, a click does nothing, and a link does not navigate. A destructive
   * action takes `tone="negative"` and a label that names it, since color alone is not enough.
   */
  Item,
  /** Groups items under a `Menu.ItemGroupLabel`, which names the group. */
  ItemGroup,
  /** Names its group. Render it first in the `Menu.ItemGroup`. */
  ItemGroupLabel,
  /** A line between items or groups. */
  Separator,
};
