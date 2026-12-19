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

// Mirrors Card from @renonreis/triquetra (packages/react/src/components/card/card.tsx, card.variants.ts). Specs 0012 and 0013.
// One component for the Card namespace: Root, Header, Title and Description are drawn here; Body and Footer are named slots.
// title and description are text props (Paper text does not inherit color or font from a frame); an empty string hides the part.
// The width follows the parent, as the block-level Card.Root does in code; the story sets 24rem on its wrapper.
// elevated: shadow.md has no Paper token (spec 0001), so it is written per mode exactly as tokens/themes/default/{light,dark}.tokens.json define it (spec 0002 allowed literals).
// Title line height: at sm and lg, tailwind-merge drops the base leading-tight when text-md or text-xl follows it, so code renders the inherited 150%; md keeps leading-tight (125%). Paper draws what code renders (follow up in spec 0013 runs/card.md).
export default function Card({
  variant = 'outline',
  size = 'md',
  title = 'Design tokens',
  description = 'Brand, theme and mode, in one continuous loop.',
  mode = 'light',
  body = [
    <span
      key="body-text"
      layer-name="Body text"
      style={{
        color: mode === 'dark' ? 'var(--tq-color-fg-default-dark)' : 'var(--tq-color-fg-default)',
        fontFamily: 'var(--tq-font-family-body)',
        fontSize: 'var(--tq-font-size-sm)',
        lineHeight: 'var(--tq-font-line-height-normal)',
      }}
    >
      Semantic tokens reference brand roles, so every component works with any brand.
    </span>,
  ],
  footer = [
    <Button key="explore" size="sm" mode={mode} children="Explore" />,
    <Button key="dismiss" size="sm" variant="ghost" mode={mode} children="Dismiss" />,
  ], style,
}: {
  /**
   * outline: 1 px border.default. elevated: shadow.md, no border.
   * @option outline Outline
   * @option elevated Elevated
   */
  variant?: 'outline' | 'elevated';
  /**
   * sm: p-4 gap-3, title text-md. md: p-6 gap-4. lg: p-8 gap-6, title text-xl.
   * @option sm Small
   * @option md Medium
   * @option lg Large
   */
  size?: 'sm' | 'md' | 'lg';
  /** Card.Title (an h3 in code unless asChild). Empty hides it. */
  title?: string;
  /** Card.Description. Empty hides it. */
  description?: string;
  /**
   * Design only: code has no mode prop; the mode comes from data-mode or prefers-color-scheme.
   * @option light Light
   * @option dark Dark
   */
  mode?: 'light' | 'dark';
  /** Card.Body: free content (text-sm, leading-normal). Empty hides the part. */
  body?: JSX.Element[];
  /** Card.Footer: a row of actions (items-center, gap-3), e.g. Button instances. Empty hides the part. */
  footer?: JSX.Element[];
} & { style?: React.CSSProperties }) {
  const dark = mode === 'dark';
  const sizes = {
    sm: { padding: 'var(--tq-space-4)', gap: 'var(--tq-space-3)', titleSize: 'var(--tq-font-size-md)', titleLeading: 'var(--tq-font-line-height-normal)' },
    md: { padding: 'var(--tq-space-6)', gap: 'var(--tq-space-4)', titleSize: 'var(--tq-font-size-lg)', titleLeading: 'var(--tq-font-line-height-tight)' },
    lg: { padding: 'var(--tq-space-8)', gap: 'var(--tq-space-6)', titleSize: 'var(--tq-font-size-xl)', titleLeading: 'var(--tq-font-line-height-normal)' },
  };
  const s = sizes[size];
  const outline = variant === 'outline';
  const shadow = dark
    ? '0px 4px 8px -2px oklch(0 0 0 / 0.4), 0px 2px 4px -2px oklch(0 0 0 / 0.3)'
    : '0px 4px 8px -2px oklch(0.23 0.009 260 / 0.08), 0px 2px 4px -2px oklch(0.23 0.009 260 / 0.06)';
  const hasHeader = title !== '' || description !== '';
  const hasBody = body && body.length > 0;
  const hasFooter = footer && footer.length > 0;
  return (
    <div
      layer-name="Card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        gap: s.gap,
        padding: s.padding,
        borderRadius: 'var(--tq-radius-surface)',
        backgroundColor: dark ? 'var(--tq-color-bg-surface-dark)' : 'var(--tq-color-bg-surface)',
        borderStyle: 'solid',
        borderWidth: outline ? 1 : 0,
        borderColor: dark ? 'var(--tq-color-border-default-dark)' : 'var(--tq-color-border-default)',
        boxShadow: outline ? 'none' : shadow, ...style,
      }}
    >
      {hasHeader && (
        <div layer-name="Header" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--tq-space-1)' }}>
          {title !== '' && (
            <div
              layer-name="Title"
              style={{
                color: dark ? 'var(--tq-color-fg-default-dark)' : 'var(--tq-color-fg-default)',
                fontFamily: 'var(--tq-font-family-body)',
                fontSize: s.titleSize,
                fontWeight: 'var(--tq-font-weight-semibold)',
                lineHeight: s.titleLeading,
              }}
            >
              {title}
            </div>
          )}
          {description !== '' && (
            <div
              layer-name="Description"
              style={{
                color: dark ? 'var(--tq-color-fg-muted-dark)' : 'var(--tq-color-fg-muted)',
                fontFamily: 'var(--tq-font-family-body)',
                fontSize: 'var(--tq-font-size-sm)',
                lineHeight: 'var(--tq-font-line-height-normal)',
              }}
            >
              {description}
            </div>
          )}
        </div>
      )}
      {hasBody && (
        <div layer-name="Body" style={{ display: 'flex', flexDirection: 'column' }}>
          {body}
        </div>
      )}
      {hasFooter && (
        <div layer-name="Footer" style={{ display: 'flex', alignItems: 'center', gap: 'var(--tq-space-3)' }}>
          {footer}
        </div>
      )}
    </div>
  );
}
