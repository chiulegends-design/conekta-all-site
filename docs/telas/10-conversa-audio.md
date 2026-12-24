# Tela 10 · WhatsApp Assessor: áudio vira compromisso

- **Fonte HTML:** [`design-system/telas/conversa-audio.html`](../../design-system/telas/conversa-audio.html) (envolta em `_conversa.html`)
- **Onde aparece:** `#whatsapp` (opção 1: "Um áudio") e `design-system/index.html`
- **Planos:** Premium e Família

## Objetivo da tela
Demonstrar o fluxo central do WhatsApp Assessor com zero formulário: a pessoa envia um áudio de 7 segundos andando na rua, recebe um cartão estruturado com dia, hora e participantes, confere e confirma antes de gravar na Agenda.

## Estrutura visual

```text
┌────────────────────────────────────┐
│ 13:05                    sinal/bat │  .ui-status
│ [←] [App] Conekta                  │  .ui-chathead
│           WhatsApp Assessor        │
├────────────────────────────────────┤
│              [ Hoje ]              │  .ui-when
│       ┌──────────────────────────┐ │
│       │ Pagar o IPVA dia 10  8:30│ │  .ui-msg--me (texto anterior)
│       └──────────────────────────┘ │
│  ✓ Guardado nas contas: IPVA, 10/11│  .ui-saved
│       ┌──────────────────────────┐ │
│       │ [▶] ▁▃▆▂▇▄█▅▃▂  0:07 13:04│ │ .ui-audio (áudio 7 s)
│       └──────────────────────────┘ │
│ ┌──────────────────────────────┐   │
│ │ [📅] Dentista da Júlia       │   │  .ui-reply (proposta da IA)
│ │      Novo compromisso        │   │
│ │ Quinta, 14:00                │   │  .ui-reply__big
│ │ Dia        5 de novembro     │   │  .ui-reply__list
│ │ Quem vai   Júlia e Ana       │   │
│ │ Lembrete   1 hora antes      │   │
│ │ Guardo na sua agenda?        │   │  .ui-reply__ask
│ │ [ Confirmar ]  [ Alterar ]   │   │  .ui-reply__acts
│ └──────────────────────────────┘   │
├────────────────────────────────────┤
│ [ Mensagem             📎 📷 ] [🎤]│  .ui-type
└────────────────────────────────────┘
```

## Dados e consistência
- Mensagem anterior salva: `Pagar o IPVA dia 10` → `Guardado nas contas: IPVA, 10/11`.
- Áudio (`0:07`, `13:04`) gera proposta: **Dentista da Júlia**, `Quinta, 14:00`, `5 de novembro`, `Júlia e Ana`, `Lembrete 1 hora antes`.
- Após o OK da pessoa, gera o cartão `.record` ao lado na página (`Agenda · Dentista da Júlia · Quinta, 5 de novembro, 14:00`), o mesmo compromisso do bilhete amarelo em `#menos-aplicativos`.

## Regras de UX e implementação (Expo Go + PWA)
- **A IA propõe, a pessoa confirma:** toda resposta termina em pergunta direta (`Guardo na sua agenda?`) com exatamente duas ações: `Confirmar` e `Alterar`.
- **Nunca imitar a marca do WhatsApp:** usar as cores do Conekta (`.ui--chat` azul claro, `.ui-msg--me` gradiente royal) e o nome por extenso "WhatsApp Assessor".
- **No app nativo (Expo Go / PWA):** além da integração real via WhatsApp, o próprio app pode oferecer uma aba/modal de captura rápida por voz (`expo-audio` / Web `MediaRecorder`) seguindo exatamente o mesmo cartão de confirmação `.ui-reply`.
- **Acessibilidade (`aria-label` na página):** `"Conversa: um áudio de sete segundos vira o compromisso Dentista da Júlia, quinta às 14:00, e a pessoa confirma."`
