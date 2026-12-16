#!/usr/bin/env node
// Estudo C (palette-brand-ref) — matemática de cor e contraste WCAG, sem dependências.
// OKLab/OKLCH <-> sRGB linear <-> sRGB 8-bit, luminância relativa e contraste WCAG 2.x
// implementados à mão (matrizes de Björn Ottosson, "A perceptual color space for image
// processing", 2020). Todo contraste é calculado sobre o hex 8-bit final (o que ships).
//
// Uso:
//   node contrast.mjs --selftest
//   node contrast.mjs --validate [caminho/para/palettes.json]   (padrão: ./palettes.json)
//
// Este módulo também é importado pelo gerador das escalas (exports abaixo).

import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);

export const INK = '#1A1D21'; // grafite da marca (grey.900 no arquivo Paper) — texto escuro de referência

// ---------------------------------------------------------------------------
// Transferência sRGB (gamma)
// ---------------------------------------------------------------------------
export function srgbToLinear(c) {
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}
export function linearToSrgb(c) {
  return c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
}

// ---------------------------------------------------------------------------
// OKLab <-> sRGB linear (Ottosson)
// ---------------------------------------------------------------------------
export function oklabToLinearSrgb(L, a, b) {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;
  return [
    +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

export function linearSrgbToOklab(r, g, b) {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

export function oklchToOklab(L, C, H) {
  const h = (H * Math.PI) / 180;
  return [L, C * Math.cos(h), C * Math.sin(h)];
}

export function oklabToOklch(L, a, b) {
  const C = Math.hypot(a, b);
  let H = (Math.atan2(b, a) * 180) / Math.PI;
  if (H < 0) H += 360;
  if (C < 1e-6) H = 0;
  return [L, C, H];
}

// ---------------------------------------------------------------------------
// Hex
// ---------------------------------------------------------------------------
export function hexToRgb(hex) {
  const h = hex.replace('#', '');
  if (!/^[0-9a-fA-F]{6}$/.test(h)) throw new Error(`hex inválido: ${hex}`);
  return [
    parseInt(h.slice(0, 2), 16) / 255,
    parseInt(h.slice(2, 4), 16) / 255,
    parseInt(h.slice(4, 6), 16) / 255,
  ];
}

export function rgbToHex(r, g, b) {
  const q = (c) =>
    Math.round(Math.min(1, Math.max(0, c)) * 255)
      .toString(16)
      .padStart(2, '0');
  return `#${q(r)}${q(g)}${q(b)}`.toUpperCase();
}

export function hexToOklab(hex) {
  const [r, g, b] = hexToRgb(hex).map(srgbToLinear);
  return linearSrgbToOklab(r, g, b);
}

export function hexToOklch(hex) {
  return oklabToOklch(...hexToOklab(hex));
}

export function oklchToLinearSrgb(L, C, H) {
  return oklabToLinearSrgb(...oklchToOklab(L, C, H));
}

// Hex a partir de OKLCH. Se estiver fora do gamut, os canais são clipados —
// o gerador deve chamar clampChroma antes para evitar clipagem silenciosa.
export function oklchToHex(L, C, H) {
  const [r, g, b] = oklchToLinearSrgb(L, C, H).map(linearToSrgb);
  return rgbToHex(r, g, b);
}

export function inGamut(L, C, H, eps = 1e-4) {
  return oklchToLinearSrgb(L, C, H).every((c) => c >= -eps && c <= 1 + eps);
}

// Maior croma <= C que permanece no gamut sRGB para (L, H). Busca binária.
export function clampChroma(L, H, C, eps = 1e-4) {
  if (inGamut(L, C, H, eps)) return C;
  let lo = 0;
  let hi = C;
  for (let i = 0; i < 48; i++) {
    const mid = (lo + hi) / 2;
    if (inGamut(L, mid, H, eps)) lo = mid;
    else hi = mid;
  }
  return lo;
}

// ---------------------------------------------------------------------------
// WCAG 2.x
// ---------------------------------------------------------------------------
export function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map(srgbToLinear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(hex1, hex2) {
  const y1 = relativeLuminance(hex1);
  const y2 = relativeLuminance(hex2);
  const [hi, lo] = y1 >= y2 ? [y1, y2] : [y2, y1];
  return (hi + 0.05) / (lo + 0.05);
}

// Distância perceptual simples em OKLab (ΔEOK, euclidiana em L,a,b).
export function deltaEOK(hex1, hex2) {
  const [L1, a1, b1] = hexToOklab(hex1);
  const [L2, a2, b2] = hexToOklab(hex2);
  return Math.hypot(L1 - L2, a1 - a2, b1 - b2);
}

// ---------------------------------------------------------------------------
// Resolução do "melhor 500": busca binária de L com H fixo e croma clampado.
//   against: hex de referência ('#FFFFFF' ou grafite)
//   ratio:   gate WCAG (4.5 ou 3)
//   side:    'dark'  -> cor mais escura que against; acha o MAIOR L que passa
//            'light' -> cor mais clara que against; acha o MENOR L que passa
// O contraste é avaliado no hex arredondado (8-bit), com croma clampado ao gamut.
// ---------------------------------------------------------------------------
export function solveL({ H, C, against, ratio, side, lo = 0.05, hi = 0.995 }) {
  const passes = (L) => {
    const c = clampChroma(L, H, C);
    return contrast(oklchToHex(L, c, H), against) >= ratio;
  };
  // dark: passa em L baixo, falha em L alto. light: o inverso.
  let ok = side === 'dark' ? lo : hi;
  let bad = side === 'dark' ? hi : lo;
  if (!passes(ok)) return null; // gate inatingível neste (H, C)
  for (let i = 0; i < 60; i++) {
    const mid = (ok + bad) / 2;
    if (passes(mid)) ok = mid;
    else bad = mid;
  }
  const c = clampChroma(ok, H, C);
  const hex = oklchToHex(ok, c, H);
  return { L: ok, C: c, hex, contrast: contrast(hex, against) };
}

export const round = (x, n = 4) => Number(x.toFixed(n));

// ---------------------------------------------------------------------------
// --selftest
// ---------------------------------------------------------------------------
function selftest() {
  let failures = 0;
  const check = (name, cond, detail = '') => {
    console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
    if (!cond) failures++;
  };
  const near = (a, b, tol) => Math.abs(a - b) <= tol;

  // Vetores OKLab publicados (sRGB puro -> OKLab), tolerância 1e-4.
  const red = hexToOklab('#FF0000');
  check('oklab(#FF0000) ≈ (0.62796, 0.22486, 0.12585)',
    near(red[0], 0.62796, 1e-4) && near(red[1], 0.22486, 1e-4) && near(red[2], 0.12585, 1e-4),
    red.map((v) => v.toFixed(5)).join(', '));
  const green = hexToOklab('#00FF00');
  check('oklab(#00FF00) ≈ (0.86644, -0.23389, 0.17949)',
    near(green[0], 0.86644, 1e-4) && near(green[1], -0.23389, 1e-4) && near(green[2], 0.17949, 1e-4),
    green.map((v) => v.toFixed(5)).join(', '));
  const blue = hexToOklab('#0000FF');
  check('oklab(#0000FF) ≈ (0.45201, -0.03245, -0.31153)',
    near(blue[0], 0.45201, 1e-4) && near(blue[1], -0.03245, 1e-4) && near(blue[2], -0.31153, 1e-4),
    blue.map((v) => v.toFixed(5)).join(', '));

  // Extremos e cinzas.
  const white = hexToOklch('#FFFFFF');
  check('oklch(#FFFFFF) ≈ (1, 0, —)', near(white[0], 1, 1e-6) && white[1] < 1e-6,
    `L=${white[0].toFixed(6)} C=${white[1].toExponential(2)}`);
  const black = hexToOklch('#000000');
  check('oklch(#000000) ≈ (0, 0, —)', near(black[0], 0, 1e-6) && black[1] < 1e-6);
  check('oklchToHex(1,0,0) = #FFFFFF', oklchToHex(1, 0, 0) === '#FFFFFF');
  check('oklchToHex(0,0,0) = #000000', oklchToHex(0, 0, 0) === '#000000');
  // Cinza OKLab L=0.5 -> Y = L^3 = 0.125 -> sRGB 99/255 = #636363 (matrizes somam 1 por linha).
  const gray50 = oklchToHex(0.5, 0, 0);
  check('oklchToHex(0.5,0,0) = #636363', gray50 === '#636363', gray50);
  // Y(cinza OKLab L) = L^3, avaliado no hex 8-bit (tolerância cobre o arredondamento).
  check('Y(cinza OKLab L) ≈ L^3 (após 8-bit)', near(relativeLuminance(oklchToHex(0.7, 0, 0)), 0.343, 2e-3));

  // Contraste WCAG — valores conhecidos.
  check('contrast(#000,#FFF) = 21', near(contrast('#000000', '#FFFFFF'), 21, 1e-9));
  check('contrast(#FFF,#FFF) = 1', near(contrast('#FFFFFF', '#FFFFFF'), 1, 1e-9));
  check('contrast(#767676,#FFF) ≈ 4.54 (AA passa)', near(contrast('#767676', '#FFFFFF'), 4.54, 0.005),
    contrast('#767676', '#FFFFFF').toFixed(4));
  check('contrast(#777777,#FFF) ≈ 4.48 (AA falha)', contrast('#777777', '#FFFFFF') < 4.5,
    contrast('#777777', '#FFFFFF').toFixed(4));
  check('simetria contrast(a,b) = contrast(b,a)',
    near(contrast('#2C84FF', '#1A1D21'), contrast('#1A1D21', '#2C84FF'), 1e-12));

  // Round-trip hex -> oklch -> hex em uma grade (tolerância de 1 canal por arredondamento).
  let rtOk = true;
  let rtWorst = 0;
  for (let r = 0; r <= 255; r += 17) {
    for (let g = 0; g <= 255; g += 17) {
      for (let b = 0; b <= 255; b += 17) {
        const hex = rgbToHex(r / 255, g / 255, b / 255);
        const [L, C, H] = hexToOklch(hex);
        const back = oklchToHex(L, C, H);
        const [r2, g2, b2] = hexToRgb(back).map((c) => Math.round(c * 255));
        const d = Math.max(Math.abs(r - r2), Math.abs(g - g2), Math.abs(b - b2));
        rtWorst = Math.max(rtWorst, d);
        if (d > 1) rtOk = false;
      }
    }
  }
  check('round-trip hex->oklch->hex (4096 cores, erro ≤ 1/255)', rtOk, `pior desvio: ${rtWorst}/255`);

  // Gamut clamp: croma alto em amarelo claro deve clampar e permanecer no gamut.
  const cClamped = clampChroma(0.9, 100, 0.4);
  check('clampChroma reduz croma fora do gamut', cClamped < 0.4 && inGamut(0.9, cClamped, 100),
    `C 0.4 -> ${cClamped.toFixed(4)}`);
  check('clampChroma preserva croma dentro do gamut', clampChroma(0.6, 255, 0.1) === 0.1);

  // solveL: o L resolvido para branco-4.5 deve reproduzir o limiar conhecido.
  const s = solveL({ H: 0, C: 0, against: '#FFFFFF', ratio: 4.5, side: 'dark' });
  check('solveL(branco,4.5,cinza) ≈ Y 0.1833', s && near(relativeLuminance(s.hex), 0.1833, 0.004),
    s ? `${s.hex} Y=${relativeLuminance(s.hex).toFixed(4)} ratio=${s.contrast.toFixed(3)}` : 'null');
  const s2 = solveL({ H: 0, C: 0, against: INK, ratio: 4.5, side: 'light' });
  check('solveL(grafite,4.5,cinza) passa no hex final', s2 && contrast(s2.hex, INK) >= 4.5,
    s2 ? `${s2.hex} ratio=${s2.contrast.toFixed(3)}` : 'null');

  console.log(failures === 0 ? '\nSELFTEST: todos os checks passaram.' : `\nSELFTEST: ${failures} check(s) FALHARAM.`);
  process.exit(failures === 0 ? 0 : 1);
}

// ---------------------------------------------------------------------------
// --validate palettes.json
// ---------------------------------------------------------------------------
function validate(path) {
  const fs = require('node:fs');
  const data = JSON.parse(fs.readFileSync(path, 'utf8'));
  const STEPS = [100, 200, 300, 400, 500, 600, 700, 800, 900];
  const f2 = (x) => x.toFixed(2);
  const mark = (ok) => (ok ? 'PASS' : 'FAIL');
  let stripeFails = 0;

  console.log(`Validação de ${path}`);
  console.log(`Texto escuro de referência: ${INK} (grafite da marca) · branco: #FFFFFF`);
  console.log('Papéis: [W] fill c/ texto branco ≥4.5 · [D] fill c/ texto grafite ≥4.5 · [T] texto ≥4.5 s/ branco E s/ 100 · [B] borda/foco ≥3 s/ branco\n');

  for (const [key, role] of Object.entries(data.roles)) {
    console.log(`=== ${role.name} (${key}) ===`);
    console.log('passo  hex      L       C       H      branco-no  grafite-no  s/100   s/branco  papéis');
    const hex100 = role.steps['100'].hex;
    for (const n of STEPS) {
      const st = role.steps[String(n)];
      const cw = contrast('#FFFFFF', st.hex);
      const cd = contrast(INK, st.hex);
      const c100 = contrast(st.hex, hex100);
      const cwbg = contrast(st.hex, '#FFFFFF');
      const badges = [
        cw >= 4.5 ? 'W' : '-',
        cd >= 4.5 ? 'D' : '-',
        cwbg >= 4.5 && c100 >= 4.5 ? 'T' : '-',
        cwbg >= 3 ? 'B' : '-',
      ].join('');
      const { l, c, h } = st.oklch;
      console.log(
        `${String(n).padEnd(6)} ${st.hex}  ${l.toFixed(4)}  ${c.toFixed(4)}  ${h.toFixed(1).padStart(6)}  ${f2(cw).padStart(9)}  ${f2(cd).padStart(10)}  ${f2(c100).padStart(6)}  ${f2(cwbg).padStart(8)}   ${badges}`
      );
    }
    // Checagem Stripe: pares a 5 passos de distância >= 4.5.
    const pairs = [[100, 600], [200, 700], [300, 800], [400, 900]];
    const results = pairs.map(([a, b]) => {
      const r = contrast(role.steps[String(a)].hex, role.steps[String(b)].hex);
      if (r < 4.5) stripeFails++;
      return `${a}↔${b}: ${f2(r)} ${mark(r >= 4.5)}`;
    });
    console.log(`Stripe 5 passos (≥4.5): ${results.join(' · ')}`);
    // Uniformidade de L (desvio máximo da reta 100->900), excluindo snaps documentados.
    const L1 = role.steps['100'].oklch.l;
    const L9 = role.steps['900'].oklch.l;
    let maxDev = 0;
    let maxDevStep = 0;
    for (let i = 0; i < STEPS.length; i++) {
      const expect = L1 + ((L9 - L1) * i) / 8;
      const dev = Math.abs(role.steps[String(STEPS[i])].oklch.l - expect);
      if (dev > maxDev) { maxDev = dev; maxDevStep = STEPS[i]; }
    }
    console.log(`Uniformidade de L: desvio máx ${maxDev.toFixed(4)} (passo ${maxDevStep})${role.snaps ? ` · snaps: ${role.snaps.join(', ')}` : ''}`);
    if (role.anchor) {
      const d = deltaEOK(role.anchor.hex, role.steps['500'].hex);
      console.log(`Âncora ${role.anchor.hex}: ΔEOK até o 500 = ${d.toFixed(4)}${role.anchorStep && role.anchorStep !== 500 ? ` · âncora preservada no passo ${role.anchorStep} (ΔEOK ${deltaEOK(role.anchor.hex, role.steps[String(role.anchorStep)].hex).toFixed(4)})` : ''}`);
    }
    console.log('');
  }
  console.log(`Checagem Stripe: ${stripeFails === 0 ? 'todos os pares passam' : `${stripeFails} par(es) FALHAM (reportado honestamente; L uniforme não garante a regra)`}.`);
}

// ---------------------------------------------------------------------------
// CLI (só quando executado diretamente; importar o módulo não roda nada)
// ---------------------------------------------------------------------------
import { pathToFileURL } from 'node:url';
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  if (args.includes('--selftest')) {
    selftest();
  } else if (args.includes('--validate')) {
    const i = args.indexOf('--validate');
    const path = args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : new URL('./palettes.json', import.meta.url).pathname;
    validate(path);
  } else {
    console.log('Uso: node contrast.mjs --selftest | --validate [palettes.json]');
  }
}
