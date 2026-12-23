# DESIGN.md · Conekta_All (página de apresentação)

> Se este arquivo e o código discordarem, o código (`assets/css/tokens.css`) vence até decisão explícita do dono.

## Product
Página de apresentação e venda do **Conekta_All**, aplicativo que reúne agenda, dinheiro, saúde, rotina, casa e família em um só lugar, com IAs especializadas nos planos pagos.
- **Origem:** reconstrução de `conekta-all.lovable.app/conheca`. O aplicativo, o Manual, os Termos, a Política de Privacidade e o cadastro continuam no endereço atual; esta página só aponta para eles.
- **Quem chega:** tráfego frio de anúncio (Instagram/Facebook), quase sempre no celular.
- **Trabalho principal:** em três segundos, mostrar que um aplicativo substitui dez; em uma rolagem, levar a pessoa a escolher um plano.
- **Próxima ação única:** `Ver planos e preços` → escolher um plano → cadastro no aplicativo.
- **Dispositivos:** celular primeiro (`360`–`430px`), depois tablet e desktop até `1920px`.

## Audience and voice
Adultos que cuidam da própria rotina e da rotina da família (casa, contas, filhos, saúde, fé). Não são técnicos e já usam vários aplicativos soltos.
- **Idioma:** Português (Brasil), tratamento por **você**, frases curtas, 100% acentuado.
- **Formato:** moeda `R$ 19,90/mês`, datas `dd/mm`, horas `08:30`, números com `tabular-nums`.
- **Tom:** acolhedor e direto. Dor primeiro, mecanismo depois. A IA ajuda e propõe; a pessoa confere e confirma.
- **Regras rígidas:** nenhum número inventado (usuários, avaliações, economia); nenhuma promessa de resultado de saúde ou financeiro; limites ditos com clareza (o que depende do plano, o que a IA não substitui); nada de urgência falsa.
- **Doutrina de copy:** regra dos 3 segundos (dor + público + promessa), consciência do visitante (ciente do problema, não do produto), CTA que é a porta da promessa, zero adjetivo vazio. Detalhe em `docs/COPY.md`.

## Mood
- **Palavras:** sereno, acolhedor, confiável.
- **Nunca parecer com:** template roxo/neon genérico de IA, cassino cripto barulhento, luxo frio de joalheria, painel com cinco cores competindo.

## Brand
- **Assinatura:** “Vidas organizadas. Famílias conectadas.”
- **Marca:** palavra `Conekta_All` em Manrope 800 com um símbolo simples de elos. É um **substituto provisório** até a logo oficial entrar (ver Open questions).
- **Tipografia:** `Fraunces` variável nos títulos (serifada, calorosa, legível no celular); `Manrope` variável em todo o resto; algarismos tabulares em preços e horários. Fontes servidas do próprio site.
- **Paleta:** azul-marinho profundo (`#050A14` → `#0A1322` → `#0E1A2E`) e texto gelo (`#F3F6FB`) na página; **um único momento forte de cor**, o ouro (`#E7C98A`), reservado à ação primária, ao eyebrow e à palavra em destaque. Contexto papel (`#F8F4EB`, texto marinho) no momento de decisão. Verde-água (`#0C8576`) só dentro das telas do aplicativo e em status.

## References
- **Site original (`/conheca`)** — **Aproveitar:** o marinho com ouro e a serifada nos títulos (continuidade com o anúncio), a lista numerada das 15 IAs, a ordem dor → produto → planos → privacidade, os avisos honestos sobre IA e segurança. **Evitar:** título de 5 linhas no celular, serifada fina demais em tamanhos pequenos, prints pesados em imagem, emojis como ícones, três botões com o mesmo peso.
- **diego3g/craft** — **Aproveitar:** tokens por papel, 1 destaque por dobra e 1 botão primário, zero salto de layout, hover mais calmo que selecionado, foco só pelo teclado, abrir mais lento que fechar, estados cobertos por escrito antes de desenhar.

## Constraints
- Responsivo de `360px` a `1920px` com `0px` de rolagem horizontal acidental.
- Contraste mínimo `4.5:1` em texto; alvos de toque `>= 44×44px`.
- Título principal em no máximo 3 linhas no celular.
- A página funciona e é legível **sem JavaScript**; o JS só melhora (revelar ao rolar, barra de ação no celular).
- Respeito obrigatório a `prefers-reduced-motion: reduce`.
- Site estático, sem etapa de build e sem dependência de CDN: abre de qualquer hospedagem. Regras em `docs/ARQUITETURA.md`.
- Nenhum script de rastreamento. Só os parâmetros `utm_*` da visita são repassados aos links de cadastro.

## Scope
| Item | Trabalho | Próxima ação |
|---|---|---|
| Página de apresentação (`index.html`) | Converter a visita do anúncio em escolha de plano | `Ver planos e preços` |
| Guia do design system (`design-system/index.html`) | Mostrar tokens, regras de interação e matriz de estados de cada peça | — |

Fora do escopo: Manual, Termos, Política de Privacidade, login e cadastro (ficam no aplicativo atual).

## States
Lista escrita antes de desenhar (catálogo do `craft-states`).

**Dados**
- **Padrão** — aplica: a página inteira com o conteúdo real.
- **Vazio (primeira vez / filtrado)** — não se aplica: conteúdo fixo, sem busca nem filtro.
- **Muitos itens** — aplica: grade das 15 IAs (3 colunas no desktop, 2 no tablet, 1 no celular, sem cortar).
- **Texto muito longo** — aplica: título principal (máx. 3 linhas no celular), nomes compridos dentro das telas (“Consulta com a cardiologista Dra. Maria Fernanda” corta com reticências em 1 linha), preço `R$ 19.340,32` sem quebrar.
- **Campos opcionais ausentes** — aplica: plano sem observação de adesão (Essential) mantém a mesma altura dos outros cartões.

**Sistema**
- **Primeira carga** — aplica: texto aparece já com a fonte do sistema e troca para a fonte da marca sem pular o layout; telas são HTML, não há imagem pesada para esperar.
- **Não carregou / offline / parcial / lento** — não se aplica: nenhuma busca de dados em tempo de execução.
- **Sem JavaScript** — aplica: todo o conteúdo visível, perguntas abrem (elemento nativo), links funcionam; somem só o revelar ao rolar e a barra de ação do celular.
- **Movimento reduzido** — aplica: sem revelar ao rolar, sem rolagem suave.
- **Expirado** — não se aplica: nenhuma oferta com prazo.

**Atividade** — não se aplica: a página não executa ações; o cadastro acontece no aplicativo.

**Pessoas**
- **Primeira vez vs. retorno** — aplica: quem já é cliente tem `Entrar` no cabeçalho.
- **Papéis / aprovação** — não se aplica.

**Interação** — vem da matriz de estados do guia (botão, link, cartão de plano, pergunta, cabeçalho, barra de ação): normal, hover, pressionado, foco, desabilitado, carregando, selecionado/aberto.

**Tela inteira que muda**
- Celular `360`–`430px`, tablet `768px`, desktop `>= 1024px`.
- Cabeçalho no topo (transparente) vs. rolado (fundo sólido com borda).
- Barra de ação do celular: escondida na primeira dobra e na seção de planos, visível no meio.
- Pergunta fechada vs. aberta.

## Decisions log
- 2026-12-23 — Site estático sem build (HTML + CSS + JS puro) — é o que sobe em qualquer hospedagem sem configurar nada e o que menos trava no celular.
- 2026-12-23 — Mantida a identidade marinho + ouro + serifada do original — quem clica no anúncio reconhece a mesma marca na página.
- 2026-12-23 — Fraunces no lugar da Cormorant Garamond — a Cormorant fica fina demais abaixo de 28px e no celular; a Fraunces mantém o caráter com mais peso de leitura.
- 2026-12-23 — Telas do aplicativo recriadas em HTML/CSS em vez de prints — ficam nítidas em qualquer tela, pesam poucos KB e não dependem de arquivos do site atual. Sempre com o aviso “Telas ilustrativas · dados fictícios”.
- 2026-12-23 — Título principal “Sua vida e sua família em um só aplicativo. Não em dez.” — dor, público e promessa em 11 palavras e 3 linhas no celular (o original ocupava 5).
- 2026-12-23 — Contexto “papel” (claro) só em planos e perguntas — é onde a pessoa compara preço; o restante segue no marinho.
- 2026-12-23 — Plano Premium recebe o único botão primário da seção de planos, sem selo de “mais vendido” — a tela precisa decidir um destaque, mas não inventamos popularidade.
- 2026-12-23 — Seção de perguntas frequentes adicionada só com fatos que já estavam na página original — responde objeções de preço, reembolso, privacidade e IA sem criar informação nova.
- 2026-12-23 — Links de cadastro, Manual, Termos e Privacidade apontam para o aplicativo atual; só `utm_*` é repassado — a venda continua acontecendo no produto real e a origem do anúncio não se perde.
- 2026-12-23 — Publicação de prévia com `noindex` — evita conteúdo duplicado no Google enquanto a página original também está no ar.
- 2026-12-23 — Fraunces itálica mantida para a palavra em destaque dos títulos (81 KB) — é o traço mais reconhecível da página; o total da primeira visita fica em ~200 KB, dentro do teto de 250 KB.
- 2026-12-23 — Autocrítica (`craft-critique`, modo self-check) corrigiu antes da entrega: tela Resumo estourava a altura fixa (5 linhas de rotina → 4, aparelho 624 → 640px); tela Clima tinha área morta embaixo (conteúdo distribuído pela altura); altura mínima da descrição dos planos criava buraco no celular (passou a valer só lado a lado, no desktop); ícone de dinheiro lia como caixa (trocado por cartão); trio de recortes ficava esticado no tablet (grade automática).
- 2026-12-23 — Fundações e lista de estados foram enviadas ao dono em imagem e seguidas **sem esperar aprovação**, porque o pedido era entregar o site publicado de uma vez — tudo é reversível em `tokens.css`; a aprovação fica como pergunta em aberto abaixo.

## Open questions
- **Fundações e estados:** o dono aprova a paleta (marinho + ouro), as fontes (Fraunces + Manrope) e a lista de estados acima? Ajustes são troca em `assets/css/tokens.css`.
- Paleta contra a categoria: não foi feito comparativo formal com aplicativos concorrentes; vale conferir antes do domínio final?
- Logo oficial: o dono envia o arquivo em vetor (SVG) para substituir a marca provisória?
- Prints reais: o dono prefere trocar as telas recriadas por capturas oficiais do aplicativo? O componente de aparelho aceita imagem.
- As respostas da seção de perguntas precisam de revisão do dono antes de ir para o domínio final.
- Domínio final: ao sair da hospedagem de prévia, remover o `noindex` e trocar a URL canônica (passo a passo no `README.md`).
- Rastreamento de anúncio (pixel) no domínio novo: decisão do dono; hoje a página não carrega nenhum.
