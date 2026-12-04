# 4. Relatório de segurança

## Modelo de confiança

- **Autenticação:** Microsoft Entra via host Power Apps (`getContext()`).
- **Autorização dados:** **aplicação** filtra por consultor (`identidade.ts`, OData `field_5`, validação cliente em `sharepoint.ts`).
- **SharePoint:** utilizadores com acesso à lista podem, em teoria, ler além do filtro da app (API directa). **Não há RLS SharePoint por consultor documentada no repo.**

## Achados

| ID | Gravidade | Descrição | Evidência | Recomendação |
|----|-----------|-----------|-----------|--------------|
| S01 | **Média** | Isolamento só na UI/serviços TS | `CarteiraConsultorField`, `agentePertenceConsultor` | Permissões SP por grupo OU aceitar risco + formação |
| S02 | **Baixa** | Mensagens erro podem expor detalhes OData | `estadoCarregamento` / catch | Sanitizar em produção |
| S03 | **Baixa** | `siteUrl` e IDs listas em `power.config.json` | config versionada | Esperado; não secrets |
| S04 | **Informacional** | Sem secrets no repositório analisado | grep credenciais | Manter `.env` fora git |
| S05 | **Média** | Escrita visitas/agentes sem revalidação server-side | `criarAgente`, `criarVisita` | Testes UAT “consultor A não grava B”; opcional PA/Flow |
| S06 | **Baixa** | Geolocalização pede permissão browser | `geolocalizacao.ts` | Política mobile |
| S07 | **Média** | Partilha PROD incompleta | migration audit | Evita acesso não intencional **mas** também bloqueia UAT |

## Perfis

Não existe RBAC na app (admin vs consultor). Todos os utilizadores partilhados vêem o mesmo conjunto de ecrãs; **diferenciação é apenas carteira**.

## Classificação global

**Aceitável para piloto interno** com lista SP restrita a grupo consultores + owners, **não** para dados altamente sensíveis sem endurecimento SharePoint.

**Não validado:** pentest, OWASP mobile, fuzz OData.