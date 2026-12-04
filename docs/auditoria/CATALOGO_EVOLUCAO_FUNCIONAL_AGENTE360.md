# Catálogo de evolução funcional — Agente 360

**Versão:** 1.0 · **Data:** 2026-11-17  
**Complementa:** [`AUDITORIA_FUNCIONAL_AGENTE360.md`](./AUDITORIA_FUNCIONAL_AGENTE360.md)  
**Prioridades:** **P1** essencial operacional · **P2** importante · **P3** evolução  
**Estados:** Implementada · Parcial · Placeholder · **Nova** (proposta)

---

## 1. Como ler este catálogo

Cada linha é uma oportunidade ligada ao que a app **já faz** (carteira, captação, visitas, checklist, KPIs, simulador). Não é um wishlist de CRM genérico: a coluna «Proposta» descreve evolução concreta sobre processos ZAP de rede de agentes.

---

## 2. Catálogo (oportunidades)

| ID | Módulo | Funcionalidade | Estado actual | Limitação identificada | Proposta de evolução | Benefício operacional | Prioridade |
|----|--------|----------------|---------------|------------------------|----------------------|----------------------|------------|
| E01 | Dashboard / Visitas | Lista «Agentes por visitar este mês» | Parcial (só KPI) | Número sem drill-down | A partir de `agentesPorVisitar` + códigos sem visita no mês, ecrã ou filtro em `/agentes` com CTA Visitar | Priorização diária em 1 toque | **P1** |
| E02 | Dashboard / Visitas | Inbox «Próximas visitas» (hoje / 7 dias) | Parcial (KPIs `agendadosHoje`, `proximos7Dias`) | Datas em checklist sem agenda | Vista ordenada por `proximaVisita` com link ao perfil/visitar | Reduz esquecimentos e Excel paralelo | **P1** |
| E03 | Perfil | «Última visita» no hero | Parcial (campo «—») | Dado já existe na tab Visitas | Calcular última `dataVisita` do agente e mostrar no hero | Ficha coerente; decisão rápida | **P1** |
| E04 | Visitas | Pendências: visita sem checklist | Parcial (`temChecklist`) | Registos incompletos sem inbox | Lista «Visitas por concluir» + retoma do checklist por `id` | Fecha ciclo de qualidade do ponto | **P1** |
| E05 | Visitas | Planeamento / agenda do consultor | Ausente | Rota do dia fora da app | Calendário simples (lista por dia) alimentado por `proximaVisita` + marcação manual opcional | Organização do terreno | **P1** |
| E06 | Visitas | Visita não realizada + motivo | Ausente | Só se regista presença efectiva | Fluxo «Não realizei» (indisponível, fechado, chuva, etc.) sem exigir GPS de sucesso | Dados reais de cobertura vs intenção | **P2** |
| E07 | Visitas | Acções / recomendações pós-visita | Parcial (texto livre) | Observação não vira tarefa | Checklist gera itens de acção (ex. «repor merchandising») com estado pendente/feito | Follow-up mensurável | **P1** |
| E08 | Visitas | Histórico completo de checklists | Parcial (só última no perfil) | Tendência de materiais invisível | Tab Checklist com lista cronológica | Ver se o ponto melhora ou piora | **P2** |
| E09 | Carteira | Filtro «Sem visita há X dias» | Ausente | Inactividade não operacionalizada | Chip/filtro + ordenação por última visita | Foco em agentes em risco | **P1** |
| E10 | Carteira | Filtros geo (província, município, zona) | Parcial (só dashboard barras) | Lista sem segmentação territorial | Filtros na lista reutilizando dados já carregados | Rotas por zona mais rápidas | **P2** |
| E11 | Carteira | Evolução da carteira (série temporal) | Parcial (novos mês vs anterior) | Sem histórico de dimensão/composição | Gráfico/tabela mês a mês (entradas, estados) | Conversas de desempenho com factos | **P2** |
| E12 | Carteira | Alertas «cliente/agente em risco» | Ausente | Risco só intuitivo | Regras: sem visita N dias + sem investimentos + checklist negativo | Antecipar churn / queda de investimento | **P2** |
| E13 | Agentes | Ciclo de vida (activar, suspender, reactivar) | Ausente / estados SP limitados na UI | Só C/S Investimentos na app | Estados operacionais + acções no perfil com histórico | Controlo comercial da rede | **P2** |
| E14 | Agentes | Edição de cadastro na app | Ausente (só create) | Correcções no SharePoint | Editar contacto, morada, zona, tipo com auditoria simples | Menos ida ao SP; dados limpos no campo | **P2** |
| E15 | Agentes | Histórico de alterações | Ausente | Sem trilha na app | Log de mudanças relevantes (consultor, estado, contacto) | Transparência e suporte a disputas | **P3** |
| E16 | Agentes | Documentos do agente | Placeholder | Tab vazia; anexos sobretudo na captação | Biblioteca por agente (contratos, fotos) + contador no hero | Verdadeiro 360º documental | **P2** |
| E17 | Agentes | Registo de ocorrências | Ausente | Incidentes só em observação de visita | Módulo leve ocorrência (tipo, data, gravidade, estado) | Rastreio de problemas fora do ciclo visita | **P3** |
| E18 | Agentes | Objectivos individuais | Ausente | Sem meta vs resultado | Meta visitas/mês ou investimento; progresso no perfil/dashboard | Alinhamento comercial | **P2** |
| E19 | Captação | Rascunho / retoma de wizard | Ausente | 7 etapas frágeis em campo | Guardar rascunho local ou SP «em elaboração» | Menos abandono de captações | **P2** |
| E20 | Captação | Campos estruturados (tel, capital) | Parcial (notas texto) | Difícil reportar | Colunas dedicadas ou parsing estável + ecrãs de consulta | Dados comerciais reportáveis | **P2** |
| E21 | Captação | Pipeline de aprovação | Ausente | E-mail Outlook manual | Estados «Submetido / Aprovado / Rejeitado» + notificação | Controlo de qualidade de entrada | **P3** |
| E22 | Rappel | Volumes e histórico reais | Placeholder no perfil; simulador local | Simulação ≠ desempenho | Ligar a fonte oficial de volumes/pagamentos ou import | Conversa com números reais | **P2** |
| E23 | Rappel | Simulador configurável | Parcial (escalas no código) | Mudança de escala = release | Escalas administráveis (lista) mantendo UI actual | Independência do negócio | **P3** |
| E24 | Pagamentos | Consulta de pagamentos | Placeholder | Tab vazia | Extrato simples por agente/consultor | Transparência e menos pedidos a back-office | **P3** |
| E25 | Comunicações | Campanhas dinâmicas | Parcial (estático) | Conteúdo hard-coded | Lista/biblioteca gerida por marketing | Mensagem actual sem publicar app | **P2** |
| E26 | Comunicações | Centro de notificações / alertas | Ausente | Zero push operacional | Alertas: visita hoje, carteira em risco, tarefa pendente | Proactividade no telemóvel | **P1** |
| E27 | Operação | Tarefas do consultor | Ausente | Follow-ups manuais | Inbox de tarefas (origem: visita, ocorrência, supervisor) | Trabalho do dia estruturado | **P1** |
| E28 | Operação | Automatizar tarefa após checklist negativo | Ausente | Merchandising «Não tem» sem follow-up | Regra: se material crítico em falta → criar tarefa E07 | Qualidade de rede sem depender da memória | **P1** |
| E29 | Operação | Lembrete automática próxima visita | Ausente | Data gravada sem alerta | Notificação D-1 / no dia (Power Automate ou in-app) | Cumprimento de compromissos | **P1** |
| E30 | Operação | Alerta agente sem actividade | Ausente | KPI «por visitar» passivo | Job periódico → notificação / tarefa E27 | Cobertura uniforme da carteira | **P2** |
| E31 | Operação | Relatório semanal ao consultor | Ausente | Auto-avaliação manual | Resumo: visitas, captações, pendências (e-mail/Teams) | Ritmo de gestão pessoal | **P2** |
| E32 | Supervisão | Vista consolidada por supervisor | Ausente | App só carteira individual | Papel supervisor: equipa, KPIs agregados, drill-down | Gestão de rede na mesma app | **P1** |
| E33 | Supervisão | Comparação entre equipas / consultores | Ausente | Reuniões sem dados vivos | Ranking visitas, captações, cobertura % | Coaching baseado em evidência | **P2** |
| E34 | Supervisão | Agentes sem actividade (visão rede) | Ausente | Cego à escala | Heatmap / lista rede com filtros | Intervenção atempada | **P2** |
| E35 | Supervisão | Monitorização tarefas e visitas pendentes | Ausente | Depende de reporting manual | Painel pendências da equipa | Controlo operacional diário | **P1** |
| E36 | Supervisão | Relatórios operacionais exportáveis | Ausente | Excel a partir do SP | Export CSV/PDF por período e equipa | Preparação de comités | **P2** |
| E37 | Desempenho | Objectivos vs resultados | Ausente | Sem meta na app | Painel meta visitas/captações vs realizado | Cultura de desempenho | **P2** |
| E38 | Desempenho | Taxa de conversão captação | Ausente | Captação sem funil | Estados + % aprovados / activos | Qualidade do pipeline | **P3** |
| E39 | Desempenho | Ranking de agentes (pontos) | Ausente | — | Score simples (visitas, investimento, checklist) | Gamificação leve / reconhecimento | **P3** |
| E40 | Carteira | Redistribuição de carteira | Ausente | Mudança de `field_5` fora da app | Fluxo supervisionado: transferir N agentes entre consultores | Onboarding/offboarding de consultores | **P2** |
| E41 | Dashboard | Actividade recente incluir visitas | Parcial | Feed só cadastro | Incluir visitas e checklists no feed | Sensação de «o que fiz hoje» | **P2** |
| E42 | UX | Ocultar tabs sem dados (docs/rappel/pagamentos) até existirem | Placeholder | Ruído e falsa expectativa | Navegação só com módulos vivos | Clareza do produto | **P1** |
| E43 | UX | Rascunhos e menos reentrada de dados na visita | Parcial | Contacto/tipo repetidos | Pré-preencher sempre do cadastro; editar só se necessário (já parcial) + defaults inteligentes | Velocidade no ponto | **P2** |
| E44 | Captação | Anexos pós-captação | Parcial | Anexar sobretudo no wizard | Adicionar documentos depois no perfil | Completar dossier sem nova captação | **P2** |

---

## 3. Resumo por prioridade

| Prioridade | IDs | Foco |
|------------|-----|------|
| **P1** | E01–E05, E07, E09, E26–E29, E32, E35, E42 | De métrica a acção; fecho do ciclo visita; alertas; supervisão mínima; UI honesta |
| **P2** | E06, E08, E10–E14, E16, E18–E20, E22, E25, E30–E31, E33–E34, E36–E37, E40–E41, E43–E44 | Profundidade carteira/agente; dados melhores; reporting |
| **P3** | E15, E17, E21, E23–E24, E38–E39 | Maturação 360º e gamificação |

### Contagens

| Tipo | Qtd |
|------|-----|
| Evoluções sobre funcionalidade **parcial** | 18 |
| Evoluções sobre **placeholder** | 4 |
| Funcionalidades **novas** | 22 |
| **Total oportunidades** | **44** |

---

## 4. Oportunidades de automatização (síntese)

| ID ligado | Processo actual | Automatização proposta | Benefício |
|-----------|-----------------|------------------------|-----------|
| E29 | Consultor lembra-se da data na checklist | Lembrete D-1 / dia | Menos falhas de compromisso |
| E28 / E07 | Lê observação e age por iniciativa | Regra no checklist → tarefa | Qualidade de ponto sistemático |
| E30 | Vê KPI «por visitar» | Alerta periódico + tarefa | Cobertura da carteira |
| E31 / E36 | Monta Excel à mão | Relatório semanal automático | Tempo de gestão |
| E26 | Abre a app para descobrir pendências | Notificações push/in-app | Proactividade |
| E21 | E-mail suporte manual | Fluxo de aprovação | Controlo de entrada |

Detalhe de módulos e sequência: [`PLANO_EVOLUCAO_OPERACIONAL_AGENTE360.md`](./PLANO_EVOLUCAO_OPERACIONAL_AGENTE360.md).
