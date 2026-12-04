# Sessão de priorização P1 — Inbox do Consultor (pré-implementação)

**Versão:** 1.1 · **Actualizado:** 2026-03-02  
**Objectivo da sessão:** fechar o comportamento exacto do **primeiro módulo a desenvolver** — Inbox do Consultor — e delimitar o que entra de **tarefas** e **supervisão** na mesma entrega vs. o que fica para a entrega seguinte.  
**Não implementar código nesta fase.**  
**Entradas:** [Auditoria funcional](./AUDITORIA_FUNCIONAL_AGENTE360.md) · [Catálogo](./CATALOGO_EVOLUCAO_FUNCIONAL_AGENTE360.md) · [Plano](./PLANO_EVOLUCAO_OPERACIONAL_AGENTE360.md)

### Estado da acta

| Campo | Valor |
|-------|--------|
| **Estado** | **Parcial** — decisões de direcção registadas; **sessão formal de priorização ainda sem acta completa** |
| Sessão §4–§8 (checkboxes / assinatura PO) | **Não preenchida** — sem registo de reunião com participantes, data e opções A/B/C, T0/T1/T2, etc. |
| Fonte do que está aprovado abaixo | Mensagens de alinhamento no projecto (Inbox como 1.º módulo) + secção 1 deste guião; **não** inventar opções «recomendadas» como aprovadas |

---

## 0. Acta — decisões aprovadas vs pendentes

### 0.1 Aprovado (com evidência)

| # | Tema | Decisão aprovada | Evidência | Ainda depende de |
|---|------|------------------|-----------|------------------|
| D01 | Primeiro módulo a desenvolver | **Inbox do Consultor** (Módulo A) | Alinhamento explícito de produto: Inbox primeiro, antes de implementar | — |
| D02 | Intenção do módulo | Ponto de entrada único que deve reunir, no desenho-alvo: **visitas agendadas**, **visitas por realizar**, **tarefas pendentes** e **alertas de acompanhamento** | Mesmo alinhamento de produto | **Âmbito da v1** (quais secções S1–S7 e se tarefas/alertas entram já na 1.ª entrega) — ver pendentes |
| D03 | Sequência de trabalho | **Priorizar / fechar regras antes de implementar** | Guião da sessão + alinhamento «antes de implementar» | Conclusão desta acta (§8) |
| D04 | Supervisão vs Inbox consultor (direcção do guião) | Inbox do consultor é **pessoal** (carteira do utilizador logado); vista de equipa (**E32/E35**) **não** é o objecto do primeiro módulo | §6 deste documento (desenho proposto da sessão) | Confirmação formal na acta (§6 / §8) — **ainda não assinalada** |

### 0.2 Explicitamente **não** registado como aprovado

As opções marcadas no guião como «Recomendado» (**C**, KPI opção **1**, **T0**, alertas **L1**, S1–S4 obrigatórios, X=30, E03/E42 no mesmo sprint) **não** passam a decisão aprovada só por serem recomendações de facilitação. Continuam **pendentes** até a sessão/acta as assinalar.

### 0.3 Pendente (obrigatório fechar antes da especificação / build)

| # | Tema | Opções em aberto | Secção |
|---|------|------------------|--------|
| P01 | **Localização na app** | A (só Dashboard) · B (destino na barra) · **C** (híbrido) | §4.1 |
| P02 | **Secções Inbox v1** | S1…S7 Sim / Não / Adiar; janela S3 (ex. 30 dias); **X** em S5 | §4.2 |
| P03 | Ordenação e limites de lista | Ordem S1/S2, S4/S5; máx. linhas; deduplicação | §4.3 |
| P04 | Empty states = sucesso | Confirmar acordo | §4.4 |
| P05 | Ligação KPI ↔ Inbox | Opções 1 / 2 / 3 | §4.5 |
| P06 | **Tarefas T0 / T1 / T2** | T0 só visitas · T1 regras mínimas · T2 fora | §5.1 |
| P07 | Regras T1 (R1–R4) e fecho de tarefa | Só se P06 = T1 | §5.2 |
| P08 | **Alertas L0 / L1 / L2** | Listas · badges · push/Teams | §5.3 |
| P09 | **Supervisão** — acordo formal da sequência 1→2→3 | ☐ Acordo ainda por marcar; excepção contagem read-only | §6 |
| P10 | Critérios de aceitação §7 | Validar / ajustar na sessão | §7 |
| P11 | **E03 + E42** no mesmo sprint que o Inbox? | Sim / Não | §8 |
| P12 | Data/hora, participantes, pilotos UX | Folha de acta vazia | §8 |
| P13 | Aprovação PO para especificação detalhada | ☐ Sim / Não + assinatura | §8 |

**Bloqueio:** sem fecho de **P01, P02, P06, P08, P09, P11 e P13**, não há base auditável para especificação funcional nem implementação.

---

## 1. Decisão de partida (já alinhada)

| Ponto | Estado |
|-------|--------|
| Primeiro módulo a desenvolver | **Aprovado (D01):** Inbox do Consultor (Módulo A do plano) |
| Intenção do módulo | **Aprovado (D02):** reunir visitas agendadas, por realizar, tarefas e alertas *no desenho-alvo*; composição exacta da **v1** pendente (P02, P06, P08) |
| O que a sessão detalhada ainda tem de decidir | Localização, secções S1–S7, T0/T1/T2, alertas, supervisão formal, E03/E42, aceitação PO |
| Resultado esperado da sessão completa | Acta §8 assinada |

---

## 2. Agenda sugerida (90 minutos)

| Tempo | Bloco | Saída |
|-------|-------|-------|
| 0–10 | Relembrar o problema (KPI sem lista) | Consenso do «porquê» |
| 10–40 | **Inbox v1** — secções, regras, CTAs | Tabela de decisões §4 preenchida |
| 40–60 | **Tarefas** — o que entra no Inbox v1 vs v1.1 | Fronteira §5 |
| 60–75 | **Supervisão** — fora do Inbox v1 ou só leitura mínima | Fronteira §6 |
| 75–85 | Critérios de aceitação e piloto | §7–8 |
| 85–90 | Owners e próximo passo (especificação → build) | Acta assinada |

**Participantes recomendados:** Product Owner / negócio rede de agentes · 1–2 consultores piloto · owner app · (opcional) supervisor.

---

## 3. Mapa P1 — o que cabe no Inbox e o que não

| ID | Tema | Relação com Inbox v1 | Proposta de sessão |
|----|------|----------------------|--------------------|
| **E01** | Lista «por visitar este mês» | **Núcleo** | Incluir |
| **E02** | Próximas visitas hoje / 7 dias | **Núcleo** | Incluir |
| **E04** | Visitas sem checklist | **Núcleo** | Incluir |
| **E05** | Agenda / planeamento | Parcial | Inbox = **lista por dia** (sem calendário mês completo na v1) |
| **E09** | Sem visita há X dias | Núcleo ou filtro | Incluir como secção **ou** parâmetro de E01 |
| **E03** | Última visita no hero | Fora do Inbox | **Paralelo rápido** (mesmo sprint se houver capacidade) |
| **E42** | Ocultar tabs placeholder | Fora do Inbox | **Paralelo rápido** (baixo esforço, clareza) |
| **E07 / E28** | Tarefas a partir do checklist | Depende §5 | Inbox mostra tarefas **só se** v1 incluir motor mínimo |
| **E26 / E29** | Alertas / lembretes | Depende §5 | v1: badges no Inbox; push/Teams = depois |
| **E27** | Inbox de tarefas genérico | Depende §5 | Pode ser a **mesma** UI do Inbox (secção Tarefas) |
| **E32 / E35** | Supervisão | **Fora** do Inbox do consultor | Entrega seguinte; ver §6 |

**Regra de ouro da sessão:** o Inbox v1 deve ser utilizável **só com dados que a app já grava** (carteira + visitas + `proximaVisita` + `temChecklist`). Tudo o que exigir nova entidade «Tarefa» deve ser marcado explicitamente como **MVP+** ou **v1.1**.

---

## 4. Comportamento exacto do Inbox — decisões a fechar

### 4.1 Onde vive na app

| Opção | Descrição | Escolher |
|-------|-----------|----------|
| **A** | Bloco no Dashboard `/` (abaixo ou no lugar dos KPIs de visitas) | ☐ |
| **B** | Novo destino na barra («Hoje» / «Inbox»), Dashboard mantém KPIs | ☐ |
| **C** | Híbrido: resumo no `/` + «Ver tudo» abre ecrã Inbox | ☐ **Recomendado** |

**Decisão:** _______________ · **Owner:** _______________

### 4.2 Secções do Inbox v1 (marcar Incluir / Adiar)

| # | Secção | Regra de negócio (proposta) | Fonte de dados | CTA por linha | Incluir v1? |
|---|--------|----------------------------|----------------|---------------|-------------|
| S1 | **Hoje — visitas agendadas** | `proximaVisita` = data de hoje; agente na carteira do consultor | Lista visitas | **Visitar** (pré-selecciona agente) | ☐ Sim ☐ Não |
| S2 | **Próximos 7 dias** | `proximaVisita` entre amanhã e +7 dias; ordenar por data | Lista visitas | Visitar / Perfil | ☐ Sim ☐ Não |
| S3 | **Por concluir** | Visita do consultor com `temChecklist = false` (janela: últimos 30 dias?) | Lista visitas | **Continuar checklist** (`/checklist?visita=`) | ☐ Sim ☐ Não |
| S4 | **Por visitar este mês** | Agente na carteira **sem** `dataVisita` no mês corrente | Carteira − códigos visitados | Visitar / Perfil | ☐ Sim ☐ Não |
| S5 | **Sem visita há X dias** | Última visita &lt; hoje−X **ou** nunca visitado | Carteira + última visita | Visitar | ☐ Sim ☐ Não · X = ___ dias |
| S6 | **Tarefas pendentes** | Itens abertos atribuídos ao consultor | Entidade tarefas (se existir) | Abrir / Concluir | ☐ Sim ☐ Adiar v1.1 |
| S7 | **Alertas** | Ex.: «3 visitas hoje»; «5 por concluir» | Contagens das secções | Scroll para secção | ☐ Sim ☐ Só contadores |

**Recomendação de facilitação:** S1–S4 **obrigatórios** no Inbox v1; S5 com X=30 (ou alinhar a política comercial); S6–S7 conforme §5.

### 4.3 Ordenação e limites

| Pergunta | Opções | Decisão |
|----------|--------|---------|
| Ordem dentro de S1/S2 | Por hora (se houver) / por nome / por município | |
| Ordem em S4/S5 | Mais antigos sem visita primeiro / por nome | |
| Máx. linhas visíveis por secção antes de «Ver mais» | 5 / 10 / ilimitado | |
| Agente aparece em várias secções? | Sim (permitido) / Deduplicar com prioridade S1>S3>S2>S4 | |

### 4.4 Estados vazios

Para cada secção incluída, texto único, ex.: *«Nenhuma visita agendada para hoje. Defina a próxima visita no checklist.»*

**Confirmar:** empty states são sucesso (dia limpo), não erro. ☐ Acordo

### 4.5 Relação com KPIs actuais do Dashboard

| Opção | Descrição | Escolher |
|-------|-----------|----------|
| **1** | KPI continua; toque no KPI abre a secção correspondente do Inbox | ☐ **Recomendado** |
| **2** | Substituir faixa de KPIs de visitas pelo Inbox | ☐ |
| **3** | Manter KPIs e Inbox sem ligação | ☐ |

---

## 5. Tarefas — fronteira Inbox v1 vs v1.1

### 5.1 Pergunta central

> O Inbox v1 precisa de **criar e fechar tarefas**, ou basta **agregar visitas/agendamentos** já existentes?

| Caminho | Inclui | Não inclui | Escolher |
|---------|--------|------------|----------|
| **T0 — Só visitas** | S1–S5 | E07, E27, E28 | ☐ Mais rápido; zero nova entidade |
| **T1 — Tarefas mínimas** | T0 + secção S6 com tarefas geradas por **1–2 regras** de checklist (ex. merchandising/placa «Não tem») | Edição rica, atribuição a outros, SLA | ☐ |
| **T2 — Motor de tarefas completo** | Criação manual, estados, supervisor atribui | — | ☐ **Fora** do primeiro módulo |

**Decisão:** _______________

### 5.2 Se T1, fechar regras na sessão

| Regra | Campo checklist | Texto da tarefa | Prazo por omissão | Incluir? |
|-------|-----------------|-----------------|-------------------|----------|
| R1 | Merchandising = Não tem / Desatualizados | Repor merchandising — {agente} | +7 dias | ☐ |
| R2 | Placa Ponto ZAP = Não tem / Danificado | Regularizar placa — {agente} | +7 dias | ☐ |
| R3 | Flybanner = Não / Danificado | Regularizar flybanner — {agente} | +14 dias | ☐ |
| R4 | Outra: _______________ | | | ☐ |

**Concluir tarefa:** ☐ só na app (botão Feito) · ☐ também ao registar nova visita ao mesmo agente

### 5.3 Alertas (E26 / E29)

| Nível | Comportamento | Inbox v1? |
|-------|---------------|-----------|
| L0 | Só listas (sem sino) | ☐ |
| L1 | Badges / contadores no topo do Inbox («Hoje: 3») | ☐ **Recomendado com T0/T1** |
| L2 | Lembrete push / e-mail / Teams no dia da `proximaVisita` | ☐ Adiar (depende automação) |

**Decisão alertas:** _______________

---

## 6. Supervisão — o que NÃO entra no primeiro módulo

O Inbox do Consultor é **pessoal** (carteira do utilizador logado).

| Tema | No Inbox v1? | Notas |
|------|--------------|-------|
| Vista equipa (E32) | **Não** | Módulo F — entrega seguinte |
| Pendências da equipa (E35) | **Não** | Reutiliza o mesmo modelo de secções **por consultor** depois |
| Supervisor usa o Inbox | Só se abrir a app como consultor da **sua** carteira | Não misturar papéis na v1 |

**Decisão de sequência (confirmar):**

1. Inbox Consultor (esta entrega)  
2. Tarefas T1 (se não forem na mesma entrega)  
3. Supervisão MVP (agrega Inboxes da equipa)

☐ Acordo · ☐ Alterar para: _______________

**Única excepção opcional (marcar se negócio insistir):**

☐ Supervisor vê **contagem** read-only «consultores com visitas por concluir > 0» sem drill-down (spike; risco de scope creep).

---

## 7. Critérios de aceitação — Inbox v1 (rascunho para validar na sessão)

O Inbox v1 considera-se aceite quando:

1. O consultor, após login, acede ao Inbox no ponto de entrada acordado (§4.1) em **≤ 2 toques** a partir do arranque útil.  
2. Cada secção **incluída** (§4.2) lista apenas agentes/visitas da **sua** carteira.  
3. KPI (ou badge) de «agendadas hoje» / «por visitar» abre ou destaca a secção correcta.  
4. CTA **Visitar** abre `/visitar` com agente seleccionado; CTA **Continuar checklist** reabre a visita correcta.  
5. Empty states compreensíveis; sem tabs placeholder novas.  
6. Consultor piloto confirma: *«Consigo planear o dia sem Excel.»* (sim/não na acta).

**Fora de aceitação Inbox v1:** push, ranking, documentos, papel supervisor, calendário mensal completo.

---

## 8. Folha de acta (preencher na sessão)

**Estado em 2026-03-02:** folha **não preenchida** por ausência de sessão formal registada. Campos abaixo reflectem só o que a secção **0** permite; o resto fica em branco / pendente.

| Campo | Valor | Estado |
|-------|--------|--------|
| Data / hora | — | **Pendente (P12)** |
| Participantes | — | **Pendente (P12)** |
| Opção localização Inbox (§4.1) | — (A / B / C não escolhida) | **Pendente (P01)** |
| Secções incluídas (S1–S7) | — | **Pendente (P02)** |
| X dias (S5) | — | **Pendente (P02)** |
| Caminho tarefas (T0 / T1 / T2) | — | **Pendente (P06)** |
| Regras T1 (R1–R4) | N/A até P06 = T1 | **Pendente (P07)** |
| Nível alertas (L0–L2) | — | **Pendente (P08)** |
| Supervisão | Direcção D04: fora do 1.º módulo; **acordo formal §6 não assinalado** | **Parcial — Pendente (P09)** |
| E03 + E42 no mesmo sprint? | ☐ Sim ☐ Não | **Pendente (P11)** |
| Piloto(s) para validação UX | — | **Pendente (P12)** |
| Aprovado para especificação funcional detalhada | ☐ Sim ☐ Não · Assinatura PO: | **Pendente (P13)** — **não aprovado** |
| Primeiro módulo (D01) | Inbox do Consultor | **Aprovado** |
| Intenção do módulo (D02) | Agendar / por realizar / tarefas / alertas (desenho-alvo) | **Aprovado** (âmbito v1 ainda aberto) |

---

## 9. Após a sessão (ordem de trabalho)

```text
Acta assinada
    → Especificação funcional do Inbox (1–2 páginas: wireflow + regras)
    → Estimativa / sprint
    → Implementação Inbox v1
    → Validação com consultor piloto
    → Só depois: Tarefas T1 (se adiado) ou Supervisão MVP
```

---

## 10. Mensagem de facilitação (1 minuto)

> Hoje o Agente 360 **regista** bem. O Inbox passa a **dizer ao consultor o que fazer a seguir**, com os dados que já existem. Tarefas e supervisão entram quando o Inbox estiver estável — senão misturamos três produtos num só ecrã.
