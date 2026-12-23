# Tela 03 · Agenda

> Aparelho · seção “Agenda e finanças” · código em `index.html` (`TELA: Agenda`)

## Trabalho
Mostrar três coisas que o texto promete: compromissos do dia, ligação opcional com o Google Agenda e a agenda de outra pessoa quando ela autoriza.

## Estrutura

```
┌──────────────────────────────┐
│ Agenda                    🔔 │
├──────────────────────────────┤
│ 📅 Google Agenda   [Conectar]│  .app-card.app-row + .app-btn
│    Opcional: junte as suas…  │
│ [ Dia* │ Semana │ Mês ]      │  .app-seg, Dia selecionado
│ HOJE                 4 itens │  .app-split
│ 08:30 Consulta com a cardi…  │  .app-row
│       Compromisso            │
│ 09:00 Pagar IPVA             │
│       Compromisso · lembrete │
│ 18:00 Finalizar a apresent…  │  nome comprido cortado
│       Tarefa                 │
│ 19:30 Treino de futebol [Pedro]│ agenda compartilhada
│       Agenda compartilhada   │
│ ┄ + Adicionar neste dia ┄    │  .app-card--dashed
├──────────────────────────────┤
│ Resumo Agenda* (+) Dinh. Saú.│
└──────────────────────────────┘
```

## Dados de exemplo
| Hora | Título | Tipo | Pessoa |
|---|---|---|---|
| 08:30 | Consulta com a cardiologista | Compromisso | — |
| 09:00 | Pagar IPVA | Compromisso · lembrete ligado | — |
| 18:00 | Finalizar a apresentação do trimestre para a diretoria | Tarefa | — |
| 19:30 | Treino de futebol | Agenda compartilhada | Pedro |

## Estados cobertos
- Segmentado com **item selecionado** (fundo branco sobre trilho cinza) e dois não selecionados; o peso da fonte não muda.
- **Texto longo** cortado em 1 linha.
- **Item de outra pessoa** marcado com chip do nome.
- **Campo opcional ausente:** linhas sem chip mantêm a mesma altura das que têm.

## Regras de UI/UX
- A hora ocupa um espaço de largura fixa à esquerda: os títulos começam todos na mesma coluna.
- Google Agenda aparece como **opcional**, com o botão `Conectar`. A página diz que a autorização acontece na tela do próprio Google.
- Item compartilhado sempre com o nome de quem compartilhou.
- “Adicionar” é tracejado e sem preenchimento: é convite, não ação principal.

## Texto alternativo
“Tela Agenda: visão do dia com consulta às 8h30, pagamento do IPVA às 9h, uma tarefa às 18h e um compromisso compartilhado pelo Pedro às 19h30.”
