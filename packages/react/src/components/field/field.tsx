import { Field as ArkField } from '@ark-ui/react';
import { forwardRef } from 'react';
import { Input, type InputProps } from '../input/index.js';
import { Textarea, type TextareaProps } from '../textarea/index.js';
import { fieldVariants } from './field.variants.js';

const styles = fieldVariants();

export type FieldRootProps = ArkField.RootProps;
const Root = forwardRef<HTMLDivElement, FieldRootProps>(function FieldRoot(
  { className, ...props },
  ref,
) {
  return <ArkField.Root ref={ref} className={styles.root({ className })} {...props} />;
});

export type FieldLabelProps = ArkField.LabelProps;
const Label = forwardRef<HTMLLabelElement, FieldLabelProps>(function FieldLabel(
  { className, ...props },
  ref,
) {
  return <ArkField.Label ref={ref} className={styles.label({ className })} {...props} />;
});

export type FieldRequiredIndicatorProps = ArkField.RequiredIndicatorProps;
const RequiredIndicator = forwardRef<HTMLSpanElement, FieldRequiredIndicatorProps>(
  function FieldRequiredIndicator({ className, children = '*', ...props }, ref) {
    return (
      <ArkField.RequiredIndicator
        ref={ref}
        className={styles.requiredIndicator({ className })}
        {...props}
      >
        {children}
      </ArkField.RequiredIndicator>
    );
  },
);

export type FieldInputProps = InputProps;
const FieldInput = Input;

export type FieldTextareaProps = TextareaProps;
const FieldTextarea = Textarea;

export type FieldHelperTextProps = ArkField.HelperTextProps;
const HelperText = forwardRef<HTMLSpanElement, FieldHelperTextProps>(function FieldHelperText(
  { className, ...props },
  ref,
) {
  return <ArkField.HelperText ref={ref} className={styles.helperText({ className })} {...props} />;
});

export type FieldErrorTextProps = ArkField.ErrorTextProps;
const ErrorText = forwardRef<HTMLSpanElement, FieldErrorTextProps>(function FieldErrorText(
  { className, ...props },
  ref,
) {
  return <ArkField.ErrorText ref={ref} className={styles.errorText({ className })} {...props} />;
});

/**
 * One form field: a label, a control, a helper text and an error text, wired for screen readers.
 *
 * ## When to use
 *
 * - Around every `Input`, `Textarea` and `Select` of a form.
 * - Around one `Checkbox` or `Switch` that needs a helper or an error text.
 *
 * ## When not to use
 *
 * - For a group of options. `RadioGroup` brings its own label; for a group of `Checkbox`, use a
 *   `fieldset` with a `legend`.
 * - For an error about the whole form. Use `Alert`.
 *
 * ## Good to know
 *
 * - Set `invalid`, `disabled`, `required` and `readOnly` on `Field.Root`, not on the control: every
 *   part follows.
 * - One field holds one control and one helper text. A second one would repeat its `id`.
 * - An error text says how to fix it: "Enter a valid email address", not "Invalid email".
 */
export const Field = {
  /** Provides `invalid`, `disabled`, `required` and `readOnly` to every part and wires the ids. */
  Root,
  /** The visible name of the control. A click on it focuses the control. */
  Label,
  /** Visual `*` shown only when the field is required (hidden from assistive tech). */
  RequiredIndicator,
  /** The Triquetra `Input`, connected to the field. */
  Input: FieldInput,
  /** The Triquetra `Textarea`, connected to the field. */
  Textarea: FieldTextarea,
  /** Help that everyone needs before typing. Read with the control (`aria-describedby`). */
  HelperText,
  /** Rendered only while the field is invalid; announced politely (`aria-live`). */
  ErrorText,
};
