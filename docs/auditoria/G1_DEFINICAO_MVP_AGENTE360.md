# G1 — Definição e aprovação do MVP | Agente 360

**Gate UAT:** G1 ([roteiro definitivo](./UAT_PROD_14_CENARIOS_DEFINITIVO.md) §1.5)  
**Evidência exigida pelo UAT:** documento MVP v1 assinado (e-mail ou PDF com data)  
**Fontes (só leitura):** [Inventário F01–F32](./02_INVENTARIO_FUNCIONAL.md), [Relatório executivo](./01_RELATORIO_EXECUTIVO.md), [Plano de fecho](./08_PLANO_FECHO.md), [Segurança](./04_SEGURANCA.md)  
**Commit de referência da app:** `7705ae2`  
**Versão deste documento:** 1.0 — 2026-11-17  
**Estado:** **Aguarda aprovação de negócio** (não executa UAT sem este gate)

---

## 1. Objectivo

Formalizar o **âmbito da primeira versão (MVP)** do Agente 360 para o piloto de **carteira de consultores + captação + visitas em campo**, de forma a:

1. Alinhar expectativas de negócio com o que o código efectivamente implementa.  
2. Evitar que ecrãs **placeholder** (sem lógica de negócio) sejam avaliados como falhas de UAT.  
3. Separar claramente o **MVP** da **evolução futura** (visão “360º” completa do prompt mestre).  
4. Servir de pré-condição objectiva (**G1**) antes da partilha em massa e do UAT em PROD.

Este documento **não** inventa requisitos novos. Classifica apenas o inventário auditado.

---

## 2. Âmbito do MVP (proposta técnica com base na auditoria)

### 2.1 Incluído no MVP (piloto carteira e visitas)

| Área | Ecrãs / rotas | Função |
|------|---------------|--------|
| Autenticação e identidade | Arranque `/` | Identificar consultor Entra; retry em erro |
| Dashboard | `/` | KPIs da carteira e resumo de visitas |
| Carteira | `/agentes` | Lista, pesquisa, abertura do perfil |
| Perfil (núcleo) | `/perfil` | Tabs **Resumo**, **Visitas**, **Checklist** (última) |
| Captação | `/captar`, `/confirm` | Wizard + gravação SharePoint (+ anexos se autorizados no UAT) |
| Visitas | `/visitar`, `/checklist`, `/visita-concluida` | GPS/localização, checklist, confirmação |
| Simulador rappel | `/rappel` (via Mais) | Cálculo **local** por PVP (escalas no código) |
| Mais (operação) | `/mais` | Actualizar app, sair, identificação consultor |
| Navegação | Layout | Rotas lazy + barra inferior |

**Listas SharePoint no âmbito MVP:** `BD_Agentes_Palhativa`, `Controlo de visitas Agentes` (site `AgentesAO`).

### 2.2 Excluído do MVP (evolução futura ou fora do runtime)

Com base no inventário (**Em aberto**, **N/A** ou só documentação):

- Tabs Perfil **Documentos**, **Rappel** (histórico) e **Pagamentos** — sem fonte de dados ligada (F10–F12, F28).  
- Edição completa de agente existente na UI (F25).  
- Eliminação de agente/visita na UI (F26).  
- Ciclo de vida CAPTAR → ACTIVAR → … do prompt mestre (F27) — a lista SP usa estados reais distintos.  
- Power Automate / notificações (F29).  
- Dataverse ou listas extra (EscalasRappel SP, etc.) (F30).  
- Protótipo HTML `design/` (F32).  
- Comunicações dinâmicas a partir de SharePoint (F21 é estático).  
- Rappel lido de lista SharePoint (F20 é simulador cliente).

### 2.3 Pendente de decisão de negócio (obrigatório neste gate)

| Tema | Opções a escolher | Impacto no UAT |
|------|-------------------|----------------|
| **Tabs Documentos / Rappel / Pagamentos** | **A)** Ocultar da navegação do Perfil antes do UAT · **B)** Manter empty-state e marcar UAT-08 como N/A nessas tabs · **C)** Adiar UAT até implementação | Opção A ou B permite fechar G1; C bloqueia calendário |
| **Anexos na captação (F15)** | Incluir no MVP piloto (UAT-12) **ou** adiar | Se adiar → UAT-12 = N/A |
| **E-mail suporte pós-captação (F16)** | Incluir como “abrir Outlook” **ou** excluir do critério UAT | Não é Power Automate |
| **Comunicações em Mais (F21)** | Aceitar conteúdo estático no MVP **ou** ocultar secção | UAT não exige conteúdo dinâmico |
| **Filtros chips em Agentes (F06)** | Aceitar filtros actuais (estados SP) **ou** exigir alinhamento com ciclo vida mestre | Se exigir alinhamento → trabalho P2 antes do UAT |

### 2.4 Comportamento esperado para funcionalidades não implementadas

Enquanto G1 não decidir ocultar:

| Elemento | Comportamento actual no código (`7705ae2`) | Tratamento UAT se permanecer no MVP “visível” |
|----------|--------------------------------------------|-----------------------------------------------|
| Tab Documentos | Empty-state: *«A lista de agentes não tem documentos associados.»* | **Não** é falha se G1 marcar exclusão / N/A |
| Tab Rappel (perfil) | Empty-state: *«Sem volume registado neste período.»* | Idem (distinto do simulador `/rappel`) |
| Tab Pagamentos | Empty-state: *«Sem pagamentos processados ainda.»* | Idem |

**Recomendação técnica (auditoria):** optar por **A (ocultar)** ou **B (N/A explícito)** — não apresentar como funcionalidade concluída.

---

## 3. Tabela de decisão (F01–F32)

**Como preencher «Incluído no MVP?»:** use a **proposta** da coluna e confirme na secção 7.  
Valores: **Sim** | **Não** | **Pendente**.

| ID | Módulo/Ecrã | Estado actual | Incluído no MVP? (proposta) | Decisão necessária | Critério de aceitação |
|----|-------------|---------------|-----------------------------|---------------------|------------------------|
| F01 | Auth — contexto Power Apps | Concluído | **Sim** | Não | Consultor identificado; UAT-01 |
| F02 | Auth — erro / retry | Concluído | **Sim** | Não | Retry recupera ou bloqueio documentado; UAT-01 |
| F03 | Carteira — filtro `field_5` | Concluído | **Sim** | Não | Só agentes do consultor na app; UAT-03/04A |
| F04 | Dashboard — KPIs carteira | Concluído | **Sim** | Não | KPIs coerentes com `/agentes`; UAT-02 |
| F05 | Dashboard — KPIs visitas | Concluído | **Sim** | Não | Valores ou hint sem crash; UAT-02 |
| F06 | Agentes — lista + pesquisa + chips | Parcial | **Sim** (lista/pesquisa); chips **Pendente** | Sim — aceitar chips actuais? | Lista e pesquisa OK; chips conforme decisão §2.3 |
| F07 | Perfil — Resumo + iniciar visita | Concluído | **Sim** | Não | Dados + navegação para visitar; UAT-08 |
| F08 | Perfil — tab Visitas | Concluído | **Sim** | Não | Lista (pode vazia) sem erro; UAT-08/11 |
| F09 | Perfil — tab Checklist | Parcial (só última) | **Sim** | Não — aceitar “última apenas” | Última checklist ou vazio; UAT-08/11 |
| F10 | Perfil — tab Documentos | Em aberto (placeholder) | **Pendente** → proposta **Não** | **Sim** — A/B/C §2.3 | Oculta **ou** empty-state + N/A UAT |
| F11 | Perfil — tab Rappel histórico | Em aberto (placeholder) | **Pendente** → proposta **Não** | **Sim** — A/B/C §2.3 | Idem; **não** confundir com F20 |
| F12 | Perfil — tab Pagamentos | Em aberto (placeholder) | **Pendente** → proposta **Não** | **Sim** — A/B/C §2.3 | Idem |
| F13 | Captar — wizard | Concluído | **Sim** | Não | 7 etapas + validações; UAT-06 |
| F14 | Captar — gravação SP | Concluído | **Sim** | Não | Item SP + `field_5` correcto; UAT-07 |
| F15 | Captar — anexos | Não validado | **Pendente** → proposta **Sim** (piloto) | **Sim** — incluir UAT-12? | Anexo no item SP ou falha visível; UAT-12 |
| F16 | Captar — e-mail suporte | Parcial | **Pendente** → proposta **Não** (fora critério UAT) | **Sim** | Se Sim: abrir Outlook; se Não: N/A |
| F17 | Visitar — criar + GPS | Concluído | **Sim** | Não | Visita com localização; UAT-09 |
| F18 | Checklist — gravar | Concluído | **Sim** | Não | Persistência SP; UAT-10/11 |
| F19 | Visita concluída | Concluído | **Sim** | Não | Ecrã confirmação; UAT-11 |
| F20 | Rappel — simulador `/rappel` | Parcial (só cliente) | **Sim** | Não — aceitar escalas em código | Cálculo PVP; UAT-13 |
| F21 | Mais — comunicações | Parcial (estático) | **Pendente** → proposta **Sim** (estático OK) | **Sim** — aceitar estático? | Secção visível sem crash; sem exigência SP |
| F22 | Mais — actualizar app | Concluído | **Sim** | Não | Reload + cache; smoke operacional |
| F23 | Mais — sair | Concluído | **Sim** | Não | Sai para portal Power Apps |
| F24 | Navegação / Layout | Concluído | **Sim** | Não | Rotas e barra; UAT-14 |
| F25 | Edição agente UI | Em aberto | **Não** | Não (confirma exclusão) | Fora UAT MVP |
| F26 | Eliminar agente/visita UI | N/A | **Não** | Não | Fora âmbito |
| F27 | Ciclo vida Activar/… | N/A | **Não** | Não | Fora âmbito MVP |
| F28 | Pagamentos histórico (fonte) | N/A | **Não** | Não | Sem lista SP |
| F29 | Power Automate | N/A | **Não** | Não | Roadmap |
| F30 | Dataverse / listas extra | N/A | **Não** | Não | Não em `power.config.json` |
| F31 | Publicação / operação PROD | Não validado | **Fora do produto** (gate operacional) | — | G2–G5 / checklist produção |
| F32 | Protótipo design HTML | N/A | **Não** | Não | Não é a app em execução |

### Síntese da proposta (após decisões pendentes)

| Classificação | IDs (proposta) |
|---------------|----------------|
| **Essenciais piloto (Sim)** | F01–F05, F07–F09, F13–F14, F17–F20, F22–F24; F06 (núcleo); F15 se aprovado |
| **Placeholder / a decidir** | F10, F11, F12 (+ tratamento UI); F16; F21; chips F06 |
| **Excluídos MVP** | F25–F30, F32 |
| **Operação (não funcionalidade de ecrã)** | F31 |

---

## 4. Critérios de aceitação do MVP (produto)

O MVP considera-se **definido e aprovado (G1 fechado)** quando:

1. A tabela da secção 3 tem **todas** as linhas com «Incluído no MVP?» = Sim ou Não (zero **Pendente**).  
2. Existe decisão explícita **A / B / C** para F10–F12.  
3. Negócio confirma que o piloto cobre **carteira + captar + visitar + checklist + dashboard + simulador rappel local**.  
4. Fica registado que **isolamento de dados** na app não substitui G5 (SharePoint).  
5. Este documento está **assinado** (secção 7) e anexado como evidência G1 no UAT.

O MVP **não** exige, para G1:

- Lint limpo, refactor, ou Power BI.  
- Implementação de Documentos / Pagamentos / ciclo de vida mestre.  
- Execução do UAT (isso é passo posterior).

---

## 5. Dependências

| Dependência | Gate / doc | Nota |
|-------------|------------|------|
| Partilha app PROD | **G2** | Após G1 |
| Licenças Power Apps | **G3** | IT |
| Consentimento conector SharePoint | **G4** | 1.ª abertura consultor |
| Modelo permissões SharePoint | **G5** | [Checklist G5](./G5_CHECKLIST_PERMISSOES_SHAREPOINT_PROD.md) |
| Agente na carteira do piloto | **G6** | `field_5` alinhado |
| UAT 14 cenários | Roteiro definitivo | Só após G1–G6 |

---

## 6. Decisões de negócio — registo de reunião

| # | Decisão | Opção escolhida | Data | Responsável |
|---|----------|-----------------|------|-------------|
| D1 | Tabs Documentos / Rappel / Pagamentos (F10–F12) | ☐ A ocultar ☐ B empty-state+N/A ☐ C adiar UAT | | |
| D2 | Anexos captação (F15) no MVP piloto | ☐ Sim ☐ Não (UAT-12 N/A) | | |
| D3 | E-mail suporte (F16) | ☐ Incluir ☐ Excluir do UAT | | |
| D4 | Comunicações estáticas (F21) | ☐ Aceitar ☐ Ocultar | | |
| D5 | Chips filtro Agentes (F06) | ☐ Aceitar estados SP actuais ☐ Exigir alinhamento pré-UAT | | |

---

## 7. Aprovação formal (G1)

| Campo | Valor |
|-------|--------|
| Título | Aprovação do MVP v1 — Agente 360 |
| Product Owner / Negócio | Nome: _________________ · Assinatura: _________________ · Data: _______ |
| Owner aplicação (técnico) | Nome: _________________ · Assinatura: _________________ · Data: _______ |
| Observações | |
| Resultado | ☐ **G1 APROVADO** · ☐ **G1 REJEITADO** (motivo abaixo) · ☐ **G1 CONDICIONAL** (condições:) |
| Motivo / condições | |

**Após aprovação:** anexar PDF/e-mail a este ficheiro ou ao ticket de UAT; marcar gate G1 como cumprido no [roteiro UAT](./UAT_PROD_14_CENARIOS_DEFINITIVO.md).

---

## 8. Referências cruzadas

- Inventário: [`02_INVENTARIO_FUNCIONAL.md`](./02_INVENTARIO_FUNCIONAL.md)  
- UAT (G1 + UAT-08): [`UAT_PROD_14_CENARIOS_DEFINITIVO.md`](./UAT_PROD_14_CENARIOS_DEFINITIVO.md)  
- Plano fecho P0.4: [`08_PLANO_FECHO.md`](./08_PLANO_FECHO.md)  
- AGENTS.md: alterações de UI na app em execução = `app/src/` (não `design/`)
