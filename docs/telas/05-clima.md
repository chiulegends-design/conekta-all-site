# Tela 05 · Clima

- **Fonte HTML:** [`design-system/telas/clima.html`](../../design-system/telas/clima.html)
- **Onde aparece:** `#por-dentro` (aba 5)
- **Rota sugerida (Expo Router / PWA):** `/clima` (aberta a partir do Resumo)
- **Planos:** Essential, Premium e Família

## Objetivo da tela
Mostrar a temperatura de agora, a evolução hora a hora e a previsão dos próximos 9 dias para o bairro da pessoa, combinando três modelos meteorológicos (ECMWF, ICON e GFS).

## Estrutura visual

```text
┌────────────────────────────────────┐
│ 20:06                    sinal/bat │  .ui-status (sobre .ui--sky)
│ [←]        📍 Seu bairro      [🔍] │  .ui-bar
├────────────────────────────────────┤
│                🌙                  │  .ui-sky (clima-lua.webp)
│                20°                 │
│             Céu limpo              │
│       Máxima 27°, mínima 17°       │
│                                    │
│ ┌────────────────────────────────┐ │  .ui-glasscard
│ │ Agora 21h 22h 23h 0h  1h  2h   │ │  .ui-hourly
│ │  🌙   🌙  🌙  🌙  🌙  🌙  🌙   │ │
│ │  20°  20° 19° 19° 18° 18° 17°  │ │
│ └────────────────────────────────┘ │
│ ┌────────────────────────────────┐ │  .ui-glasscard
│ │ Próximos 9 dias                │ │
│ │ Hoje 🌙 17° ━━━═══━━━ 27°      │ │  .ui-range (--a, --b)
│ │ Dom  ☀  17° ━━━════━━ 28°      │ │
│ │ ...                            │ │
│ │ Qui  🌧 15° ════━━━━━ 24°      │ │
│ └────────────────────────────────┘ │
└────────────────────────────────────┘
```

## Dados de exemplo (família fictícia)
| Bloco | Dados exibidos |
|---|---|
| Local e agora | `Seu bairro` · `20:06` · `20°` · `Céu limpo` · `Máxima 27°, mínima 17°` |
| Por hora | `Agora 20°`, `21h 20°`, `22h 19°`, `23h 19°`, `0h 18°`, `1h 18°`, `2h 17°` |
| Próximos 9 dias | Faixa total `15°` (mínima quinta) a `31°` (máxima terça); cada barra `.ui-range` posiciona `--a` (início) e `--b` (fim) proporcionalmente a `15°–31°` |

## Estados e interações no app real
- **Dia vs. noite / chuva:** o fundo `.ui--sky` adapta o gradiente conforme período e condição (`--app-weather`), mantendo contraste ≥ 4,5:1 para todos os textos brancos.
- **Permissão de localização negada:** oferece busca manual por bairro/cidade (`🔍`) sem bloquear a tela.
- **Sem internet:** exibe última previsão em cache com o horário da última atualização ("Atualizado há X min").
- **Limite honesto:** combina ECMWF, ICON e GFS com atualização periódica; continua sendo previsão, nunca certeza absoluta.

## Implementação em Expo Go e PWA
- **Localização:** `expo-location` (permissão *When In Use*, nunca em segundo plano para clima) no Expo Go; `navigator.geolocation` no PWA.
- **Gradientes e barras:** `expo-linear-gradient` para `.ui--sky` e para a faixa térmica verde→amarelo→laranja (`--app-weather-range`).
- **Acessibilidade (`aria-label` na página):** `"Tela Clima: a temperatura de agora e a previsão dos próximos dias."`
