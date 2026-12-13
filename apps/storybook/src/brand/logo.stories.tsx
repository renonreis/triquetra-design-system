import type { Meta, StoryObj } from '@storybook/react-vite';
import primitives from '../../../../packages/react/tokens/primitives/color.tokens.json' with { type: 'json' };

const { blue, grey, orange } = primitives.primitive.color;

const urls = import.meta.glob<string>('../../../../assets/brand/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
});

type Artwork = 'logo' | 'logo-short' | 'logo-short-small' | 'symbol' | 'symbol-small';
type Mode = 'light' | 'dark';

const file = (name: string) => urls[`../../../../assets/brand/${name}.svg`];
/** The file of an artwork for a color mode, in one color or in three. */
const artwork = (name: Artwork, mode: Mode, color = false) =>
  file(name + (mode === 'dark' ? (color ? '-color-dark' : '-white') : color ? '-color' : ''));
const modeOf = (globals: Record<string, unknown>): Mode =>
  globals.mode === 'dark' ? 'dark' : 'light';

const meta = {
  title: 'Brand/Logo',
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/** The main version. Graphite on light surfaces, white on dark ones. */
export const OneColor: Story = {
  tags: ['visual'],
  render: (_, { globals }) => (
    <div className="flex flex-wrap items-center gap-12">
      <img
        src={artwork('logo', modeOf(globals))}
        alt="Triquetra Design System"
        className="h-24 w-auto"
      />
      <img
        src={artwork('logo-short', modeOf(globals))}
        alt="Triquetra DS"
        className="h-16 w-auto"
      />
      <img src={artwork('symbol', modeOf(globals))} alt="Triquetra" className="h-24 w-auto" />
    </div>
  ),
};

/** For large pieces, such as covers and social images, and for the favicon. */
export const ThreeColors: Story = {
  tags: ['visual'],
  render: (_, { globals }) => (
    <div className="flex flex-wrap items-center gap-12">
      <img
        src={artwork('logo', modeOf(globals), true)}
        alt="Triquetra Design System"
        className="h-24 w-auto"
      />
      <img
        src={artwork('logo-short', modeOf(globals), true)}
        alt="Triquetra DS"
        className="h-16 w-auto"
      />
      <img src={artwork('symbol', modeOf(globals), true)} alt="Triquetra" className="h-24 w-auto" />
    </div>
  ),
};

/** Below 40px, use the `-small` files: wider gaps and closed tips. */
export const SmallSizes: Story = {
  tags: ['visual'],
  render: (_, { globals }) => (
    <ul className="flex flex-wrap items-end gap-10 font-body text-sm text-fg-muted">
      {[32, 24, 16].map((size) => (
        <li key={size} className="flex flex-col items-center gap-3">
          <span className="flex items-center gap-3">
            <img
              src={artwork('symbol-small', modeOf(globals))}
              alt="Triquetra, one color"
              width={size}
              height={size}
            />
            <img
              src={artwork('symbol-small', modeOf(globals), true)}
              alt="Triquetra, three colors"
              width={size}
              height={size}
            />
          </span>
          {size}px
        </li>
      ))}
      {[28, 20].map((size) => (
        <li key={size} className="flex flex-col items-center gap-3">
          <img
            src={artwork('logo-short-small', modeOf(globals))}
            alt="Triquetra DS"
            height={size}
            style={{ height: size }}
          />
          {size}px
        </li>
      ))}
    </ul>
  ),
};

/** An equilateral triangle. Each circle is centered on a side, and each arc is half a circle. */
export const Construction: Story = {
  render: (_, { globals }) => (
    <svg viewBox="-20 5 200 200" width="384" height="384" role="img" aria-label="Logo construction">
      <image
        href={artwork('symbol', modeOf(globals))}
        width="160"
        height="160"
        className="opacity-25"
      />
      <g className="fill-none stroke-border-focus" strokeWidth="0.7">
        <path d="M80 23.5L142.9 132.4L17.1 132.4Z" />
        <circle cx="80" cy="132.4" r="62.9" />
        <circle cx="111.4" cy="77.9" r="62.9" />
        <circle cx="48.6" cy="77.9" r="62.9" />
      </g>
    </svg>
  ),
};

/** Keep a quarter of the symbol's width free on every side. */
export const ClearSpace: Story = {
  render: (_, { globals }) => (
    // The logo is 96px tall, so its symbol is 102px wide and the clear space is 26px.
    <div className="inline-block bg-status-informative-bg" style={{ padding: 26 }}>
      <img
        src={artwork('logo', modeOf(globals))}
        alt="Triquetra Design System"
        className="h-24 w-auto bg-bg-canvas"
      />
    </div>
  ),
};

const colors = [
  {
    name: 'Blue',
    discipline: 'Technology',
    light: ['blue.500', blue[500]],
    dark: ['blue.400', blue[400]],
  },
  {
    name: 'Graphite',
    discipline: 'Product',
    light: ['grey.900', grey[900]],
    dark: ['grey.0', grey[0]],
  },
  {
    name: 'Orange',
    discipline: 'Design',
    light: ['orange.500', orange[500]],
    dark: ['orange.400', orange[400]],
  },
] as const;

/** One color per discipline, from the palette primitives. */
export const Colors: Story = {
  render: () => (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(14rem,1fr))] gap-6 font-body">
      {colors.map(({ name, discipline, ...modes }) => (
        <li key={name} className="flex flex-col gap-3">
          <span className="flex h-24 overflow-hidden rounded-control border border-border-default">
            <span className="flex-1" style={{ background: modes.light[1].$value.hex }} />
            <span className="flex-1" style={{ background: modes.dark[1].$value.hex }} />
          </span>
          <span className="text-md font-semibold text-fg-default">
            {name}, {discipline.toLowerCase()}
          </span>
          <span className="flex flex-col text-sm text-fg-muted">
            {(['light', 'dark'] as const).map((mode) => (
              <span key={mode}>
                On {mode}:{' '}
                <code className="font-mono">
                  {modes[mode][0]} {modes[mode][1].$value.hex}
                </code>
              </span>
            ))}
          </span>
        </li>
      ))}
    </ul>
  ),
};

/** Common mistakes. */
export const Avoid: Story = {
  render: (_, { globals }) => {
    const symbol = artwork('symbol', modeOf(globals));
    const examples = [
      { rule: 'Rotating it. One tip always points up.', src: symbol, className: 'rotate-180' },
      { rule: 'Stretching it.', src: symbol, className: 'scale-x-150' },
      {
        rule: 'Changing the colors.',
        src: artwork('symbol', modeOf(globals), true),
        className: 'hue-rotate-90',
      },
      {
        rule: 'Graphite on a strong color. Use white.',
        src: file('symbol'),
        background: blue[600].$value.hex,
      },
    ];
    return (
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(14rem,1fr))] gap-6 font-body">
        {examples.map(({ rule, src, className, background }) => (
          <li key={rule} className="flex flex-col gap-3 text-sm text-fg-muted">
            <span
              className="flex items-center justify-center rounded-surface bg-bg-subtle py-6"
              style={{ background }}
            >
              <img src={src} alt="" className={`size-24 ${className ?? ''}`} />
            </span>
            {rule}
          </li>
        ))}
      </ul>
    );
  },
};
