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

// Mirrors Popover from @renonreis/triquetra (packages/react/src/components/popover/popover.tsx, popover.variants.ts). Specs 0012 and 0013.
// One component for the namespace: Root (open), Trigger (slot), Content with Header (title, description), Body and Footer (slots) and the corner CloseTrigger.
// open draws the content in flow at the default placement (bottom, Ark's 8 px gutter, centered). Portal and Positioner are not drawn; positioning is behavior.
// title and description are text: Paper text does not inherit color or font from a frame, so the component styles them itself.
// shadow.md is a literal per mode: Paper has no shadow tokens (spec 0001).
export default function Popover({
  open = false,
  title = 'Share project',
  description = 'Anyone with the link can view this project.',
  closeTrigger = true,
  trigger = <Button variant="neutral">Share</Button>,
  body,
  footer = [<Button size="sm">Copy link</Button>],
  mode = 'light', style,
}: {
  /** Root open. Code default false: only the trigger is drawn. */
  open?: boolean;
  /** Popover.Title. An empty string leaves the part out. */
  title?: string;
  /** Popover.Description. An empty string leaves the part out. */
  description?: string;
  /** Popover.CloseTrigger without children: the corner icon button labelled "Close". Off leaves the part out. */
  closeTrigger?: boolean;
  /** Popover.Trigger, usually asChild around a Button. */
  trigger?: JSX.Element;
  /** Popover.Body. Empty leaves the part out. Paper text does not inherit, so style text you put here. */
  body?: JSX.Element[];
  /** Popover.Footer, end aligned. Empty leaves the part out. */
  footer?: JSX.Element[];
  /**
   * Design only: code has no mode prop; the mode comes from data-mode or prefers-color-scheme.
   * @option light Light
   * @option dark Dark
   */
  mode?: 'light' | 'dark';
} & { style?: React.CSSProperties }) {
  const dark = mode === 'dark';
  const fgDefault = dark ? 'var(--tq-color-fg-default-dark)' : 'var(--tq-color-fg-default)';
  const fgMuted = dark ? 'var(--tq-color-fg-muted-dark)' : 'var(--tq-color-fg-muted)';
  const shadow = dark
    ? '0px 4px 8px -2px oklch(0% 0 0 / 0.4), 0px 2px 4px -2px oklch(0% 0 0 / 0.3)'
    : '0px 4px 8px -2px oklch(23% 0.009 260 / 0.08), 0px 2px 4px -2px oklch(23% 0.009 260 / 0.06)';
  const hasHeader = title !== '' || description !== '';
  const hasBody = body !== undefined && body.length > 0;
  const hasFooter = footer !== undefined && footer.length > 0;
  return (
    <div
      layer-name="Popover"
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--tq-space-2)', width: 'fit-content', ...style }}
    >
      <div layer-name="Trigger" style={{ display: 'flex', flexShrink: 0 }}>
        {trigger}
      </div>
      {open && (
        <div
          layer-name="Content"
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            flexShrink: 0,
            gap: 'var(--tq-space-4)',
            width: 'var(--tq-size-container-xs)',
            padding: 'var(--tq-space-4)',
            borderRadius: 'var(--tq-radius-surface)',
            borderStyle: 'solid',
            borderWidth: 1,
            borderColor: dark ? 'var(--tq-color-border-default-dark)' : 'var(--tq-color-border-default)',
            backgroundColor: dark ? 'var(--tq-color-bg-surface-dark)' : 'var(--tq-color-bg-surface)',
            boxShadow: shadow,
          }}
        >
          {hasHeader && (
            <div layer-name="Header" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--tq-space-1)', paddingRight: 'var(--tq-space-8)' }}>
              {title !== '' && (
                <span
                  layer-name="Title"
                  style={{
                    color: fgDefault,
                    fontFamily: 'var(--tq-font-family-body)',
                    fontSize: 'var(--tq-font-size-md)',
                    fontWeight: 'var(--tq-font-weight-semibold)',
                    lineHeight: 'var(--tq-font-line-height-tight)',
                    width: '100%',
                  }}
                >
                  {title}
                </span>
              )}
              {description !== '' && (
                <span
                  layer-name="Description"
                  style={{
                    color: fgMuted,
                    fontFamily: 'var(--tq-font-family-body)',
                    fontSize: 'var(--tq-font-size-sm)',
                    fontWeight: 'var(--tq-font-weight-regular)',
                    lineHeight: 'var(--tq-font-line-height-normal)',
                    width: '100%',
                  }}
                >
                  {description}
                </span>
              )}
            </div>
          )}
          {hasBody && (
            <div layer-name="Body" style={{ display: 'flex', flexDirection: 'column' }}>
              {body}
            </div>
          )}
          {hasFooter && (
            <div
              layer-name="Footer"
              style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'flex-end', gap: 'var(--tq-space-3)' }}
            >
              {footer}
            </div>
          )}
          {closeTrigger && (
            <div
              layer-name="Close trigger"
              style={{
                position: 'absolute',
                top: 'var(--tq-space-2)',
                right: 'var(--tq-space-2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 'var(--tq-space-8)',
                height: 'var(--tq-space-8)',
                borderRadius: 'var(--tq-radius-control)',
              }}
            >
              <svg layer-name="Close icon" width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M11.9997 10.5865L16.9495 5.63672L18.3637 7.05093L13.4139 12.0007L18.3637 16.9504L16.9495 18.3646L11.9997 13.4149L7.04996 18.3646L5.63574 16.9504L10.5855 12.0007L5.63574 7.05093L7.04996 5.63672L11.9997 10.5865Z"
                  fill={fgMuted}
                />
              </svg>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
