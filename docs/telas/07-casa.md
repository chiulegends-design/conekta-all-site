# Tela 07 · Casa e Listas

- **Fonte HTML:** [`design-system/telas/casa.html`](../../design-system/telas/casa.html)
- **Onde aparece:** `#por-dentro` (aba 7)
- **Rota sugerida (Expo Router / PWA):** `/(tabs)/listas`
- **Planos:** Essential (listas e despensa manuais); apoio da IA Casa e cozinha no Premium e Família

## Objetivo da tela
Centralizar a lista de mercado compartilhada da casa (mostrando quem adicionou cada item) e aproveitar o que já está na despensa.

## Estrutura visual

```text
┌────────────────────────────────────┐
│ 9:41                     sinal/bat │  .ui-status
│ [A] Casa ▾                    [📷] │  .ui-bar (espaço Casa)
├────────────────────────────────────┤
│ Mercado da semana             🛒   │  título + 3d/listas.webp
│ ███████████░░░░░░░░░░░     3 de 7  │  .ui-meter (43%, menta)
│                                    │
│ PADARIA E CAFÉ DA MANHÃ            │  .ui-group
│ ┌────────────────────────────────┐ │
│ │ [✓] Pão integral           [A] │ │  .ui-item.is-done
│ │ [✓] Leite, 6 caixas        [A] │ │
│ │ [ ] Café em pó, 500 g      [C] │ │  adicionado por Carlos
│ └────────────────────────────────┘ │
│ HORTIFRÚTI                         │
│ ┌────────────────────────────────┐ │
│ │ [✓] Tomate e alface        [J] │ │  adicionado por Júlia
│ │ [ ] Banana, 1 penca        [P] │ │  adicionado por Pedro
│ └────────────────────────────────┘ │
│ MERCEARIA                          │
│ ┌────────────────────────────────┐ │
│ │ [ ] Arroz, 2 kg            [A] │ │
│ │ [ ] Feijão preto, 1 kg     [A] │ │
│ └────────────────────────────────┘ │
│ NA DESPENSA                        │
│ ┌────────────────────────────────┐ │
│ │ [3D] Omelete de abobrinha      │ │  15 min, com o que você tem
│ └────────────────────────────────┘ │
├────────────────────────────────────┤
│ ... Rotina (+) [Listas*] Dinheiro  │  _abas.html (ativa: listas)
└────────────────────────────────────┘
```

## Dados de exemplo (família fictícia)
| Grupo | Itens (3 de 7 marcados = 43%) |
|---|---|
| Padaria e café da manhã | `Pão integral` (Ana, feito), `Leite, 6 caixas` (Ana, feito), `Café em pó, 500 g` (Carlos) |
| Hortifrúti | `Tomate e alface` (Júlia, feito), `Banana, 1 penca` (Pedro) |
| Mercearia | `Arroz, 2 kg` (Ana), `Feijão preto, 1 kg` (Ana) |
| Na despensa | Sugestão: `Omelete de abobrinha` (`15 min, com o que você tem`) |

## Estados e interações no app real
- **Marcar no mercado (offline-first):** precisa funcionar sem sinal no supermercado; a barra `3 de 7` e o risco no item atualizam na hora e sincronizam quando o sinal voltar.
- **Compartilhamento familiar:** só vê e adiciona itens quem tiver a área `Casa` liberada (no painel da Ana: Carlos e Júlia veem; Pedro não vê a área completa, mas pode ter itens atribuídos).
- **Lista vazia:** campo rápido para digitar item + opção de reaproveitar itens recorrentes da semana anterior.
- **Sugestão da despensa:** apoio opcional (no Premium, via IA Casa e cozinha); quem decide preparar é a pessoa.

## Implementação em Expo Go e PWA
- **Lista agrupada:** `SectionList` (React Native) ou grupos com cabeçalho sticky (PWA).
- **Persistência offline:** fila de mutações (marcar/adicionar item) persistida localmente para funcionar no corredor do mercado.
- **Acessibilidade (`aria-label` na página):** `"Tela Casa: a lista do mercado e o que há na despensa."`
