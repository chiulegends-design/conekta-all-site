# Tela 06 · Clima

> Aparelho · seção “Clima” · código em `index.html` (`TELA: Clima`)

## Trabalho
Mostrar a previsão para planejar o dia e a semana: agora, próximas horas e próximos dias.

## Estrutura

```
┌──────────────────────────────┐
│          SUA REGIÃO          │  .wx › .wx__now
│             20°              │  .wx__temp (serifada, tamanho display)
│          Céu limpo           │
│      Máx. 27° · mín. 17°     │
│ ┌──────────────────────────┐ │
│ │ Sem chuva prevista nas   │ │  .app-card
│ │ próximas 2h              │ │
│ │ Vento a 14 km/h · estim… │ │
│ └──────────────────────────┘ │
│ HORA A HORA                  │
│ Agora 22h 23h 00h 01h 02h    │  .wx__hours (6 colunas iguais)
│  20°  19° 19° 18° 18° 17°    │
│ PRÓXIMOS DIAS                │
│ Hoje ▬▬▬▬▬▬▬▬▬▬▬▬  14° – 28° │  .wx__day + .wx__range
│ Qua  ▬▬▬▬▬▬▬▬▬▬▬▬  17° – 27° │
│ …                            │
└──────────────────────────────┘
```

Tela inteira escura (`--color-inverse`), sem barra superior nem inferior. É a única tela escura do kit.

## Dados de exemplo
| Campo | Valor |
|---|---|
| Agora | 20° · Céu limpo · máx. 27° · mín. 17° |
| Chuva | Sem chuva prevista nas próximas 2h · vento a 14 km/h |
| Hora a hora | 20°, 19°, 19°, 18°, 18°, 17° |
| Dias | Hoje 14–28 · Qua 17–27 · Qui 18–30 · Sex 19–31 · Sáb 18–26 · Dom 16–24 |

## Estados cobertos
- **Sem chuva**. Se um dia houver variação com chuva, usar o mesmo cartão com o texto “Chuva prevista às 16h”.

## Regras de UI/UX
- A temperatura atual é o único número grande; todo o resto é pequeno.
- Seis colunas de hora com a mesma largura; seis linhas de dia com dia à esquerda, barra no meio e mínima–máxima à direita.
- O cartão fala em **“estimativa para o seu bairro”**: previsão não é promessa.
- Os nomes dos modelos (ECMWF, ICON, GFS) ficam no texto da página, não dentro da tela.
- O conteúdo se distribui pela altura toda (`justify-content: space-between`): sem área morta embaixo.

## Texto alternativo
“Tela Clima: 20 graus e céu limpo agora, sem chuva nas próximas duas horas, previsão hora a hora e dos próximos dias.”
