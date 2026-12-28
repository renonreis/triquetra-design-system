/**
 * Builds the Triquetra design tokens (DTCG 2025.10) into CSS.
 *
 * Hierarchy: Brand → Theme → Mode.
 *   tokens/primitives/*.tokens.json      raw values, never emitted as CSS variables
 *   tokens/brands/<brand>.tokens.json    brand roles        → `--tq-brand-*`, scoped by [data-brand]
 *   tokens/themes/<theme>/base.tokens.json   semantics that do not depend on the mode
 *   tokens/themes/<theme>/<mode>.tokens.json semantics per mode → scoped by [data-theme] / [data-mode]
 *
 * Semantic tokens reference brand roles, so they are emitted as `var(--tq-brand-…)`. Brands and
 * theme × mode blocks combine at runtime without generating every permutation.
 * A non-default theme only declares overrides on top of the `default` theme.
 *
 * Outputs (src/styles/generated/, git-ignored):
 *   tokens.css   CSS custom properties
 *   theme.css    Tailwind v4 `@theme` mapping semantic tokens to utilities, and `focus-ring`
 *   tokens.json  resolved values per brand/theme/mode (docs and tests)
 *   paper-tokens.json  Paper payload for the default brand and theme (spec 0001)
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join, relative, resolve } from 'node:path';
import StyleDictionary from 'style-dictionary';
import type { Config, TransformedToken } from 'style-dictionary/types';
import { formattedVariables, getReferences, usesReferences } from 'style-dictionary/utils';
import { buildPaperPayload, isCodeOnly, type Layer, type SourceToken } from './paper-tokens.ts';
import { checkGrammar } from './schema-check.ts';
import { checkContrast, isDisabledText } from './token-contrast.ts';
import {
  checkDescriptions,
  checkMetadata,
  checkPaths,
  checkTargets,
  checkTypes,
  checkUtilities,
  statusRolesIn,
  themeKey,
  type TokenFile,
  tokensIn,
  type TokenTree,
} from './token-rules.ts';

const ROOT = resolve(import.meta.dirname, '..');
const TOKENS = join(ROOT, 'tokens');
const OUT = join(ROOT, 'src/styles/generated');
const PREFIX = 'tq';

export const DEFAULT_BRAND = 'triquetra';
export const DEFAULT_THEME = 'default';
export const MODES = ['light', 'dark'] as const;
export type Mode = (typeof MODES)[number];

const PRIMITIVES = readdirSync(join(TOKENS, 'primitives'))
  .filter((f) => f.endsWith('.tokens.json'))
  .map((f) => join(TOKENS, 'primitives', f));

const BRANDS = readdirSync(join(TOKENS, 'brands'))
  .filter((f) => f.endsWith('.tokens.json'))
  .map((f) => basename(f, '.tokens.json'));

const THEMES = readdirSync(join(TOKENS, 'themes'), { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name);

const brandFile = (brand: string) => join(TOKENS, 'brands', `${brand}.tokens.json`);
const themeFile = (theme: string, layer: 'base' | Mode) =>
  join(TOKENS, 'themes', theme, `${layer}.tokens.json`);

// ───────────────────────────── validation ─────────────────────────────

const errors: string[] = [];

function readJson(file: string): TokenTree {
  return JSON.parse(readFileSync(file, 'utf8')) as TokenTree;
}

/** The tokens of a file. A file that does not exist holds none. */
const readTokens = (file: string): TokenTree => (existsSync(file) ? readJson(file) : {});

/** A token file to compare with another one. */
const tokenFile = (file: string): TokenFile => ({
  name: relative(ROOT, file),
  tokens: tokensIn(readTokens(file)),
});

/** Reports what a rule found in one file. */
function report(file: string, found: string[]) {
  for (const error of found) errors.push(`${relative(ROOT, file)}: ${error}`);
}

function validate() {
  if (!BRANDS.includes(DEFAULT_BRAND)) errors.push(`Default brand "${DEFAULT_BRAND}" is missing.`);
  if (!THEMES.includes(DEFAULT_THEME)) errors.push(`Default theme "${DEFAULT_THEME}" is missing.`);

  // Every file follows the grammar of the contract. Brands and themes: in the loops below.
  const contract = readJson(join(TOKENS, 'contract.schema.json'));
  for (const file of PRIMITIVES) report(file, checkGrammar(contract, 'primitive', readJson(file)));

  // The default theme is the complete one, so its status roles are the ones to check in every file.
  const defaultTheme = (layer: 'base' | Mode) => readTokens(themeFile(DEFAULT_THEME, layer));
  const statusRoles = MODES.flatMap((mode) => statusRolesIn(defaultTheme(mode)));

  // Light is enough: dark declares the same pairs (checkMetadata).
  const undeclared = checkContrast(defaultTheme('base'), defaultTheme('light'));
  report(themeFile(DEFAULT_THEME, 'light'), undeclared);

  // Every brand defines the same roles as the default brand.
  const reference = tokenFile(brandFile(DEFAULT_BRAND));
  for (const brand of BRANDS) {
    report(brandFile(brand), checkGrammar(contract, 'brand', readJson(brandFile(brand))));
    report(brandFile(brand), checkTargets(readJson(brandFile(brand)), statusRoles));
    const roles = tokenFile(brandFile(brand));
    errors.push(
      ...checkPaths(reference, roles),
      ...checkPaths(roles, reference),
      ...checkTypes(reference, roles),
    );
  }

  for (const theme of THEMES) {
    // Light and dark are always in parity.
    const [light, dark] = MODES.map((m) =>
      existsSync(themeFile(theme, m)) ? tokenFile(themeFile(theme, m)) : null,
    );
    if (theme === DEFAULT_THEME && (!light || !dark)) {
      errors.push(`Theme "${theme}" needs both light.tokens.json and dark.tokens.json.`);
    }
    if (light && dark) {
      errors.push(
        ...checkPaths(light, dark),
        ...checkPaths(dark, light),
        ...checkTypes(light, dark),
        ...checkMetadata(light, dark),
      );
    } else if (light ?? dark) {
      errors.push(`Theme "${theme}" defines one mode file without the other.`);
    }

    for (const layer of ['base', ...MODES] as const) {
      const file = themeFile(theme, layer);
      if (!existsSync(file)) continue;
      report(file, checkGrammar(contract, 'theme', readJson(file)));
      report(file, checkTargets(readJson(file), statusRoles, layer !== 'base'));
      if (theme === DEFAULT_THEME) {
        report(file, checkUtilities(readJson(file)));
        report(file, checkDescriptions(readJson(file)));
      } else {
        // Overrides only: every token exists in the same layer of the default theme.
        const [overrides, defaults] = [tokenFile(file), tokenFile(themeFile(DEFAULT_THEME, layer))];
        errors.push(
          ...checkPaths(overrides, defaults),
          ...checkTypes(overrides, defaults),
          ...checkMetadata(overrides, defaults, true),
        );
      }
    }
  }
}

// ───────────────────────────── style dictionary ─────────────────────────────

const transforms = [
  ...(StyleDictionary.hooks.transformGroups.css ?? []).filter((t) => t !== 'color/css'),
  'color/oklch',
];

const isPrimitive = (token: TransformedToken) => token.filePath.includes('/tokens/primitives/');

async function transformed(include: string[], source: string[]) {
  const config: Config = {
    // `verbose` names the token in an alias error. A build with no error still prints nothing.
    log: { verbosity: 'verbose', warnings: 'disabled' },
    usesDtcg: true,
    include,
    source,
    platforms: { css: { prefix: PREFIX, transforms } },
  };
  const sd = new StyleDictionary(config);
  await sd.hasInitialized;
  return sd.getPlatformTokens('css');
}

type Dictionary = Awaited<ReturnType<typeof transformed>>;

/** CSS declarations for the tokens coming from `source`. References to non-primitives stay `var()`. */
function declarations(dictionary: Dictionary, keepReferences: boolean): string {
  const tokens = dictionary.allTokens.filter((t) => t.isSource);
  return formattedVariables({
    format: 'css',
    dictionary: { ...dictionary, allTokens: tokens },
    usesDtcg: true,
    formatting: { indentation: '  ' },
    outputReferences: keepReferences
      ? (token, { dictionary: d }) => {
          const original = token.original.$value as string | Record<string, unknown>;
          if (!usesReferences(original)) return false;
          return getReferences(original, d.tokens, {
            usesDtcg: true,
            unfilteredTokens: d.unfilteredTokens,
          }).every((ref) => !isPrimitive(ref));
        }
      : false,
  });
}

/** The immediate reference of a token, or `undefined` when its value is a literal. */
function referenceOf(token: TransformedToken, d: Dictionary): TransformedToken | undefined {
  const original = token.original.$value as unknown;
  if (!usesReferences(original)) return undefined;
  const refs = getReferences(original as string, d.tokens, {
    usesDtcg: true,
    unfilteredTokens: d.unfilteredTokens,
  });
  const [ref] = refs;
  if (refs.length !== 1 || !ref) {
    throw new Error(`${token.path.join('.')}: expected exactly one reference.`);
  }
  return ref;
}

/** Source tokens of one layer for the Paper payload: immediate alias target or terminal literal. */
function paperSources(d: Dictionary, layer: Layer): SourceToken[] {
  const layerOf = (ref: TransformedToken): Layer =>
    ref.filePath.includes('/tokens/brands/')
      ? 'brand'
      : ref.filePath.endsWith('base.tokens.json')
        ? 'base'
        : layer;
  return d.allTokens
    .filter((t) => t.isSource && !isCodeOnly(t.path))
    .map((t) => {
      const src: SourceToken = {
        layer,
        path: t.path,
        cssName: `--${t.name}`,
        ...(t.$description ? { description: t.$description } : {}),
      };
      let ref = referenceOf(t, d);
      if (ref && !isPrimitive(ref)) {
        return { ...src, alias: { cssName: `--${ref.name}`, layer: layerOf(ref) } };
      }
      let literal = t.original.$value as unknown;
      while (ref) {
        literal = ref.original.$value;
        ref = referenceOf(ref, d);
      }
      return { ...src, literal };
    });
}

const block = (selectors: string[], body: string, extra = '') =>
  `${selectors.join(',\n')} {\n${extra}${body}\n}\n`;

const media = (query: string, css: string) =>
  `@media (${query}) {\n${css.replace(/^/gm, '  ').trimEnd()}\n}\n`;

// ───────────────────────────── build ─────────────────────────────

async function build() {
  validate();
  if (errors.length > 0) {
    console.error(`\n✖ Token validation failed:\n${errors.map((e) => `  • ${e}`).join('\n')}\n`);
    process.exit(1);
  }

  const css: string[] = [`/* Generated by scripts/build-tokens.ts. Do not edit. */\n`];
  const semanticNames = new Map<string, TransformedToken>();
  const paper: SourceToken[] = [];

  // Brand layers: resolved values. The default one goes first: its `:root` weighs the same as
  // `[data-brand]`, so the last one wins.
  for (const brand of [DEFAULT_BRAND, ...BRANDS.filter((b) => b !== DEFAULT_BRAND)]) {
    const d = await transformed(PRIMITIVES, [brandFile(brand)]);
    const selectors = [`[data-brand="${brand}"]`];
    if (brand === DEFAULT_BRAND) selectors.unshift(':root');
    css.push(`/* brand: ${brand} */\n${block(selectors, declarations(d, false))}`);
    if (brand === DEFAULT_BRAND) paper.push(...paperSources(d, 'brand'));
  }

  // Theme × mode layers: semantic tokens, referencing brand variables.
  const base = [...PRIMITIVES, brandFile(DEFAULT_BRAND)];
  const ordered = [DEFAULT_THEME, ...THEMES.filter((t) => t !== DEFAULT_THEME)];
  for (const theme of ordered) {
    const isDefault = theme === DEFAULT_THEME;
    const inherited = isDefault
      ? []
      : [themeFile(DEFAULT_THEME, 'base'), themeFile(DEFAULT_THEME, 'light')];
    const t = `[data-theme="${theme}"]`;

    const baseFile = themeFile(theme, 'base');
    if (existsSync(baseFile)) {
      const d = await transformed([...base, ...inherited], [baseFile]);
      // Every theme declares the default base too. A section that only inherits it gets values
      // resolved with the brand around it, not with its own.
      const selectors = isDefault ? [':root', ...ordered.map((o) => `[data-theme="${o}"]`)] : [t];
      css.push(`/* theme: ${theme} */\n${block(selectors, declarations(d, true))}`);
      for (const tok of d.allTokens)
        if (tok.isSource && isDefault) semanticNames.set(tok.name, tok);
      if (isDefault) paper.push(...paperSources(d, 'base'));
    }

    for (const mode of MODES) {
      const file = themeFile(theme, mode);
      if (!existsSync(file)) continue;
      const inheritedMode = isDefault
        ? []
        : [themeFile(DEFAULT_THEME, 'base'), themeFile(DEFAULT_THEME, mode)];
      const d = await transformed(
        [...base, ...inheritedMode, ...(isDefault ? [themeFile(theme, 'base')] : [])],
        [file],
      );
      if (isDefault) {
        for (const tok of d.allTokens) if (tok.isSource) semanticNames.set(tok.name, tok);
        paper.push(...paperSources(d, mode));
      }
      const body = declarations(d, true);
      const scheme = `  color-scheme: ${mode};\n`;
      const m = `[data-mode="${mode}"]`;
      // An element with its own theme is out of the reach of the theme around it.
      const explicit = isDefault ? [m] : [`${t}${m}`, `${t} ${m}:not([data-theme])`];
      const implicit = isDefault ? [':root:not([data-mode])'] : [`${t}:not([data-mode])`];
      if (mode === 'light') {
        css.push(
          `/* theme: ${theme} · mode: light */\n${block([...implicit, ...explicit], body, scheme)}`,
        );
      } else {
        css.push(`/* theme: ${theme} · mode: dark */\n${block(explicit, body, scheme)}`);
        css.push(media('prefers-color-scheme: dark', block(implicit, body, scheme)));
      }
    }
  }

  // With reduced motion, no transition takes time, so no component has to remember it. Last in the
  // file, to win over the durations of any theme: both selectors weigh the same.
  const still = [...semanticNames.values()]
    .filter((token) => token.$type === 'duration')
    .map((token) => `  --${token.name}: 0ms;`)
    .join('\n');
  css.push(
    `/* reduced motion */\n${media('prefers-reduced-motion: reduce', block([':root', '[data-theme]'], still))}`,
  );

  // In high contrast the browser picks the colors, and a disabled text would look like any other. It
  // keeps the gray of the system. `!important`, because each mode declares the color again, and in a
  // theme it weighs more than these selectors.
  const gray = [...semanticNames.values()]
    .filter(isDisabledText)
    .map((token) => `  --${token.name}: GrayText !important;`)
    .join('\n');
  css.push(
    `/* high contrast */\n${media('forced-colors: active', block([':root', '[data-mode]'], gray))}`,
  );

  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, 'tokens.css'), css.join('\n'));
  writeFileSync(join(OUT, 'theme.css'), tailwindTheme([...semanticNames.values()]));
  writeFileSync(join(OUT, 'tokens.json'), `${JSON.stringify(await resolvedValues(), null, 2)}\n`);
  writeFileSync(
    join(OUT, 'paper-tokens.json'),
    `${JSON.stringify(buildPaperPayload(paper), null, 2)}\n`,
  );
  console.log(
    `✔ Tokens built: ${String(BRANDS.length)} brand(s), ${String(THEMES.length)} theme(s), ${String(MODES.length)} modes → ${relative(ROOT, OUT)}/`,
  );
}

/** Tailwind v4 theme: disables the default theme and exposes semantic tokens only. */
function tailwindTheme(tokens: TransformedToken[]): string {
  // Every token has a key: validate() stops the build otherwise.
  const lines = tokens.map((t) => `  ${String(themeKey(t.path.join('.')))}: var(--${t.name});`);
  return `/* Generated by scripts/build-tokens.ts. Do not edit. */

/* Only Triquetra semantic tokens are available as utilities. */
@theme {
  --*: initial;
  --breakpoint-sm: 40rem;
  --breakpoint-md: 48rem;
  --breakpoint-lg: 64rem;
  --breakpoint-xl: 80rem;
  --breakpoint-2xl: 96rem;
  /* Two columns by their share, for Grid. From 0, so what is inside never makes one wider. */
  --grid-template-columns-2-1: minmax(0, 2fr) minmax(0, 1fr);
  --grid-template-columns-5-4: minmax(0, 5fr) minmax(0, 4fr);
  --animate-spin: spin 1s linear infinite;
  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
}

@theme inline {
  --default-font-family: var(--${PREFIX}-font-family-body);
  --default-mono-font-family: var(--${PREFIX}-font-family-mono);
  --default-transition-duration: var(--${PREFIX}-motion-duration-normal);
  --default-transition-timing-function: var(--${PREFIX}-motion-easing-standard);
${lines.join('\n')}
}

/* The focus ring of the components: focus-visible:focus-ring. */
@utility focus-ring {
  @apply outline-(length:--${PREFIX}-border-width-focus) outline-offset-2 outline-border-focus;
}
`;
}

/** Fully resolved values for every brand × theme × mode (used by docs and contrast tests). */
async function resolvedValues() {
  const out: Record<
    string,
    Record<string, { value: unknown; type: string; description?: unknown; deprecated?: unknown }>
  > = {};
  for (const brand of BRANDS) {
    for (const theme of THEMES) {
      for (const mode of MODES) {
        const layers = [themeFile(DEFAULT_THEME, 'base'), themeFile(DEFAULT_THEME, mode)];
        // An override replaces the whole token, so what a token says comes from the default theme.
        const defaults = new Map(layers.flatMap((f) => [...tokenFile(f).tokens]));
        if (theme !== DEFAULT_THEME) layers.push(themeFile(theme, 'base'), themeFile(theme, mode));
        const d = await transformed(
          [...PRIMITIVES, brandFile(brand)],
          layers.filter((f) => existsSync(f)),
        );
        const entry: (typeof out)[string] = {};
        for (const t of d.allTokens) {
          if (!t.isSource) continue;
          const path = t.path.join('.');
          const { $description, $deprecated } = defaults.get(path)?.token ?? {};
          entry[path] = {
            value: t.$value,
            type: String(t.$type),
            description: $description,
            deprecated: $deprecated,
          };
        }
        out[`${brand}/${theme}/${mode}`] = entry;
      }
    }
  }
  return out;
}

await build();
