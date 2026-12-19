// Part of Menu (spec 0013): mirrors Menu.Item from @renonreis/triquetra (packages/react/src/components/menu/menu.tsx, the item slot of menu.variants.ts). Unlinked: Paper cannot link Menu.Item.
// children is text here: Paper text does not inherit color or font from a frame, so the component styles the label itself.
export default function MenuItem({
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
