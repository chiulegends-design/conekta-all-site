# Handoff para IA · Conekta

> **Você é uma IA que vai desenhar, alterar ou construir telas e páginas do Conekta.** Leia este arquivo inteiro antes de escrever uma linha. Se algo aqui discordar do código, **o código vence** (`assets/css/tokens.css`): avise a pessoa e proponha a correção.

---

## 1. O produto em 5 linhas

- **O que é:** aplicativo **Conekta** (sem complemento) que reúne agenda, dinheiro, saúde, rotina, casa e família, com 15 IAs especializadas nos planos pagos.
- **Para quem:** adultos que cuidam da própria rotina e da rotina da família. Não são técnicos.
- **De onde chegam:** anúncio no Instagram/Facebook, no celular, sem conhecer o produto.
- **O que a página precisa fazer:** em 3 segundos dizer que um aplicativo substitui dez; em uma rolagem levar à escolha do plano.
- **Uma ação por tela:** `Ver planos e preços` → escolher plano → cadastro no aplicativo (`conekta-all.lovable.app`).

## 2. Ordem de leitura

| # | Arquivo | O que você tira dele |
|---|---|---|
| 1 | `DESIGN.md` | Brief, superfícies, estados, decisões e perguntas em aberto |
| 2 | `assets/css/tokens.css` | Todos os valores permitidos: cor por papel, tipo, espaço, raio, sombra, tempo |
| 3 | `design-system/index.html` | Guia renderizado: marca, 5 superfícies, contrastes medidos, peças com estados, 13 telas |
| 4 | `assets/css/components.css` e `screens.css` | Peças reutilizáveis da página e kit `.ui-*` das telas internas |
| 5 | `docs/telas/README.md` + os 13 modelos | Especificação completa das 13 telas do aplicativo |
| 6 | `docs/copy/README.md` + `docs/copy/fatos.md` + `.agents/skills/conekta-copywriting/SKILL.md` | Doutrina de copy, funil em 9 etapas e única lista de fatos permitidos |
| 7 | `docs/ARQUITETURA.md` e `docs/EXPO-GO.md` | Camadas de CSS, PWA, desempenho e mapa para Expo Go |
| 8 | `index.html` | Página de apresentação completa |

## 3. Regras inegociáveis

1. **Cor só por papel.** Nada de hexadecimal, `rgb()` ou nome de cor em `components.css` ou `landing.css`. Use `var(--color-…)` ou os papéis de `tokens.css`.
2. **Um botão primário por tela visível.** Nunca dois preenchidos no mesmo enquadramento.
3. **Nenhum estado muda o tamanho da peça.** Hover, foco, carregando, selecionado e aberto mantêm largura e altura. Selecionar nunca muda peso de fonte.
4. **Hover mais discreto que selecionado.**
5. **Foco só pelo teclado** (`:focus-visible`), anel de 2 px afastado 3 px.
6. **Alvo de toque ≥ 44 × 44 px.** Texto com contraste ≥ 4,5:1.
7. **Título principal curto e legível no celular** (até 14 palavras, botão visível na primeira dobra em 360 px).
8. **Zero rolagem horizontal** de 360 px a 1920 px.
9. **Funciona sem JavaScript e como PWA offline.** O script só melhora.
10. **Respeitar `prefers-reduced-motion`.** Animar só `opacity` e `transform`. Sem `backdrop-filter`.
11. **Nenhum fato inventado.** Tudo precisa existir em `docs/copy/fatos.md`. Sem contagem de usuários, avaliações, “mais vendido”, urgência falsa ou promessa de resultado de saúde/financeiro.
12. **A IA propõe, a pessoa confirma.** Toda resposta de IA termina em pergunta com `Confirmar` e `Alterar` (ou `Adicionar à dieta` após conferência).
13. **Recurso pago aparece rotulado** (“Premium”, “PRO”).
14. **Ícones consistentes:** família 3D em `assets/img/3d/` (24 objetos) para áreas e conjunto de linha 24×24 (`_icones.html`, traço 1,75) para controles e telas. Sem emoji nem estrelinha de IA.
15. **Português do Brasil, 100% acentuado, tratamento por “você”.** Nome da marca sempre **Conekta**.

## 4. UI · o que usar

### 4.1 Cinco contextos de superfície (`data-surface`)
| Contexto | Atributo | Onde | Cor de ação única |
|---|---|---|---|
| Claro (padrão) | nenhum | Leitura, 15 IAs, planos, perguntas | Azul royal (`--blue-600`) |
| Céu | `data-surface="sky"` | Cabeçalho, abertura, família, garantia | Azul royal (`--blue-600`) |
| Royal | `data-surface="royal"` | Painel do WhatsApp | Menta (`--mint-400`) |
| Noite | `data-surface="night"` | Por dentro, plano Premium, fechamento, rodapé | Menta (`--mint-400`) |
| App | `data-surface="app"` | Dentro das 13 telas do aplicativo | Azul royal (`--blue-600`) |

Cores de pessoa (`data-person`): `ana` (`--blue-300`), `carlos` (`--mint-300`), `julia` (`--coral-300`), `pedro` (`--amber-400`).

### 4.2 Tipografia
| Uso | Classe | Fonte |
|---|---|---|
| Título da dobra / fechamento | `.text-display` | Gabarito 800 |
| Título de seção | `.text-headline` | Gabarito 800 |
| Título de bloco | `.text-title-lg` | Gabarito 800 |
| Título de item / cartão | `.text-title` | Manrope 700 |
| Texto de apoio | `.text-body-lg` | Manrope 400 |
| Texto padrão | corpo | Manrope 400 |
| Legenda / condição | `.text-small`, `.text-caption` | Manrope 400 |

Preços, horários e dados sempre com `font-variant-numeric: tabular-nums`.

### 4.3 Fluxo da página (ordem das seções)
1. **Abertura (`#topo`, céu):** dor + público + promessa, botão `Ver planos e preços`, 3 provas de atrito zero, cena 3D.
2. **Menos aplicativos (`#menos-aplicativos`):** 12 objetos da bagunça entram no celular pela espiral e viram 12 cartões organizados.
3. **Por dentro (`#por-dentro`, noite):** leque giratório interativo e pausável com 8 telas da mesma família.
4. **WhatsApp (`#whatsapp`, royal):** 4 exemplos (áudio, prato, nota, PDF) com rotação automática pausável e o registro gerado depois do OK.
5. **As 15 IAs (`#ias`, claro):** foto real do prato com 4 etiquetas + tela Refeição + 15 IAs em 5 grupos + aviso de limites.
6. **Família (`#familia`, céu):** painel interativo de chaves (ligar/desligar por pessoa e área).
7. **Planos (`#planos`, claro):** 3 cartões de mesma altura (Premium em destaque `night`), faixa de 7 dias e links discretos (Família Plus, PRO, ecossistema).
8. **Perguntas (`#perguntas`, claro):** 7 objeções reais (Plano e uso + Privacidade com limites explícitos).
9. **Fechamento (`#comecar`, noite):** última chamada para os planos + rodapé.

## 5. Receitas rápidas

- **Mudar uma tela interna:** edite `design-system/telas/<nome>.html` → rode `node scripts/telas.mjs` → atualize o `.md` correspondente em `docs/telas/`.
- **Mudar um texto da página:** consulte `.agents/skills/conekta-copywriting/SKILL.md` e `docs/copy/fatos.md` → edite `index.html` → rode `node scripts/textos.mjs`.
- **Mudar a capa de prévia do link:** edite `design-system/og-cover.html` → gere `assets/img/og-cover.png` (1200×630) → suba `?v=` no `og:image` do `index.html`.
- **Mudar um token:** altere apenas `assets/css/tokens.css` → confira `design-system/index.html` → atualize `design-system/figma/tokens.json`.

## 6. Conferência antes de entregar

Renderize e **olhe** em desktop (`1280`–`1440 px`) e celular (`360`–`375 px`):

- [ ] No máximo um botão primário por enquadramento.
- [ ] Nada muda de tamanho em hover, foco, seleção, abrir ou carregar.
- [ ] Zero rolagem horizontal em `360`, `375`, `768`, `1024`, `1280` e `1920 px`.
- [ ] Alvos de toque ≥ 44 px e navegação completa por teclado com `:focus-visible`.
- [ ] Animação de `#menos-aplicativos` funciona na ida e na volta; `#por-dentro` e `#whatsapp` giram e pausam sem erro.
- [ ] Funciona sem JavaScript, com `prefers-reduced-motion` e offline via `sw.js` (PWA).
- [ ] `components.css`, `landing.css` e `base.css` sem cores hexadecimais diretas.
- [ ] Todo fato bate com `docs/copy/fatos.md` e todas as contas das telas fecham.
- [ ] Zero 404 ou erro no console em `index.html` e `design-system/index.html`.
