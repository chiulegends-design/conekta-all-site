# Tela 02 · Saúde de hoje e Radar

> Aparelho · seção “Por dentro” · código em `index.html` (`TELA: Saúde de hoje e Radar`)

## Trabalho
Mostrar a segunda metade do Resumo: os cuidados do dia e, no Premium, o Radar que junta e-mails, boletos e milhas **para a pessoa conferir**.

## Estrutura

```
┌──────────────────────────────┐
│ Resumo                    🔔 │
├──────────────────────────────┤
│ SAÚDE DE HOJE                │
│ 16:00 Lanche da tarde [Foto] │  .app-row + .app-btn--ghost
│       Registrar refeição     │
│  ∿    Treino A · Pern[Iniciar]│  .app-row + .app-btn
│       6 exercícios · 45 min  │
│ (Relatório de saúde em PDF)  │  .app-chip ×2
│ (Meu diário)                 │
│ RADAR · PREMIUM              │
│ E-mails e boletos [Vence 2d] │  .app-chip--warn
│ Condomínio Resid…   R$ 612,40│  .app-meta + .app-value
│ Radar dos pontos    [Milhas] │  .app-chip--primary
│ Transferência com bônus…     │
│ Caixa de entrada [Tudo em dia]│ .app-chip--success
├──────────────────────────────┤
│ Resumo* Agenda (+) Dinh. Saú.│
└──────────────────────────────┘
```

## Dados de exemplo
| Campo | Valor |
|---|---|
| Lanche | 16:00 · Registrar refeição |
| Treino | Treino A · Pernas e glúteos · 6 exercícios · 45 min |
| Boleto | Condomínio Residencial Jardim das Acácias · R$ 612,40 · vence em 2 dias |
| Milhas | Transferência de pontos com bônus até domingo. Confira as regras. |
| E-mails | Tudo em dia |

## Estados cobertos
- **Atenção** (boleto perto do vencimento, âmbar), **ok** (caixa de entrada em dia, verde) e **informativo** (milhas, verde-água).
- **Texto longo:** nome do condomínio corta.

## Regras de UI/UX
- O rótulo diz **“Radar · Premium”**: a página nunca mostra recurso pago como se fosse de todos os planos.
- Uma ação por linha: `Foto` (secundária) e `Iniciar` (primária). Só um botão preenchido na tela.
- Milhas sem nome de companhia ou cartão; o texto termina em “Confira as regras”, nunca em promessa.
- Cor de status só em chip, com texto que diz o status; a cor nunca é o único sinal.

## Texto alternativo
“Tela Resumo, parte de saúde e Radar: lanche e treino do dia, relatório em PDF, um boleto que vence em dois dias e uma oportunidade de milhas.”
