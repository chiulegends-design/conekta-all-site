# DESIGN.md · Conekta (v3)

> Se este arquivo e o código discordarem, o código (`assets/css/tokens.css`) vence até decisão explícita do dono.

## Product
Página de apresentação, design system e **PWA** do **Conekta**, aplicativo que reúne agenda, dinheiro, saúde, rotina, casa e família em um só lugar, com 15 IAs especializadas nos planos pagos.
- **Nome da marca:** **Conekta** (sem complemento; apenas o endereço do aplicativo continua `conekta-all.lovable.app`).
- **Origem:** reconstrução de `conekta-all.lovable.app/conheca`. O aplicativo, o Manual, os Termos, a Política de Privacidade e o cadastro continuam no endereço atual.
- **Quem chega:** tráfego frio de anúncio (Instagram/Facebook), quase sempre no celular.
- **Trabalho principal:** em três segundos, mostrar que um aplicativo substitui dez; em uma rolagem, provar o uso real e levar à escolha do plano.
- **Próxima ação única:** `Ver planos e preços` → escolher plano → cadastro no aplicativo.
- **Dispositivos:** celular primeiro (`360`–`430 px`), depois tablet e desktop até `1920 px`. Instalável como **PWA** (`manifest.webmanifest` + `sw.js`).

## Audience and voice
Adultos que cuidam da própria rotina e da rotina da família (casa, contas, filhos, saúde, fé). Não são técnicos e hoje usam vários aplicativos soltos, bilhetes e grupos de mensagens.
- **Idioma:** Português (Brasil), tratamento por **você**, frases curtas, 100% acentuado.
- **Formato:** moeda `R$ 19,90/mês`, datas `dd/mm`, horas `10:30`, números com `tabular-nums`.
- **Tom:** acolhedor, concreto e direto. Dor primeiro, mecanismo depois. A IA propõe; a pessoa confere e confirma.
- **Doutrina de copy:** regra dos 3 segundos, 8 especialistas em conversão e funil completo de 9 etapas em [`docs/copy/README.md`](docs/copy/README.md) e `.agents/skills/conekta-copywriting/SKILL.md`. Fonte única de fatos em [`docs/copy/fatos.md`](docs/copy/fatos.md).

## Mood
- **Palavras:** claro, acolhedor, vivo, confiável.
- **Nunca parecer com:** template roxo/neon genérico de IA, painel com estrelinhas de IA, luxo frio ou excesso de cores competindo.

## Brand
- **Assinatura:** “Vidas organizadas. Famílias conectadas.”
- **Marca oficial:** SVGs em `assets/img/marca/` (`conekta.svg`, `conekta-escuro.svg`, `simbolo.svg`, `simbolo-escuro.svg`) e ícone do app em `assets/img/app-icone.svg` — três pessoas, um celular e a linha de conexão do ciano (`#5fb2ff`) ao menta (`#1fe0ab`).
- **Tipografia:** **Gabarito Variable** (peso 800) em títulos, preços e números grandes; **Manrope Variable** (400–800) no restante. Servidas localmente em WOFF2 (`assets/fonts/`).
- **Cinco contextos de superfície (`data-surface`):**
  - Padrão (`claro`): fundo branco `#ffffff`, texto marinho `#071d57`, ação única em azul royal `#0b57f0`.
  - `sky`: azul céu `#e6f0ff` / degradê `#d6e6ff → #ffffff` (abertura, cabeçalho, família, garantia).
  - `royal`: azul royal `#0b57f0` com ação em menta `#1fe0ab` (painel do WhatsApp).
  - `night`: marinho profundo `#04123a` com ação em menta `#1fe0ab` (por dentro, plano Premium, fechamento e rodapé).
  - `app`: interface interna do produto (`#f2f6ff` com cartões brancos) dentro das 13 telas.
- **Cores de pessoa:** Ana (`#5fb2ff`), Carlos (`#6df0cd`), Júlia (`#ff9d8f`), Pedro (`#ffb62e`), Lúcia (`#b7a6ff`).
- **Ícones:** 24 objetos 3D (`assets/img/3d/*.webp`, plástico fosco, mesma iluminação) + conjunto de linha 24×24 (`design-system/telas/_icones.html`, traço 1,75).

## Constraints
- Responsivo de `360 px` a `1920 px` com `0 px` de rolagem horizontal.
- Contraste mínimo `4,5:1` em texto; alvos de toque `≥ 44 × 44 px`.
- Página legível e funcional **sem JavaScript** e com `prefers-reduced-motion: reduce`.
- Site estático e **PWA** sem etapa de build e sem requisições a terceiros.
- Nenhum script de rastreamento; apenas `utm_*` repassados aos links `data-app-link`.

## Scope
| Item | Trabalho |
|---|---|
| Página de apresentação (`index.html`) + PWA (`manifest.webmanifest`, `sw.js`) | Converter visitas de anúncio em escolha de plano, instalável no celular |
| Guia do design system (`design-system/index.html`) | Fundações, contrastes lidos do CSS, peças com matriz de estados e as 13 telas |
| Pacote para Figma (`design-system/figma/`) | `tokens.json`, quadros de referência e storyboard `05-efeito-em-quadros.png` |
| Funil de copy (`docs/copy/` + skill `conekta-copywriting`) | 9 etapas, fatos permitidos e lista numerada de textos |
| Documentação das 13 telas (`docs/telas/`) + Guia Expo Go (`docs/EXPO-GO.md`) | Especificação pronta para construir o app nativo (Expo Go) e PWA |

## States
- **Dados:** padrão com família fictícia consistente (Ana, Carlos, Júlia, Pedro, Lúcia); muitos itens (15 IAs em 5 grupos, 12 objetos soltos, 8 telas no leque); textos longos truncados sem quebrar layout; números grandes em `tabular-nums`.
- **Sistema:** primeira carga rápida sem CDN; sem JS (todo conteúdo visível, abas viram lista rolável, efeito `#menos-aplicativos` já mostra os 12 cartões prontos, FAQ `<details>` abre nativamente); movimento reduzido (desliga animações automáticas e espiral); modo offline via `sw.js` (PWA).
- **Interação:** normal, hover, pressionado, foco só por teclado (`:focus-visible`), desabilitado, carregando e selecionado/aberto cobertos na matriz de `design-system/index.html`.
- **Tela inteira que muda:** celular `360–430 px`, tablet `768 px`, desktop `≥ 1024 px`; cabeçalho no topo vs. rolado vs. recolhido durante a cena `.is-staging`; barra do celular visível apenas fora das áreas com botão primário; rotação automática pausável em `#por-dentro` e `#whatsapp`.

## Decisions log
- 2026-12-23 — Site estático sem build (HTML + CSS + JS puro) com fontes locais e zero requisições a terceiros.
- 2026-12-23 — v3 adotou a marca oficial **Conekta** (sem `_All`), paleta clara/céu/royal/noite/app derivada do logo, tipografia **Gabarito 800 + Manrope** e 24 ícones 3D consistentes.
- 2026-12-23 — As 13 telas internas passaram a morar em arquivos únicos (`design-system/telas/`) injetados por `scripts/telas.mjs` tanto em `index.html` quanto em `design-system/index.html`.
- 2026-12-23 — Cena `#menos-aplicativos` movida para WAAPI com marcas `IntersectionObserver` (sem escuta de `scroll`); corrigido bug na volta onde `updatePlaybackRate` assíncrono + `play()` rebobinava animações finalizadas direto para `t = 0` (agora aplica `playbackRate` síncrono quando `playState !== "running"`).
- 2026-12-23 — Seção `#whatsapp` ganhou rotação automática com barra de progresso (`--gradient-line`) e botão `Pausar / Girar`, no mesmo padrão acessível de `#por-dentro`, para deixar evidente que os 4 exemplos são clicáveis.
- 2026-12-23 — Foto do prato real (arroz branco, feijão preto, frango grelhado, alface e tomate) aplicada em todos os 6 pontos (`prato`, `prato-celular`, `prato-tela`, `prato-conversa`, `prato-mini` e `polaroide`) e etiquetas alinhadas no desktop e celular.
- 2026-12-23 — Capa de prévia `assets/img/og-cover.png` (1200×630) regerada a partir de `design-system/og-cover.html` na identidade v3.
- 2026-12-23 — Site transformado em PWA instalável (`manifest.webmanifest`, `sw.js`, ícones PNG `192`/`512`/`maskable` e `apple-touch-icon.png`).
- 2026-12-23 — Criados pacote do Figma (`design-system/figma/`), documentação das 13 telas internas (`docs/telas/`) e guia prático de implementação em Expo Go + PWA (`docs/EXPO-GO.md`).

- 2026-12-23 — Cálculo calórico do prato ilustrativo atualizado para a Tabela TACO/UNICAMP com feijão preto cozido com caldo: `570 kcal` (`205 + 131 + 224 + 10`) e macros `57 g P · 72 g C · 6 g G` (`570 kcal` exatos), sincronizado em `refeicao.html`, `saude.html` (`910 kcal`), `conversa-foto.html` (`1.480 kcal`), `index.html` e `docs/copy/fatos.md`.
- 2026-12-23 — Copy completa da página (`index.html`), prévia de link (`og-cover.html` / `og-cover.png`), PWA (`manifest.webmanifest`, `sw.js` `conekta-v4`) e funil (`docs/copy/`) promovida às variações mais concretas da doutrina `conekta-copywriting` (dor visível na abertura, cena real no WhatsApp/IAs/Família, oferta orientada a “Hoje vs. mês que vem” e 9 objeções com resposta na primeira frase).

## Open questions
- **Perguntas de produto pendentes para `docs/copy/fatos.md`:** regra de cancelamento da mensalidade, cobrança recorrente no Pix, migração Essential → Premium, necessidade de plano para quem recebe compartilhamento, e lembretes de vencimento/compromisso.
- **Tracking de `utm_*` no cadastro:** confirmar se `conekta-all.lovable.app` persiste os parâmetros `utm_*` repassados pelos links da página.
- **Domínio final:** ao sair da prévia no GitHub Pages, remover `noindex`, atualizar `og:url`/`og:image` e decidir sobre eventual pixel de anúncios.
