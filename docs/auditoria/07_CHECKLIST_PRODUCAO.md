# 7. Checklist de produção

| # | Item | Estado | Evidência / notas |
|---|------|--------|-------------------|
| P01 | Code build produção | OK | `npm run build` |
| P02 | App publicada PROD | Não validado | AppId `78919d2d-b174-4fa0-9ef3-d5253419a447`, env `5da9807d-…` |
| P03 | App DEV estável | OK | `power.config.json`, commit `7705ae2` |
| P04 | Ligação SharePoint PROD | Parcial | ConnectionId migration docs; validar em maker |
| P05 | Site SP `AgentesAO` | Assumido | URL em config |
| P06 | Listas BD_Agentes + Visitas | Assumido | `power.config.json` dataset |
| P07 | Partilha utilizadores PROD | **Bloqueado** | 36 consultores — falha automação |
| P08 | Permissões SP alinhadas | Bloqueado | Confirmar com admin site |
| P09 | `npm run push` procedimento | OK | `AGENTS.md` |
| P10 | Config PROD em git | **Em aberto** | `power.config.prod.json` untracked |
| P11 | Rollback / versão estável | Parcial | Tag commit `7705ae2`; sem runbook formal |
| P12 | Monitorização / logs | Em aberto | Sem Application Insights no código |
| P13 | Manual utilizador | Em aberto | — |
| P14 | Plano UAT sign-off | Em aberto | Roteiro exists, não executado |
| P15 | Lint/qualidade gate CI | **Falha** | 17 erros ESLint |
| P16 | Secrets / credenciais | OK | Nenhum no repo |
| P17 | Protótipo HTML não deploy | OK | Separado em `design/` |

**Veredicto:** **Não pronto** — bloqueios P07, P08, P14; riscos P10, P12, P15.