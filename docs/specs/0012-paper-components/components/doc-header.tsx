// Documentation chrome for Library artboards (spec 0012). Not linked to code. Values from the drawn Badge artboard header.
export default function DocHeader({
  eyebrow = 'Components / 12',
  title = 'Badge',
  description = 'A small static label for status and counts. The text carries the meaning; the tone only reinforces it.',
  snippet = "import { Badge } from '@renonreis/triquetra';",
  mode = 'light', style,
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  snippet?: string;
  /**
   * Design only: picks the light tokens or their -dark twins.
   * @option light Light
   * @option dark Dark
   */
  mode?: 'light' | 'dark';
} & { style?: React.CSSProperties }) {
  const dark = mode === 'dark';
  return (
    <div layer-name="Doc · Header" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', width: '100%', ...style }}>
      <div layer-name="Title" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--tq-space-3)' }}>
        <div layer-name="Eyebrow" style={{ color: dark ? 'var(--tq-color-action-secondary-bg-dark)' : 'var(--tq-color-action-secondary-bg)', fontFamily: 'var(--tq-font-family-mono)', fontSize: 13, letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
          {eyebrow}
        </div>
        <div layer-name="Name" style={{ color: dark ? 'var(--tq-color-fg-default-dark)' : 'var(--tq-color-fg-default)', fontFamily: 'var(--tq-font-family-heading)', fontSize: 72, fontWeight: 'var(--tq-font-weight-bold)', letterSpacing: '-0.04em', lineHeight: '72px' }}>
          {title}
        </div>
      </div>
      <div layer-name="Intro" style={{ display: 'flex', flexDirection: 'column', flexShrink: 0, gap: 'var(--tq-space-3)', width: 520 }}>
        <div layer-name="Description" style={{ color: dark ? 'var(--tq-color-fg-muted-dark)' : 'var(--tq-color-fg-muted)', fontFamily: 'var(--tq-font-family-body)', fontSize: 'var(--tq-font-size-md)', lineHeight: '24px' }}>
          {description}
        </div>
        <div layer-name="Snippet" style={{ backgroundColor: dark ? 'var(--tq-color-bg-subtle-dark)' : 'var(--tq-color-bg-subtle)', borderRadius: 'var(--tq-radius-control)', paddingBlock: 10, paddingInline: 14 }}>
          <div layer-name="Code" style={{ color: dark ? 'var(--tq-color-fg-default-dark)' : 'var(--tq-color-fg-default)', fontFamily: 'var(--tq-font-family-mono)', fontSize: 13, lineHeight: '16px' }}>
            {snippet}
          </div>
        </div>
      </div>
    </div>
  );
}
