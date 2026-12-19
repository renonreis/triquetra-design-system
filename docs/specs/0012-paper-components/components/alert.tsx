// Mirrors Alert from @renonreis/triquetra (packages/react/src/components/alert/alert.tsx, alert.variants.ts). Specs 0012 and 0013.
// One component for the Alert namespace: Root, Indicator, Content, Title and Description are drawn here (no part is repeated by callers).
// title and description are text props: Paper text does not inherit color or font from a frame. An empty string hides the part, as leaving it out does in code.
// The indicator is a named slot. Its default is the tone's Remix icon (packages/react/src/icons/icons.tsx), filled with the text token as code's currentColor.
function toneIcon(tone, fill) {
  const paths = {
    info: 'M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20ZM11 7H13V9H11V7ZM11 11H13V17H11V11Z',
    check: 'M4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12ZM12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM17.4571 9.45711L16.0429 8.04289L11 13.0858L8.20711 10.2929L6.79289 11.7071L11 15.9142L17.4571 9.45711Z',
    warning: 'M12.8659 3.00017L22.3922 19.5002C22.6684 19.9785 22.5045 20.5901 22.0262 20.8662C21.8742 20.954 21.7017 21.0002 21.5262 21.0002H2.47363C1.92135 21.0002 1.47363 20.5525 1.47363 20.0002C1.47363 19.8246 1.51984 19.6522 1.60761 19.5002L11.1339 3.00017C11.41 2.52187 12.0216 2.358 12.4999 2.63414C12.6519 2.72191 12.7782 2.84815 12.8659 3.00017ZM4.20568 19.0002H19.7941L11.9999 5.50017L4.20568 19.0002ZM10.9999 16.0002H12.9999V18.0002H10.9999V16.0002ZM10.9999 9.00017H12.9999V14.0002H10.9999V9.00017Z',
    error: 'M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20ZM12 10.5858L14.8284 7.75736L16.2426 9.17157L13.4142 12L16.2426 14.8284L14.8284 16.2426L12 13.4142L9.17157 16.2426L7.75736 14.8284L10.5858 12L7.75736 9.17157L9.17157 7.75736L12 10.5858Z',
  };
  const icon = { informative: 'info', neutral: 'info', positive: 'check', warning: 'warning', negative: 'error' }[tone];
  return (
    <svg layer-name="Icon" width="20" height="20" viewBox="0 0 24 24" fill={fill}>
      <path d={paths[icon]} fill={fill} />
    </svg>
  );
}

function toneColors(tone, emphasis, mode) {
  const dark = mode === 'dark';
  const soft = {
    neutral: dark
      ? { bg: 'var(--tq-color-bg-subtle-dark)', fg: 'var(--tq-color-fg-default-dark)', border: 'var(--tq-color-border-default-dark)' }
      : { bg: 'var(--tq-color-bg-subtle)', fg: 'var(--tq-color-fg-default)', border: 'var(--tq-color-border-default)' },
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
  return (emphasis === 'strong' ? strong : soft)[tone];
}

export default function Alert({
  tone = 'informative',
  emphasis = 'soft',
  title = 'New version available',
  description = 'Version 2.4 adds dark mode to every report. Reload the page to start using it.',
  mode = 'light',
  indicator = toneIcon(tone, toneColors(tone, emphasis, mode).fg), style,
}: {
  tone?: 'neutral' | 'positive' | 'warning' | 'negative' | 'informative';
  /** soft: tinted fill with a border. strong: solid fill, for a status that must stand out, such as a blocking error. */
  emphasis?: 'soft' | 'strong';
  /** Alert.Title, a p in code. Says what happened in words. Empty hides it. */
  title?: string;
  /** Alert.Description, a div in code (it can hold paragraphs or a list there). Empty hides it. */
  description?: string;
  /**
   * Design only: code has no mode prop; the mode comes from data-mode or prefers-color-scheme.
   * @option light Light
   * @option dark Dark
   */
  mode?: 'light' | 'dark';
  /** Alert.Indicator's content: the tone's icon by default, or your own icon (its children in code). Empty leaves the Indicator out. */
  indicator?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const t = toneColors(tone, emphasis, mode);
  const text = {
    color: t.fg,
    fontFamily: 'var(--tq-font-family-body)',
    fontSize: 'var(--tq-font-size-sm)',
    lineHeight: '20px',
  };
  return (
    <div
      layer-name="Alert"
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 'var(--tq-space-3)',
        width: '100%',
        padding: 'var(--tq-space-4)',
        borderRadius: 'var(--tq-radius-surface)',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: t.border,
        backgroundColor: t.bg, ...style,
      }}
    >
      {indicator && (
        <div
          layer-name="Indicator"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            width: 'var(--tq-space-5)',
            height: 'var(--tq-space-5)',
          }}
        >
          {indicator}
        </div>
      )}
      <div
        layer-name="Content"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--tq-space-1)',
          flexGrow: 1,
          flexShrink: 1,
          flexBasis: 0,
          minWidth: 0,
        }}
      >
        {title !== '' && (
          <div layer-name="Title" style={{ ...text, fontWeight: 'var(--tq-font-weight-semibold)' }}>
            {title}
          </div>
        )}
        {description !== '' && (
          <div layer-name="Description" style={{ ...text, fontWeight: 'var(--tq-font-weight-regular)' }}>
            {description}
          </div>
        )}
      </div>
    </div>
  );
}
