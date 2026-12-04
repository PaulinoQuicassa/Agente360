# Auditoria funcional e operacional — Agente 360

**Versão:** 1.0 · **Data:** 2026-11-17  
**Âmbito:** funcionalidades, processos de negócio e utilização diária  
**Base:** código `app/src/` (commit de referência `7705ae2`), inventário F01–F32 e visão de produto em `docs/prompt-mestre-agente-360.md`  
**Fora de âmbito deste documento:** segurança, permissões SharePoint, UAT, publicação e arquitectura técnica detalhada

---

## 1. Síntese executiva

O **Agente 360** em produção é, hoje, uma **ferramenta de campo do consultor** centrada em três processos:

1. **Gerir a carteira** de agentes comerciais atribuídos ao consultor.  
2. **Captar** novos agentes para a rede.  
3. **Registar visitas** no terreno (localização + checklist de materiais/serviços) e consultar um **resumo de actividade**.

Complementos: **simulador de rappel** (cálculo local), **comunicações estáticas** e utilitários da app (actualizar / sair).

O que a aplicação **ainda não é**: um sistema completo de gestão operacional da rede (agenda, objectivos, supervisão de equipas, ciclo de vida do agente, documentos/pagamentos reais, tarefas, alertas e acompanhamento pós-visita).

| Dimensão | Situação operacional |
|----------|----------------------|
| Utilizador principal | Consultor comercial (um perfil de ecrãs para todos) |
| Processo dominante | Captação → carteira → visita → checklist |
| Valor actual | Registo estruturado no terreno + visibilidade da própria carteira |
| Lacuna principal | Pouca **gestão** (planear, priorizar, acompanhar, supervisionar) face a muito **registo** |
| Maturidade funcional | **Operacional para o dia-a-dia de campo**; **incompleta** para gestão de rede 360º |

---

## 2. Quem utiliza e que processos cobre

### 2.1 Perfis

| Perfil | Existe na app? | Como trabalha hoje |
|--------|----------------|--------------------|
| **Consultor** | Sim (identidade Entra → carteira) | Usa todos os ecrãs; vê só a sua carteira |
| **Supervisor / gestor de rede** | Não | Sem ecrã dedicado; se abrir a app, vê apenas a sua própria carteira |
| **Back-office / suporte** | Fora da app | Captação pode abrir e-mail Outlook; resto em SharePoint / processos manuais |
| **Agente comercial (ponto de venda)** | Não | Não é utilizador da app |

### 2.2 Mapa de processos cobertos

```text
[Identificação consultor]
        ↓
[Dashboard: KPIs carteira + visitas]
        ↓
    ┌───┴────┬──────────────┐
    ↓        ↓              ↓
[Carteira] [Captar]    [Visitar]
    ↓        ↓              ↓
[Perfil]  [Confirm.]   [Checklist]
    │                      ↓
    │              [Visita concluída]
    └── tabs Visitas / Checklist (consulta)
    
[Mais] → Comunicações estáticas · Rappel · Actualizar · Sair
```

| Processo de negócio | Coberto? | Resultado operacional esperado |
|---------------------|----------|--------------------------------|
| Identificar o consultor e a sua carteira | Sim | Só trabalha os seus agentes |
| Acompanhar dimensão e composição da carteira | Parcial | KPIs e lista; sem evolução temporal rica |
| Incorporar novo agente na rede | Sim | Item criado + confirmação (+ anexos se usados) |
| Planear a rota / agenda do dia | Não | Consultor decide fora da app |
| Executar visita no ponto | Sim | Registo com GPS/coords + tipo de visita |
| Auditar materiais e meios digitais | Sim | Checklist na mesma visita |
| Agendar próxima visita | Parcial | Campo data na checklist; sem agenda nem alertas |
| Simular comissão rappel | Parcial | Cálculo local; sem histórico real |
| Comunicar campanhas | Parcial | Conteúdo fixo no código |
| Supervisionar equipa | Não | — |
| Redistribuir carteira | Não | Feito fora (SharePoint / gestão) |
| Pagar / consultar rappel real | Não | Tabs vazias |

---

## 3. Inventário funcional por módulo

Legenda de completude: **Completa** (fluxo utilizável de ponta a ponta) · **Parcial** (existe, com lacunas de negócio) · **Placeholder** (UI sem lógica) · **Ausente**

### 3.1 Arranque e identidade

| Item | Detalhe |
|------|---------|
| **O que permite** | Abrir a app, reconhecer o consultor, carregar a carteira |
| **Quem** | Consultor |
| **Processo** | Entrada diária no trabalho de campo |
| **Resultado** | Contexto «Olá, {nome}» e dados filtrados |
| **Completude** | Completa |
| **Limitações** | Dependência de alinhamento do nome Consultor na lista com a identidade Entra; em caso de falha, retry manual |
| **Trabalho manual** | Se a carteira parecer vazia, verificar grafia do Consultor fora da app |

### 3.2 Dashboard (`/`)

| Item | Detalhe |
|------|---------|
| **O que permite** | Ver indicadores da carteira (total, com/sem investimentos, novos do mês, produto/zapadinha); KPIs de visitas (hoje, mês, comparação, agendadas, por visitar); distribuição por província; actividade recente (captações/actualizações); atalhos Captar / Visitar / Rappel |
| **Quem** | Consultor |
| **Processo** | Briefing rápido do dia / mês |
| **Resultado** | Visão agregada da própria rede |
| **Completude** | Completa para consulta; **parcial** como ferramenta de decisão |
| **Limitações** | «Por visitar» = carteira − códigos visitados no mês (aproximação); não lista *quais* agentes; «Última visita» no perfil hero ainda mostra «—»; actividade recente só captação/actualização de agente, não visitas; sem filtros no dashboard; sem objectivos |
| **Trabalho manual** | Priorizar quem visitar implica ir à lista ou memória / Excel |

**Lógica de negócio relevante:** `indicadoresDashboard`, `resumoVisitas`, `agentesPorVisitar`, `actividadeRecente`, estados `Ag-C-Investimentos` / `Ag-S-Investimentos`.

### 3.3 Carteira de agentes (`/agentes`)

| Item | Detalhe |
|------|---------|
| **O que permite** | Listar agentes; pesquisar por nome/código; filtrar por estado de investimento; abrir perfil |
| **Quem** | Consultor |
| **Processo** | Consulta e selecção do agente a trabalhar |
| **Resultado** | Acesso ao 360º do agente (parcial) |
| **Completude** | Completa para listagem básica |
| **Limitações** | Sem filtro por província/município/zona na lista (só no dashboard há barras de província sem drill-down); sem «sem visita há X dias»; sem ordenação por última visita; chips só dois estados SP, não ciclo de vida comercial alargado |
| **Trabalho manual** | Segmentar carteira por risco/inactividade fora da app |

### 3.4 Perfil / Visão 360º (`/perfil`)

| Tab / zona | Completude | O que faz | Limitação operacional |
|------------|------------|-----------|------------------------|
| Hero (nome, código, tipo, estado, datas) | Completa | Identifica o agente | «Última visita» e «Documentos» fixos em «—» |
| Resumo | Completa | Dados cadastrais + contacto + iniciar visita | Sem edição do registo |
| Visitas | Completa | Histórico de visitas do agente (consultor) | Sem motivos de insucesso; sem plano de acções |
| Checklist | Parcial | Mostra a **última** checklist com dados | Sem histórico de checklists anteriores |
| Documentos | Placeholder | Empty-state | Documentos reais não geridos |
| Rappel (perfil) | Placeholder | Empty-state | Sem volumes/histórico |
| Pagamentos | Placeholder | Empty-state | Sem pagamentos |

**Processo suportado:** preparação e consulta antes/depois da visita.  
**Resultado esperado incompleto:** o «360º» prometido (documentos, desempenho, pagamentos) ainda não materializa no perfil.

### 3.5 Captação (`/captar` → `/confirm`)

| Item | Detalhe |
|------|---------|
| **O que permite** | Wizard em 7 etapas (Dados, Localização, Zona/Eixo, Contacto, Comercial, Anexos, Resumo); validações; GPS/local; gera código; grava na lista de agentes; opcionalmente anexos; ecrã de confirmação; pode abrir e-mail de suporte |
| **Quem** | Consultor |
| **Processo** | Entrada de novo ponto na rede |
| **Resultado** | Agente na carteira com consultor associado |
| **Completude** | Completa no fluxo principal; parcial em pós-captação |
| **Limitações** | Dados comerciais/local comprimidos em notas de texto (limites de campo); sem workflow de aprovação; sem estados de activação posteriores na app; e-mail suporte = abrir Outlook, não processo automatizado; sem edição posterior do cadastro na app |
| **Trabalho manual** | Completar dados ricos em SharePoint; activar/aprovar agente noutros canais; redistribuir consultor |

### 3.6 Visitar (`/visitar`)

| Item | Detalhe |
|------|---------|
| **O que permite** | Escolher agente da carteira; tipo de visita (lista fixa); contacto; pontos de venda; observações; obter GPS ou usar coordenadas do agente; criar registo de visita |
| **Quem** | Consultor |
| **Processo** | Presença no ponto de venda |
| **Resultado** | Item na lista de visitas com localização e hora do dia |
| **Completude** | Completa para **registo** |
| **Limitações** | Sem planeamento prévio; GPS obrigatório (ou fallback BD) antes de gravar; não há «visita não realizada» / motivo de falha; tipos de visita fixos no código; não gera tarefas automáticas |
| **Trabalho manual** | Escolher prioridade do dia; anotar noções de incumprimento só em texto livre |

### 3.7 Checklist (`/checklist`) → Visita concluída

| Item | Detalhe |
|------|---------|
| **O que permite** | Preencher materiais (flybanner, merchandising, placa, etc.), stock, zapadinhas, meios digitais; observação; data da próxima visita; concluir |
| **Quem** | Consultor |
| **Processo** | Auditoria de ponto + fecho da visita |
| **Resultado** | Visita completa com checklist; data próxima visita no mesmo registo |
| **Completude** | Completa para registo |
| **Limitações** | Próxima visita **não** cria agenda nem notificação; recomendações / acções correctivas só em texto; visitas criadas sem checklist ficam «por completar» sem inbox de pendências na app |
| **Trabalho manual** | Lembrar próximas visitas; acompanhar correcções de materiais fora da app |

### 3.8 Simulador de rappel (`/rappel`)

| Item | Detalhe |
|------|---------|
| **O que permite** | Escolher agente; introduzir PVP; ver faixa e comissão estimada (escalas no código) |
| **Quem** | Consultor |
| **Processo** | Apoio à conversa comercial sobre comissão |
| **Resultado** | Estimativa, não pagamento |
| **Completude** | Parcial (simulador útil; sem ligação a desempenho real) |
| **Limitações** | Não lê volumes reais; não grava simulações; perfil rappel vazio |
| **Trabalho manual** | Comparar com folhas/Excel de desempenho reais |

### 3.9 Mais (`/mais`)

| Item | Detalhe |
|------|---------|
| **O que permite** | Ver 2 comunicações estáticas; ir ao rappel; ver identidade; actualizar cache; sair |
| **Completude** | Parcial |
| **Limitações** | Comunicações não são geridas por negócio em tempo real; sem centro de notificações nem tarefas |

---

## 4. Dados e lógica de negócio que já existem (activo reutilizável)

Estes elementos já estão no produto e devem ser a base da evolução — não reinventar CRM genérico:

| Activo | Onde | Uso futuro natural |
|--------|------|--------------------|
| Carteira por consultor | `field_5` / identidade | Alertas de inactividade, redistribuição, ranking |
| Estados investimento | `Ag-C-` / `Ag-S-Investimentos` | Funil simples; evolução de estado |
| Tipos agente | Produto / Zapadinha (+ visita) | Segmentação, elegibilidade rappel |
| Captação com GPS e notas | payload + anexos | Pipeline de onboarding |
| Visitas + checklist unificados | lista visitas | Agenda a partir de `proximaVisita`; qualidade de ponto |
| Resumo visitas 2 meses | `resumoVisitas` | Inbox «hoje / 7 dias / por visitar» |
| `agentesPorVisitar` | dashboard | Lista accionável (hoje só número) |
| Escalas rappel em código | `ESCALAS_RAPPEL` | Até existir fonte oficial, manter simulador |
| Actividade recente | datas captação/actualização | Feed alargado a visitas |

---

## 5. Experiência operacional (produtividade)

### 5.1 O que já flui bem

- Atalhos claros Captar / Visitar a partir do início.  
- Wizard de captação guiado por etapas.  
- Visita grava localização **antes** do checklist (não se perde o registo de presença).  
- Pesquisa por código na visita/rappel alinhada com a carteira.  
- Confirmações após captação e visita.

### 5.2 Fricções do dia-a-dia

| Fricção | Impacto |
|---------|---------|
| Dashboard mostra «por visitar» mas **não abre a lista** desses agentes | Consultor não prioriza em 1 toque |
| Hero do perfil: «Última visita» sempre «—» apesar de existirem visitas na tab | Informação duplicada / inconsistente na mesma ficha |
| Checklist só a última no perfil | Difícil ver tendência de materiais ao longo do tempo |
| Sem inbox de visitas **sem** checklist ou próximas visitas do dia | Pendências «escondidas» nos dados |
| Captação longa (7 etapas) em campo com má rede | Risco de abandono; sem rascunho explícito |
| Contacto / comercial em notas de texto | Difícil filtrar ou reportar depois |
| Sem papel de supervisor | Gestão de rede continua em Excel / reuniões |
| Comunicações estáticas | Negócio actualiza campanhas só com release de app |
| Tabs vazias no perfil | Expectativa de «360º» não cumprida; ruído cognitivo |

### 5.3 Reintrodução de dados / passos a mais

- Contacto pode ser reeditado na visita mesmo já existindo no agente.  
- Tipo de agente re-mapeado no formulário de visita.  
- Observações visita + checklist no mesmo campo concatenado (consulta posterior menos limpa).

---

## 6. Trabalho que continua manual (fora da app)

| Operação | Onde acontece hoje |
|----------|-------------------|
| Definir rota / ordem de visitas do dia | Consultor (telefone, memória, Excel) |
| Alertar «hoje tenho 3 próximas visitas» | Manual (o KPI existe, a lista não) |
| Mudar consultor de um agente (redistribuição) | SharePoint / gestão |
| Activar / suspender agente no sentido comercial alargado | Fora (estados SP limitados na UI) |
| Aprovar nova captação | E-mail / processo interno |
| Carregar documentos oficiais do agente | Fora / anexos só na criação |
| Calcular e pagar rappel real | Sistemas financeiros / Excel |
| Comparar equipas / ranking | Reuniões, BI externo se existir |
| Gerir campanhas na app | Alteração de código |
| Follow-up de «merchandising em falta» | Anotação livre; sem tarefa |

---

## 7. Conclusão funcional

O Agente 360 **já permite** ao consultor: conhecer a carteira, captar, visitar com evidência de localização, auditar o ponto e simular rappel.

O Agente 360 **ainda não permite** (em termos de gestão operacional): planear e fechar o ciclo pós-visita, gerir o ciclo de vida do agente, operar documentos/pagamentos reais, nem dar visão de supervisão.

A evolução natural não é «virar um CRM genérico», e sim **fechar o ciclo operacional** em cima dos dados que a app já grava: **da métrica → à lista accionável → à tarefa → ao acompanhamento**.

Documentos seguintes:

1. [`CATALOGO_EVOLUCAO_FUNCIONAL_AGENTE360.md`](./CATALOGO_EVOLUCAO_FUNCIONAL_AGENTE360.md) — oportunidades catalogadas  
2. [`PLANO_EVOLUCAO_OPERACIONAL_AGENTE360.md`](./PLANO_EVOLUCAO_OPERACIONAL_AGENTE360.md) — roadmap por módulos
