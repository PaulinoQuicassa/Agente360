# UAT PROD — Agente 360 (roteiro definitivo, 14 cenários)

**Versão:** 1.0  
**Data:** 2026-11-17  
**Substitui para execução:** [`docs/migration/ROTEIRO_TESTES_PROD_AGENTE360.md`](../migration/ROTEIRO_TESTES_PROD_AGENTE360.md) (tabela resumida legada)  
**Código de referência:** commit `7705ae2` (branch `main`)  
**Build PROD (referência migration):** `2026-11-17T09:04:56Z`

| Campo | Valor |
|-------|--------|
| Ambiente | `5da9807d-8220-e193-bfc0-9ba3bc73bd46` |
| App ID | `78919d2d-b174-4fa0-9ef3-d5253419a447` |
| URL player | https://apps.powerapps.com/play/e/5da9807d-8220-e193-bfc0-9ba3bc73bd46/app/78919d2d-b174-4fa0-9ef3-d5253419a447 |
| Site SharePoint | `https://zapcoao.sharepoint.com/sites/AgentesAO` |
| Listas | `BD_Agentes_Palhativa`, `Controlo de visitas Agentes` |
| Consultor na lista | coluna **Consultor** = `field_5` |

---

## 1. Enquadramento

### 1.1 Ordem de fecho do projecto (antes do UAT)

1. **MVP** — decidir funcionalidades v1 vs evolução; ocultar/remover tabs sem lógica (Documentos, Rappel e Pagamentos no Perfil são **placeholders** no código actual).
2. **Este roteiro** — validado; critérios abaixo são a base de execução.
3. **Partilha PROD** — 36 consultores (CanView).
4. **Validação SharePoint PROD** — listas, permissões, escrita, isolamento (**gate obrigatório** para UAT-04B).
5. **Execução UAT** — registo APROVADO / REPROVADO / BLOQUEADO.
6. **P0/P1** — apenas após UAT, excepto bloqueios que impeçam testes.
7. **Sign-off e go-live.**

### 1.2 O que este roteiro não cobre

- **ESLint / refactors** — tarefa técnica separada (`npm run lint`); não misturar com UAT.
- **Testes automatizados** — já executados localmente (22/22 unitários); UAT é **manual no player Power Apps**.
- **Protótipo** `design/*.html` — fora de âmbito.

### 1.3 Papéis

| Papel | Responsabilidade |
|-------|------------------|
| **Executor** | Consultor piloto (conta real Entra) |
| **Facilitador** | Owner app; apoio partilha, dados teste, SP |
| **Admin SharePoint** | Validar permissões e teste 04B (acesso directo) |
| **Aprovador UAT** | Negócio / PO — sign-off final |

### 1.4 Estados de registo

| Estado | Significado |
|--------|-------------|
| **APROVADO** | Todos os critérios obrigatórios cumpridos |
| **REPROVADO** | Comportamento diverge dos critérios; bug ou gap |
| **BLOQUEADO** | Pré-condição em falta (licença, partilha, SP, GPS, autorização gravação) |
| **N/A** | Cenário explicitamente excluído do MVP assinado |

### 1.5 Gates (pré-condições globais — todos obrigatórios)

| Gate | Critério objectivo | Evidência |
|------|-------------------|-----------|
| **G1** | Documento **MVP v1** assinado (lista de ecrãs incluídos/excluídos) | [`G1_DEFINICAO_MVP_AGENTE360.md`](./G1_DEFINICAO_MVP_AGENTE360.md) assinado + e-mail/PDF |
| **G2** | Consultor piloto tem **partilha** da app PROD (User / CanView) | Captura maker ou `Get-AdminPowerAppRoleAssignment` |
| **G3** | Licença Power Apps do piloto confirmada por IT | Ticket ou lista |
| **G4** | Piloto consegue **consentir SharePoint** na 1.ª abertura sem erro fatal | Captura ou nota |
| **G5** | Admin SP confirma **modelo de permissões** no site `AgentesAO` (leitura/escrita consultores, **sem** leitura da carteira alheia via SP directo — ou risco aceite por escrito) | [`G5_CHECKLIST_PERMISSOES_SHAREPOINT_PROD.md`](./G5_CHECKLIST_PERMISSOES_SHAREPOINT_PROD.md) + acta |
| **G6** | Pelo menos **1 agente** na carteira do piloto (`field_5` alinhado ao Entra) | ID + código na lista |

Se **G2** ou **G5** falharem, marcar **todos** os cenários como **BLOQUEADO** até resolução.

### 1.6 Regras de dados em PROD

- Gravações (captação, visita, anexos): **só** com autorização explícita do Facilitador.
- Agente teste: nome contém `TESTE UAT` e código acordado (ex. reservado); visitas anotadas em Observações `TESTE UAT`.
- **Nunca** apagar dados de produção reais durante UAT.

### 1.7 Evidências padrão (cada cenário)

Mínimo por cenário executado:

1. Captura de ecrã (ou vídeo curto) do resultado final.  
2. Data/hora (UTC+1), URL, **e-mail** do executor.  
3. Registo na **folha de execução** (secção 3).  
4. Se gravação SP: **ID do item** (lista) na coluna Evidência.

---

## 2. Cenários (14)

Legenda nos critérios: **[O]** = obrigatório para APROVADO.

---

### UAT-01 — Autenticação e identificação do consultor

| Campo | Conteúdo |
|-------|----------|
| **Objetivo** | Confirmar login Entra, arranque da app e identificação do consultor (nome no dashboard). |
| **Rotas** | Player URL → `/` |
| **Referência código** | `authContext.tsx`, `Dashboard.tsx`, `ErroIdentificacaoConsultor` |

**Pré-condições:** G1–G4.

**Dados de teste:** Conta piloto com `field_5` conhecido ou em processo de alinhamento (G6).

**Passos**

1. Abrir a URL PROD no **browser desktop** (Edge/Chrome), sessão Entra do piloto.  
2. Aguardar até **estabilizar** o ecrã inicial (máx. **120 s** desde o 1.º paint útil).  
3. Verificar saudação **«Olá, {nome}»** e ausência permanente de **«Consultor não identificado»** sem acção do utilizador.  
4. Se aparecer erro de identificação, tocar **«Tentar novamente»** **uma** vez; repetir verificação (máx. +60 s).  
5. Em **Mais** (`/mais`), confirmar bloco **Consultor** / **Conta** com nome e e-mail coerentes com Entra.

**Resultado esperado:** App utilizável; utilizador identificado; ou erro recuperável com retry.

**Critérios de aprovação**

- **[O]** Em ≤120 s: dashboard **ou** ecrã de erro com botão retry (não ecrã branco indefinido).  
- **[O]** Após estabilização: **não** permanece «Consultor não identificado» sem interacção, se G6 satisfeito.  
- **[O]** Nome em `/` e em `/mais` coincide com identidade Entra (ignorar diferenças de acentos menores).  
- **[O]** Retry único: se falhou antes, após retry obtém dashboard **ou** bloqueio documentado (ver 04).

**Reprovação:** Ecrã branco >120 s; identificação falha com G6 OK e após retry; conta errada.

**Bloqueio:** Sem partilha (G2); login impossível.

**Fora de âmbito:** Teste em mobile → UAT-14.

---

### UAT-02 — Dashboard — indicadores carteira e visitas

| Campo | Conteúdo |
|-------|----------|
| **Objetivo** | KPIs carregam; sem erro global que impeça uso. |
| **Rotas** | `/` |
| **Referência código** | `Dashboard.tsx`, `useResumoVisitas` |

**Pré-condições:** UAT-01 APROVADO; G6.

**Passos**

1. Em `/`, aguardar fim do loading da carteira (contador «X na carteira» deixa de ser só «…»).  
2. Verificar secção **Indicadores da carteira** (6 cartões: total, investimentos, novos, sem investimentos, produto, zapadinha).  
3. Verificar secção **Visitas** (5 cartões ou hint de erro isolado).  
4. Confirmar **ausência** do componente de erro vermelho global `ErroCarregamento` quando existem agentes na carteira.

**Critérios de aprovação**

- **[O]** Com carteira não vazia: número **Agentes na carteira** ≥ 1 e igual ao total da lista em `/agentes` (UAT-03).  
- **[O]** Não aparece `ErroCarregamento` com agentes visíveis na mesma sessão.  
- **[O]** Secção visitas: valores numéricos **ou** hint amarela *«Não foi possível carregar visitas…»* **sem** crash da página.  
- **[O]** CTAs **CAPTAR** e **VISITAR** navegam para `/captar` e `/visitar`.

**Reprovação:** Erro global com carteira carregada; números inconsistentes com `/agentes`.

**Bloqueio:** Carteira vazia por falha SP quando G6 diz que há agentes.

---

### UAT-03 — Lista de agentes (carteira)

| Campo | Conteúdo |
|-------|----------|
| **Objetivo** | Listar só agentes do consultor. |
| **Rotas** | `/agentes` |
| **Referência código** | `screens.tsx` `Agentes`, `useAgentesReais` |

**Pré-condições:** UAT-01 APROVADO; G6.

**Passos**

1. Navegar **Agentes** na barra inferior.  
2. Contar itens visíveis (ou total indicado).  
3. Abrir **um** agente → `/perfil?agente={código}`.  
4. Voltar à lista.

**Critérios de aprovação**

- **[O]** Lista mostra **≥1** agente para piloto com G6.  
- **[O]** Cada item tem código, nome e localização legíveis.  
- **[O]** Abrir perfil não provoca erro global.  
- **[O]** Nenhum agente visível tem `Consultor` (no perfil, tab Resumo) claramente **outro** consultor (nome de terceiro conhecido).

**Reprovação:** Lista vazia com G6; agente de outro consultor visível.

---

### UAT-04 — Isolamento de carteira (app + SharePoint)

| Campo | Conteúdo |
|-------|----------|
| **Objetivo** | Validar filtro `field_5` na app **e** confirmar se SharePoint impede acesso indevido fora da app. |
| **Referência código** | `identidade.ts`, `agenteNaCarteiraConsultor`, `field_5` |

**Pré-condições:** UAT-03; **G5**; Admin SP disponível para 04B.

**Parte A — Consistência app ↔ lista (Facilitador + Piloto)**

1. Exportar ou filtrar em SP `BD_Agentes_Palhativa`: `Consultor` igual à grafia do piloto (incluir variantes acentuadas se existirem).  
2. Registar **N_sp** = contagem itens.  
3. Registar **N_app** = contagem em `/agentes`.  
4. Escolher **3 códigos** presentes em SP na carteira do piloto; confirmar que aparecem na app.  
5. Escolher **1 código** de **outro** consultor (Facilitador fornece); pesquisar na app (UAT-05) — **não** deve ser seleccionável na carteira.

**Parte B — Acesso directo SharePoint (Admin + Consultor piloto) [O para go-live completo]**

1. Com sessão **apenas** do consultor piloto, abrir lista `BD_Agentes_Palhativa` no site.  
2. Tentar localizar (vista/filtro) item cujo `Consultor` é **outro** consultor.  
3. Repetir com **segundo** consultor piloto B (se disponível): B não deve ver/editar carteira de A, conforme política G5.

**Critérios de aprovação**

- **[O]** `N_app` = agentes da carteira do piloto; **todos** os códigos testados da carteira aparecem.  
- **[O]** Código de outro consultor: **não** listado em `/agentes` e **não** encontrado via pesquisa interna da app.  
- **[O]** Parte B: **ou** piloto **não** vê itens alheios no SP **ou** existe **aceitação formal de risco** assinada (isolamento só na app) — anexar à evidência.  
- **[O]** Registar grafias `field_5` encontradas para o piloto (auditoria P5).

**Reprovação:** Vazamento visível de carteira na app; SP permite leitura alheia sem aceitação de risco.

**Bloqueio:** Sem acesso SP; G5 não fechado.

---

### UAT-05 — Pesquisa por código e nome

| Campo | Conteúdo |
|-------|----------|
| **Objetivo** | Pesquisa encontra agentes da carteira; não expõe fora da carteira. |
| **Rotas** | `/agentes`, `/visitar`, `/rappel` (componente `EscolherAgentePorCodigo`) |
| **Referência código** | `pesquisaAgenteCarteira.ts` |

**Pré-condições:** UAT-03; código conhecido do piloto.

**Passos**

1. Em `/agentes`, usar caixa de pesquisa com **nome parcial** de agente da carteira.  
2. Pesquisar **código numérico** completo.  
3. Em `/visitar`, introduzir o mesmo código no selector.  
4. Tentar código de agente **fora** da carteira (Facilitador).

**Critérios de aprovação**

- **[O]** Nome parcial e código completo devolvem o agente correcto.  
- **[O]** Código alheio: sem selecção **ou** mensagem que não pertence à carteira (não preenche visita).  
- **[O]** Tempo de resposta perceptível **< 10 s** em rede corporativa normal (registar se exceder — não reprova automaticamente).

**Reprovação:** Agente alheio seleccionável.

---

### UAT-06 — Wizard de captação (sem gravar)

| Campo | Conteúdo |
|-------|----------|
| **Objetivo** | Percorrer 7 etapas; validações impedem avanço inválido. |
| **Rotas** | `/captar` |
| **Referência código** | `CaptarWizard.tsx` — etapas: Dados, Localização, Zona/Eixo, Contacto, Comercial, Anexos, Resumo |

**Pré-condições:** UAT-01.

**Passos**

1. Abrir **Captar** (FAB).  
2. Em **Dados**, tentar avançar com nome vazio → deve falhar validação.  
3. Preencher nome; escolher província/município válidos; avançar até **Resumo** sem submeter.  
4. Na etapa **Localização**, testar obter GPS **ou** indicar que GPS falhou e usar alternativa permitida pelo ecrã.  
5. Voltar atrás pelo menos **uma** etapa e confirmar dados mantidos.

**Critérios de aprovação**

- **[O]** 7 etapas acessíveis na ordem.  
- **[O]** Validação bloqueia avanço com campos obrigatórios vazios (mensagem visível).  
- **[O]** Resumo reflecte dados introduzidos.  
- **[O]** **Não** submeter ainda (UAT-07).

**Reprovação:** Travagem; perda total de dados ao voltar; etapa inacessível.

**Nota MVP:** E-mail suporte pós-captação (`captacaoConfig`) — não testar envio real neste cenário.

---

### UAT-07 — Criação de agente em SharePoint (condicional)

| Campo | Conteúdo |
|-------|----------|
| **Objetivo** | Gravar agente autorizado; `field_5` = consultor piloto; campos mapeados. |
| **Rotas** | `/captar` → `/confirm` |
| **Referência código** | `criarAgenteComAnexos`, `payloadAgente.ts` |

**Pré-condições:** **Autorização escrita** para gravar em PROD; UAT-06.

**Passos**

1. Completar wizard com dados `TESTE UAT` (nome, contacto telefone válido, província/município).  
2. Submeter; aguardar navegação para **Confirmação** (`/confirm`).  
3. Em SharePoint, localizar item novo (título/código).  
4. Validar `Consultor` (`field_5`) = grafia do piloto.  
5. Validar que **Email** do agente **não** é o e-mail do consultor.  
6. Opcional: **Actualizar app** em Mais; confirmar agente na lista.

**Critérios de aprovação**

- **[O]** `/confirm` mostra código e dados coerentes.  
- **[O]** Item existe em `BD_Agentes_Palhativa` com ID registado.  
- **[O]** `field_5` correcto; telefone em notas/campos conforme política de contacto.  
- **[O]** Agente aparece em `/agentes` após refresh/cache.

**Reprovação:** Erro de gravação; consultor errado em `field_5`.

**Bloqueio:** Sem autorização de gravação → marcar **N/A** ou **BLOQUEADO**.

---

### UAT-08 — Perfil 360º (MVP)

| Campo | Conteúdo |
|-------|----------|
| **Objetivo** | Resumo, visitas e checklist funcionais; tabs fora do MVP conforme decisão G1. |
| **Rotas** | `/perfil?agente={código}` |
| **Referência código** | `screens.tsx` `Perfil` |

**Pré-condições:** UAT-03; decisão MVP G1 documentada.

**Passos**

1. Tab **Resumo**: dados agente, botão **Iniciar Visita**.  
2. Tab **Visitas**: lista (pode estar vazia).  
3. Tab **Checklist**: última checklist ou vazio.  
4. Se MVP **exclui** Documentos/Rappel/Pagamentos: confirmar que **não** aparecem na navegação **ou** aceitar empty-state fixo:
   - Documentos: *«A lista de agentes não tem documentos associados.»*
   - Rappel perfil: *«Sem volume registado neste período.»*
   - Pagamentos: *«Sem pagamentos processados ainda.»*
5. **Contacto:** telefone mostrado = telefone do agente, **não** e-mail do consultor.

**Critérios de aprovação**

- **[O]** Resumo coerente com lista agentes.  
- **[O]** **Iniciar Visita** abre `/visitar?agente=` com agente pré-seleccionado.  
- **[O]** Regra contacto (unit tests) reflectida na UI.  
- **[O]** Tabs fora do MVP: **N/A** com empty-state **ou** ocultas conforme G1 — **não** reprovar por falta de dados se MVP assim definido.

**Reprovação:** Dados errados; crash; contacto = e-mail consultor.

---

### UAT-09 — Registo de visita e GPS

| Campo | Conteúdo |
|-------|----------|
| **Objetivo** | Criar visita com localização (GPS ou fallback BD). |
| **Rotas** | `/visitar` → `/checklist` |
| **Referência código** | `VisitarForm`, `criarVisita`, `geolocalizacao.ts` |

**Pré-condições:** Agente da carteira; autorização gravação se PROD real.

**Passos**

1. Seleccionar agente (desde perfil ou visitar).  
2. Preencher tipo visita, contacto se necessário.  
3. **Obter localização** (permitir permissão browser) **ou** usar **localização do agente na BD** se GPS indisponível.  
4. Submeter **Registar visita**.  
5. Confirmar redireccionamento para `/checklist?agente=&visita={id}` e banner de sucesso.

**Critérios de aprovação**

- **[O]** Botão submeter **só** activo com estado GPS «obtida».  
- **[O]** `visita` na URL é número **> 0**.  
- **[O]** Mensagem *«Visita registada com a localização…»* visível.  
- **[O]** Item correspondente existe em `Controlo de visitas Agentes` (ID registado) se gravação autorizada.

**Reprovação:** Visita sem ID; erro de gravação sem mensagem.

**Bloqueio:** GPS bloqueado no dispositivo **e** agente sem coords BD — documentar; pode usar desktop com fallback BD.

---

### UAT-10 — Checklist de visita (interface)

| Campo | Conteúdo |
|-------|----------|
| **Objetivo** | Formulário checklist completo e submetível. |
| **Rotas** | `/checklist` |
| **Referência código** | `Checklist`, `guardarChecklist` |

**Pré-condições:** UAT-09 APROVADO (id visita válido).

**Passos**

1. Alterar pelo menos **3** campos (ex.: Flybanner, Merchandising, um serviço digital).  
2. Preencher observação `TESTE UAT` e data próxima visita (opcional).  
3. **Guardar Checklist**.

**Critérios de aprovação**

- **[O]** Todos os grupos visíveis: Materiais de Marketing, Zapadinhas, Serviços digitais, Observações.  
- **[O]** Submissão navega para `/visita-concluida`.  
- **[O]** Sem erro vermelho persistente após gravar.

**Reprovação:** `idVisita` inválido sem fluxo claro; gravação falha.

**Bloqueio:** Acesso directo a `/checklist` sem visita → deve mostrar empty-state (comportamento esperado; não conta como aprovação do fluxo).

---

### UAT-11 — Conclusão visita e persistência SharePoint

| Campo | Conteúdo |
|-------|----------|
| **Objetivo** | Confirmar ecrã final e dados na lista visitas + perfil. |
| **Rotas** | `/visita-concluida`, `/perfil` tabs Visitas/Checklist |
| **Referência código** | `visitas.ts` update checklist |

**Pré-condições:** UAT-10.

**Passos**

1. Em `/visita-concluida`, validar mensagem de confirmação e dados agente.  
2. Voltar ao **Perfil** do agente → tab **Visitas**: visita de hoje listada.  
3. Tab **Checklist**: reflecte valores gravados (última visita).  
4. Em SP, abrir item visita: campos checklist preenchidos coerentes.

**Critérios de aprovação**

- **[O]** Visita visível no perfil com data de hoje (timezone local).  
- **[O]** Checklist no perfil alinhada com escolhas UAT-10.  
- **[O]** Campos SP correspondentes não vazios nos pontos alterados.

**Reprovação:** Checklist não persistiu; visita não aparece para o piloto.

---

### UAT-12 — Anexos na captação (condicional)

| Campo | Conteúdo |
|-------|----------|
| **Objetivo** | Anexar ficheiro pequeno ao agente criado. |
| **Referência código** | `AnexosCaptacao`, `anexarFicheirosAoAgente` |

**Pré-condições:** UAT-07 ou novo registo autorizado; ficheiro **≤ 2 MB** PDF ou JPEG.

**Passos**

1. Na etapa **Anexos**, adicionar 1 ficheiro.  
2. Concluir captação.  
3. Em SP, abrir anexos do item agente.

**Critérios de aprovação**

- **[O]** Ficheiro listado na UI antes de gravar.  
- **[O]** Após gravar: **≥1** anexo no item SP **ou** mensagem explícita de falha anexo (reprova se falhou silenciosamente).  
- **[O]** Número de anexos registado na evidência.

**Reprovação:** Anexo em falta sem aviso.

**Bloqueio:** Player bloqueia upload — testar noutro browser/dispositivo.

---

### UAT-13 — Simulador de rappel (cliente)

| Campo | Conteúdo |
|-------|----------|
| **Objetivo** | Cálculo local por PVP; não depende de lista EscalasRappel. |
| **Rotas** | `/rappel` (ou link em **Mais**) |
| **Referência código** | `calcularRappel`, `RAPPEL_PVP_MINIMO` = 50500 |

**Pré-condições:** Agente tipo com rappel (ex. Produto) na carteira.

**Passos**

1. Seleccionar agente na carteira.  
2. Introduzir PVP **60000** AOA.  
3. Verificar comissão estimada **não** «—».  
4. Introduzir PVP **1000** → mensagem faixa abaixo do mínimo.

**Critérios de aprovação**

- **[O]** Para PVP 60000: `Comissão estimada` numérica (formato Kz).  
- **[O]** Tabela de faixas visível com linha destacada.  
- **[O]** PVP abaixo do mínimo: sem comissão, texto referencia mínimo ~50500.  
- **[O]** **Não** é critério reprovar ausência de histórico rappel no Perfil (fora MVP).

**Reprovação:** Cálculo incoerente ou crash.

---

### UAT-14 — Smoke test mobile

| Campo | Conteúdo |
|-------|----------|
| **Objetivo** | Arranque e fluxos críticos em telemóvel (app Power Apps ou browser). |
| **Dispositivo** | iOS **ou** Android; rede móvel ou Wi‑Fi |

**Pré-condições:** UAT-01; app instalada ou URL no browser móvel.

**Passos**

1. Abrir app; repetir critérios essenciais UAT-01 (identificação ≤120 s).  
2. `/agentes` — lista visível, scroll funcional.  
3. `/visitar` — seleccionar agente; ecrã utilizável (sem sobreposição que impeça clique).  
4. Barra inferior: alternar **Início / Agentes / Captar / Visitar / Mais**.

**Critérios de aprovação**

- **[O]** Navegação inferior funcional em **≥4** destinos.  
- **[O]** Texto legível sem zoom forçado em ecrã ≥360px largura.  
- **[O]** Sem crash ou reload em loop.  
- **[O]** Registar dispositivo + OS + browser/app Power Apps na evidência.

**Reprovação:** Impossível completar visitar ou agentes por UI partida.

**Bloqueio:** Licença móvel / MDM impede Power Apps.

---

## 3. Folha de execução UAT

Preencher uma linha por cenário.

| Cenário | Executor | Data | Estado | ID evidência (ficheiro/ticket) | ID SP (se aplicável) | Notas / defeito |
|---------|----------|------|--------|-------------------------------|----------------------|-----------------|
| UAT-01 | | | | | | |
| UAT-02 | | | | | | |
| UAT-03 | | | | | | |
| UAT-04 | | | | | | |
| UAT-05 | | | | | | |
| UAT-06 | | | | | | |
| UAT-07 | | | | | | |
| UAT-08 | | | | | | |
| UAT-09 | | | | | | |
| UAT-10 | | | | | | |
| UAT-11 | | | | | | |
| UAT-12 | | | | | | |
| UAT-13 | | | | | | |
| UAT-14 | | | | | | |

**Regra de sign-off UAT (objectiva):**

- **UAT global APROVADO** se: todos os cenários **incluídos no MVP G1** estão **APROVADO** ou **N/A** documentado; **nenhum** REPROVADO em UAT-01, 03, 04, 09, 11, 14; **UAT-04B** resolvido (permissões SP **ou** risco aceite).

---

## 4. Mapeamento roteiro antigo → definitivo

| Antigo # | Novo ID |
|----------|---------|
| 1 Autenticação | UAT-01 |
| 2 Dashboard | UAT-02 |
| 3 Carteira | UAT-03 |
| 4 Filtro field_5 | **UAT-04** (alargado SP) |
| 5 Pesquisa | UAT-05 |
| 6 Captação wizard | UAT-06 |
| 7 Criação agente | UAT-07 |
| 8 Perfil 360 | UAT-08 |
| 9 Visita | UAT-09 |
| 10 Checklist | UAT-10 |
| 11 Conclusão visita | UAT-11 |
| 12 Anexos | UAT-12 |
| 13 Rappel | UAT-13 |
| 14 Mobile | UAT-14 |

---

## 5. Histórico de revisão

| Versão | Alteração |
|--------|-----------|
| 1.0 | Revisão integral: critérios [O], gates G1–G6, UAT-04 SharePoint, alinhamento código `7705ae2`, MVP Perfil, folha execução, sign-off objectivo |