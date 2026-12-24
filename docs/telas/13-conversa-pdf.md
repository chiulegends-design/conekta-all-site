# Tela 13 · WhatsApp Assessor: PDF da fatura vira conta a pagar

- **Fonte HTML:** [`design-system/telas/conversa-pdf.html`](../../design-system/telas/conversa-pdf.html) (envolta em `_conversa.html`)
- **Onde aparece:** `#whatsapp` (opção 4: "Um PDF da fatura") e `design-system/index.html`
- **Planos:** Premium e Família

## Objetivo da tela
Mostrar o encaminhamento de um PDF de fatura ou boleto sem digitar linha digitável nem valor: a IA identifica o cartão, o valor total, o vencimento e a quantidade de lançamentos, e pergunta antes de agendar nas contas a pagar.

## Estrutura visual

```text
┌────────────────────────────────────┐
│ 8:16                     sinal/bat │  .ui-status
│ [←] [App] Conekta                  │  .ui-chathead
│           WhatsApp Assessor        │
├────────────────────────────────────┤
│              [ Hoje ]              │  .ui-when
│       ┌──────────────────────────┐ │
│       │ Comprar café e sabão 7:58│ │  .ui-msg--me (texto anterior)
│       └──────────────────────────┘ │
│  ✓ Guardado na lista: Mercado...   │  .ui-saved
│       ┌──────────────────────────┐ │
│       │ [PDF] fatura-novembro.pdf│ │  .ui-file (3 páginas)
│       │       3 páginas     8:15 │ │
│       └──────────────────────────┘ │
│ ┌──────────────────────────────┐   │
│ │ [💳] Cartão final 4821       │   │  .ui-reply
│ │      Fatura de novembro      │   │
│ │ R$ 1.284,90                  │   │  .ui-reply__big
│ │ Vencimento  05/11            │   │
│ │ Compras     18 lançamentos   │   │
│ │ Lembrete    2 dias antes     │   │
│ │ Coloco nas contas a pagar?   │   │  .ui-reply__ask
│ │ [ Confirmar ]  [ Alterar ]   │   │  .ui-reply__acts
│ └──────────────────────────────┘   │
├────────────────────────────────────┤
│ [ Mensagem             📎 📷 ] [🎤]│  .ui-type
└────────────────────────────────────┘
```

## Dados e consistência
- Mensagem anterior: `Comprar café e sabão em pó` → `Guardado na lista: Mercado da semana` (conecta com `casa.html`).
- PDF: `fatura-novembro.pdf` (`3 páginas`, `8:15`) → `Cartão final 4821` (sem marca de banco), `R$ 1.284,90`, vencimento `05/11`, `18 lançamentos`, `Lembrete 2 dias antes`.
- Cartão `.record` após confirmar: `Contas a pagar · R$ 1.284,90 · Cartão final 4821 · Vence em 05/11, lembrete 2 dias antes`.

## Regras de UX e implementação (Expo Go + PWA)
- **PDF protegido por senha:** nunca salvar a senha do banco/CPF sem consentimento; pedir para desbloquear só para a leitura pontual ou permitir lançamento manual.
- **No app nativo (Expo Go / PWA):** seletor de documentos via `expo-document-picker` (Expo Go) e `<input type="file" accept="application/pdf">` (PWA), além de compartilhamento direto do arquivo pelo menu "Compartilhar" do celular.
- **Privacidade:** deixar claro que análises por IA podem enviar o conteúdo do documento ao fornecedor de IA, conforme a Política de Privacidade.
- **Acessibilidade (`aria-label` na página):** `"Conversa: o PDF da fatura volta com o valor de R$ 1.284,90 e o vencimento em 05/11, e a pessoa confirma."`
