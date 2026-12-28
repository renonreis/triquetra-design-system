/**
 * The widths where a value of a layout component may change: the breakpoints of theme.css, 640, 768,
 * 1024 and 1280 px. `initial` is the value from zero up.
 */
export const widths = ['initial', 'sm', 'md', 'lg', 'xl'] as const;
export type Width = Exclude<(typeof widths)[number], 'initial'>;

/** One value for every width, or one per width, each from there up: `{ initial: '1', lg: '2' }`. */
export type Responsive<T extends string> = T | { [W in Width | 'initial']?: T };

/**
 * The class of each value at each width, in the order of `widths`. Partial, because a template with
 * no type checking may ask for a value that is not here.
 */
type Classes<T extends string> = {
  readonly [V in T]?: readonly [string, string, string, string, string];
};

/**
 * The classes of a value, from the table of its prop: one per width, or `undefined` where the value
 * does not change. A value that is not in the table gives none, as in `tv`. So does `null`, which a
 * template with no type checking passes for data that is missing.
 */
export function classesOf<T extends string>(table: Classes<T>, value?: Responsive<T> | null) {
  const at = typeof value === 'object' ? value : { initial: value };
  return widths.map((width, index) => {
    const one = at?.[width];
    return one === undefined ? undefined : table[one]?.[index];
  });
}
