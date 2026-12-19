// Mirrors Checkbox from @renonreis/triquetra (packages/react/src/components/checkbox/checkbox.tsx, checkbox.variants.ts). Specs 0012 and 0013.
// One component for the namespace: it draws Checkbox.Root, Checkbox.Control, Checkbox.Indicator and Checkbox.Label.
// Checkbox.Group only lays out Checkbox.Root items (flex column, gap 3), so Library draws a group as a layout frame of Checkbox instances.
// The icons are Remix Icon 4.9.1 check-line and subtract-line (packages/react/src/icons/icons.tsx), filled and sized to the control's content box.
export default function Checkbox({
  size = 'md',
  checked = false,
  disabled = false,
  invalid = false,
  readOnly = false,
  label = 'Accept the terms',
  state = 'rest',
  mode = 'light', style,
}: {
  size?: 'sm' | 'md' | 'lg';
  /**
   * In code: checked (controlled) or defaultChecked, a CheckedState.
   * @option false Unchecked
   * @option true Checked
   * @option indeterminate Indeterminate
   */
  checked?: false | true | 'indeterminate';
  disabled?: boolean;
  invalid?: boolean;
  readOnly?: boolean;
  /** Checkbox.Label. An empty string leaves the label out, as omitting Checkbox.Label does in code. */
  label?: string;
  /**
   * Design only: in code the pointer and keyboard set this. A disabled checkbox ignores it, and active draws as rest (code has no pressed style).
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
  const on = checked === true || checked === 'indeterminate';
  const hover = !disabled && state === 'hover';
  const focused = !disabled && state === 'focus-visible';
  const sizes = {
    sm: { box: 'var(--tq-space-4)', fontSize: 'var(--tq-font-size-sm)', lineHeight: '16px' },
    md: { box: 'var(--tq-space-5)', fontSize: 'var(--tq-font-size-sm)', lineHeight: '20px' },
    lg: { box: 'var(--tq-space-6)', fontSize: 'var(--tq-font-size-md)', lineHeight: '24px' },
  };
  const s = sizes[size];
  const c = dark
    ? {
        border: 'var(--tq-color-border-strong-dark)',
        borderHover: 'var(--tq-color-fg-muted-dark)',
        borderInvalid: 'var(--tq-color-border-negative-dark)',
        borderDisabled: 'var(--tq-color-border-default-dark)',
        surface: 'var(--tq-color-bg-surface-dark)',
        readOnly: 'var(--tq-color-bg-subtle-dark)',
        disabledBg: 'var(--tq-color-bg-disabled-dark)',
        primary: 'var(--tq-color-action-primary-bg-dark)',
        primaryHover: 'var(--tq-color-action-primary-bg-hover-dark)',
        icon: 'var(--tq-color-action-primary-fg-dark)',
        disabledFg: 'var(--tq-color-fg-disabled-dark)',
        text: 'var(--tq-color-fg-default-dark)',
        focus: 'var(--tq-color-border-focus-dark)',
      }
    : {
        border: 'var(--tq-color-border-strong)',
        borderHover: 'var(--tq-color-fg-muted)',
        borderInvalid: 'var(--tq-color-border-negative)',
        borderDisabled: 'var(--tq-color-border-default)',
        surface: 'var(--tq-color-bg-surface)',
        readOnly: 'var(--tq-color-bg-subtle)',
        disabledBg: 'var(--tq-color-bg-disabled)',
        primary: 'var(--tq-color-action-primary-bg)',
        primaryHover: 'var(--tq-color-action-primary-bg-hover)',
        icon: 'var(--tq-color-action-primary-fg)',
        disabledFg: 'var(--tq-color-fg-disabled)',
        text: 'var(--tq-color-fg-default)',
        focus: 'var(--tq-color-border-focus)',
      };
  const borderColor = disabled
    ? c.borderDisabled
    : invalid
      ? c.borderInvalid
      : on
        ? hover ? c.primaryHover : c.primary
        : hover ? c.borderHover : c.border;
  const backgroundColor = disabled
    ? c.disabledBg
    : on
      ? hover ? c.primaryHover : c.primary
      : readOnly ? c.readOnly : c.surface;
  const iconColor = disabled ? c.disabledFg : c.icon;
  const path =
    checked === 'indeterminate'
      ? 'M5 11V13H19V11H5Z'
      : 'M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z';
  return (
    <div
      layer-name="Checkbox"
      style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--tq-space-2)', width: 'fit-content', flexShrink: 0, ...style }}
    >
      <div
        layer-name="Control"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          width: s.box,
          height: s.box,
          borderStyle: 'solid',
          borderWidth: 1,
          borderColor,
          borderRadius: 'var(--tq-radius-control)',
          backgroundColor,
          outlineStyle: focused ? 'solid' : 'none',
          outlineWidth: 2,
          outlineOffset: 2,
          outlineColor: invalid ? c.borderInvalid : c.focus,
        }}
      >
        {on && (
          <div layer-name="Indicator" style={{ display: 'flex', width: '100%', height: '100%' }}>
            <svg width="100%" height="100%" viewBox="0 0 24 24">
              <path d={path} fill={iconColor} />
            </svg>
          </div>
        )}
      </div>
      {label !== '' && (
        <span
          layer-name="Label"
          style={{
            color: disabled ? c.disabledFg : c.text,
            fontFamily: 'var(--tq-font-family-body)',
            fontSize: s.fontSize,
            fontWeight: 'var(--tq-font-weight-regular)',
            lineHeight: s.lineHeight,
            whiteSpace: 'pre',
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
}
