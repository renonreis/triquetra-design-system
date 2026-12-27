import { Portal, Tooltip as ArkTooltip } from '@ark-ui/react';
import { createContext, forwardRef, useContext } from 'react';
import { tooltipVariants } from './tooltip.variants.js';

type TooltipStyles = ReturnType<typeof tooltipVariants>;
const TooltipStylesContext = createContext<TooltipStyles>(tooltipVariants());
const useStyles = () => useContext(TooltipStylesContext);

export type TooltipRootProps = ArkTooltip.RootProps;

function Root({
  lazyMount = true,
  unmountOnExit = true,
  interactive = true,
  positioning,
  ...props
}: TooltipRootProps) {
  return (
    <TooltipStylesContext.Provider value={tooltipVariants()}>
      <ArkTooltip.Root
        lazyMount={lazyMount}
        unmountOnExit={unmountOnExit}
        interactive={interactive}
        positioning={{ placement: 'top', fitViewport: true, ...positioning }}
        {...props}
      />
    </TooltipStylesContext.Provider>
  );
}

export type TooltipTriggerProps = ArkTooltip.TriggerProps;
const Trigger = forwardRef<HTMLButtonElement, TooltipTriggerProps>(function TooltipTrigger(
  { className, ...props },
  ref,
) {
  return <ArkTooltip.Trigger ref={ref} className={useStyles().trigger({ className })} {...props} />;
});

export type TooltipContentProps = ArkTooltip.ContentProps;
const Content = forwardRef<HTMLDivElement, TooltipContentProps>(function TooltipContent(
  { className, ...props },
  ref,
) {
  const styles = useStyles();
  return (
    <Portal>
      <ArkTooltip.Positioner className={styles.positioner()}>
        <ArkTooltip.Content ref={ref} className={styles.content({ className })} {...props} />
      </ArkTooltip.Positioner>
    </Portal>
  );
});

/**
 * A short hint about a control, on pointer hover and keyboard focus.
 *
 * ## When to use
 *
 * - To explain a control in a few words, when most people do not need it: what an icon button does,
 *   what a report holds.
 *
 * ## When not to use
 *
 * - For information everyone needs. Write it on the page, or in `Field.HelperText` of a `Field`:
 *   touch never opens a tooltip.
 * - For links, buttons or more than a sentence. Use `Popover`.
 * - To say why a control is disabled. Write it on the page: a disabled control gets no focus and no
 *   hover.
 *
 * ## Good to know
 *
 * - The tooltip describes the control; it never names it. A button with only an icon still needs
 *   its own `aria-label`.
 * - The pointer has `closeDelay` (150 ms) to cross the 8 px gap onto the tooltip. Raise it (for
 *   example to 300 ms) where people need more time.
 */
export const Tooltip = {
  /**
   * Holds the state. Ark UI handles the delays (400 ms open, 150 ms close), Escape,
   * `role="tooltip"` and `aria-describedby` on the trigger. Defaults: placement `top`, no wider
   * than the space left in the viewport (`fitViewport`), hoverable content (`interactive`, WCAG
   * 1.4.13), and nothing in the DOM while closed (`lazyMount`, `unmountOnExit`). Every default can be overridden.
   */
  Root,
  /**
   * The described control. Usually rendered with `asChild` around a `Button`. With more than one
   * trigger, give each a `value`.
   */
  Trigger,
  /** Positioner and hint, rendered in a portal. */
  Content,
};
