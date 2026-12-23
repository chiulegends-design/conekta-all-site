# Tela 09 · SOS

> Recorte (`.fragment`) · seção “Vida de verdade”, cartão “SOS e conexões” · código em `index.html` (`TELA: SOS`)

## Trabalho
Ilustrar “seus contatos importantes à mão quando você precisar”: emergência pública e família no mesmo lugar.

## Estrutura

```
┌──────────────────────────────┐
│            ( SOS )           │  .sos (círculo coral com halo)
│  ┌──────┐ ┌──────┐ ┌──────┐  │  .app-grid-3 › .app-card
│  │ 192  │ │ 190  │ │ 193  │  │  .app-value
│  │ SAMU │ │Políc.│ │Bomb. │  │  .app-meta
│  └──────┘ └──────┘ └──────┘  │
│ (Carlos (marido)) (Mãe · Lu.)│  .app-chip--danger
│ ░░░░░ degradê ░░░░░░░░░░░░░░ │
└──────────────────────────────┘
```

## Dados de exemplo
| Campo | Valor |
|---|---|
| Telefones públicos | 192 SAMU · 190 Polícia · 193 Bombeiros |
| Contatos da família | Carlos (marido) · Mãe · Luíza |

Os telefones são os números reais de emergência no Brasil. **Não trocar por números inventados.**

## Estados cobertos
- **Repouso:** o botão ainda não foi acionado. O estado “SOS enviado” não é ilustrado, para a página não encenar uma emergência.

## Regras de UI/UX
- O coral é a única cor de alerta do sistema e, nesta página, só aparece aqui.
- O botão SOS é o maior elemento do recorte; os telefones vêm logo abaixo, em três colunas iguais.
- Cada contato da família traz a relação (“marido”, “mãe”), não só o nome.
- A página **não promete** socorro, tempo de resposta nem localização: o texto diz apenas que os contatos ficam à mão.

## Texto alternativo
“Recorte da tela SOS: botão de emergência, telefones 192, 190 e 193 e dois contatos da família.”
