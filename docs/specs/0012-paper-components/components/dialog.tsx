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

export default function Dialog({
  size = 'md',
  open = false,
  backdrop = true,
  title = 'Delete project?',
  description = 'This permanently removes the project and its tokens. This cannot be undone.',
  mode = 'light',
  trigger = <Button mode={mode} children="Delete project" />,
  body,
  footer = [
    <Button key="cancel" variant="ghost" mode={mode} children="Cancel" />,
    <Button key="delete" variant="negative" mode={mode} children="Delete" />,
  ],
  closeTrigger = (
    <div
      layer-name="Close trigger"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 'var(--tq-space-8)',
        height: 'var(--tq-space-8)',
        borderRadius: 'var(--tq-radius-control)',
      }}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path
          d="M11.9997 10.5865L16.9495 5.63672L18.3637 7.05093L13.4139 12.0007L18.3637 16.9504L16.9495 18.3646L11.9997 13.4149L7.04996 18.3646L5.63574 16.9504L10.5855 12.0007L5.63574 7.05093L7.04996 5.63672L11.9997 10.5865Z"
          fill={mode === 'dark' ? 'var(--tq-color-fg-muted-dark)' : 'var(--tq-color-fg-muted)'}
        />
      </svg>
    </div>
  ), style,
}: {
  /** Dialog.Root size: the content's max width (sm 320, md 448, lg 640). */
  size?: 'sm' | 'md' | 'lg';
  /** Dialog.Root open (code default false). True draws the backdrop as this box with the content centered. */
  open?: boolean;
  /** Dialog.Content backdrop (code default true). */
  backdrop?: boolean;
  /** Dialog.Title. Required in code: it names the dialog. */
  title?: string;
  /** Dialog.Description. An empty string hides it, as leaving it out does in code. */
  description?: string;
  /**
   * Design only: code has no mode prop; the mode comes from data-mode or prefers-color-scheme.
   * @option light Light
   * @option dark Dark
   */
  mode?: 'light' | 'dark';
  /** Dialog.Trigger, usually asChild around a Button. */
  trigger?: JSX.Element;
  /** Dialog.Body: free content, e.g. a Field. Empty by default, as in the Open story. */
  body?: JSX.Element;
  /** Dialog.Footer: actions, the primary one last. */
  footer?: JSX.Element[];
  /** Dialog.CloseTrigger without children: the corner icon button named "Close". */
  closeTrigger?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const dark = mode === 'dark';
  const maxWidths = {
    sm: 'var(--tq-size-container-xs)',
    md: 'var(--tq-size-container-md)',
    lg: 'var(--tq-size-container-xl)',
  };
  const shadow = dark
    ? '0px 12px 24px -4px oklch(0% 0 0 / 0.5), 0px 4px 8px -4px oklch(0% 0 0 / 0.3)'
    : '0px 12px 24px -4px oklch(23% 0.009 260 / 0.12), 0px 4px 8px -4px oklch(23% 0.009 260 / 0.06)';
  return (
    <div
      layer-name="Dialog"
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        width: open ? '100%' : 'fit-content',
        height: open ? '100%' : 'fit-content',
        padding: open ? 'var(--tq-space-4)' : 0, ...style,
      }}
    >
      <div
        layer-name="Trigger"
        style={{
          position: open ? 'absolute' : 'relative',
          top: open ? 'var(--tq-space-4)' : 'auto',
          left: open ? 'var(--tq-space-4)' : 'auto',
          display: 'flex',
        }}
      >
        {trigger}
      </div>
      {open && backdrop && (
        <div
          layer-name="Backdrop"
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            backgroundColor: dark ? 'var(--tq-color-bg-overlay-dark)' : 'var(--tq-color-bg-overlay)',
          }}
        />
      )}
      {open && (
        <div
          layer-name="Content"
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--tq-space-4)',
            width: '100%',
            maxWidth: maxWidths[size],
            padding: 'var(--tq-space-6)',
            borderRadius: 'var(--tq-radius-overlay)',
            backgroundColor: dark ? 'var(--tq-color-bg-surface-dark)' : 'var(--tq-color-bg-surface)',
            boxShadow: shadow,
          }}
        >
          <div
            layer-name="Header"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--tq-space-1)',
              paddingRight: 'var(--tq-space-8)',
            }}
          >
            <span
              layer-name="Title"
              style={{
                color: dark ? 'var(--tq-color-fg-default-dark)' : 'var(--tq-color-fg-default)',
                fontFamily: 'var(--tq-font-family-body)',
                fontSize: 'var(--tq-font-size-lg)',
                fontWeight: 'var(--tq-font-weight-semibold)',
                lineHeight: 'var(--tq-font-line-height-tight)',
              }}
            >
              {title}
            </span>
            {description !== '' && (
              <span
                layer-name="Description"
                style={{
                  color: dark ? 'var(--tq-color-fg-muted-dark)' : 'var(--tq-color-fg-muted)',
                  fontFamily: 'var(--tq-font-family-body)',
                  fontSize: 'var(--tq-font-size-sm)',
                  fontWeight: 'var(--tq-font-weight-regular)',
                  lineHeight: 'var(--tq-font-line-height-normal)',
                }}
              >
                {description}
              </span>
            )}
          </div>
          {body && (
            <div layer-name="Body" style={{ display: 'flex', flexDirection: 'column' }}>
              {body}
            </div>
          )}
          <div
            layer-name="Footer"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'flex-end',
              gap: 'var(--tq-space-3)',
            }}
          >
            {footer}
          </div>
          <div
            layer-name="Close"
            style={{ position: 'absolute', top: 'var(--tq-space-4)', right: 'var(--tq-space-4)', display: 'flex' }}
          >
            {closeTrigger}
          </div>
        </div>
      )}
    </div>
  );
}
