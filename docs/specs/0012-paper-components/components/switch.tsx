// Mirrors Switch from @renonreis/triquetra (packages/react/src/components/switch/switch.tsx, switch.variants.ts). Spec 0012, spec 0013.
// One component for the namespace: Switch.Root (label + state), Switch.Control (track), Switch.Thumb and Switch.Label are drawn once each.
// label is text here: Paper text does not inherit color or font from a frame, so the component styles the label itself.
// The thumb sits at the end of the track while checked (justifyContent), which equals code's translate-x in every size.
// The thumb shadow is shadow.sm as a literal per mode: Paper has no shadow tokens (spec 0001, spec 0002 allowed literals).
export default function Switch({
  size = 'md',
  checked = false,
  disabled = false,
  invalid = false,
  readOnly = false,
  label = 'Email notifications',
  state = 'rest',
  mode = 'light', style,
}: {
  size?: 'sm' | 'md' | 'lg';
  /** In code: checked (controlled) or defaultChecked on Switch.Root. */
  checked?: boolean;
  disabled?: boolean;
  /** Draws the 1 px negative outline (2 px with focus-visible). In code it also comes from Field.Root. */
  invalid?: boolean;
  /** Keeps the look but ignores hover. */
  readOnly?: boolean;
  /** Switch.Label: required in code, it names the switch. */
  label?: string;
  /**
   * Design only: in code the pointer and keyboard set this (Ark data-hover, data-focus-visible). A disabled switch ignores it, and readOnly ignores hover. Switch has no active style.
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
  const sizes = {
    sm: { width: 'var(--tq-space-8)', height: 'var(--tq-space-5)', thumb: 'var(--tq-space-3)', fontSize: 'var(--tq-font-size-sm)', lineHeight: '20px' },
    md: { width: 'var(--tq-space-10)', height: 'var(--tq-space-6)', thumb: 'var(--tq-space-4)', fontSize: 'var(--tq-font-size-sm)', lineHeight: '24px' },
    lg: { width: 'var(--tq-space-12)', height: 'var(--tq-space-8)', thumb: 'var(--tq-space-6)', fontSize: 'var(--tq-font-size-md)', lineHeight: '32px' },
  };
  const s = sizes[size];
  const c = dark
    ? {
        track: 'var(--tq-color-border-strong-dark)',
        trackHover: 'var(--tq-color-fg-muted-dark)',
        trackOn: 'var(--tq-color-action-primary-bg-dark)',
        trackOnHover: 'var(--tq-color-action-primary-bg-hover-dark)',
        trackDisabled: 'var(--tq-color-bg-disabled-dark)',
        thumb: 'var(--tq-color-bg-surface-dark)',
        thumbOn: 'var(--tq-color-action-primary-fg-dark)',
        thumbDisabled: 'var(--tq-color-fg-disabled-dark)',
        fg: 'var(--tq-color-fg-default-dark)',
        fgDisabled: 'var(--tq-color-fg-disabled-dark)',
        focus: 'var(--tq-color-border-focus-dark)',
        negative: 'var(--tq-color-border-negative-dark)',
        shadow: '0px 1px 2px 0px oklch(0% 0 0 / 0.3)',
      }
    : {
        track: 'var(--tq-color-border-strong)',
        trackHover: 'var(--tq-color-fg-muted)',
        trackOn: 'var(--tq-color-action-primary-bg)',
        trackOnHover: 'var(--tq-color-action-primary-bg-hover)',
        trackDisabled: 'var(--tq-color-bg-disabled)',
        thumb: 'var(--tq-color-bg-surface)',
        thumbOn: 'var(--tq-color-action-primary-fg)',
        thumbDisabled: 'var(--tq-color-fg-disabled)',
        fg: 'var(--tq-color-fg-default)',
        fgDisabled: 'var(--tq-color-fg-disabled)',
        focus: 'var(--tq-color-border-focus)',
        negative: 'var(--tq-color-border-negative)',
        shadow: '0px 1px 2px 0px oklch(23% 0.009 260 / 0.06)',
      };
  const hover = !disabled && !readOnly && state === 'hover';
  const focused = !disabled && state === 'focus-visible';
  const track = disabled ? c.trackDisabled : checked ? (hover ? c.trackOnHover : c.trackOn) : hover ? c.trackHover : c.track;
  const thumb = disabled ? c.thumbDisabled : checked ? c.thumbOn : c.thumb;
  const outlined = focused || invalid;
  return (
    <div
      layer-name="Switch"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--tq-space-2)',
        flexShrink: 0, ...style,
      }}
    >
      <div
        layer-name="Control"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: checked ? 'flex-end' : 'flex-start',
          flexShrink: 0,
          width: s.width,
          height: s.height,
          padding: 'var(--tq-space-1)',
          borderRadius: 'var(--tq-radius-full)',
          backgroundColor: track,
          outlineStyle: outlined ? 'solid' : 'none',
          outlineWidth: focused ? 2 : 1,
          outlineOffset: 2,
          outlineColor: invalid ? c.negative : c.focus,
        }}
      >
        <div
          layer-name="Thumb"
          style={{
            flexShrink: 0,
            width: s.thumb,
            height: s.thumb,
            borderRadius: 'var(--tq-radius-full)',
            backgroundColor: thumb,
            boxShadow: disabled ? 'none' : c.shadow,
          }}
        />
      </div>
      <span
        layer-name="Label"
        style={{
          color: disabled ? c.fgDisabled : c.fg,
          fontFamily: 'var(--tq-font-family-body)',
          fontSize: s.fontSize,
          fontWeight: 'var(--tq-font-weight-regular)',
          lineHeight: s.lineHeight,
          whiteSpace: 'pre',
        }}
      >
        {label}
      </span>
    </div>
  );
}
