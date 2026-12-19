// Part of Tabs: mirrors Tabs.Trigger from @renonreis/triquetra (packages/react/src/components/tabs/tabs.tsx, tabs.variants.ts). Spec 0013. Not linked: Paper cannot link Tabs.Trigger.
// children is text here: Paper text does not inherit color or font from a frame, so the part styles the label itself.
// In code the trigger takes variant, size and orientation from Tabs.Root (styles context) and selected from Ark; Paper has no context, so they are design only props here.
// The line variant's 1 px rule is drawn by Tabs (the list); the trigger sits over it (zIndex 1) as code's -mb-px / -mr-px does.
export default function TabsTrigger({
  disabled = false,
  children = 'Tokens',
  variant = 'line',
  size = 'md',
  orientation = 'horizontal',
  selected = false,
  state = 'rest',
  mode = 'light', style,
}: {
  disabled?: boolean;
  /** The label. In code, children is any ReactNode. */
  children?: string;
  /**
   * Design only: in code the trigger takes it from Tabs.Root.
   * @option line Line
   * @option enclosed Enclosed
   */
  variant?: 'line' | 'enclosed';
  /**
   * Design only: in code the trigger takes it from Tabs.Root.
   * @option sm Small
   * @option md Medium
   * @option lg Large
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * Design only: in code the trigger takes it from Tabs.Root.
   * @option horizontal Horizontal
   * @option vertical Vertical
   */
  orientation?: 'horizontal' | 'vertical';
  /** Design only: in code Ark sets data-selected when the trigger's value is the root's value. */
  selected?: boolean;
  /**
   * Design only: in code the pointer and keyboard set this. Disabled keeps its color on hover; the focus ring has no disabled guard in code.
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
  const line = variant === 'line';
  const vertical = orientation === 'vertical';
  const sizes = {
    sm: { height: 'var(--tq-space-8)', paddingInline: 'var(--tq-space-3)', fontSize: 'var(--tq-font-size-sm)' },
    md: { height: 'var(--tq-space-10)', paddingInline: 'var(--tq-space-4)', fontSize: 'var(--tq-font-size-sm)' },
    lg: { height: 'var(--tq-space-12)', paddingInline: 'var(--tq-space-5)', fontSize: 'var(--tq-font-size-md)' },
  };
  const s = sizes[size];
  const fgMuted = dark ? 'var(--tq-color-fg-muted-dark)' : 'var(--tq-color-fg-muted)';
  const fgDefault = dark ? 'var(--tq-color-fg-default-dark)' : 'var(--tq-color-fg-default)';
  const fgDisabled = dark ? 'var(--tq-color-fg-disabled-dark)' : 'var(--tq-color-fg-disabled)';
  const fg = disabled ? fgDisabled : selected || state === 'hover' ? fgDefault : fgMuted;
  const underline = selected ? (dark ? 'var(--tq-color-action-primary-bg-dark)' : 'var(--tq-color-action-primary-bg)') : 'transparent';
  const surface = dark ? 'var(--tq-color-bg-surface-dark)' : 'var(--tq-color-bg-surface)';
  // shadow.sm per mode, as tokens/themes/default/{light,dark}.tokens.json define it (Paper has no shadow tokens).
  const shadowSm = dark ? 'oklch(0% 0 0 / 0.3) 0px 1px 2px 0px' : 'oklch(23% 0.009 260 / 0.06) 0px 1px 2px 0px';
  const radius = 'var(--tq-radius-control)';
  return (
    <div
      layer-name="Tabs.Trigger"
      style={{
        position: 'relative',
        zIndex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: vertical ? 'flex-start' : 'center',
        alignSelf: 'stretch',
        gap: 'var(--tq-space-2)',
        flexShrink: 0,
        height: s.height,
        paddingInline: s.paddingInline,
        backgroundColor: !line && selected ? surface : 'transparent',
        boxShadow: !line && selected ? shadowSm : 'none',
        borderTopLeftRadius: radius,
        borderTopRightRadius: line && vertical ? 0 : radius,
        borderBottomLeftRadius: line && !vertical ? 0 : radius,
        borderBottomRightRadius: line ? 0 : radius,
        borderStyle: 'solid',
        borderColor: underline,
        borderTopWidth: 0,
        borderLeftWidth: 0,
        borderBottomWidth: line && !vertical ? 2 : 0,
        borderRightWidth: line && vertical ? 2 : 0,
        outlineStyle: state === 'focus-visible' ? 'solid' : 'none',
        outlineWidth: 2,
        outlineOffset: 2,
        outlineColor: dark ? 'var(--tq-color-border-focus-dark)' : 'var(--tq-color-border-focus)', ...style,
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
        }}
      >
        {children}
      </span>
    </div>
  );
}
