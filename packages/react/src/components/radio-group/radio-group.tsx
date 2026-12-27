import { RadioGroup as ArkRadioGroup } from '@ark-ui/react';
import { createContext, forwardRef, useContext } from 'react';
import { radioGroupVariants, type RadioGroupVariants } from './radio-group.variants.js';

type Styles = ReturnType<typeof radioGroupVariants>;
const StylesContext = createContext<Styles>(radioGroupVariants());
const useStyles = () => useContext(StylesContext);

export interface RadioGroupRootProps extends ArkRadioGroup.RootProps, RadioGroupVariants {}
const Root = forwardRef<HTMLDivElement, RadioGroupRootProps>(function RadioGroupRoot(
  { size, className, ...props },
  ref,
) {
  const styles = radioGroupVariants({ size });
  return (
    <StylesContext.Provider value={styles}>
      <ArkRadioGroup.Root ref={ref} className={styles.root({ className })} {...props} />
    </StylesContext.Provider>
  );
});

export type RadioGroupLabelProps = ArkRadioGroup.LabelProps;
const Label = forwardRef<HTMLSpanElement, RadioGroupLabelProps>(function RadioGroupLabel(
  { className, ...props },
  ref,
) {
  const styles = useStyles();
  return <ArkRadioGroup.Label ref={ref} className={styles.label({ className })} {...props} />;
});

export type RadioGroupItemProps = ArkRadioGroup.ItemProps;
const Item = forwardRef<HTMLLabelElement, RadioGroupItemProps>(function RadioGroupItem(
  { className, children, ...props },
  ref,
) {
  const styles = useStyles();
  return (
    <ArkRadioGroup.Item ref={ref} className={styles.item({ className })} {...props}>
      {children}
      <ArkRadioGroup.ItemHiddenInput />
    </ArkRadioGroup.Item>
  );
});

export type RadioGroupItemControlProps = ArkRadioGroup.ItemControlProps;
const ItemControl = forwardRef<HTMLDivElement, RadioGroupItemControlProps>(
  function RadioGroupItemControl({ className, children, ...props }, ref) {
    const styles = useStyles();
    return (
      <ArkRadioGroup.ItemControl ref={ref} className={styles.control({ className })} {...props}>
        {children ?? <span className={styles.dot()} />}
      </ArkRadioGroup.ItemControl>
    );
  },
);

export type RadioGroupItemTextProps = ArkRadioGroup.ItemTextProps;
const ItemText = forwardRef<HTMLSpanElement, RadioGroupItemTextProps>(function RadioGroupItemText(
  { className, ...props },
  ref,
) {
  const styles = useStyles();
  return <ArkRadioGroup.ItemText ref={ref} className={styles.itemText({ className })} {...props} />;
});

/**
 * Picks one option from a few, with all of them in sight.
 *
 * ## When to use
 *
 * - For two to about five options that the person should compare, such as contact methods.
 *
 * ## When not to use
 *
 * - For a longer list, or when space is short. Use `Select`.
 * - To pick more than one. Use `Checkbox`.
 * - To turn one setting on or off. Use `Switch`.
 * - To move between views of the same content. Use `Tabs`.
 *
 * ## Which size
 *
 * - `md` (default) fits almost every form.
 * - `sm`: where space is tight, such as a filter in a `Popover`.
 * - `lg`: a view with little on it and one goal, next to other `lg` controls.
 *
 * ## Good to know
 *
 * - A person cannot go back to no choice. When none is a valid answer, add it as an option.
 * - Set `defaultValue` when one option is right for most people.
 */
export const RadioGroup = {
  /**
   * The group (`role="radiogroup"`) that holds the single value (`value`, `defaultValue`,
   * `onValueChange`, `name`, `form`, `disabled`, `invalid`, `readOnly`, `required`, `orientation`).
   * `size` applies to every item. Always render a `RadioGroup.Label`: Ark names the group with it
   * through `aria-labelledby`. Read only disables the radios (Ark), so a read only group is skipped
   * by Tab and its value is not submitted.
   */
  Root,
  /** Names the group. Required: the root points `aria-labelledby` at it. */
  Label,
  /**
   * One option (`value`, unique in the group; `disabled`, `invalid`). The clickable `<label>`; it
   * renders the native, visually hidden `<input type="radio">` that forms and assistive tech use.
   */
  Item,
  /** The visual circle. Without children, it shows a dot while checked. */
  ItemControl,
  /** The option's visible text; it names the radio. */
  ItemText,
};
