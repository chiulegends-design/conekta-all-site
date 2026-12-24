# Etapa 9: depois do clique

Onde aparece: WhatsApp e e-mail. Nada disto fica na página.

Voltar para o [mapa](../README.md). Antes: [etapa 8, decisão](8-decisao.md). Daqui, o que as pessoas respondem volta para a [etapa 1, anúncio](1-anuncio.md).

## Quem está aqui

Duas pessoas em momentos opostos.

A que parou no cadastro pensa: “Comecei e parei no meio. Depois eu vejo.”

A que pagou pensa: “Paguei. E agora, por onde eu começo?”

## O que esta etapa resolve

Tirar a dúvida de quem parou, e levar quem pagou a guardar a próxima consulta e a próxima conta logo no primeiro dia.

## Dor, promessa e prova

| Dor real | Promessa e como | Prova ou atrito removido |
|---|---|---|
| “Parei porque fiquei com uma dúvida.” | Uma mensagem com o preço do plano escolhido e as respostas mais curtas possíveis. | O link abre o mesmo plano, e 7 dias para pedir o reembolso aparecem no texto. |
| “São muitas telas. Vou me perder.” | Duas anotações no primeiro dia: a próxima consulta e a próxima conta. | A pessoa já sabe as duas de cabeça. Não precisa aprender o aplicativo inteiro. |
| “A mensalidade vai cair sem eu ver.” | Um aviso antes do fim dos 30 dias inclusos, com a data e o valor. | Quem escolheu o Essential nem recebe esse aviso, porque não há mensalidade. |

## No ar hoje

O projeto não tem nenhuma mensagem registrada. Se o aplicativo já envia alguma sozinho, traga o texto para cá antes de mudar.

O que estas mensagens dizem sobre preço e prazo precisa ser igual à página: Essential em 8.6 e 8.7, Premium em 8.16 e 8.17, Família em 8.26 e 8.27, reembolso em 8.35.

## Regras antes de enviar

- Escreva só para quem deixou o contato e aceitou receber mensagem.
- Diga quem está falando na primeira linha e ofereça um jeito de parar.
- Uma mensagem, uma tarefa, um link.
- Nunca cite o que a pessoa guardou no aplicativo. O celular dela pode estar na mão de outra pessoa.
- Nunca peça senha, código ou número de cartão.
- Só escreva “responda aqui” se houver alguém para ler a resposta.

Troque o que está entre chaves:

| Campo | O que entra |
|---|---|
| `{nome}` | O primeiro nome |
| `{plano}` | Essential, Premium ou Família |
| `{preço}` | A frase do plano, na tabela abaixo |
| `{link}` | O endereço do plano, na tabela abaixo |
| `{valor}` | R$ 19,90 no Premium, R$ 49,90 no Família |
| `{data}` | O dia exato, como 22/01 |
| `{link para parar}` | O endereço que a ferramenta de e-mail cria em cada envio |

| Plano | `{preço}` | `{link}` |
|---|---|---|
| Essential | São R$ 97 uma vez, no Pix ou no cartão. Depois, nada. | `https://conekta-all.lovable.app/?cadastro=1&produto=all&plano=essential` |
| Premium | Hoje são R$ 97 de adesão, com os 30 primeiros dias inclusos. Depois, R$ 19,90 por mês. | `https://conekta-all.lovable.app/?cadastro=1&produto=all&plano=premium` |
| Família | Hoje são R$ 97 de adesão, com os 30 primeiros dias inclusos. Depois, R$ 49,90 por mês, para até 5 pessoas. | `https://conekta-all.lovable.app/?cadastro=1&produto=all&plano=family1` |

No fim do link, some as marcas da [etapa 1](1-anuncio.md#o-endereço-do-anúncio): `&utm_source=whatsapp&utm_medium=mensagem&utm_campaign=cadastro-parado-2027-01`. No e-mail, troque `whatsapp` por `email`.

## As mensagens, prontas para publicar

Os dias são a nossa sugestão. O texto não muda se o dia mudar.

| Mensagem | Para quem | Quando |
|---|---|---|
| 1. Cadastro parado | Começou o cadastro e não pagou | No dia seguinte, uma vez por canal |
| 2. Boas-vindas | Acabou de pagar | Logo depois da confirmação |
| 3. Primeira semana | Pagou há poucos dias | Dias 2, 4 e 6 |
| 4. Aviso da mensalidade | Premium e Família | 5 dias antes do fim dos 30 dias inclusos |

### Mensagem 1: cadastro parado

WhatsApp:

```text
Oi, {nome}. Aqui é do Conekta.

Você escolheu o Conekta {plano} e parou antes do pagamento. Se ficou alguma dúvida, responda aqui.

{preço}

Se não servir, você tem 7 dias para pedir o reembolso, conforme os Termos de Uso.

Para continuar: {link}

Se não quiser mais receber mensagens, responda “parar”.
```

E-mail:

```text
Assunto: Você parou no pagamento. Ficou alguma dúvida?
Prévia: Três respostas curtas: quanto custa, reembolso e quem vê os seus registros.

Oi, {nome}.

Você escolheu o Conekta {plano} e parou antes do pagamento. Talvez a resposta que faltou seja uma destas.

Quanto eu pago?
{preço}

E se eu pagar e não usar?
Você tem 7 dias para pedir o reembolso, conforme os Termos de Uso.

Quem vai ver o que eu guardar?
Só você, até autorizar alguém. Os registros são privados por padrão, e cada pessoa vê somente as áreas que você liberar.

Se era outra coisa, responda este e-mail.

Botão: Continuar com o {plano}

Você recebeu este e-mail porque começou um cadastro no Conekta. Para parar de receber: {link para parar}
```

### Mensagem 2: boas-vindas

WhatsApp:

```text
Oi, {nome}. O seu Conekta {plano} está ativo.

Hoje, faça só duas anotações:

1. Em Agenda, a próxima consulta ou o próximo compromisso.
2. Em Meu Dinheiro, a próxima conta que vence.

O resto pode esperar até a semana que vem.

Para entrar: https://conekta-all.lovable.app
```

E-mail:

```text
Assunto: Comece pela próxima conta e pela próxima consulta
Prévia: São duas anotações hoje. O resto pode esperar até a semana que vem.

Oi, {nome}.

O seu Conekta {plano} está ativo. Não tente arrumar a vida inteira hoje. Faça duas anotações:

1. Em Agenda, a próxima consulta ou o próximo compromisso.
2. Em Meu Dinheiro, a próxima conta que vence.

Amanhã de manhã, abra o Resumo. O dia começa por ali.

Guarde esta data: você pode pedir o reembolso até {data}, conforme os Termos de Uso.

Botão: Entrar no Conekta
```

### Mensagem 3: primeira semana

Três mensagens curtas pelo WhatsApp, uma tarefa em cada.

Dia 2, para quem tem o Essential:

```text
Oi, {nome}. Acabou alguma coisa na cozinha?

Abra Listas no Conekta e anote. Durante a semana, vá somando o que lembrar. No sábado, a lista do mercado já está pronta.
```

Dia 2, para quem tem o Premium ou o Família:

```text
Oi, {nome}. Hoje, em vez de digitar, fale.

Mande um áudio para o WhatsApp do Conekta, como você falaria em casa: “dentista, quinta às duas”. A resposta volta escrita. Confira o dia e a hora e confirme.
```

Dia 4, para todos:

```text
Oi, {nome}. Quer dividir a agenda com alguém de casa?

Conecte essa pessoa e autorize só a Agenda. O resto continua privado, e ela também escolhe o que mostrar para você.
```

Dia 6, para todos:

```text
Oi, {nome}. O prazo para pedir o reembolso termina em {data}, conforme os Termos de Uso.

Se o Conekta está servindo, pode ignorar esta mensagem. Se não está, responda aqui e a gente explica como pedir.
```

### Mensagem 4: aviso antes da primeira mensalidade

Só para Premium e Família.

WhatsApp:

```text
Oi, {nome}. Aqui é do Conekta.

Os 30 dias inclusos na sua adesão terminam em {data}. Depois disso começa a mensalidade do Conekta {plano}: {valor} por mês.

Estamos avisando antes para não ser surpresa. Vale reler os Termos de Uso até lá: https://conekta-all.lovable.app/termos

Ficou alguma dúvida sobre esse valor? Responda aqui.
```

E-mail:

```text
Assunto: Os seus 30 dias inclusos terminam em {data}
Prévia: Depois disso começa a mensalidade de {valor}. Avisamos antes para não ser surpresa.

Oi, {nome}.

Os 30 dias inclusos na sua adesão terminam em {data}. Depois disso começa a mensalidade do Conekta {plano}: {valor} por mês.

Estamos avisando antes para não ser surpresa. Vale reler os Termos de Uso até lá: https://conekta-all.lovable.app/termos

Se tiver dúvida sobre o valor, responda este e-mail.

Botão: Entrar no Conekta
```

Falta confirmar com o dono: como a mensalidade é cobrada no Pix e no cartão, e como a pessoa cancela. Enquanto isso não estiver em [fatos.md](../fatos.md), a mensagem não diz “não precisa fazer nada” nem “cancele quando quiser”. Quando estiver, essa informação entra logo depois do valor.

## Por que está assim

1. Quem parou recebe uma resposta. Desconto que não existe na página ensinaria a pessoa a abandonar o cadastro para ganhar um preço menor.
2. As boas-vindas pedem só duas anotações. No dia seguinte, quem abre o aplicativo já encontra alguma coisa que é dela.
3. Os avisos de reembolso e de mensalidade parecem jogar contra a venda. São eles que protegem a venda, porque cobrança esperada não vira reclamação.

## Variações para testar

Limite do assunto: 50 caracteres. Mude só o assunto ou só a primeira linha, e mantenha o resto da mensagem.

| Onde | Texto | Tamanho | O que testa |
|---|---|---|---|
| Assunto da mensagem 1 | Faltou alguma resposta antes de escolher? | 41 caracteres | Perguntar sem apontar que a pessoa parou soa mais gentil e abre mais e-mail. |
| Primeira linha da mensagem 1, WhatsApp | Oi, {nome}. Aqui é do Conekta. Ficou alguma dúvida sobre o {plano}? | 12 palavras | Começar pela pergunta traz mais resposta do que começar pelo pagamento. |
| Assunto da mensagem 2 | Qual é a próxima consulta da sua casa? | 38 caracteres | A resposta à pergunta já é a primeira anotação. |
| Assunto da mensagem 4 | Dia {data} começa a mensalidade de {valor} | 42 caracteres | Data e valor no assunto avisam até quem não abre o e-mail. |

## Não escrever aqui

| Exemplo ruim | Por que não |
|---|---|
| “Você esqueceu algo no carrinho!” | Não existe carrinho. A pessoa parou em um cadastro e talvez tenha uma dúvida. |
| “Última chance de garantir o seu plano.” | O plano continua lá amanhã. |
| “Seu acesso vai expirar!” | Assusta sem explicar. Diga a data e o valor. |
| “Vimos que você ainda não cadastrou os seus exames.” | Mostra que alguém está olhando. Contraria tudo o que a [etapa 5](5-confianca.md) prometeu. |
| “Parabéns por dar o primeiro passo para uma vida nova!” | A pessoa comprou um aplicativo. Diga por onde começar. |
| “Só hoje: 20% para você voltar.” | Esse desconto não existe. |

## Próximo passo

Na mensagem 1, o botão é `Continuar com o {plano}` e abre o cadastro do mesmo plano. Nas mensagens 2 e 4, o botão é `Entrar no Conekta`.

O funil termina onde começou. A dúvida que mais se repetir nas respostas vira pergunta na [etapa 7](7-objecoes.md). A frase que a pessoa usar para contar o problema dela vira gancho na [etapa 1](1-anuncio.md). Depoimento com nome ou foto, só com autorização por escrito.
