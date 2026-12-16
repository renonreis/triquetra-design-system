# Guia de uso — escalas do Estudo C (palette-brand-ref)

**Status: proposta de design, não implementação.** Companion do `study.md` (racional completo) e do `palettes.json` (fonte de verdade machine-readable, `revision: 3`). Folha visual: `swatches.html` (abrir direto no navegador). Espelho visual no Paper: artboard **"Proposta · Escala DS — Estudo C"** (`aJ6`, página "02 · Marca final" do arquivo `01M9RRNBN4FCE98P03HJ8WM4ZE`) — proposta, não oficial.

**Nomes semânticos (revisão 3, maintainer):** primary, secondary, neutral, error, warning, success, informative, notice, highlight. Hex e matemática idênticos à revisão 2 (36/36 pares Stripe). Espelho no **DS Paper** (Foundations, proposta não oficial): [Color · Proposta Estudo C](https://app.paper.design/file/01M7R4TP595GEKCEE8SHQCTJMX/p-3-0/a4I8) e [Color · Proposta Estudo C — Acessibilidade](https://app.paper.design/file/01M7R4TP595GEKCEE8SHQCTJMX/p-3-0/a4WC), criados em 2026-12-16 pela thread Opus 5.5 com plano aprovado pelo maintainer (registro no `study.md` §13).

Todos os números abaixo vêm de `contrast.mjs --validate` (WCAG calculado no hex 8-bit final; texto escuro de referência = grafite `#1A1D21`).

## 0. Papéis e usos (verbatim do maintainer)

| Papel | Hue | Uso |
|---|---|---|
| **primary** | blue | Main CTA buttons, active toggles, Selected table rows, active nav pills, Brand links, focus rings |
| **secondary** | orange | Secondary actions, accent tags, Supporting callout cards, Secondary badges, chart accents |
| **neutral** | grey | Inactive states, drafts, archived items, standard borders/surfaces. |
| **error** | red | Failed states, system errors, destructive actions. |
| **warning** | yellow | Pending states, non-blocking alerts, required checks. |
| **success** | green | Completed actions, healthy states, approvals. |
| **informative** | blue | Neutral updates, links, primary interactive highlights. |
| **notice** | orange | Important announcements, maintenance advisories, notable changes. |
| **highlight** | purple | Featured content, active selections, upsells, focal callouts. |

`informative` repete a escala de `primary` (azul da marca); `notice` repete a de `secondary` (laranja da marca). A fronteira primary "Brand links" vs informative "links" é intencional na lista do maintainer — confirmar na implementação dos tokens semânticos.

## 1. Regras rápidas de on-color

| Banda | On-color | Por quê |
|---|---|---|
| 100–400 | grafite `#1A1D21` | passos claros: branco falha 4.5 em todos os papéis |
| 500 | grafite (exceto error e neutral) | banda branco-4.5 (L ≤ 0.568) e grafite-4.5 (L ≥ 0.612) não se intersectam; o 500 uniforme cai na banda escura |
| 600–900 | branco `#FFFFFF` | primeiro passo que passa branco-4.5 em todos os cromáticos |

Exceções documentadas:
- **error 500 (`#ED4042`):** nenhum texto passa (branco 3.88 / grafite 4.36). Usar só como **âncora/foco/borda** (≥3 vs branco). Fill com texto branco = 600+ (ações destrutivas); fill com grafite = 400-.
- **neutral 500 (`#797F88`):** lacuna (4.04 / 4.19). Papel = **borda forte / divisor / ícone** ("standard borders/surfaces"). Texto começa no 600.
- **warning:** mesma regra do sistema (grafite até 500, branco do 600). A identidade amarela vibrante vive no **300 (`#E0B600` exato) – 400**; o 500 (`#A28300`) é mostarda escura — adequado a "pending states / non-blocking alerts" como fill com grafite ou como badge 100+800.

## 2. Pares recomendados (todos verificados ≥4.5)

| Uso | Par | Exemplo (primary) |
|---|---|---|
| Fundo sutil + texto | 100 + 700/800/900 | `#EFF6FF` + `#004EAD` (7.16) |
| Fundo tintado + texto | 200 + 800/900 | `#C1DAFF` + `#003880` (10.28) |
| Fill primário + texto escuro | 500 + grafite | `#2C84FF` + `#1A1D21` (4.71) |
| Fill forte + texto branco | 600/700 + branco | `#0966D9` + `#FFFFFF` (5.37) |
| Borda / foco sobre branco | 500 (≥3) ou 600+ | `#2C84FF` (3.59) — focus rings do primary |
| Texto sobre branco | 700–900 | `#004EAD` (7.80) |

**Regra Stripe:** quaisquer dois passos a **≥5 de distância** formam par AA (36/36 verificados). A margem mais justa é **success 100↔600 = 4.56**: para texto pequeno crítico sobre success-100, prefira **success-700** (6.69) — o truque do próprio Stripe de "subir um nível o par".

## 3. Cuidados por papel

- **secondary / notice 500:** grafite passa por margem estreita (**4.54**). Para texto pequeno crítico sobre laranja, prefira **600 com branco** (5.51).
- **warning:** nunca texto branco sobre 100–500; nunca grafite sobre 600+. Pares de warning fora da regra dos 5 passos: conferir na matriz do `study.md` §7.
- **highlight:** único papel sem âncora na marca (H 300° derivado). **Aprovado pelo maintainer em 2026-12-16** (`#9A70DB`) na thread de execução do DS.
- **neutral:** as pontas são os cinzas exatos da marca (`#F0F2F5` / `#1A1D21`); os passos intermediários são aproximações uniformes (ΔEOK ≤ 0.04 dos cinzas do arquivo).
- **error:** estados destrutivos = fill 600 (`#C61D28`) + branco (5.82); o 500 exato fica para ícones/bordas de erro, nunca para texto sobre ele.

## 4. Modo escuro

Este estudo cobre o **modo claro**. As variações dark da marca (`#6EA8FF`, `#FD801A`, `#45C473`) são tokens de modo, não passos desta escala; os 400 propostos ficam a ΔEOK 0.024–0.035 delas. A paridade light/dark (regra do repo) é trabalho de implementação, fora do escopo do estudo.

## 5. Revalidação

```bash
node contrast.mjs --selftest    # matemática (19 checks)
node contrast.mjs --validate    # matriz completa + Stripe + uniformidade + âncoras
```

Ao mudar qualquer escada: revalidar **todos** os pares (L uniforme não garante a regra por construção, Y≈L³) e em especial a margem do success 100↔600. Ao mudar um hex de âncora: atualizar a rastreabilidade no `study.md` §3 (nó do Paper de origem).

## 6. Caminho de adoção (se a proposta for aprovada)

Fora do escopo deste estudo: spec em `docs/specs/` + changeset + PR de tokens em `packages/react/tokens/` (com `contrast.test.ts` cobrindo os novos pares fg/bg), seguindo o fluxo Zero Dawn do repo. Os nomes semânticos da revisão 3 (§0) são os nomes candidatos dos tokens de papel; os nomes de hue (blue/orange/grey/…) ficam como escala primitiva. O artboard `aJ6` no Paper é espelho visual da proposta — **não** é fonte de verdade e não altera a paleta oficial do arquivo de marca.
