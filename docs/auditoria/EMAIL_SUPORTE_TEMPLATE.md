# Template do e-mail de suporte (captação)

Aplicado nos fluxos DEV e PROD (assunto + corpo HTML + anexos no e-mail). Ambos activos (`Started`).

## 1. Assunto dinâmico

```
Agente 360 | Nova captação de agente – @{coalesce(string(triggerOutputs()?['body/CodigoAgente']), triggerOutputs()?['body/Title'], 'Não informado')} | @{coalesce(triggerOutputs()?['body/Provincia'], 'Não informado')}
```

## 2. Expressões por tipo de campo

| Campo | Tipo SharePoint | Expressão |
|--------|------------------|-----------|
| Código | Number / Text (`CodigoAgente`, `Title`) | `coalesce(string(triggerOutputs()?['body/CodigoAgente']), triggerOutputs()?['body/Title'], 'Não informado')` |
| Outra operadora | **Choice** | `coalesce(triggerOutputs()?['body/OutraOperadora/Value'], triggerOutputs()?['body/OutraOperadora'], 'Não informado')` |
| Textos / Note | Text, Note | `coalesce(triggerOutputs()?['body/Campo'], 'Não informado')` |
| Capital 1.ª compra | Number | `coalesce(string(triggerOutputs()?['body/CapitalPrimeiraCompra']), 'Não informado')` |

O único Choice relevante para o e-mail é `OutraOperadora` (nome interno confirmado na lista). Sem `/Value`, o Outlook mostra o objecto OData completo.

## 3. Link do SharePoint

```
@{concat('https://zapcoao.sharepoint.com/sites/AgentesAO/Lists/Agentes_Captados_A360/DispForm.aspx?ID=', string(triggerOutputs()?['body/ID']))}
```

Texto do link no HTML: **Consultar registo do agente**

## 4. Corpo HTML (estrutura)

1. Saudação e pedido de criação/validação  
2. Tabela — Identificação (Código, Nome, Tipo, Consultor)  
3. Tabela — Localização e contactos  
4. Tabela — Informação comercial (inclui Outra operadora via `.Value`)  
5. Link DispForm  
6. Assinatura Agente 360  

Estilos: Arial, `border-collapse:collapse`, largura 100%, bordas `#d0d0d0`, linhas alternadas `#f5f5f5` / `#ffffff`, padding 8px. Sem JS nem imagens externas.

## 5. Alterações no fluxo

- **Não** foi necessário Get item adicional: o trigger `When an item is created` já devolve os campos usados.  
- **Mantido:** Delay 2 min, `AnexosEmail`, Get attachments, Apply to each, Attachments = `@variables('AnexosEmail')`.  
- **Actualizado:** `emailMessage/Subject` e `emailMessage/Body` na acção Send an email (V2).

## 6. Como rever no designer

1. Abrir o fluxo → Send an email (V2) → Parameters ou Peek code.  
2. Confirmar Subject e Body com as expressões acima.  
3. Em New designer, **Toggle code view** no Body para ver o HTML completo.
