import { Field } from '@ark-ui/react';
import { forwardRef } from 'react';
import { textareaVariants, type TextareaVariants } from './textarea.variants.js';

export interface TextareaProps
  extends Omit<Field.TextareaProps, 'size' | 'asChild'>, TextareaVariants {
  /**
   * Marks the value as invalid (`aria-invalid`). It only adds: it never clears the invalid
   * state of `Field.Root`. Inside `Field.Root`, prefer the root's `invalid` prop so the error
   * text is announced too. A raw `aria-invalid`, `id`, `aria-describedby`, `required`,
   * `disabled` or `readOnly` you pass wins over the field context (escape hatch).
   */
  invalid?: boolean;
  /**
   * Grows and shrinks with the content (never below the `rows` height) and turns manual
   * resize off. Read at mount: toggling it later is not supported.
   * @default false
   */
  autoresize?: boolean;
  /**
   * Visible text lines, with native semantics.
   * @default 3
   */
  rows?: number;
}

/**
 * A text field of several lines that matches Input. Works on its own (give it an accessible name)
 * or inside `Field.Root`, which wires `id`, label, helper and error text and states automatically.
 *
 * ## When to use
 *
 * - For free text that may take more than one line: a message, a description, a comment.
 *
 * ## When not to use
 *
 * - For a short value, such as a name or an email. Use `Input`.
 * - To pick from values you already know. Use `RadioGroup` for a few, `Select` for many.
 *
 * ## Which size
 *
 * - `md` (default) fits almost every form.
 * - `sm`: where space is tight, such as a comment in a `Popover`.
 * - `lg`: a view with little on it and one goal, such as a contact page.
 * - The fields of a form share a size.
 *
 * ## Good to know
 *
 * - In a form, put it inside `Field`, with a visible label.
 * - The person resizes it by dragging its corner. With `autoresize`, it grows with the text
 *   instead.
 * - Set `rows` to the length you expect, so the size of the field is a hint.
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { size, invalid, autoresize = false, rows = 3, className, ...props },
  ref,
) {
  return (
    <Field.Textarea
      ref={ref}
      // Only set when true, so it never overrides the state coming from Field.Root.
      {...(invalid ? { 'aria-invalid': true } : {})}
      autoresize={autoresize}
      rows={rows}
      className={textareaVariants({ size, className })}
      {...props}
    />
  );
});
