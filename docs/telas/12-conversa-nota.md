# Tela 12 · WhatsApp Assessor: nota da compra vira gasto

- **Fonte HTML:** [`design-system/telas/conversa-nota.html`](../../design-system/telas/conversa-nota.html) (envolta em `_conversa.html`)
- **Onde aparece:** `#whatsapp` (opção 3: "Uma nota da compra") e `design-system/index.html`
- **Planos:** Premium e Família

## Objetivo da tela
Mostrar a leitura de cupom/nota fiscal fotografada em cima da mesa da cozinha: a IA lê os 12 itens, propõe valor, data, categoria e espaço financeiro, e espera o OK da pessoa antes de lançar.

## Estrutura visual

```text
┌────────────────────────────────────┐
│ 11:20                    sinal/bat │  .ui-status
│ [←] [App] Conekta                  │  .ui-chathead
│           WhatsApp Assessor        │
├────────────────────────────────────┤
│              [ Hoje ]              │  .ui-when
│       ┌──────────────────────────┐ │
│       │  [ nota-conversa.webp ]  │ │  .ui-msg--me.ui-msg--photo
│       │  Mercado           11:19 │ │
│       └──────────────────────────┘ │
│ ┌──────────────────────────────┐   │
│ │ [🧾] Supermercado            │   │  .ui-reply
│ │      12 itens lidos na nota  │   │
│ │ R$ 286,40                    │   │  .ui-reply__big
│ │ Data       31/10             │   │
│ │ Categoria  Alimentação       │   │
│ │ Espaço     Minha Vida        │   │
│ │ Lanço este gasto?            │   │  .ui-reply__ask
│ │ [ Confirmar ]  [ Alterar ]   │   │  .ui-reply__acts
│ └──────────────────────────────┘   │
├────────────────────────────────────┤
│ [ Mensagem             📎 📷 ] [🎤]│  .ui-type
└────────────────────────────────────┘
```

## Dados e consistência
- Imagem: `assets/img/nota-conversa.webp` (gerada a partir de `design-system/3d/nota.html` + `nota.py`, cujos 12 itens fictícios somam exatamente `R$ 286,40`, com aviso "Sem valor fiscal").
- Cartão `.record` após confirmar: `Alimentação em outubro · R$ 772,20 · 23% dos gastos do mês · Supermercado entrou com R$ 286,40` — exatamente a linha `Alimentação` de `dinheiro.html`.

## Regras de UX e implementação (Expo Go + PWA)
- Permitir trocar **Categoria** e **Espaço** (ex.: `Minha Vida` vs. `Casa`) direto em `Alterar`.
- Se a foto da nota estiver amassada ou cortada no total, avisar qual campo não ficou legível e pedir confirmação manual do valor.
- **Acessibilidade (`aria-label` na página):** `"Conversa: a foto da nota volta com o gasto de R$ 286,40 em Alimentação, e a pessoa confirma."`
