# Estudo C — palette-brand-ref
## Nova escala de 9 passos ancorada na própria marca Triquetra

**Status: proposta de design, NÃO implementação.** Nenhum token, componente ou arquivo existente do repo foi alterado; nenhum build ou install foi executado; o arquivo Paper foi acessado **somente leitura** na extração da marca (a escrita posterior foi um artboard novo de proposta, autorizado pelo maintainer — §13). Este estudo é independente: não leu nem referencia os Estudos A e B.

- **Data:** 2026-12-16
- **Revisão 3 (2026-12-16):** rename semântico pedido pelo maintainer — **primary, secondary, neutral, error, warning, success, informative, notice, highlight** — com usos por papel (§14). Hex, escada, gates e âncoras **idênticos à revisão 2**; só nomes e metadados de uso mudaram.
- **Revisão 2 (2026-12-16):** a pedido do maintainer (*"ajuste os pares reprovados"*), a escada-mestra foi esticada de 0.965/0.285 para **0.97/0.27** e o warning passou para a escada-mestra com a âncora exata no **300**. Resultado: **36/36 pares Stripe passam** (§8). A revisão 1 (500 do warning claro, 5 pares reprovados) está documentada como alternativa rejeitada.
- **Referência única de marca:** arquivo Paper `01M9RRNBN4FCE98P03HJ8WM4ZE` — *Triquetra · Marca* (`contentHash.tokens: 811c9dc5`)
- **Entregáveis:** `study.md` (este), `palettes.json`, `contrast.mjs`, `swatches.html`, `usage.md` — todos em `docs/studies/palette-brand-ref/`

---

## 1. Resumo das decisões

1. **Primary = Azul, tecnologia (`#2C84FF`)** e **Secondary = Laranja, design (`#D26600`)**: o próprio arquivo rotula essas cores como `blue.500` e `orange.500` na seção "Cores da paleta do DS". São as âncoras exatas dos 500.
2. **Neutral = rampa de grafite do arquivo**, com pontas exatas: 100 = `#F0F2F5` (fundo sutil) e 900 = `#1A1D21` (`grey.900`, a cor da versão principal do logo).
3. **Success = `#00A453`** (arco verde do logo três-cores), **Error = `#ED4042`** e **Warning = `#E0B600`** (o exemplo "Evite · Outras cores" diz "mesmo por outras **da paleta**": o arquivo trata esses hex como membros da paleta).
4. **Informative e Notice repetem as escalas de Primary e Secondary** (informative = azul da marca; notice = laranja da marca). Harmonia por identidade, não por aproximação.
5. **Highlight não tem âncora no arquivo** — único papel derivado: H = 300° (entre o azul 258° e o vermelho 25°), C = 0.16, 500 resolvido pelo gate.
6. **Descoberta que governou o método:** as quatro âncoras cromáticas da marca compartilham **L ≈ 0.629** (0.6287–0.6296) e as variações dark compartilham **L ≈ 0.73** (0.7292–0.7307). A marca já foi desenhada sobre uma escada perceptual uniforme. Este estudo adota uma **escada-mestra de L** (**0.97 → 0.27, Δ 0.0875**) para **todos os papéis cromáticos, inclusive warning** — a regra Stripe de "toda hue na mesma curva de lightness" — com o 500 snapado no hex exato da marca (desvio de L +0.009).
7. **Nenhum 500 uniforme com pontas acessíveis cai na banda branco-4.5** (L ≤ 0.568): o sistema escolhe **texto grafite no 500** para os hues cromáticos; **texto branco assume a partir do 600**. Exceções documentadas: Error (cor exata não passa em nenhum gate de texto → âncora/foco) e Neutral (500 na lacuna → borda/divisor).
8. **Warning (revisão 2):** a cor exata `#E0B600` (L 0.7907) não pode ser o centro de uma escada uniforme com pontas acessíveis (exigiria L100 > 1). Na escada-mestra, ela é preservada **exata no 300** (snap, desvio −0.0043) e o 500 é `#A28300` (L 0.62, mostarda escura, texto grafite 4.66 ✓; branco assume no 600, 5.22 ✓). **Os 4 pares Stripe do warning passam (4.79–5.81).** Trade-off assumido: o 500 deixou de ser "claro"; a identidade amarela vive no 300–400. A alternativa da revisão 1 (500 claro L 0.71, âncora no 400, escada própria comprimida) reprovava os 4 pares e foi descartada a pedido do maintainer.

## 2. Fontes obrigatórias — regras operativas extraídas

### 2.1 Matt Strom — *Generating color palettes* (mattstromawn.com/writing/generating-color-palettes/)
- Espaço perceptual com **gamut seguro por construção** (ele usa OKHsl; este estudo usa OKLCH + clamp explícito de croma, como pedido).
- **Passos numéricos** com extremos quase-branco/quase-preto e meio vívido; âncora no meio (500).
- **Contraste embutido na lightness:** pares a ≥500 de distância (escala 0–1000) garantem AA 4.5 via modelo exponencial `r(x) = e^{3.04x}` — o expoente é inflado de 3.009 para 3.04 **como buffer contra arredondamento 8-bit**. → Usado aqui: gate do highlight resolvido com margem 4.6 (>4.5).
- **Hue drift** de ~5° ao longo da escala (Bezold–Brücke); neutrals com hue constante. → Este estudo mantém **H fixo** (regra do designparser + pedido do método); o drift fica como questão em aberto.
- **Croma em parábola** com pico no meio: `S(n) = −4n² + 4n`; neutrals com pico ~20% do máximo. → Adaptado: sino `1 − ((n−500)/400)²` sobre uma base linear C100→C900; neutral com pico 0.016 (~8% do croma típico).
- Luminância de fundo Y = 0.18 como "meio cinza" que passa AA contra branco e preto.

### 2.2 Stripe — *Designing accessible color systems* (stripe.com/blog/accessible-color-systems)
- Modelo perceptualmente uniforme (eles: CIELAB; aqui: OKLCH); **HSL rejeitado** (amarelo parece mais claro que azul no mesmo L matemático).
- **Toda hue segue a mesma curva de lightness perceptual** → mesmo contraste no mesmo nível, peso visual consistente. → Escada-mestra de L (§4), compartilhada por todos os cromáticos na revisão 2.
- **≥5 níveis de distância ⇒ texto pequeno AA (4.5)**; ≥4 níveis ⇒ ícones/texto grande (3.0). → Checagem obrigatória dos pares 100↔600, 200↔700, 300↔800, 400↔900 (§8): **36/36 passam** após o ajuste pedido.
- Contraste deve passar **sobre branco E sobre o tom mais claro de qualquer hue** (fundos tintados são comuns). → Badge `text` exige ≥4.5 sobre branco **e** sobre o 100 do papel.
- **"Amarelo escuro vibrante não existe"** — a região útil do gamut é estreita; clipping silencioso mente sobre os parâmetros. → Clamp explícito de croma por passo, com nota quando atua; o 500 do warning é mostarda escura, não um amarelo vibrante.
- Truque do badge: quando o par mais claro não distingue, **sobe um nível o par inteiro** (bg e texto). → Na revisão 1 era a mitigação do success 100↔600; na revisão 2 o par passa (4.56) e o truque fica como orientação geral para pares fora da regra.
- "Acessível não significa vibrante": vibrância é tratada à parte (croma em sino).

### 2.3 designparser.de — *Color Scale* (designparser.de/rules/color-scale)
- **9 passos, 100–900**; **500 = cor base**; ordem: 500 → pontas (900 texto, 100 fundo) → preencher o meio com **passos uniformes percebidos**.
- **OKLCH, não HSL**; hue constante por escala; **ajustes finos de hue/croma nas pontas a olho são convenção aceita** (documentar).
- Papéis: **100–300 fundos · 400–600 botões/badges (500 base) · 700–900 texto/ênfase**.
- **"Count less, check more": validar todo passo por contraste WCAG, não pelo número.** → Matriz completa (§7) + badges por passo.

## 3. Rastreabilidade da marca no Paper (somente leitura na extração)

**Protocolo:** o guia pedido `get_guide({ topic: 'working-on-artboards', fileId })` foi tentado primeiro: o schema do servidor não aceita `fileId` e o tópico `working-on-artboards` **não existe** (erro listou os tópicos disponíveis). Carreguei então `get_guide({ topic: 'paper-mcp-instructions' })`, o guia geral obrigatório. Em seguida: `get_basic_info` (páginas Pa1 e Pa2), `get_tokens` (**vazio** — o arquivo não tem tokens; a marca vive em fills reais), `get_jsx` dos artboards `a47` e `aCJ`, e `get_computed_styles` em lote nos nós de cor. **Nenhuma ferramenta de escrita foi chamada na extração.**

Estrutura: página Pa1 (exploração) com `a1` "1 · Traço", `a47` "2 · Encaixe (escolhida)", `a48` "3 · Peças"; página Pa2 "02 · Marca final" com `aCJ` "Marca · Regras", `aGU` "Imagem social", `aGV` "Marca · Em uso". A paleta oficial está em `aCJ`, seção "Cores da paleta do DS" (`aFG`): *"A versão principal usa uma cor só: grafite no claro, branco no escuro. As três cores ficam para peças grandes e para o favicon."*

| Hex | OKLCH (L, C, H) | Nó(s) | Papel na marca |
|---|---|---|---|
| `#2C84FF` | 0.6292, 0.2008, 258.08° | `aFN` (swatch), `aD5`/`a5S` (path do logo) | **Azul, tecnologia — "No claro: blue.500"** → âncora Primary e Informative (500 exato) |
| `#6EA8FF` | 0.7292, 0.1411, 258.28° | `aFO`, `aDD` (path) | "No escuro: blue.400" → referência do 400 |
| `#CAE0FF` | 0.9003, 0.0488, 256.95° | `aE7` | fundo do diagrama "Área livre" (tint azul claro) → referência do 200 |
| `#0B66D6` | 0.5307, 0.1889, 257.86° | `aGP` | fundo do contra-exemplo "Pouco contraste" → referência do 600 |
| `#D26600` | 0.6287, 0.1620, 51.87° | `aFZ`, `aD5` (path) | **Laranja, design — "No claro: orange.500"** → âncora Secondary e Notice (500 exato) |
| `#FD801A` | 0.7297, 0.1809, 51.81° | `aG0`, `aDD` (path) | "No escuro: orange.400" → referência do 400 |
| `#1A1D21` | 0.2293, 0.0090, 255.60° | `aFT`, `a4J`, paths do logo uma-cor | **Grafite, produto — "No claro: grey.900"**; cor principal do logo; texto escuro de referência de todo o estudo |
| `#FFFFFF` | 1, 0, — | `aFU`, logo no escuro | "No escuro: grey.0" |
| `#00A453` | 0.6294, 0.1658, 151.95° | `a5S` (path), `aGJ` (path) | arco verde do logo três-cores (claro) → âncora Success (500 exato) |
| `#45C473` | 0.7307, 0.1616, 151.94° | `a4K`/`a62` (path) | arco verde no escuro → referência do 400 |
| `#E0B600` | 0.7907, 0.1617, 92.01° | `aGJ` (path) | amarelo em "Evite · Outras cores" — *"mesmo por outras da paleta"* → âncora Warning (**300 exato**, revisão 2) |
| `#ED4042` | 0.6296, 0.2095, 25.04° | `aGJ` (path) | vermelho, mesma fonte → âncora Error (500 exato, âncora/foco) |
| `#32363C` | 0.3314, 0.0119, 258.37° | `a61` | superfície escura (fundo do logo pequeno no dark) ≈ neutral 800 |
| `#4E535B` | 0.4407, 0.0146, 259.82° | `aCM`, `aFJ` etc. | texto muted ≈ entre neutral 600/700 |
| `#666C76` | 0.5296, 0.0173, 260.71° | `a5B` (span "Design System") | texto secundário ≈ neutral 600 |
| `#C5CBD4` | 0.8401, 0.0142, 258.35° | `aFU` (borda), `aDD` ("DS") | borda / texto sobre escuro ≈ entre neutral 200/300 |
| `#DEE1E7` | 0.9092, 0.0088, 264.52° | `a56` (borda), `aA9` | borda / barra de abas ≈ neutral 200 |
| `#F0F2F5` | 0.9605, 0.0046, 258.32° | `a4E`, `aCQ` | fundo sutil claro → **neutral 100 exato** |

OKLCH calculado por `contrast.mjs` a partir dos hex lidos (get_jsx + get_computed_styles confirmam os mesmos valores). O logo **não foi redesenhado**; nenhuma cor oficial foi escrita no Paper.

**Proximidades notáveis (ΔEOK, euclidiano em OKLab):**
- Informative 600 proposto `#0966D9` ↔ `#0B66D6` do arquivo: **0.0046** — o fundo do contra-exemplo "Pouco contraste" é praticamente o nosso 600. A matriz confirma o motivo do contra-exemplo: grafite sobre ele = 3.15 (<4.5); branco = 5.37 ✓.
- Informative 200 `#C1DAFF` ↔ tint `#CAE0FF`: 0.0205.
- 400 propostos ↔ variações dark do arquivo: primary 0.0242, secondary 0.0346, success 0.0235 (próximos, não exatos; snap quebraria a uniformidade — questão em aberto).
- Cinzas do arquivo ↔ neutral proposto: `#32363C`→800 (0.0118), `#4E535B`→700 (0.0294), `#666C76`→600 (0.0254), `#C5CBD4`→200 (0.0290), `#DEE1E7`→200 (0.0403).

## 4. Método (OKLCH, não HSL)

1. **Âncora → OKLCH.** Cada cor-alvo da marca foi convertida (matrizes de Ottosson implementadas à mão em `contrast.mjs`, validadas contra vetores publicados no `--selftest`).
2. **H fixo por papel** (regra designparser). C do 500 = croma da marca, clampado ao gamut sRGB por busca binária (`clampChroma`).
3. **Gates do 500** (resolvidos por busca binária em L, `solveL`, com contraste avaliado **no hex 8-bit final**):
   - fill-texto-branco: contraste(branco, 500) ≥ 4.5 ⇒ L ≤ **0.5676** (cinza `#767676`);
   - fill-texto-escuro: contraste(grafite `#1A1D21`, 500) ≥ 4.5 ⇒ L ≥ **0.6117** (cinza `#848484`);
   - âncora/foco/borda: contraste(branco, 500) ≥ 3 ⇒ L ≤ **0.6682**.
   - **As bandas branco-4.5 e escuro-4.5 não se intersectam** (lacuna 0.568–0.612). Com pontas acessíveis (100 ≥ ~0.90, 900 ≤ ~0.55), o meio uniforme cai em ~0.60–0.66: **o sistema escolhe on-color grafite no 500** para todos os hues cromáticos; branco assume no 600+. Justificativa por hue na §5.
4. **Pontas pelos papéis:** 900 = texto sobre claro (≥4.5, ideal ≥7 vs branco/100); 100 = fundo sutil que mantém o texto do papel (grafite) ≥4.5 sobre ele. Todos os 900 propostos: 14.66–16.91 vs branco (≥7 ✓). Todos os 100: grafite ≥15 ✓.
5. **Escada-mestra de L** (todos os cromáticos, inclusive warning — revisão 2): 100 = **0.97** → 900 = **0.27**, Δ = **0.0875**, 500 = 0.62. O 500 de cada papel da marca é **snapado no hex exato** (L real ≈ 0.629; desvio +0.009 documentado); a âncora do warning é snapada no **300** (L 0.795 da escada vs 0.7907 real; desvio −0.0043). Neutral: pontas exatas do arquivo (0.9605 → 0.2293, Δ 0.0914), já conforme. **Histórico:** a revisão 1 usava 0.965/0.285 (Δ 0.085) e reprovava success 100↔600 (4.35); o warning tinha escada própria 0.97/0.45 e reprovava os 4 pares. O esticão de +0.0025 no Δ por passo aprovou todos os 36 pares sem tocar em hue, croma ou âncoras.
6. **Croma em sino** com pico no 500: `C(n) = Cend(n) + (Cpico − Cend(n)) · (1 − ((n−500)/400)²)`, com `Cend` interpolando linearmente C100→C900. Pico = croma da âncora nos papéis da marca (warning: pico nominal 0.145, clampado a 0.127 no 500 pelo gamut em L 0.62/H 92°). Clamp de croma ao gamut em cada passo (nota no JSON quando atua).
7. **Validação por contraste, não pelo número** (designparser): matriz branco-no-passo, grafite-no-passo, passo-sobre-100, passo-sobre-branco + badges W/D/T/B por passo (§7).
8. **Checagem Stripe extra:** pares a 5 passos ≥4.5, pass/fail honesto (§8) — **36/36 na revisão 2, mantido na revisão 3**.

## 5. Decisão do 500 por papel (gate + L resolvido)

| Papel | Âncora (hex, nó Paper) | Gate do 500 | L resolvido | On-color do 500 |
|---|---|---|---|---|
| Primary | `#2C84FF` (aFN) | fill-texto-escuro (grafite #1A1D21, ≥4.5) | 0.6292 | grafite #1A1D21 |
| Secondary | `#D26600` (aFZ) | fill-texto-escuro (grafite, ≥4.5) | 0.6287 | grafite #1A1D21 (margem 0.04) ou branco a partir do 600 |
| Neutral (grey) | `#1A1D21` (aFT) | nenhum gate de texto passa no meio da escada (branco 4.04 / grafite 4.19) | 0.5949 | — (sem texto sobre 500) |
| Success (green) | `#00A453` (a5S) | fill-texto-escuro (grafite, ≥4.5) | 0.6294 | grafite #1A1D21 |
| Error (red) | `#ED4042` (aGJ) | âncora/foco/borda (≥3 vs branco) — nenhum gate de texto passa na cor exata | 0.6296 | nenhum sobre o 500; branco no 600+, grafite no 400- |
| Informative (blue) | `#2C84FF` (aFN) | fill-texto-escuro (grafite #1A1D21, ≥4.5) | 0.6292 | grafite #1A1D21 |
| Warning (yellow) | `#E0B600` (aGJ) | fill-texto-escuro (grafite, ≥4.5) | 0.62 | grafite #1A1D21 no 100–500; branco no 600+ |
| Notice (orange) | `#D26600` (aFZ) | fill-texto-escuro (grafite, ≥4.5) | 0.6287 | grafite #1A1D21 (margem 0.04) ou branco a partir do 600 |
| Highlight (purple) | — (sem âncora) | fill-texto-escuro (grafite, ≥4.5) | 0.6327 | grafite #1A1D21 |


**Por quê por papel:**
- **Primary / Informative (H 258.08°, C 0.2008):** a cor exata `#2C84FF` já passa no gate de texto escuro (4.71) → melhor 500 = L0 = 0.6292, hex preservado. Branco-4.5 falha (3.59): **fill com texto branco mora no 600** (`#0966D9`, 5.37). 500 também é âncora/foco/borda (3.59 ≥ 3) — cobre os focus rings do uso primary. Hue e croma intocados: são a identidade "tecnologia".
- **Secondary / Notice (H 51.87°, C 0.1620):** `#D26600` passa no gate escuro por margem estreita (**4.54**, calculado no hex final) → 500 = âncora exata. Branco-4.5 falha (3.72) → branco no 600+ (5.51). **Risco documentado:** margem 0.04; para texto pequeno crítico sobre laranja, preferir 600 com branco.
- **Neutral (H 258.3°, pico C 0.016):** hue = média dos cinzas do arquivo (255.6–264.5°), levemente frio — o grafite da marca é azulado, não neutro puro. 500 = meio da escada (L 0.5944, `#797F88`): cai na lacuna (branco 4.04 / grafite 4.19) → **papel = borda forte/divisor/ícone** (≥3 ✓), casa com "standard borders/surfaces"; texto começa no 600 (5.88). Pontas são os cinzas exatos da marca.
- **Success (H 151.95°, C 0.1658):** `#00A453` passa no gate escuro (5.18) → 500 exato. Branco no 600+ (4.92). Foco ✓ (3.26). O par Stripe 100↔600, reprovado na revisão 1 (4.35), passa com o esticão da escada (**4.56** — a margem mais justa do sistema; monitorar em mudanças futuras).
- **Error (H 25.04°, C 0.2095):** `#ED4042` **falha nos dois gates de texto** (branco 3.88, grafite 4.36) — o vermelho exato cai na lacuna. Conforme o método: **preservado no 500 como âncora/foco** (3.88 ≥ 3); fill com texto branco desce ao 600 (5.82) — ações destrutivas; fill com texto grafite sobe ao 400 (6.00).
- **Warning (H 92.01°, C 0.1617) — revisão 2:** a cor exata passa no gate escuro (8.75), mas **nenhuma escada uniforme com 100 ≤ 0.97 e 900-texto (L ≤ 0.55) pode centrar em L0 = 0.7907** (exigiria L100 > 1). Para aprovar os 4 pares Stripe (pedido do maintainer), o warning usa a escada-mestra: **a cor exata é preservada no 300** (snap, desvio −0.0043) e o 500 = `#A28300` (L 0.62, mostarda escura, **grafite 4.66 ✓**); branco assume no 600 (5.22 ✓), como nos outros hues. 900 = `#302500` (15.10 vs branco, ≥7 ✓). On-color: grafite no 100–500, branco no 600+.
- **Highlight (H 300°, C 0.16):** sem referência no Paper. H escolhido no arco entre o azul da marca (258°) e o vermelho (25°): roxo frio que harmoniza sem competir com o primary. Na escada-mestra, L 0.62 falha o gate escuro (4.37) → **L resolvido por busca binária com margem 4.6** (buffer anti-arredondamento, ideia do e^{3.04} de Matt Strom): L 0.6336, `#9A70DB`, grafite 4.60 ✓. Desvio +0.0136 da escada documentado.

## 6. As 9 escalas (OKLCH + hex)

Papéis: **W** fill c/ texto branco ≥4.5 · **D** fill c/ texto grafite ≥4.5 · **T** texto ≥4.5 s/ branco E s/ 100 · **B** borda/foco ≥3 s/ branco. Valores OKLCH recalculados do hex final (autoconsistentes).

### Primary (`primary`)

H = 258.08° · escada L: 0.97 → 0.27 · croma: C100 0.035, pico 0.2008, C900 0.09

**Uso (maintainer):** Main CTA buttons, active toggles, Selected table rows, active nav pills, Brand links, focus rings

| Passo | Hex | L | C | H | Papéis | Nota |
|---|---|---|---|---|---|---|
| 100 | `#EFF6FF` | 0.9705 | 0.0142 | 254.6° | D | croma clampado 0.0350→0.0143 |
| 200 | `#C1DAFF` | 0.8820 | 0.0579 | 258.1° | D | croma clampado 0.1114→0.0577 |
| 300 | `#92BEFF` | 0.7947 | 0.1043 | 258.0° | D | croma clampado 0.1628→0.1042 |
| 400 | `#61A1FF` | 0.7084 | 0.1533 | 257.9° | D | croma clampado 0.1917→0.1538 |
| 500 | `#2C84FF` | 0.6292 | 0.2008 | 258.1° | D B | hex exato da marca (blue.500) |
| 600 | `#0966D9` | 0.5328 | 0.1929 | 258.1° | W T B |  |
| 700 | `#004EAD` | 0.4451 | 0.1659 | 258.2° | W T B | croma clampado 0.1697→0.1656 |
| 800 | `#003880` | 0.3575 | 0.1329 | 258.1° | W T B | croma clampado 0.1346→0.1333 |
| 900 | `#052451` | 0.2691 | 0.0901 | 258.4° | W T B |  |

### Secondary (`secondary`)

H = 51.87° · escada L: 0.97 → 0.27 · croma: C100 0.04, pico 0.162, C900 0.08

**Uso (maintainer):** Secondary actions, accent tags, Supporting callout cards, Secondary badges, chart accents

| Passo | Hex | L | C | H | Papéis | Nota |
|---|---|---|---|---|---|---|
| 100 | `#FFF2EB` | 0.9694 | 0.0169 | 50.4° | D | croma clampado 0.0400→0.0168 |
| 200 | `#FFCCAE` | 0.8825 | 0.0706 | 52.0° | D | croma clampado 0.0962→0.0705 |
| 300 | `#FFA268` | 0.7944 | 0.1330 | 51.7° | D | croma clampado 0.1340→0.1327 |
| 400 | `#EA8137` | 0.7074 | 0.1546 | 52.1° | D |  |
| 500 | `#D26600` | 0.6287 | 0.1620 | 51.9° | D B | hex exato da marca (orange.500) |
| 600 | `#A85000` | 0.5321 | 0.1373 | 51.7° | W T B | croma clampado 0.1559→0.1373 |
| 700 | `#833D00` | 0.4438 | 0.1144 | 51.8° | W T B | croma clampado 0.1390→0.1148 |
| 800 | `#612B00` | 0.3577 | 0.0927 | 51.4° | W T B | croma clampado 0.1131→0.0924 |
| 900 | `#401A00` | 0.2697 | 0.0700 | 51.3° | W T B | croma clampado 0.0800→0.0701 |

### Neutral (grey) (`neutral`)

H = 258.30° · escada L: 0.9605 → 0.2293 · croma: C100 0.0046, pico 0.016, C900 0.009

**Uso (maintainer):** Inactive states, drafts, archived items, standard borders/surfaces.

| Passo | Hex | L | C | H | Papéis | Nota |
|---|---|---|---|---|---|---|
| 100 | `#F0F2F5` | 0.9605 | 0.0046 | 258.3° | D | hex exato do arquivo (fundo sutil, nó a4E) |
| 200 | `#D0D4DB` | 0.8689 | 0.0106 | 261.8° | D |  |
| 300 | `#B1B7BF` | 0.7771 | 0.0132 | 255.5° | D |  |
| 400 | `#949BA4` | 0.6867 | 0.0155 | 254.6° | D |  |
| 500 | `#797F88` | 0.5944 | 0.0155 | 258.4° | B |  |
| 600 | `#5F656D` | 0.5043 | 0.0147 | 255.6° | W T B |  |
| 700 | `#464B53` | 0.4112 | 0.0149 | 259.8° | W T B |  |
| 800 | `#2F3339` | 0.3196 | 0.0121 | 258.4° | W T B |  |
| 900 | `#1A1D21` | 0.2293 | 0.0090 | 255.6° | W T B | hex exato do arquivo (grey.900, nó aFT) |

### Success (green) (`success`)

H = 151.95° · escada L: 0.97 → 0.27 · croma: C100 0.04, pico 0.1658, C900 0.08

**Uso (maintainer):** Completed actions, healthy states, approvals.

| Passo | Hex | L | C | H | Papéis | Nota |
|---|---|---|---|---|---|---|
| 100 | `#E2FDE8` | 0.9688 | 0.0395 | 152.2° | D |  |
| 200 | `#A7EBB9` | 0.8815 | 0.0970 | 152.3° | D |  |
| 300 | `#72D590` | 0.7948 | 0.1361 | 152.0° | D |  |
| 400 | `#3FBC6D` | 0.7074 | 0.1588 | 151.9° | D |  |
| 500 | `#00A453` | 0.6294 | 0.1658 | 151.9° | D B | hex exato do logo (verde, claro) |
| 600 | `#008241` | 0.5313 | 0.1394 | 152.1° | W T B | croma clampado 0.1595→0.1403 |
| 700 | `#006531` | 0.4439 | 0.1165 | 152.1° | W T B | croma clampado 0.1419→0.1173 |
| 800 | `#004A22` | 0.3583 | 0.0943 | 152.0° | W T B | croma clampado 0.1147→0.0944 |
| 900 | `#003014` | 0.2708 | 0.0711 | 152.1° | W T B | croma clampado 0.0800→0.0715 |

### Error (red) (`error`)

H = 25.04° · escada L: 0.97 → 0.27 · croma: C100 0.04, pico 0.2095, C900 0.09

**Uso (maintainer):** Failed states, system errors, destructive actions.

| Passo | Hex | L | C | H | Papéis | Nota |
|---|---|---|---|---|---|---|
| 100 | `#FFF2F0` | 0.9708 | 0.0143 | 28.0° | D | croma clampado 0.0400→0.0147 |
| 200 | `#FFC9C4` | 0.8821 | 0.0622 | 24.5° | D | croma clampado 0.1177→0.0620 |
| 300 | `#FF9D96` | 0.7943 | 0.1183 | 24.5° | D | croma clampado 0.1702→0.1178 |
| 400 | `#FF6963` | 0.7077 | 0.1844 | 25.2° | D | croma clampado 0.2001→0.1846 |
| 500 | `#ED4042` | 0.6296 | 0.2095 | 25.0° | B | hex exato da paleta (vermelho) |
| 600 | `#C61D28` | 0.5316 | 0.2004 | 25.1° | W T B |  |
| 700 | `#9F0719` | 0.4452 | 0.1768 | 25.0° | W T B |  |
| 800 | `#740811` | 0.3568 | 0.1381 | 25.2° | W T B |  |
| 900 | `#490D0E` | 0.2698 | 0.0898 | 24.8° | W T B |  |

### Informative (blue) (`informative`)

H = 258.08° · escada L: 0.97 → 0.27 · croma: C100 0.035, pico 0.2008, C900 0.09

**Uso (maintainer):** Neutral updates, links, primary interactive highlights.

| Passo | Hex | L | C | H | Papéis | Nota |
|---|---|---|---|---|---|---|
| 100 | `#EFF6FF` | 0.9705 | 0.0142 | 254.6° | D | croma clampado 0.0350→0.0143 |
| 200 | `#C1DAFF` | 0.8820 | 0.0579 | 258.1° | D | croma clampado 0.1114→0.0577 |
| 300 | `#92BEFF` | 0.7947 | 0.1043 | 258.0° | D | croma clampado 0.1628→0.1042 |
| 400 | `#61A1FF` | 0.7084 | 0.1533 | 257.9° | D | croma clampado 0.1917→0.1538 |
| 500 | `#2C84FF` | 0.6292 | 0.2008 | 258.1° | D B | hex exato da marca (blue.500) |
| 600 | `#0966D9` | 0.5328 | 0.1929 | 258.1° | W T B |  |
| 700 | `#004EAD` | 0.4451 | 0.1659 | 258.2° | W T B | croma clampado 0.1697→0.1656 |
| 800 | `#003880` | 0.3575 | 0.1329 | 258.1° | W T B | croma clampado 0.1346→0.1333 |
| 900 | `#052451` | 0.2691 | 0.0901 | 258.4° | W T B |  |

### Warning (yellow) (`warning`)

H = 92.01° · escada L: 0.97 → 0.27 · croma: C100 0.045, pico 0.145, C900 0.07

**Uso (maintainer):** Pending states, non-blocking alerts, required checks.

| Passo | Hex | L | C | H | Papéis | Nota |
|---|---|---|---|---|---|---|
| 100 | `#FFF5D6` | 0.9700 | 0.0418 | 92.2° | D | croma clampado 0.0450→0.0415 |
| 200 | `#EED793` | 0.8827 | 0.0900 | 91.5° | D |  |
| 300 | `#E0B600` | 0.7907 | 0.1617 | 92.0° | D | hex exato da marca preservado no 300 (L 0.7907 vs escada 0.795; desvio −0.0043) |
| 400 | `#C09D19` | 0.7079 | 0.1393 | 92.0° | D |  |
| 500 | `#A28300` | 0.6213 | 0.1271 | 92.0° | D B | croma clampado 0.1450→0.1269 |
| 600 | `#836A00` | 0.5333 | 0.1091 | 92.5° | W T B | croma clampado 0.1397→0.1090 |
| 700 | `#665200` | 0.4461 | 0.0913 | 92.5° | W T B | croma clampado 0.1247→0.0912 |
| 800 | `#4A3B00` | 0.3581 | 0.0733 | 92.8° | W T B | croma clampado 0.1011→0.0734 |
| 900 | `#302500` | 0.2695 | 0.0551 | 91.9° | W T B | croma clampado 0.0700→0.0556 |

### Notice (orange) (`notice`)

H = 51.87° · escada L: 0.97 → 0.27 · croma: C100 0.04, pico 0.162, C900 0.08

**Uso (maintainer):** Important announcements, maintenance advisories, notable changes.

| Passo | Hex | L | C | H | Papéis | Nota |
|---|---|---|---|---|---|---|
| 100 | `#FFF2EB` | 0.9694 | 0.0169 | 50.4° | D | croma clampado 0.0400→0.0168 |
| 200 | `#FFCCAE` | 0.8825 | 0.0706 | 52.0° | D | croma clampado 0.0962→0.0705 |
| 300 | `#FFA268` | 0.7944 | 0.1330 | 51.7° | D | croma clampado 0.1340→0.1327 |
| 400 | `#EA8137` | 0.7074 | 0.1546 | 52.1° | D |  |
| 500 | `#D26600` | 0.6287 | 0.1620 | 51.9° | D B | hex exato da marca (orange.500) |
| 600 | `#A85000` | 0.5321 | 0.1373 | 51.7° | W T B | croma clampado 0.1559→0.1373 |
| 700 | `#833D00` | 0.4438 | 0.1144 | 51.8° | W T B | croma clampado 0.1390→0.1148 |
| 800 | `#612B00` | 0.3577 | 0.0927 | 51.4° | W T B | croma clampado 0.1131→0.0924 |
| 900 | `#401A00` | 0.2697 | 0.0700 | 51.3° | W T B | croma clampado 0.0800→0.0701 |

### Highlight (purple) (`highlight`)

H = 300.00° · escada L: 0.97 → 0.27 · croma: C100 0.03, pico 0.16, C900 0.09

**Uso (maintainer):** Featured content, active selections, upsells, focal callouts.

| Passo | Hex | L | C | H | Papéis | Nota |
|---|---|---|---|---|---|---|
| 100 | `#F7F3FF` | 0.9707 | 0.0164 | 301.2° | D | croma clampado 0.0300→0.0166 |
| 200 | `#DFCFFF` | 0.8829 | 0.0674 | 300.3° | D | croma clampado 0.0911→0.0674 |
| 300 | `#C8AAFF` | 0.7952 | 0.1217 | 299.9° | D | croma clampado 0.1313→0.1220 |
| 400 | `#B088F1` | 0.7071 | 0.1532 | 300.1° | D |  |
| 500 | `#9A70DB` | 0.6336 | 0.1591 | 300.0° | D B | 500 resolvido pelo gate grafite-4.5 com margem 4.6 (L 0.6327, desvio +0.0127 da escada) |
| 600 | `#7B52B7` | 0.5312 | 0.1548 | 299.9° | W T B |  |
| 700 | `#613D94` | 0.4459 | 0.1383 | 299.9° | W T B |  |
| 800 | `#47296F` | 0.3568 | 0.1170 | 300.3° | W T B |  |
| 900 | `#2E194B` | 0.2710 | 0.0893 | 299.8° | W T B |  |


## 7. Matriz de contraste completa (saída real de `contrast.mjs --validate`)

```text
Validação de /Users/renon/.t3/worktrees/triquetra-design-system/t3-d88b1f7a-da9bef1293ff6e56/docs/studies/palette-brand-ref/palettes.json
Texto escuro de referência: #1A1D21 (grafite da marca) · branco: #FFFFFF
Papéis: [W] fill c/ texto branco ≥4.5 · [D] fill c/ texto grafite ≥4.5 · [T] texto ≥4.5 s/ branco E s/ 100 · [B] borda/foco ≥3 s/ branco

=== Primary (primary) ===
passo  hex      L       C       H      branco-no  grafite-no  s/100   s/branco  papéis
100    #EFF6FF  0.9705  0.0142   254.6       1.09       15.54    1.00      1.09   -D--
200    #C1DAFF  0.8820  0.0579   258.1       1.42       11.87    1.31      1.42   -D--
300    #92BEFF  0.7947  0.1043   258.0       1.90        8.88    1.75      1.90   -D--
400    #61A1FF  0.7084  0.1533   257.9       2.61        6.48    2.40      2.61   -D--
500    #2C84FF  0.6292  0.2008   258.1       3.59        4.71    3.30      3.59   -D-B
600    #0966D9  0.5328  0.1929   258.1       5.37        3.15    4.93      5.37   W-TB
700    #004EAD  0.4451  0.1659   258.2       7.80        2.17    7.16      7.80   W-TB
800    #003880  0.3575  0.1329   258.1      11.19        1.51   10.28     11.19   W-TB
900    #052451  0.2691  0.0901   258.4      15.24        1.11   14.01     15.24   W-TB
Stripe 5 passos (≥4.5): 100↔600: 4.93 PASS · 200↔700: 5.47 PASS · 300↔800: 5.88 PASS · 400↔900: 5.84 PASS
Uniformidade de L: desvio máx 0.0094 (passo 500) · snaps: 500
Âncora #2C84FF: ΔEOK até o 500 = 0.0000

=== Secondary (secondary) ===
passo  hex      L       C       H      branco-no  grafite-no  s/100   s/branco  papéis
100    #FFF2EB  0.9694  0.0169    50.4       1.10       15.43    1.00      1.10   -D--
200    #FFCCAE  0.8825  0.0706    52.0       1.45       11.68    1.32      1.45   -D--
300    #FFA268  0.7944  0.1330    51.7       1.98        8.55    1.80      1.98   -D--
400    #EA8137  0.7074  0.1546    52.1       2.73        6.20    2.49      2.73   -D--
500    #D26600  0.6287  0.1620    51.9       3.72        4.54    3.40      3.72   -D-B
600    #A85000  0.5321  0.1373    51.7       5.51        3.07    5.02      5.51   W-TB
700    #833D00  0.4438  0.1144    51.8       7.98        2.12    7.28      7.98   W-TB
800    #612B00  0.3577  0.0927    51.4      11.33        1.49   10.33     11.33   W-TB
900    #401A00  0.2697  0.0700    51.3      15.38        1.10   14.02     15.38   W-TB
Stripe 5 passos (≥4.5): 100↔600: 5.02 PASS · 200↔700: 5.51 PASS · 300↔800: 5.73 PASS · 400↔900: 5.63 PASS
Uniformidade de L: desvio máx 0.0091 (passo 500) · snaps: 500
Âncora #D26600: ΔEOK até o 500 = 0.0000

=== Neutral (grey) (neutral) ===
passo  hex      L       C       H      branco-no  grafite-no  s/100   s/branco  papéis
100    #F0F2F5  0.9605  0.0046   258.3       1.12       15.08    1.00      1.12   -D--
200    #D0D4DB  0.8689  0.0106   261.8       1.49       11.37    1.33      1.49   -D--
300    #B1B7BF  0.7771  0.0132   255.5       2.02        8.37    1.80      2.02   -D--
400    #949BA4  0.6867  0.0155   254.6       2.81        6.03    2.50      2.81   -D--
500    #797F88  0.5944  0.0155   258.4       4.04        4.19    3.60      4.04   ---B
600    #5F656D  0.5043  0.0147   255.6       5.88        2.87    5.25      5.88   W-TB
700    #464B53  0.4112  0.0149   259.8       8.78        1.93    7.83      8.78   W-TB
800    #2F3339  0.3196  0.0121   258.4      12.70        1.33   11.32     12.70   W-TB
900    #1A1D21  0.2293  0.0090   255.6      16.91        1.00   15.08     16.91   W-TB
Stripe 5 passos (≥4.5): 100↔600: 5.25 PASS · 200↔700: 5.90 PASS · 300↔800: 6.29 PASS · 400↔900: 6.03 PASS
Uniformidade de L: desvio máx 0.0011 (passo 800) · snaps: 100, 900
Âncora #1A1D21: ΔEOK até o 500 = 0.3652 · âncora preservada no passo 900 (ΔEOK 0.0000)

=== Success (green) (success) ===
passo  hex      L       C       H      branco-no  grafite-no  s/100   s/branco  papéis
100    #E2FDE8  0.9688  0.0395   152.2       1.08       15.66    1.00      1.08   -D--
200    #A7EBB9  0.8815  0.0970   152.3       1.38       12.26    1.28      1.38   -D--
300    #72D590  0.7948  0.1361   152.0       1.80        9.37    1.67      1.80   -D--
400    #3FBC6D  0.7074  0.1588   151.9       2.43        6.95    2.25      2.43   -D--
500    #00A453  0.6294  0.1658   151.9       3.26        5.18    3.02      3.26   -D-B
600    #008241  0.5313  0.1394   152.1       4.92        3.44    4.56      4.92   W-TB
700    #006531  0.4439  0.1165   152.1       7.23        2.34    6.69      7.23   W-TB
800    #004A22  0.3583  0.0943   152.0      10.49        1.61    9.71     10.49   W-TB
900    #003014  0.2708  0.0711   152.1      14.66        1.15   13.57     14.66   W-TB
Stripe 5 passos (≥4.5): 100↔600: 4.56 PASS · 200↔700: 5.24 PASS · 300↔800: 5.81 PASS · 400↔900: 6.02 PASS
Uniformidade de L: desvio máx 0.0096 (passo 500) · snaps: 500
Âncora #00A453: ΔEOK até o 500 = 0.0000

=== Error (red) (error) ===
passo  hex      L       C       H      branco-no  grafite-no  s/100   s/branco  papéis
100    #FFF2F0  0.9708  0.0143    28.0       1.09       15.47    1.00      1.09   -D--
200    #FFC9C4  0.8821  0.0622    24.5       1.46       11.60    1.33      1.46   -D--
300    #FF9D96  0.7943  0.1183    24.5       2.00        8.47    1.83      2.00   -D--
400    #FF6963  0.7077  0.1844    25.2       2.82        6.00    2.58      2.82   -D--
500    #ED4042  0.6296  0.2095    25.0       3.88        4.36    3.55      3.88   ---B
600    #C61D28  0.5316  0.2004    25.1       5.82        2.91    5.33      5.82   W-TB
700    #9F0719  0.4452  0.1768    25.0       8.34        2.03    7.63      8.34   W-TB
800    #740811  0.3568  0.1381    25.2      11.76        1.44   10.76     11.76   W-TB
900    #490D0E  0.2698  0.0898    24.8      15.59        1.09   14.26     15.59   W-TB
Stripe 5 passos (≥4.5): 100↔600: 5.33 PASS · 200↔700: 5.72 PASS · 300↔800: 5.89 PASS · 400↔900: 5.53 PASS
Uniformidade de L: desvio máx 0.0093 (passo 500) · snaps: 500
Âncora #ED4042: ΔEOK até o 500 = 0.0000

=== Informative (blue) (informative) ===
passo  hex      L       C       H      branco-no  grafite-no  s/100   s/branco  papéis
100    #EFF6FF  0.9705  0.0142   254.6       1.09       15.54    1.00      1.09   -D--
200    #C1DAFF  0.8820  0.0579   258.1       1.42       11.87    1.31      1.42   -D--
300    #92BEFF  0.7947  0.1043   258.0       1.90        8.88    1.75      1.90   -D--
400    #61A1FF  0.7084  0.1533   257.9       2.61        6.48    2.40      2.61   -D--
500    #2C84FF  0.6292  0.2008   258.1       3.59        4.71    3.30      3.59   -D-B
600    #0966D9  0.5328  0.1929   258.1       5.37        3.15    4.93      5.37   W-TB
700    #004EAD  0.4451  0.1659   258.2       7.80        2.17    7.16      7.80   W-TB
800    #003880  0.3575  0.1329   258.1      11.19        1.51   10.28     11.19   W-TB
900    #052451  0.2691  0.0901   258.4      15.24        1.11   14.01     15.24   W-TB
Stripe 5 passos (≥4.5): 100↔600: 4.93 PASS · 200↔700: 5.47 PASS · 300↔800: 5.88 PASS · 400↔900: 5.84 PASS
Uniformidade de L: desvio máx 0.0094 (passo 500) · snaps: 500
Âncora #2C84FF: ΔEOK até o 500 = 0.0000

=== Warning (yellow) (warning) ===
passo  hex      L       C       H      branco-no  grafite-no  s/100   s/branco  papéis
100    #FFF5D6  0.9700  0.0418    92.2       1.09       15.53    1.00      1.09   -D--
200    #EED793  0.8827  0.0900    91.5       1.42       11.90    1.31      1.42   -D--
300    #E0B600  0.7907  0.1617    92.0       1.93        8.75    1.78      1.93   -D--
400    #C09D19  0.7079  0.1393    92.0       2.60        6.51    2.39      2.60   -D--
500    #A28300  0.6213  0.1271    92.0       3.63        4.66    3.33      3.63   -D-B
600    #836A00  0.5333  0.1091    92.5       5.22        3.24    4.79      5.22   W-TB
700    #665200  0.4461  0.0913    92.5       7.58        2.23    6.96      7.58   W-TB
800    #4A3B00  0.3581  0.0733    92.8      10.96        1.54   10.06     10.96   W-TB
900    #302500  0.2695  0.0551    91.9      15.10        1.12   13.87     15.10   W-TB
Stripe 5 passos (≥4.5): 100↔600: 4.79 PASS · 200↔700: 5.33 PASS · 300↔800: 5.67 PASS · 400↔900: 5.81 PASS
Uniformidade de L: desvio máx 0.0042 (passo 300) · snaps: 300
Âncora #E0B600: ΔEOK até o 500 = 0.1730 · âncora preservada no passo 300 (ΔEOK 0.0000)

=== Notice (orange) (notice) ===
passo  hex      L       C       H      branco-no  grafite-no  s/100   s/branco  papéis
100    #FFF2EB  0.9694  0.0169    50.4       1.10       15.43    1.00      1.10   -D--
200    #FFCCAE  0.8825  0.0706    52.0       1.45       11.68    1.32      1.45   -D--
300    #FFA268  0.7944  0.1330    51.7       1.98        8.55    1.80      1.98   -D--
400    #EA8137  0.7074  0.1546    52.1       2.73        6.20    2.49      2.73   -D--
500    #D26600  0.6287  0.1620    51.9       3.72        4.54    3.40      3.72   -D-B
600    #A85000  0.5321  0.1373    51.7       5.51        3.07    5.02      5.51   W-TB
700    #833D00  0.4438  0.1144    51.8       7.98        2.12    7.28      7.98   W-TB
800    #612B00  0.3577  0.0927    51.4      11.33        1.49   10.33     11.33   W-TB
900    #401A00  0.2697  0.0700    51.3      15.38        1.10   14.02     15.38   W-TB
Stripe 5 passos (≥4.5): 100↔600: 5.02 PASS · 200↔700: 5.51 PASS · 300↔800: 5.73 PASS · 400↔900: 5.63 PASS
Uniformidade de L: desvio máx 0.0091 (passo 500) · snaps: 500
Âncora #D26600: ΔEOK até o 500 = 0.0000

=== Highlight (purple) (highlight) ===
passo  hex      L       C       H      branco-no  grafite-no  s/100   s/branco  papéis
100    #F7F3FF  0.9707  0.0164   301.2       1.09       15.48    1.00      1.09   -D--
200    #DFCFFF  0.8829  0.0674   300.3       1.45       11.68    1.32      1.45   -D--
300    #C8AAFF  0.7952  0.1217   299.9       1.97        8.58    1.80      1.97   -D--
400    #B088F1  0.7071  0.1532   300.1       2.75        6.15    2.52      2.75   -D--
500    #9A70DB  0.6336  0.1591   300.0       3.67        4.60    3.36      3.67   -D-B
600    #7B52B7  0.5312  0.1548   299.9       5.63        3.01    5.15      5.63   W-TB
700    #613D94  0.4459  0.1383   299.9       8.07        2.10    7.38      8.07   W-TB
800    #47296F  0.3568  0.1170   300.3      11.57        1.46   10.59     11.57   W-TB
900    #2E194B  0.2710  0.0893   299.8      15.48        1.09   14.16     15.48   W-TB
Stripe 5 passos (≥4.5): 100↔600: 5.15 PASS · 200↔700: 5.57 PASS · 300↔800: 5.87 PASS · 400↔900: 5.63 PASS
Uniformidade de L: desvio máx 0.0128 (passo 500) · snaps: 500

Checagem Stripe: todos os pares passam.
```

## 8. Checagem Stripe — pares a 5 passos (≥4.5)

| Papel | 100↔600 | 200↔700 | 300↔800 | 400↔900 |
|---|---|---|---|---|
| Primary | 4.93 ✅ | 5.47 ✅ | 5.88 ✅ | 5.84 ✅ |
| Secondary | 5.02 ✅ | 5.51 ✅ | 5.73 ✅ | 5.63 ✅ |
| Neutral (grey) | 5.25 ✅ | 5.90 ✅ | 6.29 ✅ | 6.03 ✅ |
| Success (green) | 4.56 ✅ | 5.24 ✅ | 5.81 ✅ | 6.02 ✅ |
| Error (red) | 5.33 ✅ | 5.72 ✅ | 5.89 ✅ | 5.53 ✅ |
| Informative (blue) | 4.93 ✅ | 5.47 ✅ | 5.88 ✅ | 5.84 ✅ |
| Warning (yellow) | 4.79 ✅ | 5.33 ✅ | 5.67 ✅ | 5.81 ✅ |
| Notice (orange) | 5.02 ✅ | 5.51 ✅ | 5.73 ✅ | 5.63 ✅ |
| Highlight (purple) | 5.15 ✅ | 5.57 ✅ | 5.87 ✅ | 5.63 ✅ |

**36 de 36 pares passam (revisões 2 e 3).** Como os 5 pares reprovados da revisão 1 foram ajustados, a pedido do maintainer (*"ajuste os pares reprovados"*):

- **Success 100↔600: 4.35 ❌ → 4.56 ✅.** Sondagem da revisão 1: nem subir C100 ao máximo do gamut (4.36) nem baixar C600 (4.48 com C 0.08, verde lamacento) salvavam o par sem descaracterizar o hue. A correção escolhida foi **esticar a escada-mestra compartilhada** de 0.965/0.285 para 0.97/0.27 (Δ 0.085 → 0.0875): L600 desce de 0.539 para 0.533 e o par passa **sem nenhum ajuste de croma ou hue**, preservando a curva única entre hues (regra Stripe). Margem 0.06 — a mais justa do sistema; qualquer mudança futura de ladder deve revalidá-la.
- **Warning, 4 pares: 3.03/3.23/3.45/3.85 ❌ → 4.79/5.33/5.67/5.81 ✅.** A escada própria comprimida (0.97/0.45, Δ 0.065) era matematicamente incapaz de passar o par 100↔600 (mesmo branco puro vs L 0.645 dá 3.30). A correção: **warning na escada-mestra**, com a cor exata da marca realocada do 400 para o **300** (snap −0.0043) e o 500 virando mostarda escura `#A28300` (grafite 4.66 ✓). Isso resolve a questão em aberto §10.4 da revisão 1 a favor da conformidade Stripe. **Custo documentado:** o 500 do warning deixou de ser claro; a identidade amarela vibrante vive no 300–400 (300 = `#E0B600` exato, 400 = `#C09D19`); fills 500–600 são mostarda/oliva. O on-color do warning agora segue o sistema: grafite até o 500, branco do 600 em diante.
- **Efeito colateral positivo:** o esticão melhorou todos os pares de todos os papéis (ex.: primary 100↔600 4.72 → 4.93) e escureceu levemente os 900 (todos ≥14.6 vs branco). O informative 600 ficou ainda mais próximo do `#0B66D6` do arquivo (ΔEOK 0.0046).
- **Por que L uniforme não garante a regra por construção:** contraste WCAG é exponencial em Y ≈ L³; passos iguais de L produzem razões decrescentes em direção ao lado claro. A escada exponencial de luminância de Matt Strom (`e^{3.04x}`) garantiria os pares por construção, mas abandonaria o "passos uniformes de L" pedido e moveria os 500 da marca — segue como alternativa para uma v2 (§10.1). Com Δ 0.0875, a escada uniforme passa os 36 pares com margens de 0.06 a 1.8.

## 9. Desvios a olho e snaps (todos documentados)

| # | Desvio | Onde | Magnitude | Motivo |
|---|---|---|---|---|
| 1 | **Esticão da escada-mestra** 0.965/0.285 → 0.97/0.27 (revisão 2) | todos os cromáticos | Δ +0.0025 por passo | Pedido do maintainer: aprovar success 100↔600 e os 4 pares do warning sem mexer em hue/croma/âncoras |
| 2 | Snap do 500 no hex exato da marca | primary, secondary, success, error, informative, notice | L +0.009 vs escada | Fidelidade à marca > uniformidade perfeita; a própria marca já vive em L≈0.629 |
| 3 | Snap do **300** no hex exato `#E0B600` (revisão 2; era 400 na revisão 1) | warning | L −0.0043 vs escada | Preservar a cor exata da marca dentro da escala (500 não pode centrar em 0.79) |
| 4 | Snap das pontas nos cinzas exatos `#F0F2F5` / `#1A1D21` | neutral 100/900 | 0 (são as pontas) | A rampa de grafite da marca é a identidade do neutral |
| 5 | 500 resolvido por busca binária com margem 4.6 | highlight | L +0.0136 vs escada | Gate grafite-4.5 falha na escada (4.37); buffer anti-arredondamento 8-bit |
| 6 | Clamp de croma ao gamut (vários passos claros) | primary/highlight 100–200, secondary 200, success 100 etc. (notas no JSON) | C reduzido até o máximo do gamut | "Azul royal claro vibrante não existe" (Stripe); sem clipping silencioso |
| 7 | H do neutral fixado em 258.3° | neutral | cinzas do arquivo variam 255.6–264.5° | H fixo por escala (designparser); média preserva o caráter frio do grafite |
| 8 | Croma do sino: C100/C900 escolhidos a olho por papel | todos | valores na §6 | Pontas precisam de croma suficiente para ler como hue (900) e sutileza para fundo (100); pico = croma da marca |

Nenhum ajuste de hue por passo foi feito (H fixo). Nenhum limiar WCAG foi baixado. Nenhuma âncora da marca foi alterada.

## 10. Questões em aberto

1. **Escada uniforme vs exponencial:** a escada exponencial de luminância (Matt Strom, `e^{3.04x}`) garantiria os pares a 5 passos por construção e com margens maiores, mas abandonaria o "passos uniformes de L" pedido e moveria os 500 da marca. Na revisão 2 a escada uniforme esticada passa 36/36; adotar exponencial numa v2 continua opcional.
2. **400 vs variações dark do arquivo:** os 400 propostos estão a ΔEOK 0.024–0.035 de `#6EA8FF`/`#FD801A`/`#45C473`. Snapar neles (quebrando uniformidade) ou aceitar a aproximação? Se o DS usar os hex dark exatos como tokens de modo, a escala pode ficar como está.
3. **Margem do secondary 500 (4.54):** aceitável para fill com grafite, ou o fill "oficial" da marca deveria ser o 600 com branco, mantendo o 500 só como âncora/foco?
4. ~~**Warning:** aceitar os 4 FAILs Stripe ou mover a âncora para o 300?~~ **Resolvida na revisão 2** (pedido do maintainer): âncora exata no 300, 500 mostarda escura na escada-mestra, 4 pares aprovados. Resta apenas a confirmação de marca de que o 500 do warning pode ser escuro (a identidade vibrante vive no 300–400).
5. **Neutral 500 na lacuna:** confirmar o papel borda/divisor (sem texto) ou deslocar a escada para dar um 500-texto?
6. ~~**Highlight H=300°:** única escolha sem referência na marca; precisa de aprovação do maintainer.~~ **Aprovado em 2026-12-16** pelo maintainer na thread de execução do DS (`#9A70DB`, H 300° derivado). Segue sem âncora na marca.
7. **Hue drift de 5° (Bezold–Brücke, Matt Strom):** testar numa v2; hoje H é fixo por regra do designparser.
8. ~~**Success 100↔600:** mitigação "sobe um nível".~~ **Resolvida na revisão 2:** o par passa (4.56) com o esticão da escada. Como a margem é a mais justa do sistema (0.06), a orientação "texto sobre success-100 prefere success-700 (6.69)" segue recomendada para texto pequeno crítico.
9. **(Revisão 3)** Os usos por papel (§14) vêm do maintainer; overlaps aparentes (primary "Brand links" vs informative "links") são intencionais na lista dele — confirmar a fronteira na implementação dos tokens semânticos.

## 11. Verificação — `contrast.mjs --selftest` (saída real)

Script Node **sem dependências**: OKLab→sRGB linear→sRGB 8-bit, luminância relativa e contraste WCAG implementados à mão; busca binária de L e clamp de croma; `--validate` reproduz a matriz da §7 a partir de `palettes.json`.

```text
PASS  oklab(#FF0000) ≈ (0.62796, 0.22486, 0.12585)  (0.62796, 0.22486, 0.12585)
PASS  oklab(#00FF00) ≈ (0.86644, -0.23389, 0.17949)  (0.86644, -0.23389, 0.17950)
PASS  oklab(#0000FF) ≈ (0.45201, -0.03245, -0.31153)  (0.45201, -0.03246, -0.31153)
PASS  oklch(#FFFFFF) ≈ (1, 0, —)  (L=1.000000 C=3.73e-8)
PASS  oklch(#000000) ≈ (0, 0, —)
PASS  oklchToHex(1,0,0) = #FFFFFF
PASS  oklchToHex(0,0,0) = #000000
PASS  oklchToHex(0.5,0,0) = #636363  (#636363)
PASS  Y(cinza OKLab L) ≈ L^3 (após 8-bit)
PASS  contrast(#000,#FFF) = 21
PASS  contrast(#FFF,#FFF) = 1
PASS  contrast(#767676,#FFF) ≈ 4.54 (AA passa)  (4.5422)
PASS  contrast(#777777,#FFF) ≈ 4.48 (AA falha)  (4.4781)
PASS  simetria contrast(a,b) = contrast(b,a)
PASS  round-trip hex->oklch->hex (4096 cores, erro ≤ 1/255)  (pior desvio: 0/255)
PASS  clampChroma reduz croma fora do gamut  (C 0.4 -> 0.1871)
PASS  clampChroma preserva croma dentro do gamut
PASS  solveL(branco,4.5,cinza) ≈ Y 0.1833  (#767676 Y=0.1812 ratio=4.542)
PASS  solveL(grafite,4.5,cinza) passa no hex final  (#848484 ratio=4.522)

SELFTEST: todos os checks passaram.
```

Comandos (a partir deste diretório):

```bash
node contrast.mjs --selftest     # 19 checks: vetores OKLab publicados, extremos, WCAG conhecidos, round-trip 4096 cores, clamp, solveL
node contrast.mjs --validate     # matriz completa + Stripe + uniformidade + ΔEOK das âncoras
```

## 12. Artefatos

- `docs/studies/palette-brand-ref/study.md` — este documento
- `docs/studies/palette-brand-ref/palettes.json` — 9 escalas machine-readable (oklch + hex por passo, badges, contrastes, decisão do 500, âncora com nodeId, pares Stripe, snaps, usos)
- `docs/studies/palette-brand-ref/contrast.mjs` — matemática + selftest + validate
- `docs/studies/palette-brand-ref/swatches.html` — folha visual auto-contida (uma linha por papel, 9 swatches com "Aa" branco/grafite, hex+oklch, badges, pares Stripe). Abrir direto no navegador; nenhum servidor.
- `docs/studies/palette-brand-ref/usage.md` — guia de uso/adoção (on-color por banda, pares recomendados, cuidados por papel, revalidação).

## 13. Registro no Paper (revisões 2 e 3, a pedido do maintainer)

Depois da aprovação da revisão 2, o maintainer pediu para "ajustar o Paper e a documentação". Escopo executado: **um artboard NOVO de proposta**, sem editar nenhum nó existente. Na revisão 3, o rename semântico foi aplicado aos textos do mesmo artboard (só nós da run).

- **Artboard:** `aJ6` "Proposta · Escala DS — Estudo C", página Pa2 ("02 · Marca final"), 1440 px de largura, posição (3040, 720) — ao lado dos artboards existentes, sem sobreposição.
  URL: https://app.paper.design/file/01M9RRNBN4FCE98P03HJ8WM4ZE/Pa2/aJ6
- **Conteúdo (13 grupos):** cabeçalho com selo "PROPOSTA · NÃO OFICIAL", legenda W/D/T/B + ★, 9 linhas de papéis (9 swatches cada, com "Aa" branco/grafite, hex, ratios W/D/T e badges que passam), tabela Stripe 36/36 e rodapé apontando para os artefatos do repo. Dados gerados de `palettes.json` (mesmos números da §7).
- **Revisão 3 no artboard:** títulos das linhas e da tabela Stripe renomeados para primary/secondary/neutral/error/warning/success/informative/notice/highlight; linhas de uso por papel acrescentadas; textos de apoio atualizados (success/warning no lugar de green/yellow). Hex e swatches inalterados.
- **Auditoria de escopo:** `contentHash.tokens` = `811c9dc5` antes e depois; artboards existentes `aCJ` (1440×3402, 0,0), `aGU` (1280×640, 1520,0), `aGV` (1440×1091, 1520,720) idênticos ao baseline (posição, tamanho, childCount); nenhum token criado ou alterado; `finish_working_on_nodes` chamado apenas com `aJ6`.
- **Ajuste de fonte:** os textos nasceram com o default do servidor (Inter); aplicados `fontFamily: "Geist", system-ui` (a fonte do arquivo) em lote nos nós de texto da run, todos no ledger.
- **Reviews:** screenshots em 0.5× (artboard inteiro) e 1× (topo) — verdict PASS: lanes alinhadas, hierarquia clara, sem clipping; o "Aa" branco apagado nos passos claros é a demonstração intencional de on-color.
- **O que NÃO foi feito:** nenhuma edição na paleta oficial ("Cores da paleta do DS"), nenhum token novo no arquivo de marca, nenhum outro artboard tocado. A adoção como tokens do DS continua fora do escopo do estudo (§10 e `usage.md` §6).

### Execução no DS Paper (thread Opus 5.5 high, 2026-12-16)

O maintainer moveu a atualização do DS para a thread [DS Paper · atualizar paleta com Estudo C (rev3) usando a marca como ref](t3-thread://v2/a8e9e3bf-fb72-42fa-98c0-6face4134982/mcp:launch:e5a6824a5d5ae98950d95d7e873cb62245b6d3b8004c4a500a04799a7a55e5a4) (Claude Opus 5.5, effort high), vinculada a este worktree. Decisões do maintainer nessa thread: artboards **novos** na Foundations (não editar o artboard Color ligado aos tokens do main); **highlight `#9A70DB` aprovado**; detalhamento de acessibilidade em um **segundo artboard**; semânticos como **linha com mini-rampa**; nome do primitivo cinza = **grey** (como no repo).

- **Artboard 1:** `a4I8` "Color · Proposta Estudo C (não oficial)" (1440×2050) — https://app.paper.design/file/01M7R4TP595GEKCEE8SHQCTJMX/p-3-0/a4I8 — 7 rampas primitivas (grey, blue, orange, green, red, yellow, purple) com ★ nos hex exatos da marca; 9 semânticos com mini-rampa + uso verbatim; rodapé apontando a fonte.
- **Artboard 2:** `a4WC` "Color · Proposta Estudo C — Acessibilidade" (1440×2708) — https://app.paper.design/file/01M7R4TP595GEKCEE8SHQCTJMX/p-3-0/a4WC — legenda W/D/T/B, contraste por passo nas 7 rampas, tabela Stripe **28/28 pares únicos** (equivalem aos 36/36 nos 9 papéis, pois informative≡primary e notice≡secondary), cuidados por papel.
- **Auditoria reportada:** tokens do DS `e9e36e63` antes/depois; artboards existentes (Color 1440×2449, Type/space/shape 1440×1831) intactos; escritas só em nós da run; `finish_working_on_nodes` só com os 2 IDs novos; marca somente leitura (`811c9dc5`); fontes Geist + JetBrains Mono por nó (sem Inter); `contrast.mjs --selftest/--validate` passam.
- **Exceção ao AGENTS.md:** escrita na Foundations não é um fluxo previsto; foi exceção pontual aprovada pelo maintainer nesta run, registrada aqui (formalizar no AGENTS.md é decisão separada do maintainer).
- **Caminho oficial pendente:** spec → PR de tokens (renomear primary/secondary e adicionar notice/highlight é "Ask first") → merge → token sync. Os artboards novos são proposta visual, não tokens.

## 14. Renomeação semântica (revisão 3) e usos por papel

O maintainer trocou os nomes dos papéis em 2026-12-16. Mapeamento (nomes das revisões 1–2 → nomes atuais):

| Revisões 1–2 | Revisão 3 | Hue da escala |
|---|---|---|
| Brand Primary | **primary** | blue |
| Brand Secondary | **secondary** | orange |
| Neutral | **neutral** | grey |
| Red (danger) | **error** | red |
| Yellow (warning) | **warning** | yellow |
| Green (success) | **success** | green |
| Blue (info) | **informative** | blue |
| Orange (accent) | **notice** | orange |
| Purple (extra) | **highlight** | purple |

Usos por papel, verbatim do maintainer:

| Papel | Hue | Uso (verbatim do maintainer) |
|---|---|---|
| Primary (`primary`) | blue | Main CTA buttons, active toggles, Selected table rows, active nav pills, Brand links, focus rings |
| Secondary (`secondary`) | orange | Secondary actions, accent tags, Supporting callout cards, Secondary badges, chart accents |
| Neutral (grey) (`neutral`) | grey | Inactive states, drafts, archived items, standard borders/surfaces. |
| Success (green) (`success`) | green | Completed actions, healthy states, approvals. |
| Error (red) (`error`) | red | Failed states, system errors, destructive actions. |
| Informative (blue) (`informative`) | blue | Neutral updates, links, primary interactive highlights. |
| Warning (yellow) (`warning`) | yellow | Pending states, non-blocking alerts, required checks. |
| Notice (orange) (`notice`) | orange | Important announcements, maintenance advisories, notable changes. |
| Highlight (purple) (`highlight`) | purple | Featured content, active selections, upsells, focal callouts. |

**Nada além dos nomes mudou:** hex, OKLCH, escada, gates, âncoras e os 36/36 pares Stripe são idênticos à revisão 2. `palettes.json` traz `revision: 3`, `hueFamily` e `usage` por papel; as chaves machine-readable agora são os nomes semânticos.
