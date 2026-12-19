// Mirrors Badge from @renonreis/triquetra (packages/react/src/components/badge/badge.tsx, badge.variants.ts). Spec 0012.
// children is text here: Paper text does not inherit color or font from a frame, so the component styles the label itself.
// An svg child (12 px at sm, 16 px at md in code) is not drawn: children stays text, and code has no icon prop.
export default function Badge({
  tone = 'neutral',
  size = 'md',
  emphasis = 'soft',
  dot = false,
  children = 'Draft',
  mode = 'light', style,
}: {
  tone?: 'neutral' | 'positive' | 'warning' | 'negative' | 'informative';
  size?: 'sm' | 'md';
  /** soft: tinted fill with a border. strong: solid fill, for a status that must stand out. */
  emphasis?: 'soft' | 'strong';
  /** A decorative dot in the text color before the label. */
  dot?: boolean;
  /** The label. In code, children is any ReactNode, e.g. a count with sr-only context. */
  children?: string;
  /**
   * Design only: code has no mode prop; the mode comes from data-mode or prefers-color-scheme.
   * @option light Light
   * @option dark Dark
   */
  mode?: 'light' | 'dark';
} & { style?: React.CSSProperties }) {
  const dark = mode === 'dark';
  const soft = {
    neutral: dark
      ? { bg: 'var(--tq-color-bg-subtle-dark)', fg: 'var(--tq-color-fg-muted-dark)', border: 'var(--tq-color-border-default-dark)' }
      : { bg: 'var(--tq-color-bg-subtle)', fg: 'var(--tq-color-fg-muted)', border: 'var(--tq-color-border-default)' },
    positive: dark
      ? { bg: 'var(--tq-color-status-positive-bg-dark)', fg: 'var(--tq-color-status-positive-fg-dark)', border: 'var(--tq-color-status-positive-border-dark)' }
      : { bg: 'var(--tq-color-status-positive-bg)', fg: 'var(--tq-color-status-positive-fg)', border: 'var(--tq-color-status-positive-border)' },
    warning: dark
      ? { bg: 'var(--tq-color-status-warning-bg-dark)', fg: 'var(--tq-color-status-warning-fg-dark)', border: 'var(--tq-color-status-warning-border-dark)' }
      : { bg: 'var(--tq-color-status-warning-bg)', fg: 'var(--tq-color-status-warning-fg)', border: 'var(--tq-color-status-warning-border)' },
    negative: dark
      ? { bg: 'var(--tq-color-status-negative-bg-dark)', fg: 'var(--tq-color-status-negative-fg-dark)', border: 'var(--tq-color-status-negative-border-dark)' }
      : { bg: 'var(--tq-color-status-negative-bg)', fg: 'var(--tq-color-status-negative-fg)', border: 'var(--tq-color-status-negative-border)' },
    informative: dark
      ? { bg: 'var(--tq-color-status-informative-bg-dark)', fg: 'var(--tq-color-status-informative-fg-dark)', border: 'var(--tq-color-status-informative-border-dark)' }
      : { bg: 'var(--tq-color-status-informative-bg)', fg: 'var(--tq-color-status-informative-fg)', border: 'var(--tq-color-status-informative-border)' },
  };
  // strong: the border takes the fill's color, so the box keeps its size.
  const strong = {
    neutral: dark
      ? { bg: 'var(--tq-color-bg-inverse-dark)', fg: 'var(--tq-color-fg-inverse-dark)', border: 'var(--tq-color-bg-inverse-dark)' }
      : { bg: 'var(--tq-color-bg-inverse)', fg: 'var(--tq-color-fg-inverse)', border: 'var(--tq-color-bg-inverse)' },
    positive: dark
      ? { bg: 'var(--tq-color-status-positive-bg-strong-dark)', fg: 'var(--tq-color-status-positive-fg-on-strong-dark)', border: 'var(--tq-color-status-positive-bg-strong-dark)' }
      : { bg: 'var(--tq-color-status-positive-bg-strong)', fg: 'var(--tq-color-status-positive-fg-on-strong)', border: 'var(--tq-color-status-positive-bg-strong)' },
    warning: dark
      ? { bg: 'var(--tq-color-status-warning-bg-strong-dark)', fg: 'var(--tq-color-status-warning-fg-on-strong-dark)', border: 'var(--tq-color-status-warning-bg-strong-dark)' }
      : { bg: 'var(--tq-color-status-warning-bg-strong)', fg: 'var(--tq-color-status-warning-fg-on-strong)', border: 'var(--tq-color-status-warning-bg-strong)' },
    negative: dark
      ? { bg: 'var(--tq-color-status-negative-bg-strong-dark)', fg: 'var(--tq-color-status-negative-fg-on-strong-dark)', border: 'var(--tq-color-status-negative-bg-strong-dark)' }
      : { bg: 'var(--tq-color-status-negative-bg-strong)', fg: 'var(--tq-color-status-negative-fg-on-strong)', border: 'var(--tq-color-status-negative-bg-strong)' },
    informative: dark
      ? { bg: 'var(--tq-color-status-informative-bg-strong-dark)', fg: 'var(--tq-color-status-informative-fg-on-strong-dark)', border: 'var(--tq-color-status-informative-bg-strong-dark)' }
      : { bg: 'var(--tq-color-status-informative-bg-strong)', fg: 'var(--tq-color-status-informative-fg-on-strong)', border: 'var(--tq-color-status-informative-bg-strong)' },
  };
  const t = (emphasis === 'strong' ? strong : soft)[tone];
  const sm = size === 'sm';
  return (
    <div
      layer-name="Badge"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--tq-space-1)',
        flexShrink: 0,
        height: sm ? 'var(--tq-space-5)' : 'var(--tq-space-6)',
        paddingInline: 'var(--tq-space-2)',
        borderRadius: 'var(--tq-radius-full)',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: t.border,
        backgroundColor: t.bg, ...style,
      }}
    >
      {dot && (
        <div
          layer-name="Dot"
          style={{
            width: 'var(--tq-space-2)',
            height: 'var(--tq-space-2)',
            flexShrink: 0,
            borderRadius: 'var(--tq-radius-full)',
            backgroundColor: t.fg,
          }}
        />
      )}
      <span
        layer-name="Label"
        style={{
          color: t.fg,
          fontFamily: 'var(--tq-font-family-body)',
          fontSize: sm ? 'var(--tq-font-size-xs)' : 'var(--tq-font-size-sm)',
          fontWeight: 'var(--tq-font-weight-medium)',
          lineHeight: sm ? '16px' : '20px',
          whiteSpace: 'pre',
        }}
      >
        {children}
      </span>
    </div>
  );
}
