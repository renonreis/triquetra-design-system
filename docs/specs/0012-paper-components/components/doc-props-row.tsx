// Documentation chrome for Library artboards (spec 0012). Not linked to code. Values from the drawn Badge props table.
export default function DocPropsRow({
  name = 'tone',
  type = "'neutral' | 'positive' | 'warning' | 'negative' | 'informative'",
  defaultValue = "'neutral'",
  mode = 'light', style,
}: {
  name?: string;
  type?: string;
  /** @label Default */
  defaultValue?: string;
  /**
   * Design only: picks the light tokens or their -dark twins.
   * @option light Light
   * @option dark Dark
   */
  mode?: 'light' | 'dark';
} & { style?: React.CSSProperties }) {
  const dark = mode === 'dark';
  const muted = dark ? 'var(--tq-color-fg-muted-dark)' : 'var(--tq-color-fg-muted)';
  return (
    <div layer-name="Doc · Props row" style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--tq-space-4)', paddingBlock: 10, borderBottomStyle: 'solid', borderBottomWidth: 1, borderBottomColor: dark ? 'var(--tq-color-border-default-dark)' : 'var(--tq-color-border-default)', width: '100%', ...style }}>
      <div layer-name="Name" style={{ flexShrink: 0, width: 150, color: dark ? 'var(--tq-color-fg-default-dark)' : 'var(--tq-color-fg-default)', fontFamily: 'var(--tq-font-family-mono)', fontSize: 13, lineHeight: '16px' }}>
        {name}
      </div>
      <div layer-name="Type" style={{ flexGrow: 1, flexShrink: 1, flexBasis: 0, color: muted, fontFamily: 'var(--tq-font-family-mono)', fontSize: 'var(--tq-font-size-xs)', lineHeight: '16px' }}>
        {type}
      </div>
      <div layer-name="Default" style={{ flexShrink: 0, width: 340, color: muted, fontFamily: 'var(--tq-font-family-mono)', fontSize: 'var(--tq-font-size-xs)', lineHeight: '16px' }}>
        {defaultValue}
      </div>
    </div>
  );
}
