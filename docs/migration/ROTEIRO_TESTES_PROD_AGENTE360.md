# Roteiro de testes funcionais — Agente 360 (PROD)

> **Para execução e sign-off UAT, usar o roteiro definitivo:**  
> [`docs/auditoria/UAT_PROD_14_CENARIOS_DEFINITIVO.md`](../auditoria/UAT_PROD_14_CENARIOS_DEFINITIVO.md)  
> (critérios objectivos, gates G1–G6, evidências, folha de registo).  
> Este ficheiro mantém-se como **resumo rápido** legado.

**Ambiente:** `5da9807d-8220-e193-bfc0-9ba3bc73bd46`  
**App ID:** `78919d2d-b174-4fa0-9ef3-d5253419a447`  
**URL:** https://apps.powerapps.com/play/e/5da9807d-8220-e193-bfc0-9ba3bc73bd46/app/78919d2d-b174-4fa0-9ef3-d5253419a447

**Pré-requisitos**

- Utilizador consultor com licença Power Apps (Premium / grandfathered conforme política ZAP).
- Partilha da app atribuída (utilizador ou grupo Entra).
- Acesso de leitura/escrita às listas no site `AgentesAO` (permissões SharePoint **independentes** da app).
- Primeira abertura: aceitar consentimento do conector SharePoint com a **conta do consultor** (se solicitado).

**Regras**

- Preferir conta de teste ou consultor em horário acordado.
- **Captação / visitas:** só criar registos de teste se autorizado; caso contrário validar leitura, navegação e formulários sem gravar (ou gravar com código claramente identificado, ex. `999999` + nome «TESTE PROD»).
- Registar evidência: captura de ecrã + hora + utilizador.

| # | Teste | Passos | Resultado esperado | OK / NOK / N/A | Notas |
|---|-------|--------|-------------------|----------------|-------|
| 1 | Autenticação | Abrir URL PROD no telemóvel ou browser | Entra ID; sem «Consultor não identificado» prolongado | | |
| 2 | Dashboard | Ecrã inicial `/` | KPIs carregam sem erro vermelho | | |
| 3 | Carteira | `/agentes` | Lista agentes do consultor logado | | |
| 4 | Filtro `field_5` | Comparar total com filtro manual SP (opcional) | Só agentes onde `Consultor` = identidade consultor | | |
| 5 | Pesquisa | Pesquisar por código/nome conhecido | Encontra agente da carteira | | |
| 6 | Captação | `/captar` — percorrer wizard | Formulário completo; validações | | |
| 7 | Criação agente | Gravar **só se autorizado** | Item em `BD_Agentes_Palhativa`; e-mail suporte opcional | | |
| 8 | Perfil 360º | `/perfil` de um agente | Dados e contacto = telefone agente | | |
| 9 | Visita | `/visitar` | Registo inicia; GPS opcional | | |
| 10 | Checklist | `/checklist` | Opções carregam | | |
| 11 | Conclusão visita | Completar fluxo | Item em «Controlo de visitas Agentes» | | |
| 12 | Anexos | Captação com 1 ficheiro pequeno (se autorizado) | Anexo no item SP | | |
| 13 | Rappel | `/rappel` | Simulação numérica responde | | |
| 14 | Mobile | Repetir 1, 3, 9 em telemóvel (player Power Apps) | Arranque estável; navegação | | |

**Commit publicado:** `7705ae2` — build publicado em PROD `2026-11-17T09:04:56Z`.