# Tela 08 · Casa

> Recorte (`.fragment`) · seção “Vida de verdade”, cartão “Sua casa, mais leve” · código em `index.html` (`TELA: Casa`)

## Trabalho
Ilustrar “listas, despensa e apoio aos cuidados do lar” com exemplos do dia a dia que qualquer pessoa reconhece.

## Estrutura

```
┌──────────────────────────────┐
│ ┌──────────────────────────┐ │
│ │ O que aconteceu?         │ │  .app-card (campo de entrada, ilustrativo)
│ │ Conte o problema, o ma…  │ │  .app-meta
│ └──────────────────────────┘ │
│ ⌂ Mancha de vinho no sofá…   │  .app-row--compact, cortada
│ ⌂ Torneira da cozinha ping…  │
│ ⌂ O que fazer com ovos, ar…  │
│ ░░░░░ degradê ░░░░░░░░░░░░░░ │
└──────────────────────────────┘
```

## Dados de exemplo
| Exemplo | Assunto |
|---|---|
| Mancha de vinho no sofá de tecido claro | Limpeza |
| Torneira da cozinha pingando | Reparo |
| O que fazer com ovos, arroz e tomate? | Cozinha com o que há na despensa |

## Estados cobertos
- **Vazio com sugestões:** o campo ainda não foi preenchido e os exemplos mostram o que dá para perguntar. É o estado de primeira vez.
- **Texto longo** cortado.

## Regras de UI/UX
- Os exemplos são perguntas reais de casa, escritas como a pessoa falaria. Nada de “otimize sua rotina doméstica”.
- Um exemplo de cada assunto (limpeza, reparo, cozinha) para mostrar amplitude sem listar recursos.
- O campo de entrada é um cartão comum, sem cursor piscando nem teclado: é ilustração, não formulário.
- A página diz em texto que os recursos de IA dependem do plano; a tela não promete resposta automática.

## Texto alternativo
“Recorte da tela Casa: campo para contar o que aconteceu e exemplos como mancha de vinho no sofá e torneira pingando.”
