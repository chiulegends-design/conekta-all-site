# Tela 01 · Resumo

- **Fonte HTML:** [`design-system/telas/resumo.html`](../../design-system/telas/resumo.html)
- **Onde aparece:** `#menos-aplicativos` (aparelho central) e `#por-dentro` (aba 1)
- **Rota sugerida (Expo Router / PWA):** `/(tabs)/index`
- **Planos:** Essential, Premium e Família

## Objetivo da tela
Entregar o dia inteiro em um só olhar assim que a pessoa abre o aplicativo: clima atual, próximo compromisso, saldo financeiro, progresso de hábitos, rotina da manhã e versículo do dia.

## Estrutura visual

```text
┌────────────────────────────────────┐
│ 9:41                     sinal/bat │  .ui-status
│ [A] Minha Vida ▾              [🔔] │  .ui-bar (.ui-space + .ui-round--dot)
├────────────────────────────────────┤
│ Bom dia, Ana            ☁ 27°      │  .ui-hello + .ui-weather
│ Sábado, 31 de outubro     Nublado  │
│                                    │
│ ┌────────────────────────────────┐ │
│ │ A seguir, em 49 min       📅   │ │  .ui-next (destaque royal)
│ │ Natação da Júlia               │ │
│ │ 10:30                [J][C][A] │ │
│ └────────────────────────────────┘ │
│ ┌──────────────┐ ┌───────────────┐ │  .ui-two
│ │ 💳 Saldo     │ │ ✓ Hábitos  ◯ │ │  .ui-card.ui-mini (anel 30%)
│ │ R$ 19.340,32 │ │ 3 de 10 feitos│ │
│ └──────────────┘ └───────────────┘ │
│ ┌────────────────────────────────┐ │
│ │ Rotina da manhã       Ver tudo │ │  .ui-card
│ │ [✓] Oração e Bíblia      06:30 │ │  .ui-row (.ui-check.is-on)
│ │ [✓] Caminhada de 30 min  07:00 │ │
│ │ [ ] Beber água           10:00 │ │
│ └────────────────────────────────┘ │
│ ┌────────────────────────────────┐ │
│ │ 📖 “Deleita-te também…”        │ │  .ui-card.ui-verse
│ │    Salmos 37:4                 │ │
│ └────────────────────────────────┘ │
├────────────────────────────────────┤
│ [Resumo*] Agenda Rotina (+) ...    │  _abas.html (ativa: resumo)
└────────────────────────────────────┘
```

## Dados de exemplo (família fictícia)
| Bloco | Dados exibidos |
|---|---|
| Espaço e saudação | `Minha Vida` · `Bom dia, Ana` · `Sábado, 31 de outubro` |
| Clima rápido | `27°` · `Nublado` (`assets/img/3d/clima-nuvem.webp`) |
| Próximo compromisso | `A seguir, em 49 min` · `Natação da Júlia` · `10:30` · avatares `J`, `C`, `A` |
| Resumo financeiro | `Saldo atual`: `R$ 19.340,32` (mesmo valor de `dinheiro.html`) |
| Hábitos | `3 de 10 feitos` · anel SVG `stroke-dasharray="33.9 113.1"` (30%) |
| Rotina da manhã | Oração e leitura da Bíblia (`Salmos 37`, `06:30`, feito); Caminhada de 30 minutos (`3,2 km`, `07:00`, feito); Beber água (`1,0 de 2,5 litros`, `10:00`, pendente) |
| Versículo | Salmos 37:4 (domínio público) |

## Estados e interações no app real
- **Padrão:** carrega dados do dia com atualização silenciosa em segundo plano (pull-to-refresh).
- **Vazio (primeiro dia):** substitui `.ui-next` por atalho discreto para adicionar o primeiro compromisso; mostra orientação para duas anotações iniciais (consulta + conta).
- **Sem compromissos hoje:** mostra "Nenhum compromisso para hoje" com o próximo evento da semana.
- **Carregando / Offline:** exibe último estado salvo localmente (AsyncStorage/SQLite no Expo; Cache/IndexedDB no PWA) com selo discreto de sincronização pendente.
- **Toques principais:** seletor `Minha Vida` troca espaço (pessoal/casa/família); cartão do clima abre `/clima`; `.ui-next` abre `/(tabs)/agenda`; saldo abre `/(tabs)/dinheiro` (com opção de ocultar valor); marcação de rotina alterna `is-on` na hora com feedback háptico.

## Implementação em Expo Go e PWA
- **Componentes:** `ScrollView` + `RefreshControl`, `LinearGradient` (`expo-linear-gradient`) no cartão `.ui-next`, `react-native-svg` no anel de hábitos.
- **Atalho central `+`:** abre bottom sheet de captura rápida (compromisso, gasto, tarefa, foto de refeição ou nota).
- **Acessibilidade (`aria-label` na página):** `"Tela Resumo: a natação da Júlia às 10:30, o saldo, os hábitos e a rotina da manhã."`
