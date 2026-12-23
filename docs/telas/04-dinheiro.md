# Tela 04 · Meu Dinheiro

> Aparelho · seção “Agenda e finanças” · código em `index.html` (`TELA: Meu Dinheiro`)

## Trabalho
Responder as três perguntas do texto: o que entrou, o que saiu e o que vem pela frente.

## Estrutura

```
┌──────────────────────────────┐
│ Meu Dinheiro              👁 │
├──────────────────────────────┤
│ ┌──────────────────────────┐ │
│ │ SALDO ATUAL              │ │  .app-card--inverse
│ │ R$ 19.340,32             │ │  .app-figure
│ │ [Recebi…]   [Gastei…]    │ │  .app-stats › .app-stat ×2
│ │ R$ 11.000,00 R$ 3.410,00 │ │
│ └──────────────────────────┘ │
│ PAINEL FINANCEIRO            │  .app-card
│ Entradas        R$ 11.000,00 │  .app-value--in
│ ████████████████████████████ │  .app-meter 100%
│ Saídas           R$ 3.410,00 │  .app-value--out
│ █████████                    │  .app-meter--out 31%
│ Fluxo do mês    +R$ 7.590,00 │
│ VEM PELA FRENTE              │
│ 05/11 Cartão final 4821  R$… │  .app-row
│ 10/11 Condomínio Resid…  R$… │  nome comprido cortado
│ 15/11 Escola da Júlia    R$… │
├──────────────────────────────┤
│ Resumo Agenda (+) Dinh.* Saú.│
└──────────────────────────────┘
```

## Dados de exemplo
| Campo | Valor |
|---|---|
| Saldo atual | R$ 19.340,32 |
| Entradas do mês | R$ 11.000,00 |
| Saídas do mês | R$ 3.410,00 (31% das entradas) |
| Fluxo do mês | +R$ 7.590,00 |
| A vencer | 05/11 cartão final 4821 R$ 1.284,90 · 10/11 condomínio R$ 612,40 · 15/11 escola R$ 1.150,00 |

## Estados cobertos
- Valor **positivo** (verde, com sinal `+`) e **negativo/saída** (coral).
- **Número grande** (`R$ 19.340,32`) sem quebrar linha.
- **Texto longo** no nome da conta.

## Regras de UI/UX
- Todo valor em **algarismos tabulares**, alinhado à direita, sempre com `R$` e duas casas.
- A conta precisa fechar: entradas − saídas = fluxo. A largura da barra de saídas é a proporção real (31%).
- Entrada e saída nunca dependem só da cor: têm rótulo (“Entradas”, “Saídas”) e sinal.
- Data ocupa espaço fixo à esquerda, valor ocupa a ponta direita; o nome fica no meio e é o único que corta.
- Sem nome de banco nem bandeira de cartão: “Cartão final 4821”.
- A tela mostra organização, não resultado: nada de “economize X%”.

## Texto alternativo
“Tela Meu Dinheiro: saldo atual de 19.340 reais e 32 centavos, entradas de 11 mil, saídas de 3.410 e as próximas contas a vencer.”
