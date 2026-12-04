# Relatório — entrada em operação Agente 360 (PROD)

**Data:** 2026-11-17  
**Estado geral:** **NÃO OPERACIONAL** — partilha automatizada falhou neste ambiente; testes E2E pendentes.

**Actualização (2026-11-17):** Inventário DEV exportado (36 consultores, `CanView`). Script `share-prod-users.ps1` + `dev-app-share-users.csv` preparados. Execução via terminal Cursor falhou (limite de funções PowerShell / MS Graph + WAM sem janela).

---

## 1. Partilha da aplicação (Tarefa 1)

| Indicador | Valor |
|-----------|--------|
| Proprietário | Paulino Quicassa (`paulino.quicassa@zap.co.ao`) |
| Utilizadores com partilha | **0** |
| Grupos com partilha | **0** |
| Comparativo DEV | 36 utilizadores individuais, 0 grupos |

**Conclusão:** A app existe e está **Published / Ready** em PROD, mas **nenhum consultor consegue abri-la** até existir partilha (utilizador ou grupo Entra).

**Acção via CLI:** O PAC **não expõe** comando para partilhar Code Apps. A partilha exige **maker portal** ou APIs administrativas não disponíveis nesta sessão.

**Passos manuais recomendados (sem privilégios extra):**

1. https://make.powerapps.com/environments/5da9807d-8220-e193-bfc0-9ba3bc73bd46/apps/78919d2d-b174-4fa0-9ef3-d5253419a447  
2. **Share** → adicionar grupo Entra corporativo dos consultores com papel **User** (não Co-owner / não Environment Admin).  
3. Publicar / confirmar que a versão visível é a de `2026-11-17`.

**Grupos Entra:** Não foram listados — `az login` não estava activo. **Não foram inventados nem adicionados utilizadores** conforme instrução.

**Intervenção imediata (autorizada — réplica DEV):** Executar **fora do Cursor**, em PowerShell normal:

```powershell
Add-PowerAppsAccount
powershell -NoProfile -File "c:\Users\paulino.quicassa\Agente360\docs\migration\share-prod-users.ps1"
```

Lista de referência: `docs/migration/dev-app-share-users.csv` (36 e-mails + object IDs). Papel: **CanView** apenas (sem Co-owner).

---

## 2. Conexão SharePoint (Tarefa 2)

| Atributo | Valor |
|----------|--------|
| Connection ID | `2112b1dede3c472aaaddc61fcb92a201` |
| API | `shared_sharepointonline` |
| Estado | **Connected** |
| Conta | `paulino.quicassa@zap.co.ao` |
| Criador / proprietário efectivo | Paulino Quicassa |
| `allowSharing` | **false** (não partilhável como conexão única) |
| `isSsoConnection` | false |
| SKU conector | Enterprise |
| Connection ref na app | `d073ba7a-fb7d-4c33-997e-0c01c4c76b80` |
| Datasets configurados | `AgentesAO` → `BD_Agentes_Palhativa`, `Controlo de visitas Agentes` |
| DLP (app) | Compliant |

**Interpretação para consultores**

- Partilhar a app **não** garante acesso aos dados SharePoint.
- Modelo típico: cada consultor, na **primeira utilização**, autentica o SharePoint com a **própria** conta; as operações respeitam as permissões **desse** utilizador no site `AgentesAO`.
- A conexão `2112b1d…` é do **maker** (Paulino), com `allowSharing: false` — adequada para desenvolvimento, **não** como única conexão partilhada para toda a rede.

**Solução recomendada (antes de alterações em massa)**

| Opção | Descrição | Quando usar |
|-------|-----------|-------------|
| **A — Delegada por utilizador (recomendada)** | Manter app em PROD; consultores consentem SharePoint na 1.ª abertura; garantir permissões SP por grupo de site | Alinha com menor privilégio e auditoria SP |
| **B — Conta de serviço + conexão partilhada** | Nova conexão com identidade dedicada, partilhada com a app | Só se política ZAP exigir um único principal; requer admin e revisão DLP |

**Validação listas SharePoint (não executada nesta sessão):** requer acesso ao site `AgentesAO` (SharePoint admin ou consultor-teste). Confirmar: leitura/escrita nas duas listas e que `field_5` está populado para consultores piloto.

---

## 3. Licenças

| Requisito | Detalhe |
|-----------|---------|
| Plano app (admin) | **Premium** (`appPlanClassification`) |
| APIs premium na app | `usesPremiumApi: false` (SharePoint Standard) |
| Licença utilizador | Power Apps **Premium** ou plano que inclua uso de apps Premium / grandfathered (validar com IT para cada consultor) |

Sem acesso a `pac licensing` com inventário por utilizador nesta sessão — **confirmar com gestão de licenças M365**.

---

## 4. Testes funcionais (Tarefa 3)

| # | Teste | Resultado |
|---|--------|-----------|
| 1–14 | Execução em PROD com consultor | **Não executado** — app sem partilha; browser automatizado bloqueado em login Entra |
| — | Testes unitários no commit `7705ae2` | **22/22 OK** (lógica consultor, captação, contacto) |

Roteiro detalhado: [`ROTEIRO_TESTES_PROD_AGENTE360.md`](ROTEIRO_TESTES_PROD_AGENTE360.md).

---

## 5. Pendências

| ID | Prioridade | Pendência | Responsável |
|----|------------|-----------|-------------|
| P1 | **Crítica** | Partilhar app com grupo(s) consultores confirmados | Owner app + IT Entra |
| P2 | **Crítica** | Executar roteiro 1–14 com 1–3 consultores piloto | Negócio / Paulino |
| P3 | Alta | Confirmar licenças Power Apps consultores | IT |
| P4 | Alta | Confirmar permissões site `AgentesAO` (grupos SP) | SharePoint owner |
| P5 | Média | Alinhar grafias `field_5` ↔ Entra ID (piloto Sebastião e outros) | Negócio |
| P6 | Baixa | Evitar dependência permanente da conexão pessoal `2112b1d…` | Plataforma |

---

## 6. Recomendação de entrada em operação

**Não declarar operacional** até:

1. Partilha ativa (grupo Entra) verificada com contagem `sharedGroups` ≥ 1 ou lista controlada de users.  
2. Pelo menos **um consultor piloto** concluir testes 1, 3, 4, 9 e 14 no roteiro.  
3. IT confirmar licenças e permissões SharePoint.

**Próximo passo imediato:** Partilha da app no maker (link acima) com o grupo corporativo que indicarem.

**URL PROD:** https://apps.powerapps.com/play/e/5da9807d-8220-e193-bfc0-9ba3bc73bd46/app/78919d2d-b174-4fa0-9ef3-d5253419a447  
**Commit:** `7705ae2` | **Publicação PROD:** 2026-11-17T09:04:56Z