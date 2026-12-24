# Copy do Conekta

Tudo o que o Conekta diz para vender está nesta pasta: anúncio, página e mensagens.

A venda é um caminho de nove etapas. Em cada uma, a pessoa chega com uma pergunta, e o texto responde a essa pergunta antes de passar para a próxima.

## Onde está cada coisa

| Você quer | Abra |
|---|---|
| Ver tudo o que está escrito na página, com número | [textos-da-pagina.md](textos-da-pagina.md). É gerado por um script, então não edite ali. |
| Saber por que um texto é assim, e o que testar no lugar | A etapa dele, na tabela do funil |
| Saber o que o Conekta pode afirmar | [fatos.md](fatos.md). O que não está lá não se escreve. |
| Escrever um texto novo, você ou uma IA | [A doutrina de copy](../../.agents/skills/conekta-copywriting/SKILL.md) |
| Mudar um texto de dentro das telas do aplicativo | [Os modelos das telas](../telas/README.md) |

O arquivo [docs/COPY.md](../COPY.md) é a versão antiga deste guia. Onde os dois discordarem, vale esta pasta.

## O funil inteiro

| Etapa | A pessoa pergunta | Dor | Promessa | Prova | Botão | Onde está |
|---|---|---|---|---|---|---|
| [1. Anúncio](funil/1-anuncio.md) | Mais um aplicativo? | Um para cada coisa | Um no lugar de mais de dez | R$ 97 em pagamento único | `Saiba mais`, da Meta | Feed, Reels e prévia do link |
| [2. Abertura](funil/2-abertura.md) | É isso mesmo? Quanto custa? | Medo de promessa vazia | Consulta, boleto e família em um só aplicativo | Preço, Pix ou cartão, 7 dias | `Ver planos e preços` (2.3) | `topo` |
| [3. Problema e solução](funil/3-problema-e-solucao.md) | Você conhece a minha bagunça? | Bilhete, boleto e grupo espalhados | Cada papel vira uma linha com data | Doze funções na tela | Nenhum durante a cena | `menos-aplicativos` |
| [4. Ver para crer](funil/4-ver-para-crer.md) | Como é em um sábado corrido? | Foto bonita que não mostra o uso | Ver o dia, falar no WhatsApp, confirmar | Telas, conversas e o limite da IA | `Ver planos` (12.2 e 1.7) | `por-dentro`, `whatsapp` e `ias` |
| [5. Confiança](funil/5-confianca.md) | Quem mais vai ver? | Medo de abrir a vida inteira | Dividir a agenda não é abrir a vida inteira | Painel que liga e desliga | `Ver planos` (12.2 e 1.7) | `familia` e perguntas 9.14 a 9.22 |
| [6. Oferta](funil/6-oferta.md) | Quanto sai hoje e no mês que vem? | Surpresa na cobrança | “Hoje” e “Depois” em cada cartão | 7 dias para pedir reembolso | `Quero o Essential`, `Quero o Premium`, `Quero o Família` | `planos` |
| [7. Objeções](funil/7-objecoes.md) | Só falta saber uma coisa. | Dúvida pequena que trava a compra | A resposta na primeira frase | O limite dito junto | `Escolher meu plano` (10.3) | `perguntas` |
| [8. Decisão](funil/8-decisao.md) | Qual dos três? | Medo de errar na escolha | Um botão só, que leva aos planos | Preço, Pix ou cartão, 7 dias | `Escolher meu plano` (10.3) e `Ver planos` (12.2) | `comecar` e barra do celular |
| [9. Depois do clique](funil/9-depois-do-clique.md) | Por onde eu começo? | Cadastro parado, aplicativo vazio | Duas anotações no primeiro dia | Aviso antes da mensalidade | `Continuar com o {plano}` e `Entrar no Conekta` | WhatsApp e e-mail |

As frases da segunda coluna são a nossa leitura de quem chega. Não são depoimentos. Quando houver respostas de verdade, troque pelas palavras delas.

## Pedir uma mudança de texto

Responda com o número, o trecho e a troca. Não precisa abrir código.

```text
2.1: trocar “Não em dez” por “Não em doze”
8.12: trocar “Quero o Essential” por “Quero pagar uma vez só”
```

O número está em [textos-da-pagina.md](textos-da-pagina.md). Para usar uma variação pronta, diga a etapa e o texto: “etapa 2, usar *A consulta, o boleto e a lista do mercado em um só aplicativo*”.

## Publicar uma mudança

1. Confira se a frase nova cabe em [fatos.md](fatos.md).
2. Troque o texto em `index.html`. Se ele aparece dentro de uma tela do aplicativo, troque em `design-system/telas/` e rode `node scripts/telas.mjs`.
3. Mudou a prévia do link? São dois lugares para o título (`title` e `og:title`) e dois para a descrição (`description` e `og:description`).
4. Rode `node scripts/textos.mjs`. Ele refaz a lista numerada.
5. Se entrou ou saiu um texto, os números seguintes andam. Corrija os que a etapa cita.
6. Rode `node scripts/serve.mjs`, abra `http://localhost:4173` e olhe em 360 de largura e no computador.
7. Só com o OK do dono, envie para o ramo `main`. É dele que sai a página publicada.

## Os cinco pontos do título

Vale para o título da abertura e da capa. No anúncio, avalie o primeiro parágrafo e o título juntos. Na prévia do link, o título e a descrição. É assim que a pessoa lê: os dois de uma vez. Dê um ponto para cada “sim”. Com menos de cinco, o texto volta para a mesa.

1. A dor está ali, dita ou virada do avesso.
2. A pessoa certa se reconhece sem que o texto diga quem ela é.
3. A promessa é concreta: dá para apontar na tela.
4. Nenhuma palavra está vazia. Se servir para outro aplicativo, corte.
5. Cabe na primeira tela: até 14 palavras, com o botão visível sem rolar em um celular de 360. No anúncio e na prévia do link, vale o limite de caracteres da [etapa 1](funil/1-anuncio.md).

O título de hoje passa: “Consulta, boleto e família em um só aplicativo. Não em dez.” Tem a dor (dez aplicativos), a pessoa (quem cuida de consulta, boleto e família), a promessa concreta (um só aplicativo), nenhuma sobra e 11 palavras.
