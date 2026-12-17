import { Menu as ArkMenu, Portal } from '@ark-ui/react';
import { createContext, forwardRef, useContext } from 'react';
import { menuVariants } from './menu.variants.js';

type MenuStyles = ReturnType<typeof menuVariants>;
const MenuStylesContext = createContext<MenuStyles>(menuVariants());
const useStyles = () => useContext(MenuStylesContext);

export type MenuRootProps = ArkMenu.RootProps;

/**
 * A list of actions opened from a button. Ark UI handles the keyboard (arrows, Home, End,
 * typeahead, Enter, Escape), moves focus into the list and back to the trigger, and sets the
 * ARIA roles.
 *
 * - A menu is for actions. To pick a value, use `Select`; for content or a form, use `Popover`.
 * - The trigger's text names the menu: give it a visible label, or `aria-label` on an icon button.
 * - Every `Menu.Item` needs a unique `value`; `onSelect` receives it.
 * - Items that are links take `asChild` around an `a` (pass `navigate` for a client router). A
 *   disabled link keeps its `href` but never navigates.
 * - Escape closes the menu and focus returns to the trigger.
 *
 * Defaults: placement `bottom-start`, never larger than the space left in the viewport (the list
 * scrolls inside), and nothing in the DOM while closed (`lazyMount`, `unmountOnExit`). Every
 * default can be overridden.
 */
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
/** Opens and closes the menu. Usually rendered with `asChild` around a `Button`. */
const Trigger = forwardRef<HTMLButtonElement, MenuTriggerProps>(function MenuTrigger(
  { className, ...props },
  ref,
) {
  return <ArkMenu.Trigger ref={ref} className={useStyles().trigger({ className })} {...props} />;
});

export type MenuContentProps = ArkMenu.ContentProps;
/** Positioner and list, rendered in a portal. */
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

export type MenuItemProps = ArkMenu.ItemProps;
/**
 * One action. Never a Tab stop (`tabIndex={-1}`), so a link item behaves like any other item.
 * When `disabled`, a click does nothing, and a link does not navigate.
 */
const Item = forwardRef<HTMLDivElement, MenuItemProps>(function MenuItem(
  { className, onClick, ...props },
  ref,
) {
  return (
    <ArkMenu.Item
      ref={ref}
      tabIndex={-1}
      className={useStyles().item({ className })}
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
/** Groups items under a `Menu.ItemGroupLabel`, which names the group. */
const ItemGroup = forwardRef<HTMLDivElement, MenuItemGroupProps>(function MenuItemGroup(
  { className, ...props },
  ref,
) {
  return (
    <ArkMenu.ItemGroup ref={ref} className={useStyles().itemGroup({ className })} {...props} />
  );
});

export type MenuItemGroupLabelProps = ArkMenu.ItemGroupLabelProps;
/** Names its group. Render it first in the `Menu.ItemGroup`. */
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
/** A line between items or groups. */
const Separator = forwardRef<HTMLHRElement, MenuSeparatorProps>(function MenuSeparator(
  { className, ...props },
  ref,
) {
  return (
    <ArkMenu.Separator ref={ref} className={useStyles().separator({ className })} {...props} />
  );
});

/** Menu built on Ark UI. Compose with `Menu.Root`, `Menu.Trigger`, `Menu.Content`, `Menu.Item`, … */
export const Menu = {
  Root,
  Trigger,
  Content,
  Item,
  ItemGroup,
  ItemGroupLabel,
  Separator,
};
