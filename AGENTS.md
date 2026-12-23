# AGENTS.md · Conekta_All

Ponto de entrada para agentes de IA que vão trabalhar neste repositório.

**Leia primeiro, nesta ordem:**

1. [`docs/HANDOFF-IA.md`](docs/HANDOFF-IA.md) — o que ler, regras inegociáveis de UI/UX, receitas e conferência antes de entregar.
2. [`DESIGN.md`](DESIGN.md) — brief, estados, decisões e perguntas em aberto.
3. [`docs/ARQUITETURA.md`](docs/ARQUITETURA.md) — estrutura, camadas de CSS e orçamento de desempenho.
4. [`docs/COPY.md`](docs/COPY.md) — como escrever e a lista de fatos permitidos.
5. [`docs/telas/README.md`](docs/telas/README.md) — modelos das telas do aplicativo.

**Em uma frase:** site estático sem build; todo valor vem de `assets/css/tokens.css`; um botão primário por tela; nenhum estado muda o tamanho da peça; nenhum fato inventado; renderize e olhe antes de entregar.

**Rodar localmente:** `node scripts/serve.mjs` e abrir `http://localhost:4173`.

**Não fazer sem pedir:** publicar em produção, remover o `noindex`, adicionar script de rastreamento, trocar preço ou texto legal.
