# Telas internas do aplicativo · Conekta

Documentação completa das **13 telas internas** do aplicativo Conekta. Cada tela existe em um único arquivo HTML em `design-system/telas/`, estilizada com o kit `.ui-*` (`assets/css/screens.css`) sob o contexto `data-surface="app"`, e é injetada automaticamente em `index.html` e `design-system/index.html` pelo comando:

```bash
node scripts/telas.mjs
```

Estes documentos servem para:
1. **Alterar ou conferir** as telas ilustrativas da página e do guia de design.
2. **Construir o aplicativo real** em **React Native + Expo Go** e como **PWA** (veja o guia prático em [`docs/EXPO-GO.md`](../EXPO-GO.md)).
3. **Importar ou redesenhar no Figma** (veja `design-system/figma/README.md`).

> **Regra de honestidade:** todas as telas da página são ilustrativas e usam dados fictícios de uma única família (Ana, Carlos, Júlia, Pedro e Lúcia). Nunca prometa na tela o que não está em [`docs/copy/fatos.md`](../copy/fatos.md).

## Índice das 13 telas

| # | Tela | Código fonte | Onde aparece na página | Rota sugerida (Expo Router / PWA) | Documento |
|---|---|---|---|---|---|
| 01 | Resumo | `design-system/telas/resumo.html` | `#menos-aplicativos` e `#por-dentro` | `/(tabs)/index` | [01-resumo.md](01-resumo.md) |
| 02 | Saúde de hoje | `design-system/telas/saude.html` | `#por-dentro` | `/(tabs)/saude` | [02-saude.md](02-saude.md) |
| 03 | Agenda | `design-system/telas/agenda.html` | `#por-dentro` | `/(tabs)/agenda` | [03-agenda.md](03-agenda.md) |
| 04 | Meu Dinheiro | `design-system/telas/dinheiro.html` | `#por-dentro` | `/(tabs)/dinheiro` | [04-dinheiro.md](04-dinheiro.md) |
| 05 | Clima | `design-system/telas/clima.html` | `#por-dentro` | `/clima` | [05-clima.md](05-clima.md) |
| 06 | Treino | `design-system/telas/treino.html` | `#por-dentro` | `/treino/[id]` | [06-treino.md](06-treino.md) |
| 07 | Casa e Listas | `design-system/telas/casa.html` | `#por-dentro` | `/(tabs)/listas` | [07-casa.md](07-casa.md) |
| 08 | SOS / Emergência | `design-system/telas/sos.html` | `#por-dentro` | `/sos` | [08-sos.md](08-sos.md) |
| 09 | Refeição (IA) | `design-system/telas/refeicao.html` | `#ias` | `/saude/refeicao` | [09-refeicao.md](09-refeicao.md) |
| 10 | WhatsApp: áudio | `design-system/telas/conversa-audio.html` | `#whatsapp` | `/assessor` (WhatsApp) | [10-conversa-audio.md](10-conversa-audio.md) |
| 11 | WhatsApp: foto do prato | `design-system/telas/conversa-foto.html` | `#whatsapp` | `/assessor` (WhatsApp) | [11-conversa-foto.md](11-conversa-foto.md) |
| 12 | WhatsApp: nota fiscal | `design-system/telas/conversa-nota.html` | `#whatsapp` | `/assessor` (WhatsApp) | [12-conversa-nota.md](12-conversa-nota.md) |
| 13 | WhatsApp: PDF de fatura | `design-system/telas/conversa-pdf.html` | `#whatsapp` | `/assessor` (WhatsApp) | [13-conversa-pdf.md](13-conversa-pdf.md) |

## Moldura e esqueleto padrão (402 × 874 px)

Todas as telas são desenhadas na grade base de **402 × 874 px** (escala controlada por `--s` em `.device`) com `data-surface="app"`:

```text
┌────────────────────────────────────┐
│ .ui-status   hora · sinal/wifi/bat │  54 px (SafeArea top)
│ .ui-bar      espaço/título · ações │  barra superior
├────────────────────────────────────┤
│ .ui-body                           │  conteúdo rolável (.ui-card, .ui-row…)
│   ...                              │
├────────────────────────────────────┤
│ .ui-fade + .ui-tabs (6 abas + "+") │  Resumo · Agenda · Rotina · (+) · Listas · Dinheiro · Saúde
│ .ui-home                           │  indicador inferior (SafeArea bottom)
└────────────────────────────────────┘
```

### Peças reutilizáveis do kit (`assets/css/screens.css`)

| Peça | Classes principais | Uso |
|---|---|---|
| Barra de status e topo | `.ui-status`, `.ui-bar`, `.ui-space`, `.ui-round` | Hora, seletor de espaço (`Minha Vida`, `Casa`), botões circulares |
| Cartões e linhas | `.ui-card`, `.ui-row`, `.ui-two`, `.ui-between`, `.ui-item` | Blocos brancos arredondados sobre fundo `#f2f6ff` |
| Progresso e métricas | `.ui-ring`, `.ui-meter`, `.ui-stack-bar`, `.ui-bars`, `.ui-num` | Anéis SVG, barras horizontais, algarismos tabulares |
| Pessoas | `.ui-av`, `.ui-av--s`, `.ui-av--l`, `.ui-avs`, `data-person` | Avatares coloridos: Ana (`#5fb2ff`), Carlos (`#6df0cd`), Júlia (`#ff9d8f`), Pedro (`#ffb62e`) |
| Controles | `.ui-check`, `.ui-check--sq`, `.ui-btn`, `.ui-btn--soft`, `.ui-seg`, `.ui-chip` | Marcação de hábito/item, botões primários e suaves, abas segmentadas |
| Barra inferior | `.ui-tabs`, `.ui-tab`, `.ui-add`, `.ui-fade`, `.ui-home` | 6 abas fixas + botão central `+` de captura rápida (`_abas.html`) |
| Conversa (WhatsApp) | `.ui--chat`, `.ui-chathead`, `.ui-msg`, `.ui-reply`, `.ui-saved`, `.ui-type` | Moldura `_conversa.html` com balões, áudio, foto, PDF e cartão de confirmação |
| Clima e SOS | `.ui--sky`, `.ui-sky`, `.ui-glasscard`, `.ui-range`, `.ui-sos`, `.ui-calls` | Telas temáticas com gradiente próprio |

## Regras transversais para todas as telas (Web, PWA e Expo Go)

1. **Uma família coerente:** Ana (usuária principal), Carlos (marido), Júlia (filha), Pedro (filho) e Lúcia (mãe). Horários, valores e calorias fecham entre si.
2. **IA propõe, a pessoa confirma:** toda leitura de IA (`refeicao`, `conversa-*`) mostra o resumo extraído, avisa quando é estimativa e termina em ação explícita (`Confirmar` / `Alterar` ou `Adicionar à dieta`).
3. **Privacidade por padrão:** áreas compartilhadas dependem de permissão explícita por pessoa; telas sensíveis (`Saúde`, `Documentos`) começam privadas.
4. **Algarismos tabulares (`.ui-num`):** horas, moeda (`R$ 19.340,32`), pesos, repetições e calorias sempre com largura fixa (`tabular-nums`).
5. **Acessibilidade:** alvos de toque mínimos de 44 × 44 px, contraste ≥ 4,5:1 e `aria-label` claro nas telas ilustrativas da página.
6. **Sem marcas de terceiros fictícias:** sem bancos, farmácias ou mercados reais; Google Agenda, Gmail e WhatsApp só aparecem onde são integrações reais do produto.
