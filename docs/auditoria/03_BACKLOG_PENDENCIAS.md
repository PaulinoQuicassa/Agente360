# 3. Backlog de pendências

| ID | Módulo | Descrição | Estado | Localização | Prioridade | Acção |
|----|--------|-----------|--------|-------------|------------|-------|
| B01 | Operação | Partilha PROD 36 consultores CanView | Bloqueado | Power Platform PROD | P0 | `share-prod-users.ps1` (PS externo ao Cursor) |
| B02 | Operação | UAT 14 casos em PROD | Não validado | `docs/migration/ROTEIRO_TESTES_PROD_*.md` | P0 | Executar com utilizadores reais |
| B03 | Perfil | Documentos reais (SP) | Em aberto | `screens.tsx` Perfil | P1 | Decidir lista/biblioteca + leitura |
| B04 | Perfil | Rappel histórico agente | Em aberto | Tab Rappel perfil | P2 | Lista `EscalasRappel` ou fechar escopo |
| B05 | Perfil | Pagamentos / histórico | Em aberto | Tab Pagamentos | P2 | Fonte dados ou remover tab UAT |
| B06 | Rappel | Simulador ↔ SharePoint | Parcial | `Rappel.tsx` | P2 | Delegação ou manter só cliente |
| B07 | Mais | Comunicações dinâmicas | Parcial | `COMUNICACOES_MAIS` | P2 | Lista SP ou manter estático |
| B08 | Agentes | Filtros vs estados negócio | Parcial | `screens.tsx` | P2 | Alinhar chips com `field_11` |
| B09 | Captar | E2E anexos + limite 10MB | Não validado | `anexosAgente.ts` | P1 | Teste manual UAT |
| B10 | Agente | Edição registo existente | Em aberto | — | P2 | UI + `BD_Agentes_PalhativaService.update` |
| B11 | ALM | `power.config.prod.json` versionado | Bloqueado | git untracked | P1 | Política commit + pipeline push |
| B12 | Qualidade | ESLint 17 erros | Parcial | vários `.tsx` | P2 | Corrigir hooks/refs |
| B13 | Docs | Manual utilizador final | Em aberto | — | P1 | UAT |
| B14 | SP | Confirmar permissões listas PROD | Bloqueado | SharePoint admin | P0 | Validação com owners site |
| B15 | Performance | Volume visitas (~56k citado migration) | Não validado | `visitas.ts` | P1 | Medir delegação/páginação |
| B16 | Autenticação | Handshake lento (correcções commitados) | Não validado | `main` | P1 | Medir no player após publish |

**Contagem backlog (itens B01–B16):** Bloqueado 3 | Em aberto 5 | Parcial 4 | Não validado 4.