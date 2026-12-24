# Tela 08 · SOS / Emergência

- **Fonte HTML:** [`design-system/telas/sos.html`](../../design-system/telas/sos.html)
- **Onde aparece:** `#por-dentro` (aba 8)
- **Rota sugerida (Expo Router / PWA):** `/sos`
- **Planos:** Essential, Premium e Família

## Objetivo da tela
Deixar telefones públicos de emergência e contatos de confiança da família acessíveis em um toque quando houver um imprevisto.

## Estrutura visual

```text
┌────────────────────────────────────┐
│ 9:41                     sinal/bat │  .ui-status
│ [←]         Emergência        [📍] │  .ui-bar (fundo degradê coral suave)
├────────────────────────────────────┤
│              ╭──────╮              │
│              │  SOS │              │  .ui-sos (botão coral 3D)
│              │Segure│              │
│              ╰──────╯              │
│   Seus contatos recebem um aviso   │  texto explicativo claro
│   com a sua localização no pedido. │
│                                    │
│ ┌────────┐ ┌────────┐ ┌──────────┐ │  .ui-calls
│ │  192   │ │  190   │ │   193    │ │
│ │  SAMU  │ │Polícia │ │Bombeiros │ │
│ └────────┘ └────────┘ └──────────┘ │
│ ┌────────────────────────────────┐ │
│ │ [C] Carlos · Marido       [📞] │ │  ligação direta
│ │ [L] Lúcia  · Mãe          [📞] │ │
│ │ [J] Júlia  · Filha        [📞] │ │
│ └────────────────────────────────┘ │
├────────────────────────────────────┤
│ Resumo Agenda Rotina (+) ...       │  _abas.html (sem aba ativa)
└────────────────────────────────────┘
```

## Dados de exemplo (família fictícia)
| Bloco | Dados |
|---|---|
| Botão principal | `SOS` · `Segure para avisar` |
| Telefones públicos | `192` (SAMU), `190` (Polícia), `193` (Bombeiros) |
| Contatos de confiança | `Carlos` (Marido, `--person-carlos`), `Lúcia` (Mãe, `--violet-300`), `Júlia` (Filha, `--person-julia`) |

## Estados e regras de honestidade
- **Pressão longa intencional:** o botão `SOS` exige segurar (ex.: 2 segundos com anel de progresso + vibração) para evitar disparo acidental no bolso.
- **Ligação direta:** os cartões `192`, `190`, `193` e os botões de telefone abrem o discador nativo (`tel:192`, `tel:+55...`) — funcionam mesmo sem internet!
- **Sem contatos cadastrados:** mostra atalho imediato para escolher até 3 contatos da agenda do telefone.
- **Sem sinal de GPS ou rede:** avisa claramente que o envio de localização precisa de sinal, mantendo os botões de ligação (`tel:`) sempre disponíveis.
- **Limite obrigatório:** o SOS dá acesso rápido aos contatos importantes e envia aviso quando há conexão; **nunca prometer socorro garantido nem tempo de resposta**.

## Implementação em Expo Go e PWA
- **Discador nativo:** `Linking.openURL('tel:192')` no Expo Go; `<a href="tel:192">` no PWA.
- **Localização sob demanda:** `expo-location` (`getCurrentPositionAsync`) disparado apenas no momento do pedido, nunca em rastreamento contínuo sem autorização.
- **Feedback háptico:** `expo-haptics` durante a contagem do segurar.
- **Acessibilidade (`aria-label` na página):** `"Tela SOS: contatos de confiança e números de emergência."`
