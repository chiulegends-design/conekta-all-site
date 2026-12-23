# Tela 01 · Resumo

> Aparelho · primeira dobra da página · código em `index.html` (`TELA: Resumo`)

## Trabalho
Provar em um olhar a promessa do título: o dia inteiro em um só lugar. É a primeira imagem que a pessoa vê depois do título.

## Estrutura

```
┌──────────────────────────────┐
│ Resumo                    🔔 │  .app-bar
│ Minha Vida                   │
├──────────────────────────────┤
│ SÁBADO, 31 DE OUTUBRO        │  .app-label
│ Boa tarde, Ana               │  .app-h1
│ ┌──────────────────────────┐ │
│ │ “Deleita-te também…”     │ │  .app-card › .app-quote (serifada, itálico)
│ │ Salmos 37:4 · Abrir a…   │ │  .app-meta + .app-strong
│ └──────────────────────────┘ │
│ ┌──────────────────────────┐ │
│ │ ☁  27° · Nublado         │ │  .app-card.app-row
│ │    Máx. 27° · mín. 17°…  │ │
│ └──────────────────────────┘ │
│ ROTINA DE HOJE               │  .app-label
│ [✓] Oração e leitura…  06:30 │  .app-row--compact, feito
│ [✓] Caminhada de 30…   07:00 │  feito
│ [ ] Consulta com a ca… 08:30 │  a fazer, nome comprido cortado
│ [ ] Buscar a Júlia…    17:30 │  a fazer
├──────────────────────────────┤
│ Resumo* Agenda (+) Dinh. Saú.│  .app-tabbar, Resumo selecionado
└──────────────────────────────┘
```

## Dados de exemplo
| Campo | Valor |
|---|---|
| Data e saudação | Sábado, 31 de outubro · Boa tarde, Ana |
| Versículo | Salmos 37:4 (Almeida Revista e Corrigida, domínio público) |
| Clima | 27° · Nublado · máx. 27° · mín. 17° · chuva de 1,9 mm |
| Rotina | 2 feitas, 2 a fazer; horários 06:30, 07:00, 08:30, 17:30 |

## Estados cobertos
- Item de rotina **feito** (caixa preenchida, texto riscado e apagado) e **a fazer**.
- **Texto muito longo:** “Consulta com a cardiologista Dra. Maria Fernanda de Albuquerque” corta em 1 linha.
- **Segunda pessoa:** “Buscar a Júlia na natação”.

## Regras de UI/UX
- Ordem fixa: saudação → fé → clima → rotina. É a ordem que a página descreve em texto.
- No máximo **4 linhas de rotina**: a quinta estoura a altura fixa da tela.
- Horário sempre na ponta direita, em algarismos tabulares, para alinhar entre linhas.
- A citação é a única serifada dentro do app; não usar em mais nada.

## Texto alternativo
“Tela Resumo do aplicativo: saudação, versículo do dia, clima e a rotina de hoje com itens para marcar.”
