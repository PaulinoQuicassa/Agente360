# Captação de Agentes — estado e fecho do fluxo

**Data:** 2026-03-02  
**Âmbito:** concluir o fluxo ponta a ponta já existente (não Inbox).

## Estado no inventário / catálogo

| ID | Tema | Antes | Acção nesta entrega |
|----|------|-------|---------------------|
| F13 | Wizard 7 etapas | Concluído | Mantido |
| F14 | Gravação SP + notas | Concluído | Mantido; bloqueio sem consultor |
| F15 | Anexos | Não validado / falha silenciosa | Limite 10 MB; confirmação com pedido vs gravados |
| F16 | E-mail suporte | Parcial | Detecta popup bloqueado |
| E19 | Rascunho | Em aberto (catálogo) | Rascunho em `sessionStorage` (form + etapa; anexos File não persistem) |
| E20 / E21 | Campos estruturados / aprovação | Evolução P2/P3 | **Fora** desta entrega |

## Fluxo ponta a ponta (após fecho)

1. `/captar` — wizard (Dados → … → Resumo)  
2. Grava `BD_Agentes_Palhativa` com `field_5` = consultor  
3. Anexa ficheiros (se houver) e reporta resultado  
4. Tenta abrir Outlook Web para suporte  
5. `/confirm` — sucesso + avisos honestos + atalho ao perfil  

## Fora de âmbito (não implementado agora)

- Pipeline de aprovação (E21)  
- Colunas SP dedicadas para telefone/capital (E20)  
- Anexos pós-captação no perfil (E44)  
