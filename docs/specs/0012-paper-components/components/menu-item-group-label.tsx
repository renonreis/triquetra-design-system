// Part of Menu (spec 0013): mirrors Menu.ItemGroupLabel from @renonreis/triquetra (packages/react/src/components/menu/menu.tsx, the itemGroupLabel slot of menu.variants.ts). Unlinked.
// children is text here: Paper text does not inherit color or font from a frame, so the component styles the label itself.
export default function MenuItemGroupLabel({
  children = 'Project',
  mode = 'light', style,
}: {
  /** Names its group. In code it is rendered first in a Menu.ItemGroup. */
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
    <div
      layer-name="Menu item group label"
      style={{
        display: 'flex',
        alignSelf: 'stretch',
        paddingBlock: 'var(--tq-space-1)',
        paddingInline: 'var(--tq-space-2)', ...style,
      }}
    >
      <span
        layer-name="Label"
        style={{
          color: dark ? 'var(--tq-color-fg-muted-dark)' : 'var(--tq-color-fg-muted)',
          fontFamily: 'var(--tq-font-family-body)',
          fontSize: 'var(--tq-font-size-xs)',
          fontWeight: 'var(--tq-font-weight-medium)',
          lineHeight: 'var(--tq-font-line-height-normal)',
        }}
      >
        {children}
      </span>
    </div>
  );
}
