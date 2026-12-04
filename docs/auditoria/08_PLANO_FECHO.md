# 8. Plano de fecho

## P0 — Crítico

| # | O quê | Porquê | Critério aceitação |
|---|-------|--------|---------------------|
| P0.1 | Partilhar app PROD aos 36 consultores | Sem acesso não há operação | `Get-AdminPowerAppRoleAssignment` ≈36 CanView |
| P0.2 | Validar conexão SP PROD | Dados reais | Criar/lê visita teste em PROD |
| P0.3 | UAT mínimo (roteiro 14) | Evidência negócio | 14 casos OK assinados |
| P0.4 | Decisão escopo UAT | Tabs vazias confundem | Fechar F10–F12 ou implementar |

## P1 — Obrigatório

| # | O quê | Módulos | Critério |
|---|-------|---------|----------|
| P1.1 | Versionar `power.config.prod.json` + runbook push PROD | `app/` | Push reprodutível |
| P1.2 | Teste manual anexos captação | `anexosAgente.ts` | 2 ficheiros, limite erro |
| P1.3 | Manual consultor (captar, visitar, checklist) | docs | PDF/SharePoint |
| P1.4 | Medir performance carteira/visitas PROD | `sharepoint.ts`, `visitas.ts` | Tempo < acordado |
| P1.5 | Corrigir ESLint errors | app src | `npm run lint` clean |

## P2 — Importante

| # | O quê | Critério |
|---|-------|----------|
| P2.1 | Alinhar filtros Agentes com `field_11` | Chips = estados SP |
| P2.2 | Rappel: decisão SharePoint vs só simulador | Documento escopo |
| P2.3 | Comunicações: lista SP ou manter estático | Product owner |
| P2.4 | Vitest `visitas.ts` | ≥5 casos |
| P2.5 | Refactor incremental `sharepoint.ts` | Sem mudar comportamento |

## P3 — Evolução

- Edição agente UI
- Power Automate notificações
- Power BI / indicadores avançados
- Biblioteca documentos 360º
- Dataverse/listas adicionais do prompt mestre

## Sequência recomendada

```mermaid
flowchart LR
  A[P0.4 Escopo] --> B[P0.1 Partilha PROD]
  B --> C[P0.2 Conexão SP]
  C --> D[P0.3 UAT 14]
  D --> E[P1.1 ALM PROD]
  E --> F[P1.5 Lint]
  F --> G[Go-live controlado]
```

1. Workshop escopo (30 min): o que é MVP produção vs 360º futuro.  
2. Partilha PROD (PowerShell **fora** do terminal Cursor).  
3. Smoke test 3 consultores.  
4. UAT completo + registo falhas.  
5. Correcções P0/P1 apenas do que entrou no MVP.  
6. Push PROD final + comunicação Helpdesk.

**Estimativa ordem de grandeza (só MVP campo):** 1–2 semanas calendário com donos SP/PP disponíveis; **+4–8 semanas** se implementar documentos/pagamentos/rappel SP.