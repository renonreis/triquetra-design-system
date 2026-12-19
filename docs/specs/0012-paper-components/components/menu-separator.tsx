// Part of Menu (spec 0013): mirrors Menu.Separator from @renonreis/triquetra (packages/react/src/components/menu/menu.tsx, the separator slot of menu.variants.ts). Unlinked.
// The -4 px side margins are -mx-1 (space.1 negated, which Paper cannot bind; spec 0009 allowed literal): the line runs from border to border across the list's 4 px inset.
export default function MenuSeparator({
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
