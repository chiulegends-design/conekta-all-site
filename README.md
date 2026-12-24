# Conekta · página de apresentação, design system e PWA

Reconstrução da página `conekta-all.lovable.app/conheca` como site estático e **PWA instalável** (`manifest.webmanifest` + `sw.js`), com marca oficial **Conekta**, design system documentado, funil de copy em 9 etapas, pacote para Figma, 13 telas internas em HTML/CSS e guia para levar o app ao **Expo Go**.

- **Site (PWA):** `index.html`
- **Guia do design system:** `design-system/index.html`
- **Pacote para o Figma:** `design-system/figma/`
- **Sem build, sem dependências:** HTML, CSS, JavaScript puro e zero requisição a terceiros.

> Esta é uma **prévia** no ramo `redesenho`. A página leva `noindex` e todos os botões de cadastro, Manual, Termos e Privacidade apontam para o aplicativo em `conekta-all.lovable.app`.

## Ver localmente

```bash
node scripts/serve.mjs
```

- Página principal (PWA): `http://localhost:4173`
- Guia de design: `http://localhost:4173/design-system/`
- Capa do link (OG 1200 × 630): `http://localhost:4173/design-system/og-cover.html`

### Scripts de manutenção

```bash
node scripts/telas.mjs   # atualiza as 13 telas em index.html e design-system/index.html
node scripts/textos.mjs  # regera docs/copy/textos-da-pagina.md com todos os textos numerados
```

## Documentação

| Arquivo | Para quê |
|---|---|
| [`DESIGN.md`](DESIGN.md) | Brief de design, superfícies, estados, registro de decisões e perguntas em aberto |
| [`docs/HANDOFF-IA.md`](docs/HANDOFF-IA.md) | Regras inegociáveis de UI/UX, receitas e checklist antes de entregar |
| [`docs/ARQUITETURA.md`](docs/ARQUITETURA.md) | Estrutura de pastas, camadas de CSS, PWA (manifesto + Service Worker) e desempenho |
| [`docs/copy/README.md`](docs/copy/README.md) | Mapa do funil em 9 etapas, textos numerados e [`fatos.md`](docs/copy/fatos.md) |
| [`docs/telas/README.md`](docs/telas/README.md) | Especificação das **13 telas internas** do aplicativo |
| [`docs/EXPO-GO.md`](docs/EXPO-GO.md) | Passo a passo para transformar as telas em app **Expo Go (iOS/Android) + PWA** |
| [`design-system/figma/README.md`](design-system/figma/README.md) | Como importar tokens (`tokens.json`), SVGs, ícones 3D e quadros no Figma |
| [`AGENTS.md`](AGENTS.md) | Ponto de entrada para agentes de IA |

## Trocar de servidor (com PWA)

O site é uma pasta estática sem etapa de build. Para o PWA funcionar em produção, publique em qualquer hospedagem com **HTTPS**:

| Hospedagem | Como |
|---|---|
| GitHub Pages | Settings › Pages › Deploy from a branch › `main` / `(root)` |
| Cloudflare Pages, Netlify, Vercel | Importar o repositório; build command vazio; output directory `.` |
| Hospedagem comum (cPanel, Hostinger) | Enviar todos os arquivos para `public_html` com SSL/HTTPS ativo |

Os caminhos são relativos (`./`, `assets/...`), então o site e o Service Worker funcionam tanto em subpasta quanto em domínio próprio.

## Ao ir para o domínio final

1. **Liberar para o Google:** apague a linha `<meta name="robots" content="noindex" />` do `index.html`.
2. **Prévia do link:** troque `og:url` e `og:image` no `index.html` para a URL completa do domínio final e suba o `?v=` sempre que atualizar `assets/img/og-cover.png`.
3. **Endereço do aplicativo:** se o aplicativo mudar de endereço, substitua `https://conekta-all.lovable.app` no `index.html`.
4. **Cache e Service Worker:** ao alterar CSS, JS ou imagens, suba o `?v=` no `index.html` e a constante `CACHE` em `sw.js`.

## O que a página não faz

- Não coleta dados pessoais e não tem formulário.
- Não carrega pixel nem script de rastreamento. O `main.js` só repassa `utm_*` da visita aos links `data-app-link`.
- Não cobra: o cadastro e o pagamento acontecem no aplicativo.

## Créditos

- Marca, produto, preços e textos legais: Conekta.
- Fontes: **Gabarito** e **Manrope** (licença SIL Open Font License 1.1, arquivos locais em `assets/fonts/`).
