# Plano de evolução operacional — Agente 360

**Versão:** 1.0 · **Data:** 2026-11-17  
**Entradas:** [`AUDITORIA_FUNCIONAL_AGENTE360.md`](./AUDITORIA_FUNCIONAL_AGENTE360.md), [`CATALOGO_EVOLUCAO_FUNCIONAL_AGENTE360.md`](./CATALOGO_EVOLUCAO_FUNCIONAL_AGENTE360.md)  
**Objectivo:** evoluir de **ferramenta de registo (carteira + visitas)** para **gestão operacional da rede de agentes**, em ondas priorizadas e reutilizando o que já existe.

---

## 1. Visão de evolução

```text
Hoje                          Onda 1                         Onda 2                      Onda 3
─────                         ──────                         ──────                      ──────
Registar carteira        →    Agir sobre a carteira     →   Gerir o ciclo do agente →  Rede supervisionada
Registar visita          →    Fechar o ciclo visita     →   Qualidade + tarefas     →  Desempenho & ranking
KPI passivo              →    Inbox + alertas           →   Objectivos              →  Relatórios rede
Simulador rappel         →    (manter)                  →   Dados reais (se fonte)  →  Pagamentos
Tabs vazias              →    UI só com módulos vivos   →   Documentos              →  360º completo
```

**Princípio:** cada onda deve **libertar tempo no terreno** ou **aumentar controlo de gestão**, medível (ex.: % cobertura mensal da carteira, % visitas com checklist, % tarefas fechadas a tempo).

---

## 2. Roadmap por ondas

### Onda 1 — «Da métrica à acção» (P1)

**Problema:** o consultor vê números (por visitar, agendadas) mas continua a planear o dia fora da app; visitas e checklists ficam a meio; o perfil promete 360º com tabs vazias.

| Entrega | Catálogo | Resultado esperado |
|---------|----------|-------------------|
| Listas accionáveis no dashboard / agentes | E01, E02, E09 | Abrir o dia com «quem visitar» |
| Agenda leve + pendências checklist | E04, E05 | Não perder visitas incompletas nem datas |
| Última visita no hero + UI sem placeholders | E03, E42 | Ficha fiável e honesta |
| Tarefas a partir do checklist + lembretes | E07, E28, E26, E29 | Follow-up sem Excel |
| Papel supervisor mínimo | E32, E35 | Gestores deixam de depender só de reuniões |

**Duração indicativa:** 1 trimestre de produto (após priorização negócio).  
**Reutiliza:** `resumoVisitas`, `proximaVisita`, `temChecklist`, carteira `field_5`, estados investimento, navegação actual.

### Onda 2 — «Qualidade da rede e do cadastro» (maioria P2)

**Problema:** dados comerciais frágeis; sem ciclo de vida; documentos e riscos de inactividade pouco tratados; campanhas estáticas.

| Entrega | Catálogo | Resultado esperado |
|---------|----------|-------------------|
| Filtros geo, histórico checklists, visita não realizada | E06, E08, E10 | Melhor operação territorial |
| Edição cadastro, documentos, anexos pós-captação | E14, E16, E44 | Menos SharePoint manual |
| Estados ciclo de vida + objectivos | E13, E18, E37 | Gestão comercial do agente |
| Rascunho captação + campos estruturados | E19, E20 | Mais captações concluídas |
| Campanhas dinâmicas + alertas inactividade + relatório semanal | E25, E30, E31 | Ritmo de gestão |
| Redistribuição de carteira | E40 | Mobilidade de equipa |
| Rappel com dados reais (se existir fonte) | E22 | Simulador deixa de ser o único número |

### Onda 3 — «Rede e desempenho» (P2 restante + P3)

**Problema:** falta visão de rede madura, pagamentos, auditoria fina e gamificação.

| Entrega | Catálogo | Resultado esperado |
|---------|----------|-------------------|
| Comparação equipas, exports, ranking | E33, E34, E36, E39 | Comités com dados vivos |
| Ocorrências, aprovação captação, histórico alterações | E15, E17, E21 | Governação |
| Escalas rappel administráveis + pagamentos | E23, E24 | Fecho financeiro na experiência 360º |
| Conversão / score avançado | E38 | Pipeline e reconhecimento |

---

## 3. Módulos funcionais propostos (detalhe)

### Módulo A — Inbox operacional do consultor

| | |
|--|--|
| **Problema** | KPIs no início não geram lista de trabalho; pendências espalhadas |
| **Como funcionaria** | Secção no `/` (ou ecrã «Hoje»): cartões *Visitar hoje*, *Próximos 7 dias*, *Por visitar este mês*, *Visitas por concluir*; cada linha abre Visitar / Checklist / Perfil |
| **Quem beneficia** | Consultor |
| **Dados** | Já: visitas (`dataVisita`, `proximaVisita`, `temChecklist`, `Codigo`), carteira |
| **Reutiliza** | `resumoVisitas`, `agentesPorVisitar`, rotas `/visitar`, `/checklist`, `/perfil` |
| **Resultado** | Dia de campo planificado na app; menos Excel |
| **IDs** | E01, E02, E04, E05, E09 |
| **Próximo passo** | **Primeiro módulo a desenvolver.** Fechar regras na [sessão de priorização P1](./SESSAO_PRIORIZACAO_P1_INBOX.md) antes de implementar. |

### Módulo B — Ciclo completo da visita

| | |
|--|--|
| **Problema** | Visita e checklist registam, mas não geram acompanhamento |
| **Como funcionaria** | Ao guardar checklist: (1) se material crítico «Não tem» → cria tarefa; (2) se `proximaVisita` preenchida → entra na agenda e agenda lembrete; (3) opcional «Não realizei» com motivo |
| **Quem beneficia** | Consultor; supervisor (taxa de fecho) |
| **Dados** | Checklist actual + nova entidade/lista **Tarefas** (ou extensão da lista visitas) |
| **Reutiliza** | `guardarChecklist`, tipos visita, opções merchandising |
| **Resultado** | Qualidade do ponto mensurável; compromissos cumpridos |
| **IDs** | E06, E07, E28, E29 |

### Módulo C — Ficha 360º honesta e progressiva

| | |
|--|--|
| **Problema** | Tabs vazias e hero com «—» minam confiança |
| **Como funcionaria** | Fase 1: ocultar docs/rappel/pagamentos; preencher última visita; histórico de checklists. Fase 2: documentos e volumes reais quando houver fonte |
| **Quem beneficia** | Consultor (clareza); negócio (expectativa alinhada) |
| **Dados** | Visitas existentes; depois biblioteca docs / extratos |
| **Reutiliza** | `Perfil`, `useVisitasDoAgente`, anexos captação |
| **Resultado** | Perfil útil no terreno; 360º cresce por camadas |
| **IDs** | E03, E08, E16, E22, E24, E42, E44 |

### Módulo D — Carteira inteligente

| | |
|--|--|
| **Problema** | Lista plana; difícil ver risco e território |
| **Como funcionaria** | Filtros geo + «sem visita há X dias» + badges de risco; opcional evolução mensal da composição |
| **Quem beneficia** | Consultor; supervisor |
| **Dados** | Agentes já em memória + junção com última visita |
| **Reutiliza** | `/agentes`, chips estado, `contarPorProvincia` |
| **Resultado** | Cobertura mais uniforme; menos pontos «esquecidos» |
| **IDs** | E09, E10, E11, E12 |

### Módulo E — Tarefas e notificações

| | |
|--|--|
| **Problema** | Zero centro de pendências e zero alertas |
| **Como funcionaria** | Inbox de tarefas (origem visita/checklist/manual); sino de alertas (visita hoje, atrasos); opcional digest semanal |
| **Quem beneficia** | Consultor; depois supervisor |
| **Dados** | Nova lista/tabela Tarefas + regras; reusa datas visita |
| **Reutiliza** | Identidade consultor; navegação Mais |
| **Resultado** | Trabalho do dia explícito; menos falhas de memória |
| **IDs** | E26, E27, E28, E29, E30, E31 |

### Módulo F — Supervisão de rede

| | |
|--|--|
| **Problema** | App é 100% individual; gestão de rede é cega |
| **Como funcionaria** | Perfil «Supervisor» vê consultores da equipa, KPIs agregados, lista de pendências da equipa, drill-down para carteira do consultor (leitura) |
| **Quem beneficia** | Supervisores, gestores comerciais |
| **Dados** | Mapeamento consultor→equipa/supervisor (lista ou Entra); mesmas listas agentes/visitas |
| **Reutiliza** | Toda a lógica de KPIs e carteira, alargada por conjunto de consultores |
| **Resultado** | Coaching e controlo sem sair do Agente 360 |
| **IDs** | E32, E33, E34, E35, E36 |

### Módulo G — Ciclo de vida e governação do agente

| | |
|--|--|
| **Problema** | Captação cria registo; activação/suspensão/redistribuição ficam fora |
| **Como funcionaria** | Acções no perfil: mudar estado operacional; transferir consultor (com perfil supervisor); edição de campos-chave; opcional aprovação de novas captações |
| **Quem beneficia** | Consultor (dados limpos); back-office; supervisão |
| **Dados** | Estados alargados; log de alterações; permissões por papel |
| **Reutiliza** | Captação, payload agente, `field_5` |
| **Resultado** | Rede administrável na mesma experiência de campo |
| **IDs** | E13, E14, E15, E19, E20, E21, E40 |

### Módulo H — Desempenho e rappel real

| | |
|--|--|
| **Problema** | Só simulador; sem meta vs realizado |
| **Como funcionaria** | Objectivos mensais; painel realizado; quando existir fonte de volumes/pagamentos, tabs Rappel/Pagamentos passam a dados reais; mantém simulador para formação |
| **Quem beneficia** | Consultor; gestão |
| **Dados** | Metas; integração ou import de volumes/pagamentos |
| **Reutiliza** | UI `/rappel`, tabs perfil, KPIs dashboard |
| **Resultado** | Conversas de desempenho com a mesma app do terreno |
| **IDs** | E18, E22, E23, E24, E37, E38, E39 |

---

## 4. Sequência recomendada de implementação

```text
1. E42 (UI honesta) + E03 (última visita)
2. Módulo A — Inbox (E01, E02, E04, E09)
3. E05 agenda leve
4. Módulo E mínimo — tarefas + lembretes (E27, E28, E29, E26)
5. Módulo F MVP — supervisor (E32, E35)
6. Módulo D filtros risco/geo (E10, E12)
7. Módulo C documentos + histórico checklist (E08, E16)
8. Módulo G edição + estados + redistribuição (E14, E13, E40)
9. Comunicações dinâmicas (E25) e reporting (E31, E36)
10. Rappel/pagamentos reais e ranking (H) quando fontes existirem
```

Dependência crítica de negócio (não técnica): **definir papel Supervisor e fonte oficial de volumes/pagamentos** antes da Onda 3 / módulo H completo.

---

## 5. Indicadores de sucesso da evolução

| Indicador | Como medir (conceito) | Meta ilustrativa |
|-----------|----------------------|------------------|
| Cobertura mensal da carteira | % agentes com ≥1 visita no mês | ↑ vs baseline actual |
| Fecho de checklist | % visitas com `temChecklist` | > 95% |
| Cumprimento de próxima visita | % `proximaVisita` realizadas ±2 dias | ↑ |
| Tarefas resolvidas a tempo | % tarefas E07 fechadas no prazo | > 80% |
| Uso do Inbox | % consultores que abrem lista «hoje» ≥3×/semana | Adoção |
| Tempo de supervisão | Redução de pedidos ad hoc de «manda o Excel» | Qualitativo + tickets |

---

## 6. O que não fazer nesta evolução

- Reescrever a app como CRM genérico desligado de visitas/carteira.  
- Implementar tabs Documentos/Pagamentos **sem** fonte de dados (repete placeholders).  
- Construir ranking/gamificação **antes** do Inbox e do fecho do ciclo visita.  
- Misturar esta roadmap com trabalho de governação técnica já documentado noutros ficheiros — este plano é **só produto operacional**.

---

## 7. Decisões de produto em aberto

| # | Decisão | Impacta |
|---|---------|---------|
| 1 | Quem é «Supervisor» e como se mapeia a equipa? | Módulo F |
| 2 | Tarefas: mesma lista SharePoint ou nova lista? | E07, E27 |
| 3 | Existe sistema fonte para volumes/pagamentos rappel? | Módulo H |
| 4 | Ciclo de vida: novos estados na lista actual ou campo paralelo? | E13 |
| 5 | Notificações: só in-app ou também Teams/e-mail/push? | E26, E29 |

---

## 8. Conclusão

O caminho mais curto para valor é: **tornar accionáveis os dados que a app já grava** (Onda 1), depois **enriquecer cadastro e qualidade** (Onda 2), e só então **escalar supervisão avançada e desempenho financeiro** (Onda 3).

Assim o Agente 360 passa de «registo no telemóvel» a **sistema operativo da rede de agentes**, sem abandonar o núcleo que os consultores já usam todos os dias.
