# Tela 07 · Treino

> Recorte (`.fragment`) · seção “Vida de verdade”, cartão “Saúde e movimento” · código em `index.html` (`TELA: Treino`)

## Trabalho
Ilustrar “dieta, sono, treinos e cuidados em um só lugar” com o momento mais concreto: um treino em andamento.

## Estrutura

```
┌──────────────────────────────┐
│ Treino B · Costas e bí… [0:51]│  .app-split + .app-chip--primary (cronômetro)
│ Puxada frontal · 3 séries    │  .app-meta
│ [✓] Série 1 · 12 repet. 35 kg│  .app-row--compact, feita
│ [✓] Série 2 · 10 repet. 40 kg│  feita
│ [ ] Série 3 · 10 repet. 40 kg│  a fazer
│ ░░░░░ degradê ░░░░░░░░░░░░░░ │  .fragment::after
└──────────────────────────────┘
```

## Dados de exemplo
| Série | Repetições | Carga | Situação |
|---|---|---|---|
| 1 | 12 | 35 kg | feita |
| 2 | 10 | 40 kg | feita |
| 3 | 10 | 40 kg | a fazer |

Cronômetro de descanso: 0:51.

## Estados cobertos
- Série **feita** e **a fazer**.
- **Em andamento:** o cronômetro mostra que há um treino aberto.

## Regras de UI/UX
- Carga sempre na ponta direita, em negrito e algarismos tabulares, com a unidade (`kg`).
- Nenhuma promessa de resultado físico; a tela só registra.
- Recorte tem altura fixa e some em degradê: não precisa caber tudo, mas a primeira linha e pelo menos duas séries precisam aparecer inteiras.

## Texto alternativo
“Recorte da tela de treino: Treino B, costas e bíceps, com séries, repetições e cargas.”
