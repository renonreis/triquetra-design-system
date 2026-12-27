import { Checkbox as ArkCheckbox } from '@ark-ui/react';
import { createContext, forwardRef, useContext } from 'react';
import { checkboxVariants, type CheckboxVariants } from './checkbox.variants.js';
import { Icon } from '../../icons/icons.js';

type Styles = ReturnType<typeof checkboxVariants>;
const StylesContext = createContext<Styles>(checkboxVariants());
const useStyles = () => useContext(StylesContext);

export interface CheckboxRootProps extends ArkCheckbox.RootProps, CheckboxVariants {}
const Root = forwardRef<HTMLLabelElement, CheckboxRootProps>(function CheckboxRoot(
  { size, className, children, ...props },
  ref,
) {
  const styles = checkboxVariants({ size });
  return (
    <StylesContext.Provider value={styles}>
      <ArkCheckbox.Root ref={ref} className={styles.root({ className })} {...props}>
        {children}
        <ArkCheckbox.HiddenInput />
      </ArkCheckbox.Root>
    </StylesContext.Provider>
  );
});

export type CheckboxControlProps = ArkCheckbox.ControlProps;
const Control = forwardRef<HTMLDivElement, CheckboxControlProps>(function CheckboxControl(
  { className, children, ...props },
  ref,
) {
  const styles = useStyles();
  return (
    <ArkCheckbox.Control ref={ref} className={styles.control({ className })} {...props}>
      {children ?? (
        <>
          <Indicator>
            <CheckIcon />
          </Indicator>
          <Indicator indeterminate>
            <DashIcon />
          </Indicator>
        </>
      )}
    </ArkCheckbox.Control>
  );
});

export type CheckboxIndicatorProps = ArkCheckbox.IndicatorProps;
const Indicator = forwardRef<HTMLDivElement, CheckboxIndicatorProps>(function CheckboxIndicator(
  { className, ...props },
  ref,
) {
  const styles = useStyles();
  return <ArkCheckbox.Indicator ref={ref} className={styles.indicator({ className })} {...props} />;
});

export type CheckboxLabelProps = ArkCheckbox.LabelProps;
const Label = forwardRef<HTMLSpanElement, CheckboxLabelProps>(function CheckboxLabel(
  { className, ...props },
  ref,
) {
  const styles = useStyles();
  return <ArkCheckbox.Label ref={ref} className={styles.label({ className })} {...props} />;
});

export type CheckboxGroupProps = ArkCheckbox.GroupProps;
const Group = forwardRef<HTMLDivElement, CheckboxGroupProps>(function CheckboxGroup(
  { className, ...props },
  ref,
) {
  const styles = useStyles();
  return <ArkCheckbox.Group ref={ref} className={styles.group({ className })} {...props} />;
});

function CheckIcon() {
  return <Icon name="check-line" />;
}

function DashIcon() {
  return <Icon name="subtract-line" />;
}

/**
 * A box to check, for a choice that counts when the form is sent.
 *
 * ## When to use
 *
 * - To pick any number of options from a short list.
 * - To agree with something, such as the terms.
 * - For a yes or no option in a form that has a Save or Send button.
 *
 * ## When not to use
 *
 * - For a setting that takes effect at once, with no Save button. Use `Switch`.
 * - To pick only one of several options. Use `RadioGroup`.
 * - To pick several values from a long list. Use `Select` with `multiple`.
 *
 * ## Which size
 *
 * - `md` (default) fits almost every form.
 * - `sm`: where space is tight, such as a row of a list or a filter in a `Popover`.
 * - `lg`: a view with little on it and one goal, next to other `lg` controls.
 *
 * ## Good to know
 *
 * - Write the label so that checking it means yes: "Send me the newsletter", not "Do not send".
 * - `checked="indeterminate"` is for a parent whose children are only partly checked.
 */
export const Checkbox = {
  /**
   * The clickable `<label>` that holds the state (`checked`, `defaultChecked`, `onCheckedChange`,
   * `disabled`, `invalid`, `required`, `readOnly`, `name`, `value`). It renders the native,
   * visually hidden `<input type="checkbox">` that forms and assistive tech use. Inside
   * `Field.Root`, it takes the field's states and ids.
   */
  Root,
  /** The visual box. Without children, it shows a check mark, or a dash when indeterminate. */
  Control,
  /** Shown only while checked (or, with `indeterminate`, only while indeterminate). */
  Indicator,
  /** The text next to the box; it names the checkbox. */
  Label,
  /**
   * Holds the checked values of several checkboxes (`value`, `defaultValue`, `onValueChange`,
   * `name`, `disabled`, `invalid`, `readOnly`). Give each `Checkbox.Root` a `value`. Wrap it in a
   * `<fieldset>` with a `<legend>`, or give it `role="group"` and an accessible name.
   */
  Group,
};
