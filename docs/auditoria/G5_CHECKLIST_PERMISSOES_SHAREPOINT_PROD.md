# G5 — Checklist de validação SharePoint PROD | Agente 360

**Gate UAT:** G5 ([roteiro definitivo](./UAT_PROD_14_CENARIOS_DEFINITIVO.md) §1.5 e **UAT-04B**)  
**Evidência exigida pelo UAT:** acta curta SharePoint **ou** aceitação formal de risco residual  
**Fontes:** [Segurança S01/S05](./04_SEGURANCA.md), [Checklist produção](./07_CHECKLIST_PRODUCAO.md), migration `docs/migration/RELATORIO_ENTRADA_OPERACAO_AGENTE360.md`  
**Site:** `https://zapcoao.sharepoint.com/sites/AgentesAO`  
**Versão:** 1.0 — 2026-11-17  
**Estado:** **Aguarda validação pelo administrador do site** (não alterar permissões neste exercício documental)

---

## 1. Objectivo e destinatário

Este checklist destina-se ao **administrador / owner do site SharePoint** `AgentesAO` (e, se aplicável, à equipa de governação de dados).

Permite confirmar, com evidências, o **modelo real de permissões** usado pela app Agente 360 em PROD, **sem assumir** que existe isolamento por consultor no SharePoint.

A auditoria de código concluiu apenas que:

- A **aplicação** filtra a carteira por `Consultor` (`field_5`) e visitas (lógica cliente / Author).  
- **Não** existe, no repositório, documentação de RLS SharePoint por consultor.

O administrador deve **confirmar o comportamento real** nas respostas abaixo.

**Esta sessão documental não altera permissões, listas nem dados.**

---

## 2. Contexto técnico (referência — não substituir validação)

| Elemento | Valor documentado |
|----------|-------------------|
| Listas usadas pela Code App | `BD_Agentes_Palhativa`, `Controlo de visitas Agentes` |
| Campo carteira | **Consultor** = `field_5` |
| Ambiente Power Platform PROD | `5da9807d-8220-e193-bfc0-9ba3bc73bd46` |
| App PROD | `78919d2d-b174-4fa0-9ef3-d5253419a447` |
| Modelo típico conector | Consultor autentica SharePoint com a **própria** conta (permissões do utilizador no site) |

---

## 3. Instruções de preenchimento

Para cada pergunta:

| Resposta | Significado |
|----------|-------------|
| **SIM** | Confirmado no ambiente PROD / site actual |
| **NÃO** | Confirmado que **não** se verifica |
| **N/A** | Não aplicável (justificar em Observações) |
| **Por confirmar** | Ainda não verificado — **impede fecho de G5** se a pergunta for marcada crítica |

Anexar evidências: captura de ecrã de **Permissões da lista**, membros de grupo, ou resultado de teste com conta consultor (sem expor dados pessoais desnecessários — preferir códigos de teste).

---

## 4. Identificação da sessão de validação

| Campo | Valor |
|-------|--------|
| Data da verificação | |
| Administrador SharePoint | |
| Conta usada para testes de consultor A | |
| Conta usada para testes de consultor B (se houver) | |
| Ambiente verificado | ☐ Site `AgentesAO` (PROD dados) · ☐ Outro: ________ |

---

## 5. Checklist — Listas e configuração

| # | Pergunta | SIM | NÃO | N/A | Crítica? | Evidência / observações |
|---|----------|-----|-----|-----|----------|-------------------------|
| L01 | A lista `BD_Agentes_Palhativa` existe no site `AgentesAO` e está acessível? | ☐ | ☐ | ☐ | **Sim** | |
| L02 | A lista `Controlo de visitas Agentes` existe no mesmo site e está acessível? | ☐ | ☐ | ☐ | **Sim** | |
| L03 | A coluna **Consultor** (`field_5`) está populada nos agentes usados pelo piloto? | ☐ | ☐ | ☐ | **Sim** | |
| L04 | Existem outras listas ligadas à Code App além destas duas? | ☐ | ☐ | ☐ | Não | Se SIM, nomear: |
| L05 | Anexos estão activados na lista `BD_Agentes_Palhativa` (suporte a UAT-12)? | ☐ | ☐ | ☐ | Não | |
| L06 | O site / listas usam as **mesmas** estruturas em DEV e PROD (nomes de lista/colunas)? | ☐ | ☐ | ☐ | Não | Diferenças: |

---

## 6. Checklist — Grupos, herança e contas

| # | Pergunta | SIM | NÃO | N/A | Crítica? | Evidência / observações |
|---|----------|-----|-----|-----|----------|-------------------------|
| G01 | Os consultores acedem via **grupo(s) SharePoint / Entra** (não só permissões individuais ad hoc)? | ☐ | ☐ | ☐ | Não | Nome do(s) grupo(s): |
| G02 | As listas **herdam** permissões do site? | ☐ | ☐ | ☐ | Não | |
| G03 | Alguma lista tem **permissões únicas** (quebra de herança)? | ☐ | ☐ | ☐ | Não | Qual: |
| G04 | Existem contas de **serviço / maker** com acesso total às listas? | ☐ | ☐ | ☐ | Não | Contas (sem passwords): |
| G05 | Owners / admins do site conseguem ver **todos** os itens (esperado)? | ☐ | ☐ | ☐ | Não | |
| G06 | Consultores têm permissão de **criar** itens em `BD_Agentes_Palhativa`? | ☐ | ☐ | ☐ | **Sim** (se captação MVP) | |
| G07 | Consultores têm permissão de **editar** itens em `BD_Agentes_Palhativa`? | ☐ | ☐ | ☐ | Não | |
| G08 | Consultores têm permissão de **eliminar** itens em `BD_Agentes_Palhativa`? | ☐ | ☐ | ☐ | Não | Preferência: NÃO para piloto |
| G09 | Consultores têm permissão de **criar** itens em `Controlo de visitas Agentes`? | ☐ | ☐ | ☐ | **Sim** (se visitas MVP) | |
| G10 | Consultores têm permissão de **editar** (actualizar checklist) em visitas? | ☐ | ☐ | ☐ | **Sim** | |
| G11 | Consultores têm permissão de **eliminar** visitas? | ☐ | ☐ | ☐ | Não | Preferência: NÃO |
| G12 | Consultores podem **adicionar anexos** aos itens de agentes? | ☐ | ☐ | ☐ | Condicional UAT-12 | |

---

## 7. Checklist — Isolamento da carteira (comportamento real)

**Importante:** responder com base em teste com conta de **consultor** (não owner), sempre que possível.

| # | Pergunta | SIM | NÃO | N/A | Crítica? | Evidência / observações |
|---|----------|-----|-----|-----|----------|-------------------------|
| I01 | Na **interface SharePoint** (vista da lista), o consultor A consegue ver itens cujo **Consultor** é outro consultor? | ☐ | ☐ | ☐ | **Sim** | |
| I02 | Existe **vista filtrada** ou política que limite a vista ao próprio consultor? | ☐ | ☐ | ☐ | Não | Nota: vistas **não** são segurança |
| I03 | Existe **permissão ao nível do item** (item-level) por consultor? | ☐ | ☐ | ☐ | Não | |
| I04 | Existe fluxo / automação que atribui permissões por item após criação? | ☐ | ☐ | ☐ | Não | |
| I05 | Via **API / Power Automate / Export / Excel / «Abrir no Access»**, o consultor A consegue obter itens de outros consultores (se tiver permissão de leitura na lista)? | ☐ | ☐ | ☐ | **Sim** | |
| I06 | O consultor A consegue **editar** um item de agente de outro consultor na UI SharePoint? | ☐ | ☐ | ☐ | **Sim** | |
| I07 | O consultor A consegue **criar** um item atribuindo `Consultor` = outro nome? | ☐ | ☐ | ☐ | Não | |
| I08 | Na lista de visitas, o consultor A vê visitas de outros autores na UI SharePoint? | ☐ | ☐ | ☐ | **Sim** | |
| I09 | Há **auditoria** SharePoint activa para estas listas (quem leu/alterou)? | ☐ | ☐ | ☐ | Não | |

---

## 8. Classificação do modelo de isolamento (obrigatório)

Marcar **exactamente uma** conclusão principal:

### Modelo 1 — Isolamento garantido pelas permissões SharePoint

☐ Confirmado: o consultor **não** consegue ler/editar itens de outros consultores **fora da app** (UI SP e vias directas testadas), excepto owners/admins.

**Condição mínima:** I01 = **NÃO**, I05 = **NÃO** (ou N/A justificado com teste equivalente), I06 = **NÃO**.

### Modelo 2 — Isolamento garantido apenas pela lógica da aplicação

☐ Confirmado: na app o filtro `field_5` limita a carteira, **mas** no SharePoint o consultor com acesso à lista **pode** ver (ou exportar) registos de outros.

**Condição típica:** I01 = **SIM** e/ou I05 = **SIM**.

Alinha-se com o achado de auditoria **S01** ([04_SEGURANCA.md](./04_SEGURANCA.md)).

### Modelo 3 — Situação mista / incompleta

☐ Parte dos dados protegida; outra não; ou testes incompletos (**Por confirmar** em perguntas críticas).

→ **G5 não pode ser fechado** até completar testes ou escolher Modelo 1/2 + aceitação.

---

## 9. Risco residual e aceitação formal

Preencher **obrigatoriamente** se Modelo **2** ou **3** (ou se I01/I05 = SIM).

### 9.1 Descrição do risco (preencher)

| Campo | Conteúdo |
|-------|----------|
| Risco | Consultor com permissão de leitura na lista pode aceder a dados de agentes/visitas **fora** do filtro da app Agente 360. |
| Impacto potencial | Confidencialidade comercial entre carteiras; conformidade interna. |
| Mitigações actuais | Filtro na Code App; partilha controlada da app (G2); formação; (outras:) ________ |
| Mitigações futuras (opcional) | Item-level permissions; grupos por equipa; lista segregada; DLP; etc. |

### 9.2 Aceitação formal de risco

| Campo | Valor |
|-------|--------|
| Declaro ter compreendido o Modelo 2/3 | ☐ Sim |
| Aceito o risco residual para o **piloto / go-live** nas condições: | |
| Prazo para reavaliação (se aplicável) | |
| Aprovador negócio / compliance | Nome: ________ · Data: ________ · Assinatura: ________ |
| Administrador SharePoint (conhecimento) | Nome: ________ · Data: ________ · Assinatura: ________ |

**Sem** esta secção preenchida quando o Modelo for 2 ou 3, o gate **G5** e o critério **UAT-04B** do roteiro **não** estão cumpridos.

---

## 10. Evidências mínimas para aprovação G5

| Evidência | Obrigatória? | Anexada? |
|-----------|--------------|----------|
| Captura permissões da lista `BD_Agentes_Palhativa` (ou exportação de grupos) | Sim | ☐ |
| Captura permissões da lista `Controlo de visitas Agentes` | Sim | ☐ |
| Resultado teste I01 com conta consultor (sim/não + breve descrição) | Sim | ☐ |
| Resultado teste I05 ou declaração de impossibilidade técnica justificada | Sim | ☐ |
| Secção 8 (Modelo 1/2/3) marcada | Sim | ☐ |
| Secção 9 preenchida se Modelo ≠ 1 | Condicional | ☐ |
| Diferenças DEV vs PROD (L06) documentadas se NÃO | Condicional | ☐ |

---

## 11. Aprovação do gate G5

| Campo | Valor |
|-------|--------|
| Resultado | ☐ **G5 APROVADO — Modelo 1** · ☐ **G5 APROVADO — Modelo 2 com aceitação de risco** · ☐ **G5 REJEITADO / incompleto** |
| Administrador SharePoint | Nome: ________ · Data: ________ |
| Owner app / Facilitador UAT | Nome: ________ · Data: ________ |
| Observações finais | |

**Após aprovação:** anexar acta a este documento; marcar G5 cumprido no [roteiro UAT](./UAT_PROD_14_CENARIOS_DEFINITIVO.md); só então executar **UAT-04B** como confirmação cruzada com a app.

---

## 12. Referências cruzadas

- UAT-04 (app + SP): [`UAT_PROD_14_CENARIOS_DEFINITIVO.md`](./UAT_PROD_14_CENARIOS_DEFINITIVO.md)  
- Segurança S01/S05: [`04_SEGURANCA.md`](./04_SEGURANCA.md)  
- MVP (G1): [`G1_DEFINICAO_MVP_AGENTE360.md`](./G1_DEFINICAO_MVP_AGENTE360.md)  
- Operação / conexão SP: `docs/migration/RELATORIO_ENTRADA_OPERACAO_AGENTE360.md`
