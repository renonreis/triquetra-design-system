// Mirrors Input from @renonreis/triquetra (packages/react/src/components/input/input.tsx, input.variants.ts). Specs 0012 and 0013.
// The value and the placeholder are text: Paper text does not inherit color or font from a frame, so the component styles them itself.
// Precedence follows the compiled CSS order (read-only < hover < focus-visible < disabled < aria-invalid):
// the invalid border wins over disabled and hover, the disabled fill wins over read only, a disabled field ignores state.
// Width is 100%, as code's w-full: the instance fills its parent (the Library cells are 320 px, the story width).
function Input({
  size = 'md',
  invalid = false,
  disabled = false,
  readOnly = false,
  placeholder = 'you@example.com',
  value = '',
  state = 'rest',
  mode = 'light', style,
}: {
  size?: 'sm' | 'md' | 'lg';
  /** Sets aria-invalid. Inside Field.Root, code prefers the root's invalid prop. */
  invalid?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  /** Shown in fg.muted while value is empty, as the ::placeholder rule draws it. */
  placeholder?: string;
  /** The text in the field: code's value or defaultValue. Empty shows the placeholder. */
  value?: string;
  /**
   * Design only: in code the pointer and keyboard set this. Code has no active style, and the pointer is over the field while it is pressed, so active draws the hover border. A disabled field ignores it.
   * @option rest Rest
   * @option hover Hover
   * @option active Active
   * @option focus-visible Focus visible
   */
  state?: 'rest' | 'hover' | 'active' | 'focus-visible';
  /**
   * Design only: code has no mode prop; the mode comes from data-mode or prefers-color-scheme.
   * @option light Light
   * @option dark Dark
   */
  mode?: 'light' | 'dark';
} & { style?: React.CSSProperties }) {
  const dark = mode === 'dark';
  const c = dark
    ? {
        border: 'var(--tq-color-border-strong-dark)',
        borderHover: 'var(--tq-color-fg-muted-dark)',
        borderDisabled: 'var(--tq-color-border-default-dark)',
        borderInvalid: 'var(--tq-color-border-negative-dark)',
        bg: 'var(--tq-color-bg-surface-dark)',
        bgReadOnly: 'var(--tq-color-bg-subtle-dark)',
        bgDisabled: 'var(--tq-color-bg-disabled-dark)',
        focus: 'var(--tq-color-border-focus-dark)',
        fg: 'var(--tq-color-fg-default-dark)',
        fgDisabled: 'var(--tq-color-fg-disabled-dark)',
        placeholder: 'var(--tq-color-fg-muted-dark)',
      }
    : {
        border: 'var(--tq-color-border-strong)',
        borderHover: 'var(--tq-color-fg-muted)',
        borderDisabled: 'var(--tq-color-border-default)',
        borderInvalid: 'var(--tq-color-border-negative)',
        bg: 'var(--tq-color-bg-surface)',
        bgReadOnly: 'var(--tq-color-bg-subtle)',
        bgDisabled: 'var(--tq-color-bg-disabled)',
        focus: 'var(--tq-color-border-focus)',
        fg: 'var(--tq-color-fg-default)',
        fgDisabled: 'var(--tq-color-fg-disabled)',
        placeholder: 'var(--tq-color-fg-muted)',
      };
  const sizes = {
    sm: { height: 'var(--tq-space-8)', paddingInline: 'var(--tq-space-2)', fontSize: 'var(--tq-font-size-sm)' },
    md: { height: 'var(--tq-space-10)', paddingInline: 'var(--tq-space-3)', fontSize: 'var(--tq-font-size-sm)' },
    lg: { height: 'var(--tq-space-12)', paddingInline: 'var(--tq-space-4)', fontSize: 'var(--tq-font-size-md)' },
  };
  const s = sizes[size];
  const hovered = !disabled && (state === 'hover' || state === 'active');
  const focused = !disabled && state === 'focus-visible';
  const borderColor = invalid ? c.borderInvalid : disabled ? c.borderDisabled : hovered ? c.borderHover : c.border;
  const backgroundColor = disabled ? c.bgDisabled : readOnly ? c.bgReadOnly : c.bg;
  const empty = value === '';
  const color = empty ? c.placeholder : disabled ? c.fgDisabled : c.fg;
  return (
    <div
      layer-name="Input"
      style={{
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        minWidth: 0,
        height: s.height,
        paddingInline: s.paddingInline,
        borderRadius: 'var(--tq-radius-control)',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor,
        backgroundColor,
        outlineStyle: focused ? 'solid' : 'none',
        outlineWidth: 2,
        outlineOffset: 0,
        outlineColor: invalid ? c.borderInvalid : c.focus, ...style,
      }}
    >
      <span
        layer-name="Value"
        style={{
          flexGrow: 1,
          minWidth: 0,
          overflow: 'hidden',
          color,
          fontFamily: 'var(--tq-font-family-body)',
          fontSize: s.fontSize,
          fontWeight: 'var(--tq-font-weight-regular)',
          lineHeight: 'var(--tq-font-line-height-normal)',
          whiteSpace: 'pre',
        }}
      >
        {empty ? placeholder : value}
      </span>
    </div>
  );
}

export default function Field({
  invalid = false,
  disabled = false,
  required = false,
  readOnly = false,
  label = 'Email',
  helperText = 'We only use it to send release notes.',
  errorText = 'Enter a valid email address.',
  mode = 'light',
  control = <Input invalid={invalid} disabled={disabled} readOnly={readOnly} mode={mode} />, style,
}: {
  /** Root prop: shows the error text and, in code, sets aria-invalid on the control (the default control follows it). */
  invalid?: boolean;
  /** Root prop: the label turns fg.disabled (data-disabled) and, in code, the control is disabled (the default control follows it). */
  disabled?: boolean;
  /** Root prop: shows Field.RequiredIndicator (*) after the label. */
  required?: boolean;
  /** Root prop: in code the control is read only (the default control follows it). Field parts do not change. */
  readOnly?: boolean;
  /** Field.Label text. Empty hides the label. */
  label?: string;
  /** Field.HelperText. Empty hides it. Shown in every state, as Ark renders it. */
  helperText?: string;
  /** Field.ErrorText. Shown only while invalid, as Ark renders it. Empty hides it. */
  errorText?: string;
  /**
   * Design only: code has no mode prop; the mode comes from data-mode or prefers-color-scheme.
   * @option light Light
   * @option dark Dark
   */
  mode?: 'light' | 'dark';
  /** Field.Input or Field.Textarea: an Input or Textarea instance. A supplied control sets its own invalid, disabled, readOnly and mode. */
  control?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const dark = mode === 'dark';
  const labelColor = disabled
    ? (dark ? 'var(--tq-color-fg-disabled-dark)' : 'var(--tq-color-fg-disabled)')
    : (dark ? 'var(--tq-color-fg-default-dark)' : 'var(--tq-color-fg-default)');
  const negative = dark ? 'var(--tq-color-status-negative-fg-dark)' : 'var(--tq-color-status-negative-fg)';
  const muted = dark ? 'var(--tq-color-fg-muted-dark)' : 'var(--tq-color-fg-muted)';
  return (
    <div
      layer-name="Field"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--tq-space-2)',
        width: '100%', ...style,
      }}
    >
      {label !== '' && (
        <div
          layer-name="Label"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--tq-space-1)',
          }}
        >
          <span
            layer-name="Label text"
            style={{
              color: labelColor,
              fontFamily: 'var(--tq-font-family-body)',
              fontSize: 'var(--tq-font-size-sm)',
              fontWeight: 'var(--tq-font-weight-medium)',
              lineHeight: 'var(--tq-font-line-height-normal)',
            }}
          >
            {label}
          </span>
          {required && (
            <span
              layer-name="Required indicator"
              style={{
                color: negative,
                fontFamily: 'var(--tq-font-family-body)',
                fontSize: 'var(--tq-font-size-sm)',
                fontWeight: 'var(--tq-font-weight-medium)',
                lineHeight: 'var(--tq-font-line-height-normal)',
              }}
            >
              *
            </span>
          )}
        </div>
      )}
      {control}
      {helperText !== '' && (
        <span
          layer-name="Helper text"
          style={{
            color: muted,
            fontFamily: 'var(--tq-font-family-body)',
            fontSize: 'var(--tq-font-size-xs)',
            fontWeight: 'var(--tq-font-weight-regular)',
            lineHeight: 'var(--tq-font-line-height-normal)',
          }}
        >
          {helperText}
        </span>
      )}
      {invalid && errorText !== '' && (
        <span
          layer-name="Error text"
          style={{
            color: negative,
            fontFamily: 'var(--tq-font-family-body)',
            fontSize: 'var(--tq-font-size-xs)',
            fontWeight: 'var(--tq-font-weight-medium)',
            lineHeight: 'var(--tq-font-line-height-normal)',
          }}
        >
          {errorText}
        </span>
      )}
    </div>
  );
}
