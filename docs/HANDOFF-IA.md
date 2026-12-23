# Handoff para IA · Conekta_All

> **Você é uma IA que vai desenhar ou construir telas e páginas do Conekta_All.** Leia este arquivo inteiro antes de escrever uma linha. Ele diz o que ler, em que ordem, o que é proibido e como conferir o próprio trabalho. Se algo aqui discordar do código, **o código vence** (`assets/css/tokens.css`): avise a pessoa e proponha a correção, não remende no lugar.

---

## 1. O produto em 5 linhas

- **O que é:** aplicativo que reúne agenda, dinheiro, saúde, rotina, casa e família, com IAs especializadas nos planos pagos.
- **Para quem:** adultos que cuidam da própria rotina e da rotina da família. Não são técnicos.
- **De onde chegam:** anúncio no Instagram/Facebook, no celular, sem conhecer o produto.
- **O que a página precisa fazer:** em 3 segundos dizer que um aplicativo substitui dez; em uma rolagem levar à escolha do plano.
- **Uma ação por tela:** `Ver planos e preços` → escolher plano → cadastro no aplicativo.

## 2. Ordem de leitura

| # | Arquivo | O que você tira dele |
|---|---|---|
| 1 | `DESIGN.md` | Brief: produto, público, voz, humor visual, restrições, lista de estados, decisões já tomadas e perguntas em aberto |
| 2 | `assets/css/tokens.css` | Todos os valores permitidos: cor por papel, tipo, espaço, raio, sombra, tempo |
| 3 | `design-system/index.html` | O guia renderizado: fundações, regras de interação, matriz de estados de cada peça, índice de componentes |
| 4 | `assets/css/components.css` | As peças prontas (botão, link, chip, cartão, plano, pergunta, barra de ação, aparelho…) |
| 5 | `docs/telas/README.md` + os 9 modelos | Como montar uma tela do aplicativo: esqueleto, kit, dados, regras |
| 6 | `docs/COPY.md` | Como escrever: regra dos 3 segundos, matriz dor → público → promessa, lista do que é fato |
| 7 | `docs/ARQUITETURA.md` | Estrutura de pastas, ordem de carga e orçamento de desempenho |
| 8 | `index.html` | A página de referência, com tudo aplicado |

## 3. Regras inegociáveis

Quebrar qualquer uma destas é erro, não escolha de estilo.

1. **Cor só por papel.** Nada de hexadecimal, `rgb()` ou nome de cor em componente ou página. Use `var(--color-…)`. Precisa de uma cor que não existe? Ela vira token primeiro (seção 8).
2. **Um botão primário por tela visível.** Se há dois preenchidos no mesmo enquadramento, a tela não decidiu.
3. **Nenhum estado muda o tamanho da peça.** Hover, foco, carregando, selecionado e aberto mantêm largura e altura. Selecionar nunca muda o peso da fonte.
4. **Hover mais discreto que selecionado.** Peça com borda: no hover só a borda muda.
5. **Foco só pelo teclado** (`:focus-visible`), anel de 2px afastado 3px.
6. **Alvo de toque ≥ 44×44px.** Texto com contraste ≥ 4,5:1.
7. **Título principal em até 3 linhas no celular** (360px). Sem linha final de uma palavra só.
8. **Zero rolagem horizontal** de 360px a 1920px.
9. **A página funciona sem JavaScript.** O script só melhora.
10. **Respeitar `prefers-reduced-motion`.** Animar só `opacity` e `transform`.
11. **Nenhum fato inventado.** Preço, prazo, número de IAs, recurso e limite só os que estão em `docs/COPY.md` › Fatos. Sem contagem de usuários, avaliações, “mais vendido”, urgência ou promessa de resultado.
12. **A IA propõe, a pessoa confirma.** Em qualquer tela com IA, a resposta termina em pergunta com `Confirmar` e `Corrigir`.
13. **Recurso pago aparece rotulado** (“Premium”, “PRO”). Nunca mostrar como se fosse de todos os planos.
14. **Um conjunto de ícones só:** traço 1.75, pontas redondas, 24×24, no sprite do `index.html`. Sem emoji como ícone.
15. **Português do Brasil, 100% acentuado, tratamento por “você”.**

## 4. UI · o que usar

### 4.1 Contextos de superfície
Troque o contexto com um atributo; os mesmos componentes se adaptam.

| Contexto | Como ligar | Onde | Cor forte única |
|---|---|---|---|
| Noite (padrão) | nada | Página inteira | Ouro (`--color-primary`) |
| Papel | `data-surface="paper"` | Planos e perguntas (momento de decisão) | Marinho |
| App | `data-surface="app"` | Dentro das telas ilustrativas | Verde-água |

**Por que estas cores:** marinho e ouro são a identidade do anúncio e do site original, então quem clica reconhece a marca. Marinho é a cor de confiança mais usada em finanças e organização; verde-água é comum em saúde e bem-estar. O ouro como destaque é escolha da marca, não convenção do segmento. Não foi feito comparativo formal com concorrentes.

Verde, âmbar e coral são **status** (ok, atenção, alerta), nunca decoração.

### 4.2 Tipografia
| Uso | Classe | Fonte |
|---|---|---|
| Título da dobra | `.text-display` | Fraunces 500 |
| Título de seção | `.text-headline` | Fraunces 500 |
| Título de recurso | `.text-title-lg` | Fraunces 500 |
| Título de cartão | `.text-title` | Manrope 700 |
| Texto de apoio | `.text-body-lg` | Manrope 400 |
| Texto | (padrão) | Manrope 400 |
| Condição, legenda | `.text-small`, `.text-caption` | Manrope 400 |
| Rótulo acima do título | `.eyebrow` | Manrope 700, caixa alta |
| Palavra em destaque | `.text-emphasis` dentro do título | Fraunces itálico + cor de acento |

No máximo **uma** palavra ou expressão em destaque por título. Preços e horários com `font-variant-numeric: tabular-nums`.

### 4.3 Componentes
Consulte o índice em `design-system/index.html#indice`. Resumo de quando usar cada um:

| Peça | Classe | Use quando | Não use quando |
|---|---|---|---|
| Botão primário | `.btn.btn--primary` | É a próxima ação da tela | Já existe outro primário à vista |
| Botão secundário | `.btn.btn--secondary` | Ação de mesmo nível que não é a principal | — |
| Botão de texto | `.btn.btn--text` | Ação discreta (“Entrar”) | A ação leva a outra página de conteúdo (use link) |
| Link com seta | `.link` | Leva para fora da seção (Manual, Termos) | É a ação principal |
| Chip | `.chip` (+ `--accent`, `--success`, `--warn`, `--danger`) | Informar um rótulo ou status | Precisa ser clicável |
| Cartão | `.card` | Agrupar um assunto com título e texto | O conteúdo é uma lista longa (use lista numerada) |
| Lista de checagem | `.checklist` | 3 a 5 fatos curtos | Mais de 6 itens |
| Lista numerada | `.numbered` | As 15 IAs | Itens sem ordem ou contagem relevante |
| Prova | `.proof` | Fatos que tiram o atrito, ao lado de um botão | Argumento ou opinião |
| Aviso | `.notice` | Dizer um limite logo depois de uma promessa | Erro de sistema |
| Plano | `.plan` (+ `--featured`) | Seção de planos, sempre em papel | Fora do contexto papel |
| Pergunta | `.faq__item` (`<details>`) | Objeção de quem está decidindo | Conteúdo essencial (não esconda) |
| Faixa | `.band` | Garantia ou fechamento | Mais de uma por seção |
| Aparelho | `.device` | A tela é o assunto da seção | Só ilustra um cartão (use `.fragment`) |
| Barra de ação | `.action-bar` | Uma por página, celular | Desktop |

### 4.4 Layout
- Tudo dentro de `.container` (72rem + margem `--gutter`).
- Seção = `.section` (respiro `--section-y`). Alternar fundo com `.section--surface`.
- Linha de recurso = `.feature` (texto + aparelho; `--reverse` inverte no desktop). No celular o texto vem **sempre antes** do aparelho.
- Grades: `.pillars` (4), `.trio` (3), `.plans` (3), `.privacy-grid` (2). Todas viram 1 coluna no celular.
- Espaço: mais apertado dentro do grupo, mais largo entre grupos. Use a escala `--space-*`; não invente valor.

## 5. UX · como decidir

### 5.1 Hierarquia de cada dobra
Responda antes de desenhar: **o que a pessoa vê primeiro? É o mais importante? Qual é a próxima ação?** Se tudo chama atenção, acalme o secundário (cor apagada, peso menor) em vez de aumentar o principal.

### 5.2 Ordem da página (e o porquê)
| # | Seção | Trabalho |
|---|---|---|
| 1 | Primeira dobra | Dor + público + promessa; botão para os planos; prova de atrito zero |
| 2 | Menos aplicativos | Agitar a dor (várias assinaturas) e mostrar o que cabe dentro |
| 3 | Por dentro | Primeira prova visual: o dia em uma tela |
| 4 | Agenda e finanças | Os dois usos mais frequentes |
| 5 | WhatsApp | O mecanismo que mais diferencia; “confira e confirme” |
| 6 | Clima | Recurso de apoio, curto |
| 7 | As 15 IAs | Amplitude, com o aviso de limites colado |
| 8 | Vida de verdade | Saúde, casa, SOS |
| 9 | Planos (papel) | Decisão: três cartões, um destaque, garantia logo abaixo |
| 10 | Perguntas (papel) | Objeções de preço, reembolso, privacidade, IA |
| 11 | Privacidade | Confiança, com os limites ditos |
| 12 | Fechamento | Uma última porta para os planos |

Mecanismo (IAs, Radar, WhatsApp) só aparece **depois** de a pessoa ter se reconhecido na dor.

### 5.3 Estados
Antes de desenhar qualquer tela nova, escreva a lista de estados em palavras e mostre à pessoa: **dados** (padrão, vazio, um, muitos, texto longo, campo ausente), **sistema** (carregando, não carregou, offline, lento, sem JS, movimento reduzido), **atividade**, **pessoas** (primeira vez, retorno, outra pessoa) e **interação**. Marque cada um como *aplica*, *não se aplica (motivo)* ou *pergunta em aberto*. A lista desta página está em `DESIGN.md` › States.

Use dados bagunçados: nome comprido, valor grande, mais de uma pessoa. Dado arrumado esconde bug de corte.

### 5.4 Conteúdo
- Botão = verbo + objeto (“Ver planos e preços”, “Quero o Premium”). Proibido “Saiba mais”, “Enviar”, “Clique aqui”.
- Link diz o destino (“Ver a Agenda no Manual”).
- Limite dito logo depois da promessa (aviso das IAs, aviso de segurança).
- Erro, quando existir, diz o que aconteceu, o que fazer e quem faz. Nunca disfarce falha de pausa.

### 5.5 Movimento
Hover entra em 150ms e sai em 250ms. Abrir 350ms, fechar 250ms. Clique sem transição. Revelar ao rolar: 600ms, uma vez, só `opacity` + `translateY`. Nada gira, pulsa ou flutua em repouso.

## 6. Receitas

### Nova seção na página
1. Escreva o trabalho da seção e a ação que ela pede (ou “nenhuma”).
2. Escreva o texto primeiro, com `docs/COPY.md`. Título em até 3 linhas no celular.
3. Monte com `.section` › `.container` › `.section-head` + peças existentes.
4. Precisa de uma peça nova? Seção 8 antes de usar.
5. Confira com a lista da seção 7.

### Nova tela do aplicativo
1. Copie o esqueleto de `docs/telas/README.md`.
2. Monte só com as peças do kit (`.app-*`). Altura fixa: se não couber, tire uma linha.
3. Inclua um texto longo, um número grande e uma segunda pessoa nos dados.
4. Escreva o `aria-label` que descreve a tela em uma frase.
5. Crie `docs/telas/NN-nome.md` no mesmo formato e acrescente a linha no índice.

### Mudar uma cor, fonte ou tamanho
Mude **só** em `assets/css/tokens.css`. Liste as telas afetadas antes de aplicar e confira o guia (`design-system/index.html`), que lê os valores do próprio CSS.

## 7. Conferência antes de entregar

Renderize e **olhe** (não basta ler o código), em 1280px e em 375px.

- [ ] Vejo primeiro o mais importante; há uma próxima ação clara.
- [ ] No máximo um botão primário por enquadramento.
- [ ] Nenhuma área morta nem grupo espremido; colunas de linhas repetidas alinham.
- [ ] Nada muda de tamanho em hover, foco, seleção, abrir ou carregar.
- [ ] Texto pequeno legível sobre fundo tingido; uma cor forte por contexto.
- [ ] Nenhum título com mais de 3 linhas no celular nem com última linha de uma palavra.
- [ ] Zero rolagem horizontal em 360, 375, 768, 1024, 1280 e 1920px.
- [ ] Alvos de toque ≥ 44px; navegação inteira por teclado com anel de foco visível.
- [ ] Funciona com JavaScript desligado e com movimento reduzido.
- [ ] `grep` por `#` + hexadecimal em `components.css`, `screens.css`, `landing.css`, `base.css`: zero resultados.
- [ ] Todo fato confere com `docs/COPY.md` › Fatos. Toda conta das telas fecha.
- [ ] Peso dentro do orçamento de `docs/ARQUITETURA.md`.
- [ ] Decisão nova registrada em `DESIGN.md` › Decisions log; peça nova no índice do guia.

## 8. Quando falta alguma coisa

- **Falta um token** (cor, tamanho, raio): proponha o nome por papel (`--color-info-bg`, não `--blue-100`), o valor nos três contextos e onde será usado. Mostre à pessoa. Só depois use.
- **Falta um componente:** veja se um existente com uma variante resolve. Se não, desenhe-o no guia com legenda (regra e porquê), exemplos reais e **matriz de estados** (variantes × normal, hover, pressionado, foco, desabilitado, carregando, selecionado), acrescente ao índice e só então use na página.
- **Mudar uma peça compartilhada:** liste todas as telas que a usam antes de mudar. Uma mudança “pequena” no botão redesenha a página inteira.
- **Dúvida que é da pessoa** (direção visual aberta, fato de produto, texto legal): **pare e pergunte.** Não decida por ela nem “para adiantar”.

## 9. O que nunca fazer

- Sobrescrever token dentro do CSS de uma página.
- Sombra em cartão que está no fluxo da página (sombra é só para o que flutua).
- Gradiente roxo/azul/magenta, brilho neon, vidro desfocado, partículas, emoji como ícone.
- `backdrop-filter`, vídeo em autoplay, carrossel automático, fonte ou script de CDN.
- Texto dentro de imagem. Imagem sem `width` e `height`.
- Banner no topo para um problema de um item só.
- Depoimento, selo, contagem ou nota que a pessoa dona do produto não forneceu.
- Imitar a interface de outro produto (WhatsApp, Google) dentro das telas.
