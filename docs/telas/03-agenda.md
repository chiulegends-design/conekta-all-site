# Tela 03 · Agenda

- **Fonte HTML:** [`design-system/telas/agenda.html`](../../design-system/telas/agenda.html)
- **Onde aparece:** `#por-dentro` (aba 3)
- **Rota sugerida (Expo Router / PWA):** `/(tabs)/agenda`
- **Planos:** Essential, Premium e Família

## Objetivo da tela
Mostrar compromissos pessoais, eventos do Google Agenda e compromissos compartilhados por familiares autorizados na mesma linha do tempo, identificados pela cor de cada pessoa.

## Estrutura visual

```text
┌────────────────────────────────────┐
│ 9:41                     sinal/bat │  .ui-status
│ Outubro              [A][C][J][P]  │  .ui-bar (filtro por pessoa)
├────────────────────────────────────┤
│ Dom Seg Ter Qua Qui Sex [Sáb 31]   │  .ui-week (pontos por pessoa)
│  25  26  27  28  29  30  ••        │
│ [  Dia  |  Semana  |   Mês   ]     │  .ui-seg
│                                    │
│ 08:00 ───────────────────────────  │  .ui-hours
│       │ Consulta cardiologista [A] │  --person-ana (azul)
│ 09:41 ━━●━━━━━━━━━━━━━━━━━━━━━━━━  │  .ui-hour--now
│ 10:00 ───────────────────────────  │
│       │ Natação da Júlia   [J][C]  │  --person-julia (coral)
│ 12:00 ───────────────────────────  │
│       │ Almoço em família [A][C].. │  --person-carlos (menta)
│ 15:30 │ Futebol do Pedro      [P]  │  --person-pedro (âmbar)
├────────────────────────────────────┤
│ Resumo [Agenda*] Rotina (+) ...    │  _abas.html (ativa: agenda)
└────────────────────────────────────┘
```

## Dados de exemplo (família fictícia)
| Horário | Compromisso | Detalhe | Pessoas |
|---|---|---|---|
| `08:30` | Consulta com a cardiologista | `08:30, com você` | Ana (`A`) |
| `09:41` | Linha da hora atual | Marcador visual em tempo real | — |
| `10:30` | Natação da Júlia | `10:30, Carlos leva` | Júlia (`J`), Carlos (`C`) |
| `12:30` | Almoço em família | `12:30, na casa da vó Lúcia` | Ana, Carlos, Júlia, Pedro |
| `15:30` | Futebol do Pedro | `15:30, no clube` | Pedro (`P`) |

## Estados e interações no app real
- **Filtro por pessoa (avatares no topo):** tocar em `A`, `C`, `J` ou `P` filtra ou combina agendas autorizadas sem sair da tela.
- **Alternância de visão:** `.ui-seg` troca entre `Dia`, `Semana` e `Mês` preservando a data selecionada.
- **Google Agenda:** conexão feita na tela oficial do Google via OAuth (`expo-auth-session`), sem informar a senha ao Conekta, com botão para desconectar.
- **Texto longo:** títulos compridos como `"Consulta com a cardiologista Dra. Maria Fernanda"` cortam com reticências em 1 linha sem deformar o bloco de hora.
- **Dia vazio:** mantém a grade de horas limpa com destaque para o botão central `+`.
- **Conflito de horário:** dois eventos no mesmo horário dividem a largura da coluna lado a lado.

## Implementação em Expo Go e PWA
- **Layout da grade:** `ScrollView` com posicionamento absoluto calculado por minuto (`(minutos - 480) * pxPorMinuto`) e scroll inicial centralizado em `agora`.
- **Sincronização:** eventos salvos localmente primeiro (offline-first) e sincronizados quando houver rede.
- **Acessibilidade (`aria-label` na página):** `"Tela Agenda: o sábado da família, cada compromisso com a cor da pessoa."`
