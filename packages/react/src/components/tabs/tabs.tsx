import { Tabs as ArkTabs, useTabsContext } from '@ark-ui/react';
import {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react';
import { tabsVariants, type TabsVariants } from './tabs.variants.js';

type TabsStyles = ReturnType<typeof tabsVariants>;
const TabsStylesContext = createContext<TabsStyles>(tabsVariants());
const useStyles = () => useContext(TabsStylesContext);

export interface TabsRootProps
  extends Omit<ArkTabs.RootProps, 'orientation'>, Omit<TabsVariants, 'orientation'> {
  /** Layout and arrow-key axis. Defaults to `horizontal`. */
  orientation?: 'horizontal' | 'vertical';
}

const Root = forwardRef<HTMLDivElement, TabsRootProps>(function TabsRoot(
  { variant, size, orientation = 'horizontal', className, ...props },
  ref,
) {
  const styles = tabsVariants({ variant, size, orientation });
  return (
    <TabsStylesContext.Provider value={styles}>
      <ArkTabs.Root
        ref={ref}
        orientation={orientation}
        className={styles.root({ className })}
        {...props}
      />
    </TabsStylesContext.Provider>
  );
});

export type TabsListProps = ArkTabs.ListProps;
const List = forwardRef<HTMLDivElement, TabsListProps>(function TabsList(
  { className, ...props },
  ref,
) {
  const listRef = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => listRef.current as HTMLDivElement);
  const { value } = useTabsContext();
  // The browser scrolls to a tab that gets the focus, but not to one selected at first render, by
  // `value` or by a click. Only the list moves: `scrollIntoView` could also scroll the page.
  useEffect(() => {
    const list = listRef.current;
    const tabs = [...(list?.querySelectorAll('[role="tab"]') ?? [])];
    const selected = tabs.find((tab) => tab.getAttribute('aria-selected') === 'true');
    if (!list || !selected) return;
    const keepInView = () => {
      // Same room for the focus ring as the browser leaves (`scroll-px-1`).
      const room = Number.parseFloat(getComputedStyle(list).scrollPaddingInlineStart) || 0;
      const area = list.getBoundingClientRect();
      const { left, right } = selected.getBoundingClientRect();
      if (left - room < area.left) list.scrollLeft -= area.left - left + room;
      else if (right + room > area.right) list.scrollLeft += right + room - area.right;
    };
    keepInView();
    // Again when a phone turns, or when the web font arrives and makes the tabs wider. jsdom has no
    // ResizeObserver.
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(keepInView);
    for (const element of [list, ...tabs]) observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, [value]);
  return <ArkTabs.List ref={listRef} className={useStyles().list({ className })} {...props} />;
});

export type TabsTriggerProps = ArkTabs.TriggerProps;
const Trigger = forwardRef<HTMLButtonElement, TabsTriggerProps>(function TabsTrigger(
  { className, ...props },
  ref,
) {
  return <ArkTabs.Trigger ref={ref} className={useStyles().trigger({ className })} {...props} />;
});

export type TabsContentProps = ArkTabs.ContentProps;
const Content = forwardRef<HTMLDivElement, TabsContentProps>(function TabsContent(
  { className, ...props },
  ref,
) {
  return <ArkTabs.Content ref={ref} className={useStyles().content({ className })} {...props} />;
});

/**
 * Switches between views of the same subject, one at a time, without leaving the page.
 *
 * ## When to use
 *
 * - For two or more sections that people read one at a time, such as the parts of a settings page.
 *
 * ## When not to use
 *
 * - To go to another page. Use `Link`.
 * - To pick a value that is sent with a form. Use `RadioGroup`.
 * - For steps in a fixed order. Use one page per step.
 * - For content that people compare. Show it together, for example in one `Card` each.
 *
 * ## Which variant
 *
 * - `line` (default): the main sections of a page.
 * - `enclosed`: a switch inside one part of the page, such as Chart and Table in a `Card`.
 *
 * ## Which size
 *
 * - `md` (default) fits almost every page.
 * - `sm`: where space is tight, such as inside a `Card`.
 * - `lg`: a view with little on it, where the tabs are the main thing.
 *
 * ## Good to know
 *
 * - Keep the labels to one or two words, and start with the section most people need.
 * - A `value` goes into ids, so write it with no spaces: `danger-zone`.
 * - By default an arrow key selects the tab it reaches. Pass `activationMode="manual"` when showing
 *   a panel is slow.
 */
export const Tabs = {
  /**
   * Tab set. Ark UI handles roles (`tablist`, `tab`, `tabpanel`), `aria-selected`, `aria-controls`,
   * roving focus and arrow/Home/End keys. Use `value`/`onValueChange` to control it, or
   * `defaultValue` for an uncontrolled set.
   */
  Root,
  /**
   * The `tablist`. Name it with `aria-label` when the page has more than one tab set. When the tabs
   * do not fit, a horizontal list scrolls sideways and keeps the selected tab in view.
   */
  List,
  /** A `tab`. Its `value` must match a `Tabs.Content`. */
  Trigger,
  /** A `tabpanel`, labelled by its trigger. Hidden unless its `value` is selected. */
  Content,
};
