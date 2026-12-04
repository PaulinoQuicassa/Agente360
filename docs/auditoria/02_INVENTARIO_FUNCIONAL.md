# 2. Inventário funcional

**Legenda:** Concluído | Parcial | Em aberto | Bloqueado | Não validado | N/A

| ID | Módulo | Descrição | Estado | Evidência |
|----|--------|-----------|--------|-----------|
| F01 | Auth | `getContext()` + cache sessão | Concluído | `authContext.tsx`, testes indiretos |
| F02 | Auth | Erro / retry identificação consultor | Concluído | `estadoCarregamento.tsx`, `ErroIdentificacaoConsultor` |
| F03 | Carteira | Filtro OData `field_5` + descoberta grafias | Concluído | `sharepoint.ts`, `identidade.ts`, 8 testes |
| F04 | Dashboard | KPIs carteira (agentes) | Concluído | `Dashboard.tsx`, `indicadoresDashboard` |
| F05 | Dashboard | KPIs visitas (lista visitas) | Concluído | `useResumoVisitas` em `visitas.ts` |
| F06 | Agentes | Lista + pesquisa + chips filtro estado | Parcial | UI filtros ≠ ciclo vida mestre; estados SP reais |
| F07 | Perfil 360 | Resumo agente + iniciar visita | Concluído | `screens.tsx` Perfil tab resumo |
| F08 | Perfil | Tab Visitas (lista real) | Concluído | `useVisitasDoAgente` |
| F09 | Perfil | Tab Checklist (última com checklist) | Parcial | Só última checklist, não histórico completo |
| F10 | Perfil | Tab Documentos | Em aberto | `empty-state` fixo |
| F11 | Perfil | Tab Rappel (perfil) | Em aberto | `empty-state` fixo |
| F12 | Perfil | Tab Pagamentos | Em aberto | `empty-state` fixo |
| F13 | Captar | Wizard completo + validação | Concluído | `CaptarWizard.tsx` |
| F14 | Captar | Gravação SP + notas field_13/15 | Concluído | `payloadAgente.ts`, testes |
| F15 | Captar | Anexos lista | Não validado | `anexosAgente.ts` (sem teste E2E) |
| F16 | Captar | E-mail suporte Outlook Web | Parcial | `captacaoConfig.ts`; não é fluxo Power Automate |
| F17 | Visitar | Criar visita + GPS | Concluído | `criarVisita`, `geolocalizacao.ts` |
| F18 | Checklist | Gravar checklist na visita | Concluído | `guardarChecklist` |
| F19 | Visita concluída | Ecrã confirmação | Concluído | `VisitaConcluida` |
| F20 | Rappel | Simulador local (escalas em código) | Parcial | Não lê `EscalasRappel` SharePoint |
| F21 | Mais | Comunicações | Parcial | `COMUNICACOES_MAIS` estático |
| F22 | Mais | Actualizar app (reload) | Concluído | `invalidarCacheAgentes` |
| F23 | Mais | Sair para portal Power Apps | Concluído | `powerHost.ts` |
| F24 | Navegação | Rotas lazy + Layout | Concluído | `App.tsx`, `Layout.tsx` |
| F25 | Edição agente | UI editar campos agente existente | Em aberto | Só `update` pós-create correcção |
| F26 | Eliminar agente/visita | UI + regra negócio | N/A | `delete` só em generated services |
| F27 | Activar agente (ciclo vida) | CAPTAR→ACTIVAR→… | N/A | Mestre descreve; lista SP usa 2 estados |
| F28 | Pagamentos histórico | Lista dedicada | N/A | Sem fonte SP ligada |
| F29 | Power Automate notificações | Roadmap | N/A | Só menção em `docs/presentation` |
| F30 | Dataverse / listas extra | Checklists, Escalas, etc. | N/A | Não em `power.config.json` |
| F31 | Publicação PROD | Code App PROD | Não validado | Migration docs; partilha incompleta |
| F32 | Protótipo design HTML | `design/`, `Agente 360 V2.html` | N/A | Não é runtime |

**Resumo quantitativo (itens F01–F32):**

| Estado | Qtd |
|--------|-----|
| Concluído | 15 |
| Parcial | 5 |
| Em aberto | 4 |
| Bloqueado | 0 * |
| Não validado | 2 |
| N/A | 6 |

\* Operação PROD contada em [Checklist produção](./07_CHECKLIST_PRODUCAO.md) como bloqueios **O01–O03** (fora da tabela funcional).