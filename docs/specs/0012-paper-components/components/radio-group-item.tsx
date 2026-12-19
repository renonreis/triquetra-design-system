// Part of RadioGroup (spec 0013, compound parts): mirrors RadioGroup.Item with its ItemControl and ItemText
// from @renonreis/triquetra (packages/react/src/components/radio-group/radio-group.tsx, radio-group.variants.ts). Not linked.
// The control's colors follow the cascade of the compiled CSS: checked beats readOnly and invalid, invalid beats hover,
// invalid plus checked keeps the negative border, a disabled item ignores state (Ark sets no data-hover or focus on it).
export default function RadioGroupItem({
  disabled = false,
  invalid = false,
  text = 'Email',
  checked = false,
  size = 'md',
  readOnly = false,
  state = 'rest',
  mode = 'light', style,
}: {
  disabled?: boolean;
  invalid?: boolean;
  /** The option's visible text (RadioGroup.ItemText). */
  text?: string;
  /** Design only: in code the item is checked when the group's value equals its value (Ark context). */
  checked?: boolean;
  /**
   * Design only: in code the item takes size from RadioGroup.Root (context).
   * @option sm Small
   * @option md Medium
   * @option lg Large
   */
  size?: 'sm' | 'md' | 'lg';
  /** Design only: in code the item takes readOnly from RadioGroup.Root (Ark context). */
  readOnly?: boolean;
  /**
   * Design only: in code the pointer and keyboard set this. A disabled item ignores it; the control has no pressed style, so active draws as rest.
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
        surface: 'var(--tq-color-bg-surface-dark)',
        strong: 'var(--tq-color-border-strong-dark)',
        hover: 'var(--tq-color-fg-muted-dark)',
        primary: 'var(--tq-color-action-primary-bg-dark)',
        primaryHover: 'var(--tq-color-action-primary-bg-hover-dark)',
        onPrimary: 'var(--tq-color-action-primary-fg-dark)',
        negative: 'var(--tq-color-border-negative-dark)',
        focus: 'var(--tq-color-border-focus-dark)',
        subtle: 'var(--tq-color-bg-subtle-dark)',
        borderDefault: 'var(--tq-color-border-default-dark)',
        bgDisabled: 'var(--tq-color-bg-disabled-dark)',
        fgDisabled: 'var(--tq-color-fg-disabled-dark)',
        fg: 'var(--tq-color-fg-default-dark)',
      }
    : {
        surface: 'var(--tq-color-bg-surface)',
        strong: 'var(--tq-color-border-strong)',
        hover: 'var(--tq-color-fg-muted)',
        primary: 'var(--tq-color-action-primary-bg)',
        primaryHover: 'var(--tq-color-action-primary-bg-hover)',
        onPrimary: 'var(--tq-color-action-primary-fg)',
        negative: 'var(--tq-color-border-negative)',
        focus: 'var(--tq-color-border-focus)',
        subtle: 'var(--tq-color-bg-subtle)',
        borderDefault: 'var(--tq-color-border-default)',
        bgDisabled: 'var(--tq-color-bg-disabled)',
        fgDisabled: 'var(--tq-color-fg-disabled)',
        fg: 'var(--tq-color-fg-default)',
      };
  const hovered = !disabled && state === 'hover';
  const focused = !disabled && state === 'focus-visible';
  const border = checked && invalid ? c.negative
    : checked && hovered ? c.primaryHover
    : checked && disabled ? c.borderDefault
    : checked ? c.primary
    : invalid ? c.negative
    : hovered ? c.hover
    : disabled ? c.borderDefault
    : c.strong;
  const bg = checked && hovered ? c.primaryHover
    : checked && disabled ? c.bgDisabled
    : checked ? c.primary
    : readOnly ? c.subtle
    : disabled ? c.bgDisabled
    : c.surface;
  const sizes = {
    sm: { control: 'var(--tq-space-4)', dot: 'var(--tq-space-2)', fontSize: 'var(--tq-font-size-sm)', lineHeight: '16px' },
    md: { control: 'var(--tq-space-5)', dot: 'var(--tq-space-2)', fontSize: 'var(--tq-font-size-sm)', lineHeight: '20px' },
    lg: { control: 'var(--tq-space-6)', dot: 'var(--tq-space-3)', fontSize: 'var(--tq-font-size-md)', lineHeight: '24px' },
  };
  const s = sizes[size];
  return (
    <div layer-name="Item" style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--tq-space-2)', ...style }}>
      <div
        layer-name="Control"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          width: s.control,
          height: s.control,
          borderRadius: 'var(--tq-radius-full)',
          borderStyle: 'solid',
          borderWidth: 1,
          borderColor: border,
          backgroundColor: bg,
          outlineStyle: focused ? 'solid' : 'none',
          outlineWidth: 2,
          outlineOffset: 2,
          outlineColor: invalid ? c.negative : c.focus,
        }}
      >
        {checked && (
          <div
            layer-name="Dot"
            style={{
              flexShrink: 0,
              width: s.dot,
              height: s.dot,
              borderRadius: 'var(--tq-radius-full)',
              backgroundColor: disabled ? c.fgDisabled : c.onPrimary,
            }}
          />
        )}
      </div>
      <span
        layer-name="Text"
        style={{
          color: disabled ? c.fgDisabled : c.fg,
          fontFamily: 'var(--tq-font-family-body)',
          fontSize: s.fontSize,
          fontWeight: 'var(--tq-font-weight-regular)',
          lineHeight: s.lineHeight,
          whiteSpace: 'pre',
        }}
      >
        {text}
      </span>
    </div>
  );
}
