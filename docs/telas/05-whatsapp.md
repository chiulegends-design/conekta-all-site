# Tela 05 · Conversa no WhatsApp

> Aparelho · seção “WhatsApp” · código em `index.html` (`TELA: Conversa no WhatsApp`)

## Trabalho
Mostrar o mecanismo do WhatsApp Assessor (Premium): a pessoa manda áudio, foto ou texto; a IA **propõe** o registro; a pessoa **confere e confirma**.

## Estrutura

```
┌──────────────────────────────┐
│ WhatsApp Assessor         💬 │  .app-bar
│ Conekta_All                  │
├──────────────────────────────┤
│              ▶ ▂▅▃▁▂▅▃▁ 0:09 │  .chat__msg--out › .chat__audio
│ Entendi: Dentista da Júlia,  │  .chat__msg
│ quinta, 05/11, às 14:00.     │
│ Guardo na agenda?            │
│ [Confirmar] [Corrigir]       │  .chat__actions
│                  ▭ recibo    │  .chat__msg--out › .chat__receipt
│        Foto da nota do merc. │
│ Nota de R$ 286,40, 12 itens. │
│ Lanço em Alimentação?        │
│ [Confirmar] [Corrigir]       │
│   Lembrar de pagar o IPVA…   │  texto enviado
│ Lembrete para 10/11: Pagar   │
│ IPVA. Confirma?              │
│ [Confirmar] [Corrigir]       │
└──────────────────────────────┘
```

Sem barra inferior: é uma conversa, não uma tela do aplicativo.

## Dados de exemplo
| Enviado | Resposta proposta |
|---|---|
| Áudio de 0:09 | Dentista da Júlia, quinta, 05/11, às 14:00 → agenda |
| Foto da nota do mercado | R$ 286,40, 12 itens → Alimentação |
| “Lembrar de pagar o IPVA dia 10” | Lembrete para 10/11 → Pagar IPVA |

## Estados cobertos
- Mensagem **enviada** (direita, fundo tingido) e **recebida** (esquerda, cartão com borda).
- Três tipos de entrada: **áudio**, **foto** e **texto**.
- **Aguardando confirmação** em todas as respostas.

## Regras de UI/UX
- **Toda resposta da IA termina em pergunta** e traz `Confirmar` e `Corrigir`. Nunca mostrar “Guardado” sem a pessoa confirmar: é a promessa central da página (“você no controle”).
- O dado extraído fica em negrito; o resto da frase é neutro.
- Não imitar a interface do WhatsApp (cores, ícones, fundo). É uma conversa genérica com o nome do serviço no título.
- A legenda da seção é **“Conversa ilustrativa · dados fictícios”**.
- As mensagens ancoram embaixo, como em uma conversa real; o espaço livre fica no topo.

## Texto alternativo
“Conversa ilustrativa com o WhatsApp Assessor: um áudio vira um compromisso de dentista para confirmar e a foto de uma nota vira um lançamento de 286 reais e 40 centavos para confirmar.”
