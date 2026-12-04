# 5. Qualidade técnica

## Stack

- React 19.2, Vite 7.3, TypeScript 5.9, React Router 7, Vitest 3.2.
- Power Apps SDK (`@pa-client/*`), SharePoint generated services em `app/src/generated/`.

## Arquitectura

| Aspeto | Avaliação |
|--------|-----------|
| Separação UI / dados | Boa: `sharepoint.ts`, `visitas.ts`, `payloadAgente.ts` |
| Tamanho ficheiros | **Atenção:** `sharepoint.ts` ~1011 linhas, `screens.tsx` ~833 |
| Rotas lazy | Sim (`App.tsx`) |
| Estado | Context + hooks locais; sem Redux |
| Tipagem | Maioria tipada; `update(… as never)` em visitas |
| Duplicação | Protótipo `design/` vs `app/` (esperado, risco divergência) |

## ESLint (execução 2026-11-17)

```
24 problems (17 errors, 7 warnings)
```

Temas: `react-hooks/set-state-in-effect`, `react-refresh/only-export-components`, acesso `ref` durante render, `exhaustive-deps`, unused em `sharepoint.ts`.

## Dependências

- Lockfile presente; `npm audit` **não reexecutado nesta auditoria** — recomendado antes produção.

## Manutenção

- Gerados SharePoint: regenerar com cuidado após alteração colunas SP.
- Colunas `field_N` — **frágil** se renomear no site.

## Melhorias não bloqueantes (P3)

- Partir `screens.tsx` por ecrã.
- Extrair hooks de carteira/visitas.
- Reduzir `any`/casts em updates SP.