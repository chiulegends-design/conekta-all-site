# Tela 04 · Meu Dinheiro

- **Fonte HTML:** [`design-system/telas/dinheiro.html`](../../design-system/telas/dinheiro.html)
- **Onde aparece:** `#por-dentro` (aba 4)
- **Rota sugerida (Expo Router / PWA):** `/(tabs)/dinheiro`
- **Planos:** Essential (manual); leitura de notas, boletos e extratos por IA no Premium e Família

## Objetivo da tela
Responder em segundos às três perguntas financeiras da casa: quanto tenho hoje, quanto entrou e saiu no mês e para onde o dinheiro foi.

## Estrutura visual

```text
┌────────────────────────────────────┐
│ 9:41                     sinal/bat │  .ui-status
│ [A] Meu Dinheiro ▾            [🔍] │  .ui-bar (seletor de espaço + busca)
├────────────────────────────────────┤
│            Saldo atual             │  .ui-balance
│          R$ 19.340,32              │
│      [ ↑ R$ 7.590,00 em outubro ]  │  .ui-chip--mint
│                                    │
│   ~~~~~~/‾‾‾‾\___/‾‾‾‾●            │  .ui-chart (SVG linha + área)
│   1 out    8    15    22   31 out  │  .ui-axis
│                                    │
│ ┌──────────────┐ ┌───────────────┐ │  .ui-two
│ │ ↓ Recebi     │ │ ↑ Gastei      │ │  .ui-flow
│ │ R$ 11.000,00 │ │ R$ 3.410,00   │ │
│ └──────────────┘ └───────────────┘ │
│ ┌────────────────────────────────┐ │
│ │ Para onde foi          outubro │ │  .ui-card
│ │ [████████████▓▓▓▒▒░]           │ │  .ui-stack-bar (100%)
│ │ ● Moradia      R$ 1.979,90 58% │ │  .ui-cat
│ │ ● Alimentação    R$ 772,20 23% │ │
│ │ ● Educação       R$ 320,00  9% │ │
│ │ ● Transporte     R$ 248,00  7% │ │
│ │ ● Saúde           R$ 89,90  3% │ │
│ └────────────────────────────────┘ │
├────────────────────────────────────┤
│ ... Listas [Dinheiro*] Saúde       │  _abas.html (ativa: dinheiro)
└────────────────────────────────────┘
```

## Dados de exemplo e conferência matemática
Todas as contas fecham exatamente entre si:

- **Entradas − Saídas:** `R$ 11.000,00 − R$ 3.410,00 = +R$ 7.590,00` (chip do mês).
- **Soma das categorias:** `1.979,90 + 772,20 + 320,00 + 248,00 + 89,90 = R$ 3.410,00`.
- **Soma dos percentuais:** `58% + 23% + 9% + 7% + 3% = 100%`.
- **Consistência entre telas:** o saldo `R$ 19.340,32` é o mesmo de `resumo.html`, e `Alimentação R$ 772,20` inclui a compra de `R$ 286,40` registrada em `conversa-nota.html`.

## Estados e interações no app real
- **Valores altos:** `tabular-nums` impede desalinhamento entre valores de `R$ 89,90` e `R$ 19.340,32`.
- **Mês negativo:** o chip abaixo do saldo troca para alerta discreto (`--app-coral-soft` / `--app-coral-text`) com seta para baixo, sem alarmismo.
- **Privacidade:** modo "ocultar valores" (olho no topo ou toque longo no saldo); compartilhamento financeiro com cônjuge ou familiares é opcional.
- **Sem lançamentos no mês:** gráfico reto em zero e convite para lançar a primeira conta a pagar ou receita.
- **Busca (`🔍`):** filtra por descrição, categoria, cartão ou período.

## Implementação em Expo Go e PWA
- **Gráfico de evolução:** `react-native-svg` (`Path` + `LinearGradient` + `Circle` no ponto atual) ou `victory-native` — sem bibliotecas pesadas.
- **Barra empilhada:** `View` em `flexDirection: 'row'` com `flex: percentual` por categoria.
- **Acessibilidade (`aria-label` na página):** `"Tela Meu Dinheiro: saldo, gráfico do mês e gastos por categoria."`
