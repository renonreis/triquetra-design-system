// Part of Tabs: mirrors Tabs.Trigger from @renonreis/triquetra (packages/react/src/components/tabs/tabs.tsx, tabs.variants.ts). Spec 0013. Not linked: Paper cannot link Tabs.Trigger.
// children is text here: Paper text does not inherit color or font from a frame, so the part styles the label itself.
// In code the trigger takes variant, size and orientation from Tabs.Root (styles context) and selected from Ark; Paper has no context, so they are design only props here.
// The line variant's 1 px rule is drawn by Tabs (the list); the trigger sits over it (zIndex 1) as code's -mb-px / -mr-px does.
function TabsTrigger({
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

// Mirrors Tabs from @renonreis/triquetra (packages/react/src/components/tabs/tabs.tsx, tabs.variants.ts). Spec 0013.
// One component for the namespace: draws Tabs.Root, Tabs.List and the Tabs.Content frame. The triggers are TabsTrigger part instances in children; the panel's content is the content slot.
// The slots come after mode so their defaults follow the root's props, as the triggers and the panel follow Tabs.Root through context in code.
// Line: the list's 1 px rule is a Rule layer under the triggers (code: border-b or border-r on the list, -mb-px / -mr-px on the triggers); the measured boxes are the same.
// The Rule is always rendered (transparent for enclosed) so it stays first, under the triggers: a conditional layer is placed after the slot.
// Width: the stories' 32rem (size.container.lg). Behavior only and left out: value (drawn as defaultValue), onValueChange, activationMode, lazyMount.
export default function Tabs({
  variant = 'line',
  size = 'md',
  orientation = 'horizontal',
  defaultValue = 'tokens',
  state = 'rest',
  mode = 'light',
  children = [
    <TabsTrigger key="tokens" variant={variant} size={size} orientation={orientation} selected={defaultValue === 'tokens'} state={state} mode={mode}>Tokens</TabsTrigger>,
    <TabsTrigger key="components" variant={variant} size={size} orientation={orientation} selected={defaultValue === 'components'} state={state} mode={mode}>Components</TabsTrigger>,
    <TabsTrigger key="patterns" variant={variant} size={size} orientation={orientation} selected={defaultValue === 'patterns'} state={state} mode={mode}>Patterns</TabsTrigger>,
    <TabsTrigger key="archive" disabled variant={variant} size={size} orientation={orientation} selected={defaultValue === 'archive'} state={state} mode={mode}>Archive</TabsTrigger>,
  ],
  content = (
    <div
      layer-name="Panel text"
      style={{
        color: mode === 'dark' ? 'var(--tq-color-fg-default-dark)' : 'var(--tq-color-fg-default)',
        fontFamily: 'var(--tq-font-family-body)',
        fontSize: 'var(--tq-font-size-sm)',
        lineHeight: 'var(--tq-font-line-height-normal)',
      }}
    >
      {defaultValue === 'components'
        ? 'Accessible React components built on Ark UI and styled with semantic tokens.'
        : defaultValue === 'patterns'
          ? 'Recipes that combine components into common layouts and flows.'
          : defaultValue === 'archive'
            ? 'Retired components.'
            : 'Primitives, brand roles and semantic tokens, compiled to CSS custom properties.'}
    </div>
  ), style,
}: {
  /**
   * @option line Line
   * @option enclosed Enclosed
   */
  variant?: 'line' | 'enclosed';
  /**
   * @option sm Small
   * @option md Medium
   * @option lg Large
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * Layout and arrow-key axis.
   * @option horizontal Horizontal
   * @option vertical Vertical
   */
  orientation?: 'horizontal' | 'vertical';
  /** The selected tab's value (the default triggers are tokens, components, patterns, archive). In code also value, controlled. */
  defaultValue?: string;
  /**
   * Design only: drawn on the panel (focus ring) and passed to the default triggers. In code the pointer and keyboard set it per part.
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
  /** Tabs.Trigger parts, as TabsTrigger instances. */
  children?: JSX.Element[];
  /** The selected Tabs.Content panel's content. */
  content?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const dark = mode === 'dark';
  const line = variant === 'line';
  const vertical = orientation === 'vertical';
  return (
    <div
      layer-name="Tabs.Root"
      style={{
        display: 'flex',
        flexDirection: vertical ? 'row' : 'column',
        gap: vertical ? 'var(--tq-space-6)' : 'var(--tq-space-4)',
        flexShrink: 0,
        width: 'var(--tq-size-container-lg)', ...style,
      }}
    >
      <div
        layer-name="Tabs.List"
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: vertical ? 'column' : 'row',
          flexShrink: 0,
          alignSelf: line ? 'stretch' : 'flex-start',
          gap: line ? 0 : 'var(--tq-space-1)',
          padding: line ? 0 : 'var(--tq-space-1)',
          borderRadius: line ? 0 : 'var(--tq-radius-control)',
          backgroundColor: line ? 'transparent' : dark ? 'var(--tq-color-bg-subtle-dark)' : 'var(--tq-color-bg-subtle)',
        }}
      >
        <div
          layer-name="Rule"
          style={{
            position: 'absolute',
            left: vertical ? 'auto' : 0,
            right: 0,
            top: vertical ? 0 : 'auto',
            bottom: 0,
            width: vertical ? 1 : 'auto',
            height: vertical ? 'auto' : 1,
            backgroundColor: !line ? 'transparent' : dark ? 'var(--tq-color-border-default-dark)' : 'var(--tq-color-border-default)',
          }}
        />
        {children}
      </div>
      <div
        layer-name="Tabs.Content"
        style={{
          display: 'flex',
          flexDirection: 'column',
          flexGrow: 1,
          flexShrink: 1,
          flexBasis: 0,
          alignSelf: 'stretch',
          borderRadius: 'var(--tq-radius-control)',
          outlineStyle: state === 'focus-visible' ? 'solid' : 'none',
          outlineWidth: 2,
          outlineOffset: 2,
          outlineColor: dark ? 'var(--tq-color-border-focus-dark)' : 'var(--tq-color-border-focus)',
        }}
      >
        {content}
      </div>
    </div>
  );
}
