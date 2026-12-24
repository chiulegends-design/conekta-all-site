# Tela 06 · Treino

- **Fonte HTML:** [`design-system/telas/treino.html`](../../design-system/telas/treino.html)
- **Onde aparece:** `#por-dentro` (aba 6)
- **Rota sugerida (Expo Router / PWA):** `/treino/[id]` (aberta a partir de Saúde)
- **Planos:** Essential, Premium e Família

## Objetivo da tela
Acompanhar o treino em andamento com uma mão só: cronômetro total, progresso do treino, carga e repetições de cada série (com referência do treino anterior) e contador de descanso flutuante.

## Estrutura visual

```text
┌────────────────────────────────────┐
│ 18:24                    sinal/bat │  .ui-status
│ [←]         32:10       [Concluir] │  .ui-bar
├────────────────────────────────────┤
│ Costas e bíceps               🏋️   │  título + ícone 3D
│ Treino B, exercício 2 de 7         │
│ █████░░░░░░░░░░░░░░░░░░░░░░░░░     │  .ui-meter (21%)
│                                    │
│ ┌────────────────────────────────┐ │
│ │ Puxada frontal        [Costas] │ │  .ui-card
│ │ 4 séries, descanso de 60 s     │ │
│ │ Série  Anterior   kg Reps      │ │  .ui-sets
│ │  1     12×40 kg   45  12  [✓]  │ │  is-done
│ │  2     10×50 kg   50  10  [✓]  │ │  is-done
│ │  3     10×55 kg  [60][10] [ ]  │ │  is-now (.ui-field)
│ │  4      6×60 kg   65   6  [ ]  │ │
│ └────────────────────────────────┘ │
│ ┌────────────────────────────────┐ │
│ │ Remada baixa no cabo  [Costas] │ │  próximos exercícios
│ └────────────────────────────────┘ │
│ ┌────────────────────────────────┐ │
│ │ ╭0:51╮ Descanso          Pular │ │  .ui-rest (barra escura flutuante)
│ │ ╰────╯ 45s [60s] 90s 2min      │ │
│ └────────────────────────────────┘ │
└────────────────────────────────────┘
```

## Dados de exemplo (família fictícia)
| Campo | Valor |
|---|---|
| Treino e tempo | `Treino B` · `Costas e bíceps` · `exercício 2 de 7` · cronômetro `32:10` · barra `21%` |
| Exercício ativo | `Puxada frontal` (`Costas`, `4 séries, descanso de 60 s`) |
| Séries | 1: `45 kg × 12` (feita); 2: `50 kg × 10` (feita); 3: `60 kg × 10` (em andamento, campos editáveis); 4: `65 kg × 6` |
| Próximos | `Remada baixa no cabo` (`Costas`, 4×60 s); `Rosca direta` (`Bíceps`, 3×45 s) |
| Descanso | `0:51` restantes de `60 s`, com atalhos `45 s`, `60 s`, `90 s`, `2 min` e `Pular` |

## Estados e interações no app real
- **Marcar série feita (`✓`):** inicia automaticamente o cronômetro `.ui-rest` no tempo do exercício e dá feedback háptico leve.
- **Editar carga/reps:** teclado numérico (`decimal-pad`) direto nos campos `.ui-field`, sem abrir modal.
- **Tela bloqueada / fundo:** o cronômetro guarda o `timestamp` de início (nunca só `setInterval`), então continua exato mesmo se o celular bloquear.
- **Concluir treino:** salva o histórico de cargas (que vira a coluna `Anterior` no próximo treino) e atualiza a tela `Saúde`.
- **Sair no meio:** pede confirmação ou mantém o treino pausado para retomar depois.

## Implementação em Expo Go e PWA
- **Manter tela acesa (opcional):** `expo-keep-awake` no Expo Go; `navigator.wakeLock.request("screen")` no PWA.
- **Vibração ao fim do descanso:** `expo-haptics` (`NotificationFeedbackType.Success`) no Expo Go; `navigator.vibrate` (quando suportado) no PWA.
- **Acessibilidade (`aria-label` na página):** `"Tela Treino: exercício em andamento, séries, cargas e descanso."`
