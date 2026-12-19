// Part of Select (spec 0013): mirrors Select.Item with Select.ItemText and Select.ItemIndicator from @renonreis/triquetra (packages/react/src/components/select/select.tsx, select.variants.ts). Unlinked part component.
// In code the item's look follows the root's value through Ark context (data-state=checked) and the pointer or keyboard (data-highlighted).
// Size: code derives min-h and text size from Select.Root's size (lg: min-h-10, text-md); Paper draws the sm and md look, the only one a story renders open.
export default function SelectItem({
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
