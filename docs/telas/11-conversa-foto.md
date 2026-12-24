# Tela 11 · WhatsApp Assessor: foto do prato vira refeição

- **Fonte HTML:** [`design-system/telas/conversa-foto.html`](../../design-system/telas/conversa-foto.html) (envolta em `_conversa.html`)
- **Onde aparece:** `#whatsapp` (opção 2: "Uma foto do prato") e `design-system/index.html`
- **Planos:** Premium e Família

## Objetivo da tela
Mostrar que enviar a foto do prato pelo WhatsApp devolve os alimentos, porções e estimativa calórica para a pessoa conferir antes de somar à dieta do dia.

## Estrutura visual

```text
┌────────────────────────────────────┐
│ 19:42                    sinal/bat │  .ui-status
│ [←] [App] Conekta                  │  .ui-chathead
│           WhatsApp Assessor        │
├────────────────────────────────────┤
│              [ Hoje ]              │  .ui-when
│       ┌──────────────────────────┐ │
│       │  [ prato-conversa.webp ] │ │  .ui-msg--me.ui-msg--photo
│       │  Janta             19:41 │ │
│       └──────────────────────────┘ │
│ ┌──────────────────────────────┐   │
│ │ [🍽] Janta de hoje           │   │  .ui-reply
│ │      Estimativa, confira...  │   │
│ │ 570 kcal                     │   │  .ui-reply__big
│ │ Arroz e feijão        330 g  │   │  160 g + 170 g
│ │ Frango grelhado       140 g  │   │
│ │ Alface e tomate        60 g  │   │
│ │ Guardo na sua dieta?         │   │  .ui-reply__ask
│ │ [ Confirmar ]  [ Alterar ]   │   │  .ui-reply__acts
│ └──────────────────────────────┘   │
├────────────────────────────────────┤
│ [ Mensagem             📎 📷 ] [🎤]│  .ui-type
└────────────────────────────────────┘
```

## Dados e consistência
- Foto enviada: `assets/img/prato-conversa.webp` (mesmo prato de `prato.webp` e `prato-tela.webp`).
- Itens: `Arroz e feijão 330 g` (`160 + 170 g`), `Frango grelhado 140 g`, `Alface e tomate 60 g` → `570 kcal` (referência Tabela TACO com feijão cozido com caldo).
- Cartão `.record` após confirmar: `Dieta de hoje · 1.480 kcal de 1.800 no dia · Janta entrou com 570 kcal` (`910 kcal` de `saude.html` + `570 kcal` = `1.480 kcal`, barra `82,2%`).

## Regras de UX e implementação (Expo Go + PWA)
- Sempre informar no subtítulo do cartão que se trata de **estimativa** (`Estimativa, confira os alimentos`).
- Tocar em `Alterar` permite ajustar gramas ou remover um alimento antes de salvar.
- Não fazer juízo de valor sobre calorias nem prometer resultado de saúde.
- **Acessibilidade (`aria-label` na página):** `"Conversa: a foto da janta volta com a estimativa de 570 quilocalorias, e a pessoa confirma."`
