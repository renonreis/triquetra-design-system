import { Switch as ArkSwitch } from '@ark-ui/react';
import { createContext, forwardRef, useContext } from 'react';
import { switchVariants, type SwitchVariants } from './switch.variants.js';

type Styles = ReturnType<typeof switchVariants>;
const StylesContext = createContext<Styles>(switchVariants());
const useStyles = () => useContext(StylesContext);

export interface SwitchRootProps extends ArkSwitch.RootProps, SwitchVariants {}
const Root = forwardRef<HTMLLabelElement, SwitchRootProps>(function SwitchRoot(
  { size, className, children, ...props },
  ref,
) {
  const styles = switchVariants({ size });
  return (
    <StylesContext.Provider value={styles}>
      <ArkSwitch.Root ref={ref} className={styles.root({ className })} {...props}>
        {children}
        <ArkSwitch.HiddenInput role="switch" />
      </ArkSwitch.Root>
    </StylesContext.Provider>
  );
});

export type SwitchControlProps = ArkSwitch.ControlProps;
const Control = forwardRef<HTMLSpanElement, SwitchControlProps>(function SwitchControl(
  { className, children, ...props },
  ref,
) {
  const styles = useStyles();
  return (
    <ArkSwitch.Control ref={ref} className={styles.control({ className })} {...props}>
      {children ?? <Thumb />}
    </ArkSwitch.Control>
  );
});

export type SwitchThumbProps = ArkSwitch.ThumbProps;
const Thumb = forwardRef<HTMLSpanElement, SwitchThumbProps>(function SwitchThumb(
  { className, ...props },
  ref,
) {
  const styles = useStyles();
  return <ArkSwitch.Thumb ref={ref} className={styles.thumb({ className })} {...props} />;
});

export type SwitchLabelProps = ArkSwitch.LabelProps;
const Label = forwardRef<HTMLSpanElement, SwitchLabelProps>(function SwitchLabel(
  { className, ...props },
  ref,
) {
  const styles = useStyles();
  return <ArkSwitch.Label ref={ref} className={styles.label({ className })} {...props} />;
});

/**
 * Turns one setting on or off, at once.
 *
 * ## When to use
 *
 * - For a setting that takes effect as soon as it changes, such as dark mode or email
 *   notifications.
 *
 * ## When not to use
 *
 * - When the choice only counts after a Save or Send button. Use `Checkbox`.
 * - To agree with something, such as the terms. Use `Checkbox`.
 * - To pick between two named options, such as Monthly and Yearly. Use `RadioGroup`.
 * - To run an action. Use `Button`.
 *
 * ## Which size
 *
 * - `md` (default) fits almost every setting.
 * - `sm`: where space is tight, such as a row of a list or a `Popover`.
 * - `lg`: a view with little on it and one goal, next to other `lg` controls.
 *
 * ## Good to know
 *
 * - Name the setting, not its state: "Email notifications", not "Turn on notifications". The label
 *   stays the same when it changes.
 * - If saving the change fails, put the switch back and say so in an `Alert`.
 */
export const Switch = {
  /**
   * The clickable `<label>` that holds the state (`checked`, `defaultChecked`, `onCheckedChange`,
   * `disabled`, `invalid`, `required`, `readOnly`, `name`, `value`). It renders the native,
   * visually hidden `<input type="checkbox" role="switch">` that forms and assistive tech use.
   * Inside `Field.Root`, it takes the field's states, ids and description.
   */
  Root,
  /** The track. Without children, it renders the `Thumb`. */
  Control,
  /** The knob that slides to the end of the track while checked. */
  Thumb,
  /** Required: it names the switch (`aria-labelledby`). */
  Label,
};
