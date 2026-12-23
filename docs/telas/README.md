# Modelos de tela · Conekta_All

Cada arquivo desta pasta descreve uma tela do aplicativo **recriada em HTML/CSS** para a página de apresentação. Servem para dois usos:

1. **Reconstruir ou alterar** a tela na página (o código vive em `index.html`, marcado com o comentário `TELA: <nome>`).
2. **Desenhar a tela em outra ferramenta ou em outro projeto**, a partir da estrutura, dos dados e das regras.

> As telas são **ilustrativas**. Mostram as funções que a página descreve, com dados fictícios, e levam sempre a legenda “Tela ilustrativa · dados fictícios”. Não são capturas do aplicativo real e não devem prometer nada que a página não diga em texto.

## Índice

| # | Tela | Seção da página | Formato | Arquivo |
|---|---|---|---|---|
| 01 | Resumo | Primeira dobra | Aparelho | [01-resumo.md](01-resumo.md) |
| 02 | Saúde de hoje e Radar | Por dentro | Aparelho | [02-saude-radar.md](02-saude-radar.md) |
| 03 | Agenda | Agenda e finanças | Aparelho | [03-agenda.md](03-agenda.md) |
| 04 | Meu Dinheiro | Agenda e finanças | Aparelho | [04-dinheiro.md](04-dinheiro.md) |
| 05 | Conversa no WhatsApp | WhatsApp | Aparelho | [05-whatsapp.md](05-whatsapp.md) |
| 06 | Clima | Clima | Aparelho | [06-clima.md](06-clima.md) |
| 07 | Treino | Vida de verdade | Recorte | [07-saude-treino.md](07-saude-treino.md) |
| 08 | Casa | Vida de verdade | Recorte | [08-casa.md](08-casa.md) |
| 09 | SOS | Vida de verdade | Recorte | [09-sos.md](09-sos.md) |

## Dois formatos

| Formato | Classe | Tamanho | Quando usar |
|---|---|---|---|
| **Aparelho** | `.device` › `.device__screen` | largura `--width-device` (312px), altura fixa `--height-device` (640px) | A tela é o assunto da seção |
| **Recorte** | `.fragment` | largura do cartão, altura fixa `--height-fragment` (240px), some em degradê embaixo | A tela só ilustra um cartão |

A altura é **fixa** nos dois: trocar o conteúdo nunca empurra a página. Se o conteúdo não couber, tire uma linha; não aumente a tela.

## Esqueleto de toda tela de aparelho

```
┌──────────────────────────────┐
│ .app-bar      título · ícone │  faixa escura (--color-inverse)
├──────────────────────────────┤
│ .app-body                    │  fundo --color-ground, respiro 12–16px
│   .app-group                 │    rótulo (.app-label) + conteúdo
│     .app-card / .app-row     │    cartões e linhas
│   .app-group                 │
├──────────────────────────────┤
│ .app-tabbar   5 posições     │  Resumo · Agenda · (+) · Dinheiro · Saúde
└──────────────────────────────┘
```

```html
<div class="device" role="img" aria-label="Descrição em uma frase do que a tela mostra.">
  <div class="device__screen" data-surface="app" aria-hidden="true">
    <div class="app-bar">…</div>
    <div class="app-body">…</div>
    <div class="app-tabbar">…</div>
  </div>
</div>
<p class="device-caption">Tela ilustrativa · dados fictícios</p>
```

## Peças do kit (`assets/css/screens.css`)

| Peça | Classe | Para quê |
|---|---|---|
| Barra superior | `.app-bar`, `__title`, `__sub`, `__icons` | Nome da tela e do espaço (“Minha Vida”) |
| Grupo | `.app-group` + `.app-label` | Um assunto com rótulo em caixa alta |
| Cartão | `.app-card`, `--inverse`, `--dashed` | Bloco de conteúdo; inverso para o saldo; tracejado para “adicionar” |
| Linha | `.app-row`, `--compact` | Espaço fixo à esquerda (hora, data, ícone) + título em 1 linha com reticências + ponta fixa |
| Marcação | `.app-check`, `.is-done` | Item de rotina feito / a fazer |
| Chip | `.app-chip`, `--primary`, `--success`, `--warn`, `--danger` | Status curto e pessoa (“Pedro”) |
| Botão | `.app-btn`, `--ghost` | Ação da linha (“Iniciar”, “Confirmar”) |
| Segmentado | `.app-seg` + `.is-selected` | Dia · Semana · Mês |
| Números | `.app-figure`, `.app-value`, `--in`, `--out`, `.app-stats`, `.app-meter` | Saldo, valores, barras de entrada e saída |
| Barra inferior | `.app-tabbar` + `.is-selected`, `__add` | Navegação do aplicativo |
| Conversa | `.chat`, `.chat__msg`, `--out`, `__actions`, `__audio`, `__wave`, `__receipt` | WhatsApp Assessor |
| Clima | `.wx`, `__now`, `__temp`, `__hours`, `__day`, `__range` | Tela escura do tempo |
| SOS | `.sos`, `.app-grid-3` | Botão de emergência e telefones |

## Regras que valem para todas

- **Contexto de cor:** tudo dentro de `data-surface="app"`. Cor só por papel (`--color-primary`, `--color-text-muted`…), nunca hexadecimal.
- **Dados bagunçados de propósito:** pelo menos um nome comprido por tela (“Consulta com a cardiologista Dra. Maria Fernanda de Albuquerque”) para provar que a linha corta com reticências em vez de quebrar.
- **Mais de uma pessoa:** a família aparece nos dados (Pedro na agenda, Júlia na rotina, Carlos e Luíza no SOS).
- **A IA propõe, a pessoa confirma:** toda resposta de IA termina em pergunta, com os botões `Confirmar` e `Corrigir`.
- **Sem marcas de terceiros** nos dados (bancos, companhias aéreas, redes de mercado). WhatsApp e Google aparecem porque são integrações reais descritas na página.
- **Números batem:** `R$ 11.000,00 − R$ 3.410,00 = +R$ 7.590,00`. Confira a conta sempre que mudar um valor.
- **Texto mínimo de 11px** (`--text-micro`), só dentro das telas.
- **Acessibilidade:** a tela inteira é uma imagem (`role="img"` + `aria-label` que descreve o que ela mostra); o conteúdo interno fica `aria-hidden="true"`.

## Trocar por uma captura real

A mesma moldura aceita imagem:

```html
<div class="device">
  <img class="device__screen" src="assets/img/telas/resumo.webp" width="624" height="1280"
       alt="Tela Resumo do aplicativo: …" loading="lazy" decoding="async" />
</div>
```

Use WebP, 2× a largura exibida (624px), até 60 KB por tela, sempre com `width` e `height` para não haver salto de layout (ver `docs/ARQUITETURA.md`).
