# Tela 02 · Saúde de hoje

- **Fonte HTML:** [`design-system/telas/saude.html`](../../design-system/telas/saude.html)
- **Onde aparece:** `#por-dentro` (aba 2: "Saúde e Radar")
- **Rota sugerida (Expo Router / PWA):** `/(tabs)/saude`
- **Planos:** Essential (manual); leitura de foto por IA e Radar no Premium e Família

## Objetivo da tela
Reunir os indicadores diários de saúde sem espalhar dieta, água, treino, sono e exames em aplicativos separados.

## Estrutura visual

```text
┌────────────────────────────────────┐
│ 13:12                    sinal/bat │  .ui-status
│ Saúde de hoje                 [📷] │  .ui-bar (atalho câmera/refeição)
├────────────────────────────────────┤
│ ┌────────────────────────────────┐ │
│ │   ╭───╮  Proteína   75 / 110 g │ │  .ui-day-ring (.ui-ring + .ui-macro)
│ │  ( 910 ) Carbo     114 / 190 g │ │
│ │   ╰───╯  Gordura    17 /  60 g │ │
│ │ de 1.800 kcal                  │ │
│ └────────────────────────────────┘ │
│ ┌────────────────────────────────┐ │
│ │ [foto] Almoço         570 kcal │ │  prato-mini.webp + refeição
│ │ [3D]   Lanche 16:00 [Registrar]│ │  ação rápida
│ └────────────────────────────────┘ │
│ ┌────────────────────────────────┐ │
│ │ [🥛] Água       1,5 de 2,5 L   │ │  .ui-water (.ui-glass + .ui-cups)
│ │      [+200 ml][+300 ml][+500]  │ │
│ └────────────────────────────────┘ │
│ ┌────────────────────────────────┐ │
│ │ [3D] Treino B · 7 ex. [Iniciar]│ │  atalho para tela 06 (Treino)
│ └────────────────────────────────┘ │
│ ┌────────────────────────────────┐ │
│ │ Sono · 7h35 média   ▅▆▄▆▇▆█    │ │  .ui-bars (7 dias)
│ │ [3D] Exames · Hemograma 12/10 ›│ │  atalho para exames
│ └────────────────────────────────┘ │
├────────────────────────────────────┤
│ ... Listas Dinheiro [Saúde*]       │  _abas.html (ativa: saude)
└────────────────────────────────────┘
```

## Dados de exemplo (família fictícia)
| Indicador | Valor | Conferência |
|---|---|---|
| Calorias no dia | `910 de 1.800 kcal` | `50,6%` do anel (`187,4 / 370,7`); ao somar a janta (`570 kcal`) no WhatsApp vai para `1.480 kcal` |
| Proteína | `75 de 110 g` | Barra `68%` (`--color-primary`) |
| Carboidrato | `114 de 190 g` | Barra `60%` (`--mint-500`) |
| Gordura | `17 de 60 g` | Barra `28%` (`--amber-400`) |
| Refeições | `Almoço` (`Arroz, feijão, frango e salada`, `570 kcal`, `prato-mini.webp`); `Lanche da tarde` (`16:00`, botão `Registrar`) |
| Água | `1,5 de 2,5 litros` | Botões de soma rápida `+200 ml`, `+300 ml`, `+500 ml` |
| Treino | `Treino B` (`Costas e bíceps, 7 exercícios`) | Botão `Iniciar` abre `/treino/[id]` |
| Sono e Exames | Média `7h35` (7 barras); `Hemograma de 12/10` |

## Estados e interações no app real
- **Botão da câmera no topo:** abre `/saude/refeicao` (Tela 09) para fotografar prato ou registrar manualmente.
- **Água:** toque nos chips `+200 ml`, `+300 ml`, `+500 ml` soma imediatamente no nível do copo (`.ui-glass`) com opção de desfazer.
- **Privacidade:** área de saúde começa **privada por padrão** (desligada para toda a família no painel de compartilhamento).
- **Aviso honesto:** cálculos nutricionais e leitura de exames por IA são estimativas/organização e **não substituem profissionais de saúde**.
- **Sem metas configuradas (estado vazio):** exibe contagem simples sem barras de meta até a pessoa definir os objetivos.

## Implementação em Expo Go e PWA
- **Gráficos:** anel calórico em `react-native-svg` (`Circle` com `strokeDasharray` / `strokeDashoffset`); barras de sono com `View` proporcional.
- **Câmera:** `expo-image-picker` (Expo Go) e `<input type="file" accept="image/*" capture="environment">` (PWA).
- **Acessibilidade (`aria-label` na página):** `"Tela Saúde: calorias, nutrientes, água, sono e exames do dia."`
