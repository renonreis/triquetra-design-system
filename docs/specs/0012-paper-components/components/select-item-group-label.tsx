// Part of Select (spec 0013): mirrors Select.ItemGroupLabel from @renonreis/triquetra (packages/react/src/components/select/select.tsx, select.variants.ts). Unlinked part component.
// Select.ItemGroup (flex column, gap 4) is not drawn: inside Select.Content (also gap 4) a flat list of labels and items lands at the same positions.
export default function SelectItemGroupLabel({
  children = 'Brands',
  mode = 'light', style,
}: {
  /** The group's name. */
  children?: string;
  /**
   * Design only: code has no mode prop; the mode comes from data-mode or prefers-color-scheme.
   * @option light Light
   * @option dark Dark
   */
  mode?: 'light' | 'dark';
} & { style?: React.CSSProperties }) {
  const dark = mode === 'dark';
  return (
    <div layer-name="Item group label" style={{ display: 'flex', width: '100%', paddingBlock: 'var(--tq-space-1)', paddingInline: 'var(--tq-space-2)', ...style }}>
      <span
        layer-name="Label"
        style={{
          color: dark ? 'var(--tq-color-fg-muted-dark)' : 'var(--tq-color-fg-muted)',
          fontFamily: 'var(--tq-font-family-body)',
          fontSize: 'var(--tq-font-size-xs)',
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
