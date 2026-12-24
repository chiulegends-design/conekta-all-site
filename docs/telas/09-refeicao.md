# Tela 09 · Refeição (leitura por IA)

- **Fonte HTML:** [`design-system/telas/refeicao.html`](../../design-system/telas/refeicao.html)
- **Onde aparece:** `#ias` (ao lado da foto do prato) e `design-system/index.html`
- **Rota sugerida (Expo Router / PWA):** `/saude/refeicao`
- **Planos:** leitura da foto por IA no Premium e Família (registro manual disponível no Essential)

## Objetivo da tela
Mostrar o resultado da foto do prato como **estimativa editável** — calorias, macronutrientes e cada alimento com peso e calorias — para a pessoa conferir, corrigir se precisar e só então confirmar na dieta.

## Estrutura visual

```text
┌────────────────────────────────────┐
│ [     Foto do prato (prato-tela)  ]│  .ui-photo (altura 440 px + véu escuro)
│ 12:52                    sinal/bat │  .ui-status (branco sobre véu)
│ [←]     Almoço de hoje        [📷] │  .ui-bar
├────────────────────────────────────┤
│            ─────                   │  .ui-sheet (gaveta branca arredondada)
│  570 kcal      [Estimativa, confira]│ .ui-kcal + .ui-chip--amber
│ ┌────────┐ ┌────────┐ ┌──────────┐ │  .ui-macros
│ │  57 g  │ │  72 g  │ │   6 g    │ │
│ │Proteína│ │Carboid.│ │ Gordura  │ │
│ └────────┘ └────────┘ └──────────┘ │
│  1  Arroz branco    160 g  205 kcal│  .ui-food
│  2  Feijão preto    170 g  131 kcal│
│  3  Frango grelhado 140 g  224 kcal│
│  4  Alface e tomate  60 g   10 kcal│
│                                    │
│ [       Adicionar à dieta        ] │  .ui-btn--xl (único primário)
└────────────────────────────────────┘
```

## Dados de exemplo (família fictícia)
| Item | Quantidade | Calorias |
|---|---:|---:|
| 1. Arroz branco | `160 g` | `205 kcal` |
| 2. Feijão preto | `170 g` | `131 kcal` |
| 3. Frango grelhado | `140 g` | `224 kcal` |
| 4. Alface e tomate | `60 g` | `10 kcal` |
| **Total exibido** | **530 g** | **570 kcal** (`57 g P · 72 g C · 6 g G`) |

> **Conferência nutricional (Tabela TACO/UNICAMP):** `205 + 131 + 224 + 10 = 570 kcal` e `57 × 4 + 72 × 4 + 6 × 9 = 228 + 288 + 54 = 570 kcal` (feijão preto cozido com caldo, padrão brasileiro). Consistente entre `refeicao.html`, `saude.html`, `conversa-foto.html`, `index.html` e `docs/copy/fatos.md`.

## Estados e regras obrigatórias
- **Chip de aviso sempre visível:** `Estimativa, confira` (`.ui-chip--amber`) deixa claro que a IA pode errar.
- **Edição antes de salvar:** tocar em qualquer linha `.ui-food` permite alterar alimento, gramas ou remover um item; o total e os macros recalculam imediatamente.
- **Carregando (analisando foto):** mostra a foto tirada + esqueleto nos 4 itens com botão `Cancelar` e opção `Preencher manualmente`.
- **Erro de rede ou foto escura:** explica em linguagem simples ("Não deu para identificar os alimentos com clareza"), oferece tirar nova foto ou digitar manualmente.
- **Confirmação explícita:** nada entra no diário antes do toque em `Adicionar à dieta`. A IA **não substitui profissionais de saúde**.

## Implementação em Expo Go e PWA
- **Captura de foto:** `expo-image-picker` (câmera ou galeria com compressão JPEG/WebP antes do envio) no Expo Go; `<input type="file" accept="image/*" capture="environment">` no PWA.
- **Folha inferior (`.ui-sheet`):** `View` com `borderTopLeftRadius: 34` sobreposta à `Image` ou `@gorhom/bottom-sheet` quando houver muitos alimentos.
- **Acessibilidade (`aria-label` na página):** `"Tela Refeição: o prato soma 570 quilocalorias, com cada alimento e porção para conferir."`
