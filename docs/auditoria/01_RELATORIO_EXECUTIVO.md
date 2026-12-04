# 1. Relatório executivo — Agente 360

## Estado real (síntese)

O **Agente 360** em execução é uma **Power Apps Code App** (React 19 + TypeScript) com **duas listas SharePoint** no site `AgentesAO`. O núcleo comercial para consultores — **identidade, carteira, captação, visitas, checklist, dashboard e simulador de rappel local** — está **implementado no código** e coberto por **22 testes unitários** na lógica crítica (identidade consultor, payload captação, contacto).

O **produto “360º” descrito no prompt mestre** (documentos, pagamentos, comunicações dinâmicas, ciclos de vida tipo Activar/Analisar, Power BI) está em grande parte **ainda no âmbito de roadmap** ou **só como UI vazia / conteúdo estático**.

**Maturidade estimada:** **beta operacional** para um piloto de carteira + campo, **não** fecho de projecto nem produto “360º” completo.

## Preparação UAT e produção

| Meta | Veredicto |
|------|-----------|
| **UAT com consultores** | **Não preparado** — falta partilha PROD completa (registo migration), roteiro E2E não executado em PROD, abas Perfil (docs/pagamentos) incompletas. |
| **Produção corporativa** | **Não concluída** — app publicada em PROD (`78919d2d-…`) mas **governação operacional em aberto** (partilha, conexões, testes 14 pontos, manual). |

## Principais riscos

1. **Autorização só na app** — isolamento por `field_5`; não substitui permissões SharePoint.  
2. **Dependência de grafias** Consultor ↔ Entra ID (mitigada em código, dados heterogéneos).  
3. **Operação PROD incompleta** — partilha consultores (~36) não confirmada.  
4. **Visão 360º** — tabs Documentos/Pagamentos/Rappel no perfil são placeholders.  
5. **CI qualidade** — `npm run lint` com **17 erros** (build/test passam).  
6. **`sharepoint.ts` ~1011 linhas** — manutenção e regressão.  
7. **`power.config.json` aponta DEV** — ALM PROD via `power.config.prod.json` (não versionado em commit).

## Resposta às 10 perguntas de conclusão

Ver contagens detalhadas no [Inventário funcional](./02_INVENTARIO_FUNCIONAL.md) (32 itens **F01–F32**).

| # | Pergunta | Resposta |
|---|----------|----------|
| 1 | Estado real | Beta funcional SharePoint + consultores; visão mestre parcial; PROD operacionalmente incompleto. |
| 2 | Concluídas | **15** (F01–F32) |
| 3 | Parciais | **5** |
| 4 | Em aberto | **4** |
| 5 | Bloqueadas | **3** (B01, B11, B14 — operação) |
| 6 | Não validadas | **2** (F15, F31) + **12 cenários UAT** sem execução |
| 7 | Não aplicável | **6** |
| 8 | Principais riscos | Segurança em camada app; UAT/PROD; escopo 360º; lint. |
| 9 | Impede UAT | Partilha PROD, testes reais, decisão escopo mínimo UAT. |
| 10 | Impede produção | Partilha, testes migration, conexão SP, aceitação escopo. |
| — | Sequência fecho | [Plano de fecho](./08_PLANO_FECHO.md) P0→P3 |

## Evidências executadas nesta auditoria

| Comando | Resultado |
|---------|-----------|
| `npm test` (app/) | **22/22 OK** |
| `npm run build` | **OK** (Vite 7.3.6) |
| `npm run lint` | **24 problemas (17 erros, 7 warnings)** |
| `git log` / `status` | `7705ae2`; untracked: `docs/migration/`, `power.config.*.json` |

Não foi executado teste manual no player Power Apps nesta auditoria (dependência de sessão Entra).