# AGENTS.md · Conekta

Ponto de entrada para agentes de IA que vão trabalhar neste repositório.

**Leia primeiro, nesta ordem:**

1. [`docs/HANDOFF-IA.md`](docs/HANDOFF-IA.md) — o que ler, regras inegociáveis de UI/UX, receitas e conferência antes de entregar.
2. [`DESIGN.md`](DESIGN.md) — brief, estados, decisões e perguntas em aberto.
3. [`docs/ARQUITETURA.md`](docs/ARQUITETURA.md) — estrutura, camadas de CSS, PWA e orçamento de desempenho.
4. [`docs/copy/README.md`](docs/copy/README.md) e [`docs/copy/fatos.md`](docs/copy/fatos.md) — funil de 9 etapas, textos numerados e a única lista de fatos permitidos (use a skill `.agents/skills/conekta-copywriting/SKILL.md` antes de mudar qualquer texto).
5. [`docs/telas/README.md`](docs/telas/README.md) — modelos das 13 telas internas do aplicativo.
6. [`docs/EXPO-GO.md`](docs/EXPO-GO.md) — guia para transformar o design system e as telas em aplicativo Expo Go + PWA.

**Em uma frase:** site estático e PWA sem build; o nome da marca é só **Conekta**; todo valor vem de `assets/css/tokens.css`; um botão primário por tela; nenhum estado muda o tamanho da peça; nenhum fato inventado; renderize e olhe antes de entregar.

**Scripts locais (sem dependências):**
- `node scripts/serve.mjs` → abre o site em `http://localhost:4173` e o guia em `/design-system/`.
- `node scripts/telas.mjs` → injeta as 13 telas de `design-system/telas/` em `index.html` e `design-system/index.html`.
- `node scripts/textos.mjs` → regera a lista numerada de textos em `docs/copy/textos-da-pagina.md`.

**Não fazer sem pedir:** publicar no ramo `main`, remover o `noindex`, adicionar script de rastreamento, trocar preço ou texto legal.
