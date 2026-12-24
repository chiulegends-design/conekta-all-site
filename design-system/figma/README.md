# Pacote para o Figma · Conekta

Arquivos prontos para levar o design system e as telas do Conekta para o Figma sem recriar medidas nem cores na mão.

## Conteúdo desta pasta

| Arquivo | O que é | Como usar no Figma |
|---|---|---|
| [`tokens.json`](tokens.json) | Todos os valores de [`assets/css/tokens.css`](../../assets/css/tokens.css) (paleta, 5 superfícies, pessoas, tipografia, espaço, raio, layout, tempos e sombras) | Importe com o plugin **Tokens Studio for Figma** ou via importação JSON de **Variables** |
| [`01-pagina-desktop.png`](01-pagina-desktop.png) | Página completa em desktop (`1440 px`) | Referência de composição e hierarquia |
| [`02-pagina-celular.png`](02-pagina-celular.png) | Página completa em celular (`390 px`) | Referência mobile-first |
| [`03-guia-design-system.png`](03-guia-design-system.png) | Guia de design renderizado (`design-system/index.html`) | Referência de peças, contrastes e matriz de estados |
| [`04-telas-app.png`](04-telas-app.png) | As 13 telas internas do aplicativo lado a lado (`402 × 874 px`) | Referência direta para desenhar/prototipar o app |
| [`05-efeito-em-quadros.png`](05-efeito-em-quadros.png) | Os 5 quadros do efeito *Da bagunça ao lugar certo* (`1600 × 900`) | Exibido também no guia (`design-system/index.html#movimento`) |

## Ativos vetoriais e 3D (já no repositório)

- **Marca em vetor (SVG):** [`assets/img/marca/`](../../assets/img/marca/) (`conekta.svg`, `conekta-escuro.svg`, `palavra.svg`, `simbolo.svg`, `simbolo-escuro.svg`) e [`assets/img/app-icone.svg`](../../assets/img/app-icone.svg).
- **Ícones de linha (SVG):** [`design-system/telas/_icones.html`](../telas/_icones.html) (grade `24 × 24`, traço `1,75`, pontas redondas).
- **Família de 24 ícones 3D:** [`assets/img/3d/`](../../assets/img/3d/) (WebP com fundo transparente).
- **Fontes:** **Gabarito** (títulos e números grandes, peso 800) e **Manrope** (texto e UI, pesos 400–800) — disponíveis no Google Fonts e no Figma por padrão, e também em [`assets/fonts/`](../../assets/fonts/).

## Passo a passo rápido no Figma

1. Crie um arquivo novo no Figma e ative as fontes **Gabarito** e **Manrope**.
2. Abra o **Tokens Studio** (ou importador de Variables), carregue `tokens.json` e crie os modos de superfície: `claro`, `sky`, `royal`, `night` e `app`.
3. Arraste os SVGs de `assets/img/marca/` e os ícones de `assets/img/3d/` para uma página **Fundação & Ativos**.
4. Use `04-telas-app.png` junto com as especificações de [`docs/telas/`](../../docs/telas/README.md) para montar componentes reutilizáveis (`402 × 874 px`).
5. **Fonte da verdade:** se algum valor divergir entre o Figma e o site, prevalece [`assets/css/tokens.css`](../../assets/css/tokens.css).
