# 6. Matriz de testes

## Automatizados executados

| Comando | Data ref. | Resultado |
|---------|-----------|-----------|
| `cd app && npm test` | 2026-11-17 | **22 pass, 0 fail** |
| `cd app && npm run build` | 2026-11-17 | **Sucesso** |
| `cd app && npm run lint` | 2026-11-17 | **Falhou** (17 erros) |

## Cobertura por área (unitário)

| Área | Ficheiros teste | Estado |
|------|-----------------|--------|
| Identidade consultor | `identidade.test.ts` | Coberto |
| Payload captação | `payloadAgente.test.ts` | Coberto |
| Contacto agente | `contactoAgente.test.ts` | Coberto |
| SharePoint OData / carteira | parcial em testes acima | Parcial |
| Visitas | — | **Sem testes** |
| UI componentes | — | **Sem testes** |
| E2E Playwright/Cypress | — | **Inexistente** |

## Roteiro UAT PROD (não executado pelo auditor)

Fonte: [`UAT_PROD_14_CENARIOS_DEFINITIVO.md`](./UAT_PROD_14_CENARIOS_DEFINITIVO.md) (UAT-01–UAT-14). Resumo legado: `docs/migration/ROTEIRO_TESTES_PROD_AGENTE360.md`.

| ID | Cenário | Auto | Manual/UAT |
|----|---------|------|------------|
| T01 | Login consultor PROD | — | Pendente |
| T02 | Carteira só agentes próprios | Unit | Pendente E2E |
| T03 | Captar + lista SP | Unit parcial | Pendente |
| T04 | Anexos | — | Pendente |
| T05 | Iniciar visita + GPS | — | Pendente |
| T06 | Checklist gravação | — | Pendente |
| T07 | Dashboard KPIs | — | Pendente |
| T08 | Simulador rappel | — | Pendente |
| T09 | Erro identificação | Unit UI | Pendente |
| T10 | Mobile viewport | — | Pendente |
| T11 | Sair app | — | Pendente |
| T12 | Actualizar cache | — | Pendente |
| T13 | Performance arranque | — | Pendente |
| T14 | Regressão DEV vs PROD | — | Pendente |

## Testes a criar (recomendado)

1. Vitest para `visitas.ts` (payload mínimo, validação consultor).
2. Teste de delegação OData (mock) para carteira >5000.
3. UAT script formal com sign-off.