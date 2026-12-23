# Conekta_All · página de apresentação

Reconstrução da página `conekta-all.lovable.app/conheca` como site estático, com design system próprio, copy reescrito e as telas do aplicativo recriadas em HTML/CSS.

- **Site:** `index.html`
- **Guia do design system:** `design-system/index.html`
- **Sem build, sem dependências:** HTML, CSS e ~3 KB de JavaScript. Cerca de 200 KB na primeira visita, zero requisição a terceiros.

> Esta é uma **prévia**. A página leva `noindex` e todos os botões de cadastro, Manual, Termos e Privacidade apontam para o aplicativo no endereço atual.

## Ver localmente

```bash
node scripts/serve.mjs
```

Abra `http://localhost:4173`. O guia fica em `http://localhost:4173/design-system/`.

Também funciona abrindo o `index.html` direto no navegador.

## Documentação

| Arquivo | Para quê |
|---|---|
| [`DESIGN.md`](DESIGN.md) | Brief de design, lista de estados, decisões e perguntas em aberto |
| [`docs/HANDOFF-IA.md`](docs/HANDOFF-IA.md) | Instruções para outra IA desenhar ou construir telas seguindo o sistema |
| [`docs/ARQUITETURA.md`](docs/ARQUITETURA.md) | Estrutura, camadas de CSS, regras e orçamento de desempenho |
| [`docs/COPY.md`](docs/COPY.md) | Como escrever e a lista de fatos do produto |
| [`docs/telas/`](docs/telas/README.md) | Modelos das 9 telas do aplicativo |
| [`AGENTS.md`](AGENTS.md) | Ponto de entrada para agentes de IA |

## Trocar de servidor

O site é uma pasta de arquivos. Não há comando de build; a pasta de publicação é a raiz do repositório.

| Hospedagem | Como |
|---|---|
| GitHub Pages | Settings › Pages › Deploy from a branch › `main` / `(root)` |
| Netlify, Vercel, Cloudflare Pages | Importar o repositório; build command vazio; output directory `.` |
| Hospedagem comum (cPanel, Hostinger) | Enviar todos os arquivos para `public_html` |

Os caminhos são relativos, então funciona em subpasta e em domínio próprio sem alterar nada.

## Ao ir para o domínio final

1. **Liberar para o Google:** apague a linha `<meta name="robots" content="noindex" />` do `index.html`.
2. **Prévia do link:** troque `og:image` para a URL completa, por exemplo `https://seudominio.com.br/assets/img/og-cover.png?v=1`, e acrescente `<meta property="og:url" content="https://seudominio.com.br/" />`.
3. **Endereço do aplicativo:** se o aplicativo mudar de endereço, localize e substitua `https://conekta-all.lovable.app` no `index.html` (24 ocorrências).
4. **Logo oficial:** substitua o SVG da classe `brand__mark` (cabeçalho e rodapé do `index.html`) e o `assets/img/favicon.svg`.
5. **Capturas reais (opcional):** troque o conteúdo de um `.device` por `<img class="device__screen">` (instruções em `docs/telas/README.md`).

## Ao mudar CSS ou JavaScript

Suba o número em `?v=1` nas linhas correspondentes do `index.html`, para o navegador buscar a versão nova.

## O que a página não faz

- Não coleta dados e não tem formulário.
- Não carrega pixel nem script de rastreamento. O `main.js` só repassa os parâmetros `utm_*` da visita aos links que levam ao aplicativo.
- Não cobra: a compra acontece no aplicativo.

## Créditos

- Marca, produto, preços e textos legais: Conekta_All.
- Fontes: [Fraunces](https://github.com/undercasetype/Fraunces) e [Manrope](https://github.com/sharanda/manrope), licença SIL Open Font License 1.1 (arquivos em `assets/fonts/`).
- Processo de design: skills `craft` (diego3g/craft).
