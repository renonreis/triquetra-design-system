// Mirrors Input from @renonreis/triquetra (packages/react/src/components/input/input.tsx, input.variants.ts). Specs 0012 and 0013.
// The value and the placeholder are text: Paper text does not inherit color or font from a frame, so the component styles them itself.
// Precedence follows the compiled CSS order (read-only < hover < focus-visible < disabled < aria-invalid):
// the invalid border wins over disabled and hover, the disabled fill wins over read only, a disabled field ignores state.
// Width is 100%, as code's w-full: the instance fills its parent (the Library cells are 320 px, the story width).
export default function Input({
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
