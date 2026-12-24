# Arquitetura, PWA e desempenho · Conekta

Como o site é organizado, como funciona o PWA e as regras para continuar rápido no celular em 4G.

## 1. Princípio

**Site estático + PWA, sem etapa de build e sem dependência externa.** HTML, CSS, JavaScript puro, `manifest.webmanifest` e `sw.js`. Não há framework, empacotador, `node_modules` nem requisições a terceiros.

Consequências práticas:
- Trocar de hospedagem = copiar a pasta inteira.
- O que está no repositório é exatamente o que o navegador recebe.
- Instalável no celular (Android/iOS) e com fallback offline imediato.

## 2. Estrutura de pastas

```text
/
├── index.html                        página de apresentação (única página pública)
├── manifest.webmanifest              manifesto PWA (nome, ícones, display standalone, atalhos)
├── sw.js                             Service Worker (shell em cache + stale-while-revalidate)
├── design-system/
│   ├── index.html                    guia do design system (noindex)
│   ├── og-cover.html                 fonte HTML da capa de prévia (1200 × 630)
│   ├── telas/                        fonte única das 13 telas do app + _abas, _conversa, _icones
│   ├── 3d/                           fontes HTML/Blender dos papéis e da nota fiscal
│   └── figma/                        tokens.json, quadros 01..05 (inclui 05-efeito-em-quadros.png)
├── assets/
│   ├── css/
│   │   ├── tokens.css                1º · todos os valores (paleta e 5 superfícies)
│   │   ├── base.css                  2º · fontes WOFF2, reset, tipografia, utilitários
│   │   ├── components.css            3º · peças reutilizáveis com estados
│   │   ├── screens.css               4º · kit .ui-* das 13 telas do aplicativo
│   │   ├── landing.css               5º · composição e seções da página
│   │   └── guide.css                 só o guia usa
│   ├── js/
│   │   ├── main.js                   interações, WAAPI, utm_* e registro do sw.js (defer)
│   │   └── guide.js                  só o guia usa (lê valores e contrastes do CSS)
│   ├── fonts/                        Gabarito e Manrope variáveis (latino, WOFF2)
│   └── img/
│       ├── marca/                    SVGs oficiais da marca Conekta
│       ├── pwa/                      icon-192.png, icon-512.png, icon-maskable-512.png, apple-touch-icon.png
│       ├── 3d/                       24 ícones 3D + 4 ícones de clima (WebP)
│       ├── cena/                     abertura e prato (AVIF + WebP) + espiral.svg
│       ├── vida/                     12 objetos soltos da cena de organização (WebP desktop/celular)
│       └── og-cover.png              capa 1200 × 630 para compartilhamento
├── docs/
│   ├── HANDOFF-IA.md                 regras de UI/UX e conferência
│   ├── ARQUITETURA.md                este arquivo
│   ├── EXPO-GO.md                    guia completo para app Expo Go + PWA
│   ├── copy/                         funil em 9 etapas, fatos.md e textos-da-pagina.md
│   ├── telas/                        documentação das 13 telas internas
│   └── capturas/                     renderizações de conferência
├── scripts/
│   ├── serve.mjs                     servidor estático local (porta 4173, suporta .avif e .webmanifest)
│   ├── telas.mjs                     injeta design-system/telas/ nas páginas HTML
│   └── textos.mjs                    gera docs/copy/textos-da-pagina.md a partir do index.html
├── .agents/skills/conekta-copywriting/  skill com a doutrina de copy
├── DESIGN.md
├── AGENTS.md
└── README.md
```

## 3. Camadas de CSS (ordem obrigatória)

| Ordem | Arquivo | Pode conter | Não pode conter |
|---|---|---|---|
| 1 | `tokens.css` | Variáveis: paleta bruta e papéis das 5 superfícies | Seletores de componente |
| 2 | `base.css` | `@font-face`, reset, tipografia, `.container`, `.section`, `.stack` | Cor ou tamanho fora dos tokens |
| 3 | `components.css` | Peças compartilhadas com estados | Posição específica de uma página |
| 4 | `screens.css` | Kit `.ui-*` das telas internas | Estilos fora de `data-surface="app"` |
| 5 | `landing.css` | Grades, ritmo e animações da página | Hexadecimal/RGB solto ou redefinição de token |

Regra: ganchos de JavaScript usam sempre `data-*` (`data-order`, `data-inside`, `data-talk`, `data-turn`, `data-action-bar`, `data-app-link`), nunca classes visuais.

## 4. Ordem de carga e rede

1. `manifest.webmanifest`, `favicon.svg`, `apple-touch-icon.png` e `preload` das 2 fontes (`Gabarito` e `Manrope` WOFF2, ~59 KB juntas).
2. 5 folhas de CSS na ordem exata das camadas (`?v=3`).
3. `main.js` com `defer` (nunca bloqueia a primeira pintura).
4. Cena da abertura com `<picture>` (AVIF primeiro, fallback WebP, versão menor para celular, `fetchpriority="high"`).
5. Todas as imagens abaixo da dobra com `loading="lazy"`, `decoding="async"`, `width` e `height` explícitos.
6. **Zero requisições a terceiros.**

## 5. JavaScript (`assets/js/main.js`)

Responsabilidades enxutas, todas progressivas:
- **Cabeçalho (`data-header`):** `IntersectionObserver` em sentinela no topo (zero listener de `scroll`).
- **Da bagunça ao lugar certo (`data-order`):** animações CSS sincronizadas via WAAPI (`getAnimations`), disparadas e revertidas por 3 marcas `IntersectionObserver`; aplica `playbackRate` síncrono ao sair de estado parado/finalizado e `updatePlaybackRate` enquanto já está rodando.
- **Por dentro (`data-inside`):** leque em roda 3D com arraste 1:1 (Pointer Events), abas por teclado, rotação automática por CSS `@keyframes turn` + `animationend` e botão `Pausar / Girar`.
- **WhatsApp (`data-talk`):** 4 exemplos com abas, rotação automática pausável (`--gradient-line` + `Pausar / Girar`) e pausa automática ao passar o mouse ou focar.
- **Família (`role="switch"`):** alternância acessível de `aria-checked`.
- **Barra do celular (`data-action-bar`):** visível apenas fora das zonas `data-hide-action-bar`.
- **Origem (`utm_*`):** repassa apenas parâmetros `utm_*` aos links `data-app-link`.
- **PWA (`sw.js`):** registrado após `window.load` apenas em `https:` ou `localhost`.

## 6. Arquitetura PWA

- **`manifest.webmanifest`:** caminhos relativos (`start_url: "./"`, `scope: "./"`), `display: "standalone"`, `theme_color: "#d6e6ff"`, `background_color: "#ffffff"`, ícones `192 × 192`, `512 × 512` e `512 × 512 maskable`.
- **`sw.js`:** cache versionado (`conekta-v3`) pré-carregando o shell mínimo (HTML, CSS, JS, fontes, logos e ícones PWA).
  - Navegações HTML: *network-first* com fallback para o cache offline.
  - Ativos do mesmo domínio: *stale-while-revalidate* (resposta imediata + atualização em segundo plano).
  - Requisições externas (`conekta-all.lovable.app`) nunca são interceptadas.
- **Atualização de versão:** sempre que alterar CSS, JS ou imagens principais, incremente `?v=` no `index.html` e o nome do cache `CACHE` em `sw.js`.

## 7. Regras de desempenho e movimento

- Animar apenas `opacity` e `transform`.
- Sem `backdrop-filter`, sem escuta de `scroll`/`resize`/`mousemove`, sem `setInterval` para carrosséis.
- Tudo desligado ou simplificado em `prefers-reduced-motion: reduce`.
- Metas em celular 4G: **LCP < 2,0 s**, **CLS < 0,02**, **INP < 100 ms**, **0 requisições externas**.
