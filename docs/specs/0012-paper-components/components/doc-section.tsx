// Documentation chrome for Library artboards (spec 0012). Not linked to code. Values from the drawn Badge artboard sections.
export default function DocSection({
  title = 'Tones',
  note = 'size md · status roles plus neutral · soft look with a 1 px border',
  children = [<div layer-name="Placeholder" style={{ color: 'var(--tq-color-fg-muted)', fontFamily: 'var(--tq-font-family-mono)', fontSize: 11, lineHeight: '14px' }}>Section content</div>],
  mode = 'light', style,
}: {
  title?: string;
  note?: string;
  children?: JSX.Element[];
  /**
   * Design only: picks the light tokens or their -dark twins.
   * @option light Light
   * @option dark Dark
   */
  mode?: 'light' | 'dark';
} & { style?: React.CSSProperties }) {
  const dark = mode === 'dark';
  return (
    <div layer-name="Doc · Section" style={{ display: 'flex', flexDirection: 'column', width: '100%', ...style }}>
      <div layer-name="Section header" style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', paddingBottom: 'var(--tq-space-3)', borderBottomStyle: 'solid', borderBottomWidth: 1, borderBottomColor: dark ? 'var(--tq-color-border-default-dark)' : 'var(--tq-color-border-default)' }}>
        <div layer-name="Section title" style={{ color: dark ? 'var(--tq-color-fg-default-dark)' : 'var(--tq-color-fg-default)', fontFamily: 'var(--tq-font-family-heading)', fontSize: 'var(--tq-font-size-2xl)', fontWeight: 'var(--tq-font-weight-semibold)', letterSpacing: '-0.02em', lineHeight: '30px' }}>
          {title}
        </div>
        <div layer-name="Section note" style={{ color: dark ? 'var(--tq-color-fg-muted-dark)' : 'var(--tq-color-fg-muted)', fontFamily: 'var(--tq-font-family-mono)', fontSize: 'var(--tq-font-size-xs)', lineHeight: '16px' }}>
          {note}
        </div>
      </div>
      <div layer-name="Content" style={{ display: 'flex', flexDirection: 'column' }}>
        {children}
      </div>
    </div>
  );
}
