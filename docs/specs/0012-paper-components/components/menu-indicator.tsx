// Part of Menu (spec 0013): mirrors Menu.Indicator from @renonreis/triquetra (packages/react/src/components/menu/menu.tsx, the indicator slot of menu.variants.ts). Unlinked.
// The chevron is Remix Icon arrow-down-s-line (packages/react/src/icons/icons.tsx). In code it takes the trigger's text color (currentColor); here it is drawn in the neutral Button's foreground, the trigger of the stories.
export default function MenuIndicator({
  open = false,
  mode = 'light', style,
}: {
  /** Design only: in code the indicator reads the open state of Menu.Root (Ark sets data-state) and turns 180 degrees while the menu is open. */
  open?: boolean;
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
      layer-name="Menu indicator"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        width: 'var(--tq-space-4)',
        height: 'var(--tq-space-4)',
        transform: open ? 'rotate(180deg)' : 'none', ...style,
      }}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path
          d="M11.9999 13.1714L16.9497 8.22168L18.3639 9.63589L11.9999 15.9999L5.63599 9.63589L7.0502 8.22168L11.9999 13.1714Z"
          fill={dark ? 'var(--tq-color-action-neutral-fg-dark)' : 'var(--tq-color-action-neutral-fg)'}
        />
      </svg>
    </div>
  );
}
