// Part of Select (spec 0013): mirrors Select.ClearTrigger from @renonreis/triquetra (packages/react/src/components/select/select.tsx, select.variants.ts). Unlinked part component.
// Place it in Select's clearTrigger slot. Select shows the slot only with a value and neither disabled nor readOnly, as code does.
export default function SelectClearTrigger({
  state = 'rest',
  mode = 'light', style,
}: {
  /**
   * Design only: in code the pointer and keyboard set this.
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
  const hovered = state === 'hover';
  const fg = hovered
    ? dark ? 'var(--tq-color-fg-default-dark)' : 'var(--tq-color-fg-default)'
    : dark ? 'var(--tq-color-fg-muted-dark)' : 'var(--tq-color-fg-muted)';
  return (
    <div
      layer-name="Clear trigger"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        width: 'var(--tq-space-6)',
        height: 'var(--tq-space-6)',
        borderRadius: 'var(--tq-radius-control)',
        backgroundColor: hovered ? (dark ? 'var(--tq-color-bg-subtle-dark)' : 'var(--tq-color-bg-subtle)') : 'transparent',
        outlineStyle: state === 'focus-visible' ? 'solid' : 'none',
        outlineWidth: 2,
        outlineOffset: 0,
        outlineColor: dark ? 'var(--tq-color-border-focus-dark)' : 'var(--tq-color-border-focus)', ...style,
      }}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
        <path d="M11.9997 10.5865L16.9495 5.63672L18.3637 7.05093L13.4139 12.0007L18.3637 16.9504L16.9495 18.3646L11.9997 13.4149L7.04996 18.3646L5.63574 16.9504L10.5855 12.0007L5.63574 7.05093L7.04996 5.63672L11.9997 10.5865Z" fill={fg} />
      </svg>
    </div>
  );
}
