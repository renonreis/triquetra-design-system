// Part of Select (spec 0013): mirrors Select.Item with Select.ItemText and Select.ItemIndicator from @renonreis/triquetra (packages/react/src/components/select/select.tsx, select.variants.ts). Unlinked part component.
// In code the item's look follows the root's value through Ark context (data-state=checked) and the pointer or keyboard (data-highlighted).
// Size: code derives min-h and text size from Select.Root's size (lg: min-h-10, text-md); Paper draws the sm and md look, the only one a story renders open.
function SelectItem({
  disabled = false,
  children = 'React',
  selected = false,
  state = 'rest',
  mode = 'light', style,
}: {
  /** Item disabled in the collection (data-disabled). Ignores state. */
  disabled?: boolean;
  /** The Select.ItemText label. */
  children?: string;
  /** Design only: in code the root's value checks the item (data-state=checked): medium weight and the check indicator. */
  selected?: boolean;
  /**
   * Design only: hover draws the highlighted item (data-highlighted), set by the pointer or the keyboard in code.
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
  const highlighted = !disabled && state === 'hover';
  const fg = disabled
    ? dark ? 'var(--tq-color-fg-disabled-dark)' : 'var(--tq-color-fg-disabled)'
    : dark ? 'var(--tq-color-fg-default-dark)' : 'var(--tq-color-fg-default)';
  const check = dark ? 'var(--tq-color-fg-default-dark)' : 'var(--tq-color-fg-default)';
  return (
    <div
      layer-name="Select item"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 'var(--tq-space-2)',
        width: '100%',
        minHeight: 'var(--tq-space-8)',
        paddingBlock: 'var(--tq-space-1)',
        paddingInline: 'var(--tq-space-2)',
        borderRadius: 'var(--tq-radius-control)',
        backgroundColor: highlighted ? (dark ? 'var(--tq-color-bg-subtle-dark)' : 'var(--tq-color-bg-subtle)') : 'transparent', ...style,
      }}
    >
      <span
        layer-name="Item text"
        style={{
          flexGrow: 1,
          flexShrink: 1,
          flexBasis: 0,
          minWidth: 0,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'pre',
          color: fg,
          fontFamily: 'var(--tq-font-family-body)',
          fontSize: 'var(--tq-font-size-sm)',
          fontWeight: selected ? 'var(--tq-font-weight-medium)' : 'var(--tq-font-weight-regular)',
          lineHeight: 'var(--tq-font-line-height-normal)',
        }}
      >
        {children}
      </span>
      {selected && (
        <div layer-name="Item indicator" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, width: 16, height: 16 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" fill={check} />
          </svg>
        </div>
      )}
    </div>
  );
}

// Mirrors Select from @renonreis/triquetra (packages/react/src/components/select/select.tsx, select.variants.ts). Spec 0013.
// Draws the parts that appear once: Label, Control, Trigger, ValueText, Indicator and, with open, Content in flow 8 px below the
// trigger at its width (Ark gutter 8, sameWidth). Positioner and Portal are not drawn; positioning is behavior.
// Text does not inherit in Paper, so label, placeholder and the value text are string props drawn in styled spans.
// Precedence follows what the code renders: hover's border wins over invalid and read only; the placeholder color wins over disabled.
// The slots come after mode so their defaults follow mode (Paper lists only value props in the panel).
export default function Select({
  size = 'md',
  invalid = false,
  disabled = false,
  readOnly = false,
  open = false,
  placeholder = 'Pick a framework',
  label = 'Framework',
  valueText = '',
  state = 'rest',
  mode = 'light',
  children = [
    <SelectItem key="react" mode={mode}>React</SelectItem>,
    <SelectItem key="vue" mode={mode}>Vue</SelectItem>,
    <SelectItem key="svelte" mode={mode}>Svelte</SelectItem>,
    <SelectItem key="solid" mode={mode}>Solid</SelectItem>,
    <SelectItem key="angular" disabled mode={mode}>Angular</SelectItem>,
  ],
  clearTrigger, style,
}: {
  size?: 'sm' | 'md' | 'lg';
  invalid?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  /** Draws Select.Content below the trigger, as when the list is open. */
  open?: boolean;
  /** Select.ValueText placeholder, shown in fg.muted while valueText is empty. */
  placeholder?: string;
  /** Select.Label. An empty string leaves the label out. */
  label?: string;
  /** Select.ValueText: the selected item labels, comma separated when multiple. Empty shows the placeholder. */
  valueText?: string;
  /**
   * Design only: in code the pointer and keyboard set this. A disabled select ignores it.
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
  /** Select.Content: SelectItem and SelectItemGroupLabel instances. */
  children?: JSX.Element[];
  /** Select.ClearTrigger: a SelectClearTrigger instance. Shown only with a value, not disabled and not read only. */
  clearTrigger?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const dark = mode === 'dark';
  const sizes = {
    sm: { height: 'var(--tq-space-8)', ps: 'var(--tq-space-2)', pe: 'var(--tq-space-8)', peClear: 'var(--tq-space-12)', fontSize: 'var(--tq-font-size-sm)', end: 'var(--tq-space-2)', clearEnd: 'var(--tq-space-6)' },
    md: { height: 'var(--tq-space-10)', ps: 'var(--tq-space-3)', pe: 'var(--tq-space-10)', peClear: 'var(--tq-space-16)', fontSize: 'var(--tq-font-size-sm)', end: 'var(--tq-space-3)', clearEnd: 'var(--tq-space-8)' },
    lg: { height: 'var(--tq-space-12)', ps: 'var(--tq-space-4)', pe: 'var(--tq-space-10)', peClear: 'var(--tq-space-16)', fontSize: 'var(--tq-font-size-md)', end: 'var(--tq-space-4)', clearEnd: 'var(--tq-space-8)' },
  };
  const s = sizes[size];
  const hasValue = valueText !== '';
  const showClear = !!clearTrigger && hasValue && !disabled && !readOnly;
  const hovered = !disabled && state === 'hover';
  const focused = !disabled && state === 'focus-visible';
  const border = disabled
    ? dark ? 'var(--tq-color-border-default-dark)' : 'var(--tq-color-border-default)'
    : hovered
      ? dark ? 'var(--tq-color-fg-muted-dark)' : 'var(--tq-color-fg-muted)'
      : invalid
        ? dark ? 'var(--tq-color-border-negative-dark)' : 'var(--tq-color-border-negative)'
        : dark ? 'var(--tq-color-border-strong-dark)' : 'var(--tq-color-border-strong)';
  const bg = disabled
    ? dark ? 'var(--tq-color-bg-disabled-dark)' : 'var(--tq-color-bg-disabled)'
    : readOnly
      ? dark ? 'var(--tq-color-bg-subtle-dark)' : 'var(--tq-color-bg-subtle)'
      : dark ? 'var(--tq-color-bg-surface-dark)' : 'var(--tq-color-bg-surface)';
  const text = !hasValue
    ? dark ? 'var(--tq-color-fg-muted-dark)' : 'var(--tq-color-fg-muted)'
    : disabled
      ? dark ? 'var(--tq-color-fg-disabled-dark)' : 'var(--tq-color-fg-disabled)'
      : dark ? 'var(--tq-color-fg-default-dark)' : 'var(--tq-color-fg-default)';
  const ring = invalid
    ? dark ? 'var(--tq-color-border-negative-dark)' : 'var(--tq-color-border-negative)'
    : dark ? 'var(--tq-color-border-focus-dark)' : 'var(--tq-color-border-focus)';
  const muted = disabled
    ? dark ? 'var(--tq-color-fg-disabled-dark)' : 'var(--tq-color-fg-disabled)'
    : dark ? 'var(--tq-color-fg-muted-dark)' : 'var(--tq-color-fg-muted)';
  const labelColor = disabled
    ? dark ? 'var(--tq-color-fg-disabled-dark)' : 'var(--tq-color-fg-disabled)'
    : dark ? 'var(--tq-color-fg-default-dark)' : 'var(--tq-color-fg-default)';
  const shadow = dark
    ? '0px 4px 8px -2px oklch(0 0 0 / 0.4), 0px 2px 4px -2px oklch(0 0 0 / 0.3)'
    : '0px 4px 8px -2px oklch(0.23 0.009 260 / 0.08), 0px 2px 4px -2px oklch(0.23 0.009 260 / 0.06)';
  return (
    <div layer-name="Select" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--tq-space-2)', width: '100%', ...style }}>
      {label !== '' && (
        <span
          layer-name="Label"
          style={{ color: labelColor, fontFamily: 'var(--tq-font-family-body)', fontSize: 'var(--tq-font-size-sm)', fontWeight: 'var(--tq-font-weight-medium)', lineHeight: 'var(--tq-font-line-height-normal)', whiteSpace: 'pre' }}
        >
          {label}
        </span>
      )}
      <div layer-name="Control" style={{ position: 'relative', display: 'flex', alignItems: 'center', width: '100%' }}>
        <div
          layer-name="Trigger"
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            width: '100%',
            minWidth: 0,
            height: s.height,
            paddingLeft: s.ps,
            paddingRight: showClear ? s.peClear : s.pe,
            borderRadius: 'var(--tq-radius-control)',
            borderStyle: 'solid',
            borderWidth: 1,
            borderColor: border,
            backgroundColor: bg,
            outlineStyle: focused ? 'solid' : 'none',
            outlineWidth: 2,
            outlineOffset: 0,
            outlineColor: ring,
          }}
        >
          <span
            layer-name="Value text"
            style={{
              flexGrow: 1,
              flexShrink: 1,
              flexBasis: 0,
              minWidth: 0,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'pre',
              color: text,
              fontFamily: 'var(--tq-font-family-body)',
              fontSize: s.fontSize,
              fontWeight: 'var(--tq-font-weight-regular)',
              lineHeight: 'var(--tq-font-line-height-normal)',
            }}
          >
            {hasValue ? valueText : placeholder}
          </span>
          <div layer-name="Indicator area" style={{ position: 'absolute', top: 0, bottom: 0, right: s.end, display: 'flex', alignItems: 'center' }}>
            <div layer-name="Indicator" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 16, height: 16, transform: open ? 'rotate(180deg)' : 'none' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M11.9999 13.1714L16.9497 8.22168L18.3639 9.63589L11.9999 15.9999L5.63599 9.63589L7.0502 8.22168L11.9999 13.1714Z" fill={muted} />
              </svg>
            </div>
          </div>
        </div>
        {showClear && (
          <div layer-name="Clear trigger area" style={{ position: 'absolute', top: 0, bottom: 0, right: s.clearEnd, display: 'flex', alignItems: 'center' }}>
            {clearTrigger}
          </div>
        )}
      </div>
      {open && (
        <div
          layer-name="Content"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--tq-space-1)',
            width: '100%',
            padding: 'var(--tq-space-1)',
            borderRadius: 'var(--tq-radius-surface)',
            borderStyle: 'solid',
            borderWidth: 1,
            borderColor: dark ? 'var(--tq-color-border-default-dark)' : 'var(--tq-color-border-default)',
            backgroundColor: dark ? 'var(--tq-color-bg-surface-dark)' : 'var(--tq-color-bg-surface)',
            boxShadow: shadow,
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
}
