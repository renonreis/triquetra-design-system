// Mirrors Button from @renonreis/triquetra (packages/react/src/components/button/button.tsx, button.variants.ts). Spec 0012.
// children is text here: Paper text does not inherit color or font from a frame, so the component styles the label itself.
// The spinner track sits in its own layer at opacity 0.25 because Paper drops SVG strokeOpacity (code: strokeOpacity 0.25).
function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  disabled = false,
  children = 'Button',
  state = 'rest',
  mode = 'light', style,
}: {
  variant?: 'primary' | 'secondary' | 'neutral' | 'negative' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  /** Shows the spinner and hides the label (in code the label stays in the accessible name). */
  loading?: boolean;
  disabled?: boolean;
  /** The label. In code, children is any ReactNode. */
  children?: string;
  /**
   * Design only: in code the pointer and keyboard set this. A disabled button ignores it.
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
  const variants = {
    primary: dark
      ? { bg: 'var(--tq-color-action-primary-bg-dark)', hover: 'var(--tq-color-action-primary-bg-hover-dark)', active: 'var(--tq-color-action-primary-bg-active-dark)', fg: 'var(--tq-color-action-primary-fg-dark)' }
      : { bg: 'var(--tq-color-action-primary-bg)', hover: 'var(--tq-color-action-primary-bg-hover)', active: 'var(--tq-color-action-primary-bg-active)', fg: 'var(--tq-color-action-primary-fg)' },
    secondary: dark
      ? { bg: 'var(--tq-color-action-secondary-bg-dark)', hover: 'var(--tq-color-action-secondary-bg-hover-dark)', active: 'var(--tq-color-action-secondary-bg-active-dark)', fg: 'var(--tq-color-action-secondary-fg-dark)' }
      : { bg: 'var(--tq-color-action-secondary-bg)', hover: 'var(--tq-color-action-secondary-bg-hover)', active: 'var(--tq-color-action-secondary-bg-active)', fg: 'var(--tq-color-action-secondary-fg)' },
    neutral: dark
      ? { bg: 'var(--tq-color-action-neutral-bg-dark)', hover: 'var(--tq-color-action-neutral-bg-hover-dark)', active: 'var(--tq-color-action-neutral-bg-active-dark)', fg: 'var(--tq-color-action-neutral-fg-dark)' }
      : { bg: 'var(--tq-color-action-neutral-bg)', hover: 'var(--tq-color-action-neutral-bg-hover)', active: 'var(--tq-color-action-neutral-bg-active)', fg: 'var(--tq-color-action-neutral-fg)' },
    negative: dark
      ? { bg: 'var(--tq-color-action-negative-bg-dark)', hover: 'var(--tq-color-action-negative-bg-hover-dark)', active: 'var(--tq-color-action-negative-bg-active-dark)', fg: 'var(--tq-color-action-negative-fg-dark)' }
      : { bg: 'var(--tq-color-action-negative-bg)', hover: 'var(--tq-color-action-negative-bg-hover)', active: 'var(--tq-color-action-negative-bg-active)', fg: 'var(--tq-color-action-negative-fg)' },
    ghost: dark
      ? { bg: 'transparent', hover: 'var(--tq-color-bg-subtle-dark)', active: 'var(--tq-color-bg-muted-dark)', fg: 'var(--tq-color-fg-default-dark)' }
      : { bg: 'transparent', hover: 'var(--tq-color-bg-subtle)', active: 'var(--tq-color-bg-muted)', fg: 'var(--tq-color-fg-default)' },
  };
  const v = variants[variant];
  const sizes = {
    sm: { height: 'var(--tq-space-8)', paddingInline: 'var(--tq-space-3)', fontSize: 'var(--tq-font-size-sm)' },
    md: { height: 'var(--tq-space-10)', paddingInline: 'var(--tq-space-4)', fontSize: 'var(--tq-font-size-sm)' },
    lg: { height: 'var(--tq-space-12)', paddingInline: 'var(--tq-space-5)', fontSize: 'var(--tq-font-size-md)' },
  };
  const s = sizes[size];
  const disabledBg = variant === 'ghost' ? 'transparent' : dark ? 'var(--tq-color-bg-disabled-dark)' : 'var(--tq-color-bg-disabled)';
  const disabledFg = dark ? 'var(--tq-color-fg-disabled-dark)' : 'var(--tq-color-fg-disabled)';
  const focusRing = dark ? 'var(--tq-color-border-focus-dark)' : 'var(--tq-color-border-focus)';
  const bg = disabled ? disabledBg : state === 'hover' ? v.hover : state === 'active' ? v.active : v.bg;
  const fg = disabled ? disabledFg : v.fg;
  const focused = !disabled && state === 'focus-visible';
  const fill = { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' };
  return (
    <div
      layer-name="Button"
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--tq-space-2)',
        flexShrink: 0,
        width: fullWidth ? '100%' : 'fit-content',
        height: s.height,
        paddingInline: s.paddingInline,
        borderRadius: 'var(--tq-radius-control)',
        backgroundColor: bg,
        outlineStyle: focused ? 'solid' : 'none',
        outlineWidth: 2,
        outlineOffset: 2,
        outlineColor: focusRing, ...style,
      }}
    >
      <span
        layer-name="Label"
        style={{
          color: fg,
          fontFamily: 'var(--tq-font-family-body)',
          fontSize: s.fontSize,
          fontWeight: 'var(--tq-font-weight-medium)',
          lineHeight: 'var(--tq-font-line-height-normal)',
          whiteSpace: 'pre',
          opacity: loading ? 0 : 1,
        }}
      >
        {children}
      </span>
      {loading && (
        <div layer-name="Spinner" style={fill}>
          <div layer-name="Track" style={{ ...fill, opacity: 0.25 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" fill="none" stroke={fg} strokeWidth="3" />
            </svg>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M21 12a9 9 0 0 0-9-9" fill="none" stroke={fg} strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>
      )}
    </div>
  );
}

// Mirrors Tooltip from @renonreis/triquetra (packages/react/src/components/tooltip/tooltip.tsx, tooltip.variants.ts). Specs 0012 and 0013.
// One component for the Tooltip namespace (Root, Trigger, Content). Overlay rule (spec 0013): open draws the content in flow at the
// default placement (top), 8 px from the trigger (Ark gutter, equal to space.2), centered on the cross axis. Positioner and Portal are not drawn;
// positioning, delays and the other Root behavior props are left out (see the run's API table).
// content is text here: Paper text does not inherit color or font from a frame, so the component styles the label itself.
export default function Tooltip({
  open = false,
  content = 'Download a CSV of this report',
  mode = 'light',
  trigger = <Button variant="neutral" children="Export" mode={mode} />, style,
}: {
  /** Tooltip.Root open. Code default false: only the trigger shows. True draws the hint above the trigger, as the default placement. */
  open?: boolean;
  /** The hint, the text of Tooltip.Content. Short plain text; it wraps at 320 px (max-w-xs). */
  content?: string;
  /**
   * Design only: code has no mode prop; the mode comes from data-mode or prefers-color-scheme.
   * @option light Light
   * @option dark Dark
   */
  mode?: 'light' | 'dark';
  /** Tooltip.Trigger: the described control, usually a Button rendered with asChild. */
  trigger?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const dark = mode === 'dark';
  return (
    <div
      layer-name="Tooltip"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 'var(--tq-space-2)',
        flexShrink: 0,
        width: 'fit-content', ...style,
      }}
    >
      {open && (
        <div
          layer-name="Content"
          style={{
            display: 'flex',
            flexShrink: 0,
            width: 'fit-content',
            maxWidth: 'var(--tq-size-container-xs)',
            paddingBlock: 'var(--tq-space-1)',
            paddingInline: 'var(--tq-space-2)',
            borderRadius: 'var(--tq-radius-control)',
            backgroundColor: dark ? 'var(--tq-color-bg-inverse-dark)' : 'var(--tq-color-bg-inverse)',
          }}
        >
          <span
            layer-name="Label"
            style={{
              color: dark ? 'var(--tq-color-fg-inverse-dark)' : 'var(--tq-color-fg-inverse)',
              fontFamily: 'var(--tq-font-family-body)',
              fontSize: 'var(--tq-font-size-xs)',
              fontWeight: 'var(--tq-font-weight-regular)',
              lineHeight: '16px',
              textAlign: 'start',
            }}
          >
            {content}
          </span>
        </div>
      )}
      {trigger}
    </div>
  );
}
