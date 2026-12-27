import { Field } from '@ark-ui/react';
import { forwardRef } from 'react';
import { inputVariants, type InputVariants } from './input.variants.js';

export interface InputProps extends Omit<Field.InputProps, 'size'>, InputVariants {
  /**
   * Marks the value as invalid (`aria-invalid`). Inside `Field.Root`, prefer the
   * root's `invalid` prop so the error text is announced too.
   */
  invalid?: boolean;
}

/**
 * A text field of one line. Works on its own (give it an accessible name) or inside `Field.Root`,
 * which wires `id`, label, helper and error text and states automatically.
 *
 * ## When to use
 *
 * - For a short value that the person types: a name, an email, a number, a search.
 *
 * ## When not to use
 *
 * - For text that may take more than one line. Use `Textarea`.
 * - To pick from values you already know. Use `RadioGroup` for a few, `Select` for many.
 * - For a yes or no answer. Use `Checkbox`.
 *
 * ## Which size
 *
 * - `md` (default) fits almost every form.
 * - `sm`: where space is tight, such as a filter in a toolbar or in a `Popover`.
 * - `lg`: a view with little on it and one goal, such as signing in.
 * - The fields of a form, and the controls on the same row, share a size.
 *
 * ## Good to know
 *
 * - In a form, put it inside `Field`, with a visible label. A placeholder is not a label: it goes
 *   away when the person types.
 * - Set `type` (`email`, `tel`, `url`…), so phones show the right keyboard.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { size, invalid, className, ...props },
  ref,
) {
  return (
    <Field.Input
      ref={ref}
      // Only set when true, so it never overrides the state coming from Field.Root.
      {...(invalid ? { 'aria-invalid': true } : {})}
      className={inputVariants({ size, className })}
      {...props}
    />
  );
});
