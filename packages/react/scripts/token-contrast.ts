/**
 * Contrast declared on the colors (spec 0001). Pure functions, no I/O.
 *
 * Every color of the `default` theme says in `$extensions` where it is read, or why it is exempt.
 * Only the background of another color may say nothing:
 *
 *   "dev.renon.triquetra": { "contrast": { "min": 4.5, "on": ["bg.canvas", "bg.surface"] } }
 *   "dev.renon.triquetra": { "contrast": { "exempt": "disabled" } }
 *
 * `validate()` checks that no color is left out and tokens/contrast.test.ts measures the pairs. They
 * always come from the `default` theme: an override replaces the whole token, `$extensions` too, so
 * the theme that changes a color has no pair for it.
 */
import { parse, wcagContrast } from 'culori';
import { tokensIn, type TokenTree } from './token-rules.ts';

const NAMESPACE = 'dev.renon.triquetra';

/** What a color declares. contract.schema.json checks the shape; here a wrong one is no pair. */
interface Contrast {
  min?: number;
  on?: string[];
  exempt?: string;
}

/** Both colors by path with no `color.`, such as `fg.muted` on `bg.subtle`. */
export interface ContrastPair {
  fg: string;
  bg: string;
  min: number;
}

const contrastOf = (token: { $extensions?: unknown }): Contrast => {
  const extensions = token.$extensions as Record<string, { contrast?: Contrast }> | undefined;
  return extensions?.[NAMESPACE]?.contrast ?? {};
};

const colorsIn = (files: TokenTree[]): Map<string, Contrast> =>
  new Map(
    files
      .flatMap((file) => [...tokensIn(file)])
      .filter(([path]) => path.startsWith('color.'))
      .map(([path, { token }]) => [path.slice('color.'.length), contrastOf(token)]),
  );

/** The color of a disabled text, such as `color.fg.disabled`. */
export const isDisabledText = (token: { path: string[]; $extensions?: unknown }) =>
  token.path[0] === 'color' && token.path[1] === 'fg' && contrastOf(token).exempt === 'disabled';

/** The pairs the colors of a theme declare. Pass every file of the theme that holds colors. */
export const contrastPairs = (...files: TokenTree[]): ContrastPair[] =>
  [...colorsIn(files)].flatMap(([fg, { min, on }]) =>
    min && Array.isArray(on) ? on.map((bg) => ({ fg, bg, min })) : [],
  );

/** Checks that every color has a pair or a reason to have none, and that every background exists. */
export function checkContrast(...files: TokenTree[]): string[] {
  const colors = colorsIn(files);
  const pairs = contrastPairs(...files);
  const measured = new Set(pairs.flatMap(({ fg, bg }) => [fg, bg]));
  return [
    ...[...colors]
      .filter(([path, { exempt }]) => !exempt && !measured.has(path))
      .map(
        ([path]) =>
          `"color.${path}" has no contrast pair. Say in $extensions where it is read, or why it is exempt (scripts/token-contrast.ts).`,
      ),
    ...pairs
      .filter(({ bg }) => !colors.has(bg))
      .map(({ fg, bg }) => `"color.${fg}" is read on "${bg}", but there is no "color.${bg}".`),
  ];
}

/** The contrast of a pair in one brand × theme × mode of tokens.json. */
export function measure(
  values: Record<string, { value: unknown } | undefined>,
  { fg, bg }: ContrastPair,
): number {
  const color = (path: string) => {
    const value = String(values[`color.${path}`]?.value);
    const parsed = parse(value);
    if (!parsed) throw new Error(`"color.${path}" is not a color: ${value}.`);
    // wcagContrast ignores the alpha: it would measure a color nobody sees.
    if ((parsed.alpha ?? 1) < 1) throw new Error(`"color.${path}" is translucent: ${value}.`);
    return parsed;
  };
  return wcagContrast(color(fg), color(bg));
}
