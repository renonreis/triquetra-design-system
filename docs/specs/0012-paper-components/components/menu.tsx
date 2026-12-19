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

// Part of Menu (spec 0013): mirrors Menu.Item from @renonreis/triquetra (packages/react/src/components/menu/menu.tsx, the item slot of menu.variants.ts). Unlinked: Paper cannot link Menu.Item.
// children is text here: Paper text does not inherit color or font from a frame, so the component styles the label itself.
function MenuItem({
  disabled = false,
  children = 'Edit',
  state = 'rest',
  mode = 'light',
  icon, style,
}: {
  /** A disabled item ignores the pointer, and the keyboard skips it. */
  disabled?: boolean;
  /** The label. In code, children is any ReactNode; a long label wraps. */
  children?: string;
  /**
   * Design only: in code the pointer or the arrow keys highlight the item (data-highlighted), and both look the same. Every state other than rest draws that highlight; the item never takes focus itself. A disabled item ignores it.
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
  /** An icon before the label: a 16 px svg, as code takes an svg child before the text (aria-hidden). Empty by default. */
  icon?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const dark = mode === 'dark';
  const highlighted = !disabled && state !== 'rest';
  const fg = disabled
    ? dark ? 'var(--tq-color-fg-disabled-dark)' : 'var(--tq-color-fg-disabled)'
    : dark ? 'var(--tq-color-fg-default-dark)' : 'var(--tq-color-fg-default)';
  const bg = highlighted ? (dark ? 'var(--tq-color-bg-subtle-dark)' : 'var(--tq-color-bg-subtle)') : 'transparent';
  return (
    <div
      layer-name="Menu item"
      style={{
        display: 'flex',
        alignItems: 'center',
        alignSelf: 'stretch',
        gap: 'var(--tq-space-2)',
        minHeight: 'var(--tq-space-8)',
        paddingBlock: 'var(--tq-space-1)',
        paddingInline: 'var(--tq-space-2)',
        borderRadius: 'var(--tq-radius-control)',
        backgroundColor: bg, ...style,
      }}
    >
      {icon}
      <span
        layer-name="Label"
        style={{
          flexGrow: 1,
          flexShrink: 1,
          minWidth: 0,
          color: fg,
          fontFamily: 'var(--tq-font-family-body)',
          fontSize: 'var(--tq-font-size-sm)',
          fontWeight: 'var(--tq-font-weight-regular)',
          lineHeight: 'var(--tq-font-line-height-normal)',
        }}
      >
        {children}
      </span>
    </div>
  );
}

// Part of Menu (spec 0013): mirrors Menu.Separator from @renonreis/triquetra (packages/react/src/components/menu/menu.tsx, the separator slot of menu.variants.ts). Unlinked.
// The -4 px side margins are -mx-1 (space.1 negated, which Paper cannot bind; spec 0009 allowed literal): the line runs from border to border across the list's 4 px inset.
function MenuSeparator({
  mode = 'light', style,
}: {
  /**
   * Design only: code has no mode prop; the mode comes from data-mode or prefers-color-scheme.
   * @option light Light
   * @option dark Dark
   */
  mode?: 'light' | 'dark';
} & { style?: React.CSSProperties }) {
  const dark = mode === 'dark';
  return (
    <div
      layer-name="Menu separator"
      style={{
        alignSelf: 'stretch',
        flexShrink: 0,
        height: 1,
        marginLeft: -4,
        marginRight: -4,
        backgroundColor: dark ? 'var(--tq-color-border-default-dark)' : 'var(--tq-color-border-default)', ...style,
      }}
    />
  );
}

// Mirrors Menu from @renonreis/triquetra (packages/react/src/components/menu/menu.tsx, menu.variants.ts). Specs 0012 and 0013.
// One component for the namespace: Root (open), Trigger (the trigger slot), Content (drawn when open) and the parts in children
// (MenuItem, MenuItemGroupLabel, MenuSeparator). Menu.ItemGroup is not drawn: it adds only the list's own 4 px gap, so its parts go straight into children.
// Overlay (spec 0013): with open, the content is drawn in flow at the default placement, bottom-start, 8 px below the trigger (Ark's gutter).
// Positioner and Portal are not drawn; positioning, lazyMount and unmountOnExit are behavior.
// The shadow is shadow.md per mode as a literal (tokens/themes/default/{light,dark}.tokens.json): Paper has no shadow tokens.
// Slots come after mode so their defaults follow it; the Props panel lists only value props (open, mode).
export default function Menu({
  open = false,
  mode = 'light',
  trigger = <Button variant="neutral" mode={mode} children="Actions" />,
  children = [
    <MenuItem key="edit" mode={mode} children="Edit" />,
    <MenuItem key="duplicate" mode={mode} children="Duplicate" />,
    <MenuItem key="archive" disabled mode={mode} children="Archive" />,
    <MenuSeparator key="separator" mode={mode} />,
    <MenuItem key="delete" mode={mode} children="Delete" />,
  ], style,
}: {
  /** Menu.Root open (code default false). When true, the list is drawn below the trigger. */
  open?: boolean;
  /**
   * Design only: code has no mode prop; the mode comes from data-mode or prefers-color-scheme.
   * @option light Light
   * @option dark Dark
   */
  mode?: 'light' | 'dark';
  /** Menu.Trigger: in code usually asChild around a Button, whose text names the menu. */
  trigger?: JSX.Element;
  /** Menu.Content's parts: MenuItem, MenuItemGroupLabel and MenuSeparator instances. */
  children?: JSX.Element[];
} & { style?: React.CSSProperties }) {
  const dark = mode === 'dark';
  return (
    <div
      layer-name="Menu"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 'var(--tq-space-2)',
        width: 'fit-content', ...style,
      }}
    >
      {trigger}
      {open && (
        <div
          layer-name="Content"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--tq-space-1)',
            width: 'fit-content',
            minWidth: 'var(--tq-space-24)',
            maxWidth: 'var(--tq-size-container-xs)',
            padding: 'var(--tq-space-1)',
            borderRadius: 'var(--tq-radius-surface)',
            borderStyle: 'solid',
            borderWidth: 1,
            borderColor: dark ? 'var(--tq-color-border-default-dark)' : 'var(--tq-color-border-default)',
            backgroundColor: dark ? 'var(--tq-color-bg-surface-dark)' : 'var(--tq-color-bg-surface)',
            boxShadow: dark
              ? '0px 4px 8px -2px oklch(0% 0 0 / 0.4), 0px 2px 4px -2px oklch(0% 0 0 / 0.3)'
              : '0px 4px 8px -2px oklch(23% 0.009 260 / 0.08), 0px 2px 4px -2px oklch(23% 0.009 260 / 0.06)',
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
}
