# Arquitetura e desempenho · Conekta_All

Como o site é montado e as regras para ele continuar leve. Quem chega vem de anúncio, no celular, muitas vezes em 4G: cada 100 KB a mais é gente que desiste antes de ver o título.

## 1. Princípio

**Site estático, sem etapa de build, sem dependência externa.** HTML, CSS e um JavaScript pequeno. Abre direto do disco, de qualquer hospedagem e de qualquer CDN, sem configurar nada. Não há framework, empacotador, `node_modules` nem requisição para terceiros.

Consequências práticas:
- Trocar de servidor = copiar a pasta.
- Nada quebra por atualização de dependência.
- O que está no repositório é exatamente o que o navegador recebe.

## 2. Estrutura de pastas

```
/
├── index.html                  página de apresentação (única página pública)
├── design-system/index.html    guia do design system (noindex)
├── assets/
│   ├── css/
│   │   ├── tokens.css          1º · todos os valores (cor por papel, tipo, espaço, raio, tempo)
│   │   ├── base.css            2º · fontes, reset, tipografia por uso, layout base
│   │   ├── components.css      3º · peças reutilizáveis
│   │   ├── screens.css         4º · kit das telas ilustrativas do app
│   │   ├── landing.css         5º · composição da página (só grades e posições)
│   │   └── guide.css           só o guia usa
│   ├── js/
│   │   ├── main.js             melhorias da página (defer)
│   │   └── guide.js            só o guia usa
│   ├── fonts/                  Fraunces e Manrope variáveis, subconjunto latino, WOFF2
│   └── img/                    favicon.svg, og-cover.png
├── docs/                       documentação (não é servida como página)
│   ├── HANDOFF-IA.md           instruções para outra IA desenhar/construir
│   ├── ARQUITETURA.md          este arquivo
│   ├── COPY.md                 como escrever + fatos do produto
│   ├── telas/                  modelos das 9 telas do app
│   └── capturas/               renderizações de conferência
├── scripts/serve.mjs           servidor local sem dependências
├── DESIGN.md                   brief de design, estados, decisões
├── AGENTS.md                   ponto de entrada para agentes de IA
└── README.md
```

## 3. Camadas de CSS (ordem obrigatória)

| Ordem | Arquivo | Pode conter | Não pode conter |
|---|---|---|---|
| 1 | `tokens.css` | Variáveis. Paleta bruta e papéis | Seletores de componente |
| 2 | `base.css` | `@font-face`, reset, tipografia por uso, `.container`, `.section`, `.stack` | Cor ou tamanho fora dos tokens |
| 3 | `components.css` | Peças com seus estados | Posição dentro de uma página específica |
| 4 | `screens.css` | Kit `.app-*` das telas ilustrativas | Qualquer coisa fora de `data-surface="app"` |
| 5 | `landing.css` | Grades e posições da página | **Nenhum valor novo** (cor, raio, tamanho de fonte) |

Regra de dependência: um arquivo só usa o que os anteriores definem. `landing.css` nunca redefine um token nem sobrescreve um componente.

Nomes de classe: `bloco`, `bloco__parte`, `bloco--variante`, estado com `is-` (`is-visible`, `is-scrolled`, `is-done`). Gancho de JavaScript sempre em `data-*` (`data-header`, `data-reveal`), nunca em classe de estilo.

## 4. Ordem de carga

```html
<head>
  1. meta charset, viewport, title, description
  2. preload das 2 fontes da primeira dobra (Fraunces normal, Manrope)
  3. 5 folhas de estilo, na ordem das camadas
  4. main.js com defer
</head>
```

- **CSS no `<head>`, completo.** Os cinco arquivos somam ~12 KB comprimidos; não compensa separar CSS crítico.
- **JS com `defer`.** Nunca bloqueia a pintura. Nenhum script em linha.
- **Fontes com `font-display: swap`.** O texto aparece na hora com a fonte do sistema e troca quando a da marca chega.
- **A Fraunces itálica não é pré-carregada:** só três palavras da página a usam.
- **Sem imagem na primeira dobra.** O aparelho é HTML/CSS; não há download para esperar.

## 5. JavaScript

Um arquivo, ~3 KB, quatro tarefas, todas opcionais:

| Tarefa | Como | Por que assim |
|---|---|---|
| Cabeçalho com fundo ao rolar | `IntersectionObserver` em uma sentinela no topo | Zero escuta de `scroll` |
| Revelar seções | `IntersectionObserver`, uma vez por elemento, depois `unobserve` | Não fica observando para sempre |
| Barra de ação do celular | `IntersectionObserver` nas zonas `data-hide-action-bar` | Nunca dois botões primários juntos |
| Repassar `utm_*` | Lê a URL uma vez e acrescenta aos links `data-app-link` | A origem do anúncio chega ao cadastro |

Regras:
- **Nenhuma escuta de `scroll`, `resize` ou `mousemove`.**
- **Nenhuma leitura de layout em laço** (`getBoundingClientRect`, `offsetHeight`).
- A classe `js` é posta pelo próprio `main.js`. Se o script falhar, nada fica escondido.
- Sem JavaScript: todo o conteúdo visível, perguntas abrem (`<details>` nativo), âncoras e links funcionam.

## 6. Regras para não travar

### Animação
- Animar **só `opacity` e `transform`**. Nunca `width`, `height`, `top`, `left`, `margin`, `box-shadow` ou `filter`.
- **Sem `backdrop-filter`** (desfoque de fundo): é o que mais derruba a rolagem em celular intermediário. O cabeçalho rolado tem fundo sólido.
- Sem animação em repouso (nada flutua, pulsa ou gira parado). Sem vídeo, sem carrossel automático.
- Tudo desligado em `prefers-reduced-motion: reduce`.

### Layout estável (zero salto)
- Telas ilustrativas têm **altura fixa** (`--height-device`, `--height-fragment`).
- Toda imagem leva `width` e `height`.
- Estados de interação não mudam o tamanho da peça.
- O brilho da primeira dobra é um gradiente estático em `::before`, sem imagem.

### Imagens (quando entrarem)
- Formato **WebP** (ou AVIF), 2× a largura exibida, **até 60 KB** por tela de aparelho.
- `loading="lazy"` e `decoding="async"` em tudo abaixo da primeira dobra.
- Ícones são SVG em um sprite único dentro do HTML: zero requisição.
- Nunca texto dentro de imagem.

### Rede
- **Zero requisição a terceiros.** Sem Google Fonts, sem CDN de ícones, sem biblioteca externa.
- Arquivos versionados por `?v=N` no `index.html`. Ao mudar um CSS ou JS, suba o número: o navegador busca a versão nova.
- Fontes em subconjunto latino (cobre o português inteiro).

### DOM
- Uma página, ~1.000 elementos. Não gere telas repetidas por script; o HTML é o que existe.

## 7. Orçamento de peso

Medido em 23/12/2026, comprimido com gzip:

| Item | Hoje | Teto |
|---|---|---|
| `index.html` | 12 KB | 20 KB |
| CSS da página (5 arquivos) | 12 KB | 20 KB |
| JavaScript | 1,3 KB | 5 KB |
| Fontes (3 arquivos WOFF2) | 173 KB | 180 KB |
| Imagens na primeira dobra | 0 KB | 0 KB |
| **Total da primeira visita** | **~200 KB** | **250 KB** |
| Requisições | 11 | 15 |
| Requisições a terceiros | 0 | 0 |

Metas de experiência (celular intermediário, 4G):

| Métrica | Meta |
|---|---|
| LCP (maior elemento visível) | < 2,0 s |
| CLS (salto de layout) | < 0,02 |
| INP (resposta ao toque) | < 100 ms |
| Bloqueio do fio principal | < 50 ms |

Estas metas ainda **não foram medidas em aparelho real**; o peso e a estrutura foram desenhados para alcançá-las. Meça depois de publicar no domínio final.

## 8. Como medir

1. **Peso:** `node scripts/serve.mjs`, abra as ferramentas do navegador › Rede, recarregue com cache desligado e confira total e número de requisições.
2. **Lighthouse** (Chrome › Ferramentas › Lighthouse), modo celular: desempenho, acessibilidade e boas práticas.
3. **Rolagem:** Ferramentas › Desempenho, CPU 4× mais lenta, grave uma rolagem do topo ao fim. Não deve haver tarefa longa (barra vermelha).
4. **Salto de layout:** Ferramentas › Renderização › “Regiões de mudança de layout”. Nada deve piscar ao carregar.
5. **Aparelho real:** abra a URL publicada em um celular Android intermediário, em 4G.

## 9. Se o site crescer

| Sinal | O que fazer |
|---|---|
| Mais de 3 páginas públicas | Extrair cabeçalho e rodapé com um gerador estático simples; manter as camadas de CSS |
| CSS da página acima de 20 KB | Juntar os cinco arquivos em um na publicação; remover o que não é usado |
| Entraram capturas reais | WebP, `width`/`height`, `loading="lazy"`; primeira dobra continua sem imagem pesada |
| Precisa de pixel de anúncio | Carregar depois da interação ou do `load`, nunca no `<head>`; decisão do dono, com aviso de privacidade |
| Precisa de formulário | Criar a peça “campo” no guia, com matriz de estados, antes de usar |

## 10. Publicação

- **Prévia:** GitHub Pages, direto da raiz do ramo `main`. O arquivo `.nojekyll` faz o GitHub servir os arquivos como estão.
- **Caminhos relativos** em tudo (`assets/css/…`): o site funciona em subpasta e em domínio próprio sem alteração.
- **Trocar de servidor:** copie a pasta inteira para Netlify, Vercel, Cloudflare Pages, Hostinger ou qualquer hospedagem de arquivos. Não há comando de build; a pasta de publicação é a raiz.
- **Ao ir para o domínio final:** remova `<meta name="robots" content="noindex">` do `index.html` e troque `og:image` por URL absoluta. Passo a passo no `README.md`.
- **Cache recomendado no servidor final:** `assets/fonts/*` por 1 ano (imutável); CSS e JS por 1 ano, já que mudam de endereço pelo `?v=N`; HTML sem cache longo.
