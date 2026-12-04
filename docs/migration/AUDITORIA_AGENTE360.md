# AUDITORIA — Agente 360 (Fase 1)

**Data:** 2026-11-17  
**Estado da fase:** CONCLUÍDO (análise — sem alterações em produção)  
**Analista:** Auditoria técnica via repositório `Agente360` + Microsoft Power Platform CLI (`pac`)  
**Conta PAC:** `paulino.quicassa@zap.co.ao`

---

## Resumo executivo

A **Agente 360** em execução no ambiente de origem é uma **Power Apps Code App** (React 19 + TypeScript, `pac code push`), **não** uma Canvas App clássica com Power Fx. A lógica reside em `app/src/`; a publicação não passa por export/import de `.msapp` nem por Solution Managed da mesma forma que apps Canvas tradicionais.

**Fonte de dados única em runtime:** SharePoint Online (site `AgentesAO`, duas listas). **Sem Dataverse.** **Sem fluxos Power Automate referenciados no código**; notificações de captação usam `mailto:` / Outlook Web.

**Produção (destino):** o ambiente **Soluções ZAP | Geral Prod** (`5da9807d-8220-e193-bfc0-9ba3bc73bd46`) existe, está acessível com a conta actual, e **não contém** uma app homónima «Agente 360» — apenas duas outras apps corporativas. Isto reduz risco de sobrescrita directa, mas exige decisão ALM explícita (novo `appId` vs reutilização, conexões, partilha).

**Gap crítico pré-migração:** a última publicação registada na plataforma (DEV) é **2026-11-04**; o repositório Git em `main` tem commit estável **7705ae2** (posterior). Convém validar se o código em produção-alvo reflecte o que está no Git antes de migrar.

---

## 1. Identificação da aplicação (origem)

| Atributo | Valor |
|----------|--------|
| Nome | **Agente 360** |
| Tipo | **CodeApp** / `BYOCApp` (Power Apps Code) |
| App ID | `65c47048-dcae-43a8-aa7d-e3916c319689` |
| Ambiente origem | **DEV: Paulino Quicassa** |
| Environment ID origem | `85de9078-2a11-e636-a7d4-4cfe77ad3656` |
| Org URL origem | `https://org4d830e36.crm4.dynamics.com/` |
| Tenant ID (pac) | `dded9a12-3939-471f-88eb-492056e16228` |
| Região app (`power.config.json`) | `prod` (região de hospedagem do pacote, não o ambiente Power Platform) |
| Descrição | Gestão e acompanhamento da rede de agentes |
| Proprietário / último editor (pac) | Paulino Quicassa |
| Estado lifecycle | Published, Ready |
| Última publicação (plataforma) | **2026-11-04T09:43:57Z** |
| Criação | 2026-09-11T13:57:11Z |
| Utilizadores com partilha directa (métrica pac) | **36** (`sharedUsersCount`) |
| URL jogo | `https://apps.powerapps.com/play/e/85de9078-2a11-e636-a7d4-4cfe77ad3656/app/65c47048-dcae-43a8-aa7d-e3916c319689` |
| ALM mode | Environment |
| DLP (app) | **Compliant** (última avaliação 2026-09-11) |
| Classificação plano | Premium (com grandfathered premium APIs) |
| Código fonte Git (`main`) | `7705ae2` — *Guardar a versão estável: arranque anterior, contacto e captação* |

**Ficheiro de verdade:** `app/power.config.json` (não alterar `appId` para actualizações **no mesmo** ambiente).

**Publicação:** `cd app && npm run push` → `vite build` + `pac code push` (ver `AGENTS.md`).

---

## 2. Ambiente de destino (apenas leitura — Fase 1)

| Atributo | Valor |
|----------|--------|
| Nome | **Soluções ZAP \| Geral Prod** (master prompt: «Ambiente de Produção Geral») |
| Environment ID | `5da9807d-8220-e193-bfc0-9ba3bc73bd46` |
| Org URL | `https://solueszapgeralprod.crm14.dynamics.com/` |
| URL maker | `https://make.powerapps.com/environments/5da9807d-8220-e193-bfc0-9ba3bc73bd46/home` |
| Acesso PAC (conta actual) | **OK** — `pac org select` + `pac org who` bem-sucedidos |
| Apps no ambiente (pac `get-admin-apps`, filtrado) | **Portal de Serviços Zap**, **ZapGo_Fibra** — **sem «Agente 360»** |
| Solutions Dataverse (lista completa) | Bot, Frota_, PeopleBot, portal_serviços, ZapGoFibra, Default, etc. — **sem solution `Agente360`** |

*Nenhuma operação de import, push, partilha ou activação foi executada em produção nesta fase.*

---

## 3. Arquitectura da aplicação

### 3.1 Stack e dependências npm

| Pacote | Função |
|--------|--------|
| `react` / `react-dom` 19 | UI |
| `react-router-dom` 7 | Navegação (`HashRouter`) |
| `@microsoft/power-apps` | `getContext()`, cliente de dados SharePoint |
| `@microsoft/power-apps-vite` | Build Code App |

Testes: `npm test` → 4 ficheiros em `app/tests/` (identidade, consultor SharePoint, contacto, payload captação).

### 3.2 Ecrãs e rotas (implementados)

| Rota | Componente | Ficheiro principal |
|------|------------|-------------------|
| `/` | Dashboard | `Dashboard.tsx` |
| `/captar` | Captar (wizard) | `CaptarWizard.tsx` |
| `/confirm` | Confirmação captação | `screens.tsx` |
| `/agentes` | Lista / carteira | `screens.tsx` + `sharepoint.ts` |
| `/perfil` | Visão 360º do agente | `screens.tsx` |
| `/visitar` | Registo visita | `screens.tsx` + `visitas.ts` |
| `/checklist` | Checklist visita | `screens.tsx` |
| `/visita-concluida` | Resumo | `screens.tsx` |
| `/rappel` | Simulador rappel (lógica local) | `screens.tsx` |
| `/mais` | Menu auxiliar | `screens.tsx` |

**Não é Canvas:** não há Power Fx, coleções `Collect`, nem `OnStart` — equivalente em `main.tsx` + `authContext.tsx` (`iniciarLigacaoHost`, `getContext()`).

### 3.3 Módulos transversais relevantes

| Módulo | Responsabilidade |
|--------|------------------|
| `authContext.tsx` / `auth.ts` | Identidade Microsoft Entra via host Power Apps |
| `identidade.ts` | Correspondência consultor ↔ utilizador (normalização, sem match parcial) |
| `sharepoint.ts` | Carteira, OData, CRUD agentes, cache, descoberta consultor |
| `payloadAgente.ts` | Mapeamento captação → colunas SharePoint + validação |
| `contactoAgente.ts` | Telefone do agente na visita (sem fallback e-mail consultor) |
| `visitas.ts` | Listas/gravação visitas e checklist |
| `anexosAgente.ts` | Anexos na lista `BD_Agentes_Palhativa` |
| `captacaoConfig.ts` | E-mail suporte + deeplink Outlook Web |
| `geolocalizacao.ts` | GPS browser na visita/captação |
| `diagnostico.ts` | Rastreio de etapas/erros no arranque |

### 3.4 Protótipo vs produção

A pasta `design/` e o HTML são **protótipo**; não reflectem automaticamente o runtime. O README documenta listas futuras (Checklists, EscalasRappel, etc.) que **não** estão ligadas como fontes separadas na config actual — visitas usam campos/checklist na app sobre a lista de visitas.

---

## 4. Fontes de dados

### 4.1 Connection reference (ambiente DEV)

| Atributo | Valor |
|----------|--------|
| Connection ref ID | `d073ba7a-fb7d-4c33-997e-0c01c4c76b80` |
| API | `shared_sharepointonline` (Standard) |
| Display name | SharePoint |
| Dataset | `https://zapcoao.sharepoint.com/sites/AgentesAO` |

### 4.2 Listas SharePoint

| Nome lógico (app) | Nome lista | Finalidade | Volume (doc/código) |
|-------------------|------------|------------|---------------------|
| `bd_agentes_palhativa` | **BD_Agentes_Palhativa** | Agentes, captação, anexos, campo **Consultor** (`field_5`) | ~3700 registos |
| `controlodevisitasagentes` | **Controlo de visitas Agentes** | Visitas e metadados de checklist | ~56k visitas |

Schemas gerados: `app/.power/schemas/sharepointonline/*.Schema.json`  
Serviços gerados: `app/src/generated/services/*`

### 4.3 Colunas críticas (captação / segurança lógica)

- **Consultor:** `field_5` — filtro de carteira por identidade do utilizador.
- **Código agente:** `Title` (numérico).
- Notas comerciais/local: `field_13` / `field_15` (texto agregado, limite 255 — `payloadAgente.ts`).

### 4.4 O que **não** migra com a app

- Conteúdo das listas SharePoint (permanece no site M365).
- Permissões SharePoint (grupos do site `AgentesAO`).
- Conexões já consentidas no DEV (reconfiguração no destino).
- Histórico de versões do pacote Code App no blob storage Microsoft.

### 4.5 Outras integrações

| Integração | Tipo | Notas |
|------------|------|--------|
| Outlook Web compose | URL externa | `captacaoConfig.ts` — não é conector |
| Geolocalização | Browser API | Sem conector |
| Dataverse | — | `databaseReferences: {}` |
| SQL / Excel / APIs custom | — | Não usado |

Variável opcional build-time: `VITE_EMAIL_SUPORTE_COMERCIAL` (default `suportecomercial@zap.co.ao`).

---

## 5. Power Automate

| Verificação | Resultado |
|-------------|-----------|
| Referências no repositório | **Nenhuma** (apenas menção futura em `docs/presentation/build-roadmap.mjs`) |
| Dependência runtime da Code App | **Não** |
| Fluxos no tenant (amostra DEV via `pac power-automate list-cloud-flows`) | Existem fluxos com acções SharePoint no site `AgentesAO` (ex. listas como «Agentes contactados») — **não inventariados individualmente**; não há ligação óbvia ao `appId` da Code App |

**Conclusão:** a app actual é **autónoma** face a cloud flows; processos legacy no ambiente podem coexistir mas não fazem parte do pacote Git.

---

## 6. ALM e Solutions

| Item | DEV | PROD |
|------|-----|------|
| Solution `Agente360` («Agente 360º») 1.0.0.0 **Unmanaged** | **Presente** | **Ausente** |
| Solution `Desenvolvimento de Agentes` | Presente | — |
| Modelo migratório clássico (`AGENTE360_PRODUCTION` Managed) | **Não implementado** para Code App | — |

**Implicação:** a migração recomendada no master prompt (Solution Managed) **não cobre automaticamente** o pacote React. O caminho técnico realista é combinação de:

1. **ALM de código** (Git + pipeline ou `npm run push` dirigido ao ambiente PROD com governação), e/ou  
2. Inclusão da Code App na solution **se** o processo corporativo suportar componente Code App (validar com administração Power Platform).

---

## 7. Inventário de apps relacionadas no DEV (risco de homónimos)

No mesmo ambiente DEV existem apps com nomes próximos — **não** confundir com a Code App alvo:

| Nome | App ID | Última publicação |
|------|--------|-------------------|
| **Agente 360** (Code App — **alvo**) | `65c47048-dcae-43a8-aa7d-e3916c319689` | 2026-11-04 |
| Agentes 360º | `9bd2a01e-f0f1-447e-81b8-b060fa67f6ad` | 2026-02-23 |
| Captação Agente 360º | `9f808abf-17ed-48b9-b457-3264af2377ec` | 2026-06-01 |
| AgentesVisitas | `928a95be-e398-4009-a1fa-f5fc504b0e5f` | 2024-08-20 |

Em PROD, nenhuma destas existe actualmente.

---

## 8. Segurança e governação (auditoria lógica)

### 8.1 Autenticação e autorização

- Utilizador: Microsoft Entra ID via Power Apps host (`getContext()`).
- **Autorização de dados:** implementada na aplicação — filtro OData + validação `mesmaPessoaQue` contra `field_5` (Consultor). **Não** substitui permissões SharePoint; utilizador com permissão elevada na lista pode contornar via outros meios.
- Cache sessão: `sessionStorage` (`agente360-sessao-v1`).

### 8.2 Conexões

- Conector SharePoint standard; depende de **conexão por utilizador** ou partilhada reconfigurada em PROD.
- Proprietário da app e conexões no DEV: conta do desenvolvedor — **risco** se a conexão de produção depender de credencial pessoal sem conta de serviço / política corporativa.

### 8.3 Partilha e licenciamento

- 36 utilizadores com partilha no DEV — plano de produção deve usar **grupos Entra**, não cópia manual extensa.
- App classificada Premium no catálogo admin — validar licenças Power Apps dos consultores em PROD (Fase 2).

### 8.4 Dados sensíveis

- Telefones, moradas, GPS em campos SharePoint e notas agregadas.
- Anexos na lista de agentes (documentos de captação).

---

## 9. Problemas, riscos e bloqueios identificados

| ID | Severidade | Descrição | Estado |
|----|------------|-----------|--------|
| R1 | Alta | **Code App ≠ Canvas Solution** — export/import clássico não transporta o código React | EM ANÁLISE |
| R2 | Alta | **Dados SharePoint** não acompanham a app — PROD deve apontar ao mesmo site ou a réplica governada | PENDENTE decisão |
| R3 | Média | **Connection reference** `d073ba7a-...` é específica do ambiente DEV — novo GUID/rebind em PROD | PENDENTE |
| R4 | Média | **Último push plataforma (04/11)** pode estar atrás do Git (`7705ae2`) | PENDENTE validação |
| R5 | Média | **Homónimos** no DEV — comunicação e naming em PROD devem usar «Agente 360» Code App explicitamente | APROVADO (awareness) |
| R6 | Média | **Segurança por lógica app** — requer grafias correctas em `Consultor` e permissões SP alinhadas | EM ANÁLISE |
| R7 | Baixa | PAC CLI 2.12.2 desactualizado (`pac install latest` disponível) | PENDENTE |
| R8 | Baixa | Solution `Agente360` unmanaged no DEV sem par Managed em PROD | PENDENTE desenho ALM |

---

## 10. Evidências (Fase 1)

| Acção | Resultado |
|-------|-----------|
| Leitura `app/power.config.json` | AppId, env DEV, connection SharePoint, 2 listas |
| `pac org who` (DEV e PROD) | Acesso confirmado a ambos ambientes |
| `pac power-apps get-admin-apps --json` (filtrado por environmentId) | Inventário apps DEV/PROD |
| `pac solution list` | `Agente360` só no DEV |
| Varredura código (`grep`) Power Automate / Dataverse | Negativo no runtime |
| Git `log -3` | Base estável `7705ae2` |

---

## 11. Próxima etapa (requer autorização explícita)

Conforme master prompt, **não avançar para Fase 3/4** sem aprovação.

**Fase 2 proposta (EM ANÁLISE — não iniciada neste entrega):**

1. Matriz de compatibilidade DEV → PROD (DLP, conectores, licenças, grupos).  
2. Confirmar estratégia de dados SharePoint (site único vs ambiente).  
3. Decidir modelo de publicação Code App em PROD (`environmentId` + `appId` + connection refs).  
4. Inventariar flows SharePoint `AgentesAO` se processos corporativos dependem deles.  
5. Validar push do commit `7705ae2` para DEV antes de qualquer promessa a PROD.

**Ponto de controlo:** aguardar **autorização explícita** para produzir `MATRIZ_COMPATIBILIDADE.md` e para qualquer `pac code push` no ambiente `5da9807d-8220-e193-bfc0-9ba3bc73bd46`.

---

## 12. Registo de operações (Fase 1)

| Operação | Ambiente | Alterou recursos? |
|----------|----------|-------------------|
| `pac auth list` / `pac org who` | DEV | Não |
| `pac env list` | Tenant | Não |
| `pac org select` + `who` | PROD | Não (apenas perfil PAC) |
| `pac solution list` | DEV / PROD | Não |
| `pac power-apps get-admin-apps` | DEV / PROD | Não |
| `pac power-automate list-cloud-flows` | DEV | Não |
| Criação `docs/migration/AUDITORIA_AGENTE360.md` | Git local | Não (documentação) |

---

*Documento gerado no âmbito da Fase 1 — auditoria. Produção não foi modificada.*