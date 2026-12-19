// Mirrors Textarea from @renonreis/triquetra (packages/react/src/components/textarea/textarea.tsx, textarea.variants.ts, the shared textControlBase in input.variants.ts). Spec 0012, rollout spec 0013.
// The text is drawn in a styled span: Paper text does not inherit color or font from a frame.
// Heights follow code: rows x line height (21 px at sm and md, 24 px at lg) plus padding and the 1 px border, never below min-h-8/10/12.
// The browser's resize grip is not drawn (the browser paints it, it is not a style).
export default function Textarea({
  size = 'md',
  invalid = false,
  autoresize = false,
  rows = 3,
  disabled = false,
  readOnly = false,
  placeholder = 'Write a short message',
  value = '',
  state = 'rest',
  mode = 'light', style,
}: {
  size?: 'sm' | 'md' | 'lg';
  /** Marks the value as invalid (aria-invalid in code): negative border and focus ring. */
  invalid?: boolean;
  /** Grows with the value, never below the rows height. In code it also turns manual resize off. */
  autoresize?: boolean;
  /**
   * Visible text lines.
   * @min 1
   * @step 1
   */
  rows?: number;
  disabled?: boolean;
  readOnly?: boolean;
  /** Shown in the muted color while value is empty. */
  placeholder?: string;
  /** The text. In code, value or defaultValue. Line breaks are kept. */
  value?: string;
  /**
   * Design only: in code the pointer and keyboard set this. Code has no active style, and a pressed textarea is hovered, so active draws as hover. A disabled textarea ignores focus.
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
  const sizes = {
    sm: { paddingBlock: 'var(--tq-space-1)', paddingInline: 'var(--tq-space-2)', fontSize: 'var(--tq-font-size-sm)', minHeight: 'var(--tq-space-8)', line: 21 },
    md: { paddingBlock: 'var(--tq-space-2)', paddingInline: 'var(--tq-space-3)', fontSize: 'var(--tq-font-size-sm)', minHeight: 'var(--tq-space-10)', line: 21 },
    lg: { paddingBlock: 'var(--tq-space-3)', paddingInline: 'var(--tq-space-4)', fontSize: 'var(--tq-font-size-md)', minHeight: 'var(--tq-space-12)', line: 24 },
  };
  const s = sizes[size];
  const lines = Math.max(1, Math.round(rows)) * s.line;
  const hovered = state === 'hover' || state === 'active';
  const focused = !disabled && state === 'focus-visible';
  const border = invalid
    ? (dark ? 'var(--tq-color-border-negative-dark)' : 'var(--tq-color-border-negative)')
    : disabled
      ? (dark ? 'var(--tq-color-border-default-dark)' : 'var(--tq-color-border-default)')
      : hovered
        ? (dark ? 'var(--tq-color-fg-muted-dark)' : 'var(--tq-color-fg-muted)')
        : (dark ? 'var(--tq-color-border-strong-dark)' : 'var(--tq-color-border-strong)');
  const background = disabled
    ? (dark ? 'var(--tq-color-bg-disabled-dark)' : 'var(--tq-color-bg-disabled)')
    : readOnly
      ? (dark ? 'var(--tq-color-bg-subtle-dark)' : 'var(--tq-color-bg-subtle)')
      : (dark ? 'var(--tq-color-bg-surface-dark)' : 'var(--tq-color-bg-surface)');
  const empty = value === '';
  const color = empty
    ? (dark ? 'var(--tq-color-fg-muted-dark)' : 'var(--tq-color-fg-muted)')
    : disabled
      ? (dark ? 'var(--tq-color-fg-disabled-dark)' : 'var(--tq-color-fg-disabled)')
      : (dark ? 'var(--tq-color-fg-default-dark)' : 'var(--tq-color-fg-default)');
  const ring = invalid
    ? (dark ? 'var(--tq-color-border-negative-dark)' : 'var(--tq-color-border-negative)')
    : (dark ? 'var(--tq-color-border-focus-dark)' : 'var(--tq-color-border-focus)');
  return (
    <div
      layer-name="Textarea"
      style={{
        display: 'flex',
        flexDirection: 'column',
        boxSizing: 'border-box',
        width: '100%',
        minWidth: 0,
        minHeight: s.minHeight,
        paddingBlock: s.paddingBlock,
        paddingInline: s.paddingInline,
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: border,
        borderRadius: 'var(--tq-radius-control)',
        backgroundColor: background,
        outlineStyle: focused ? 'solid' : 'none',
        outlineWidth: 2,
        outlineOffset: 0,
        outlineColor: ring, ...style,
      }}
    >
      <div
        layer-name="Content"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignSelf: 'stretch',
          height: autoresize ? 'fit-content' : lines,
          minHeight: lines,
          overflow: 'clip',
        }}
      >
        <span
          layer-name="Text"
          style={{
            color,
            fontFamily: 'var(--tq-font-family-body)',
            fontSize: s.fontSize,
            fontWeight: 'var(--tq-font-weight-regular)',
            lineHeight: 'var(--tq-font-line-height-normal)',
            whiteSpace: 'pre-wrap',
            overflowWrap: 'break-word',
          }}
        >
          {empty ? placeholder : value}
        </span>
      </div>
    </div>
  );
}
