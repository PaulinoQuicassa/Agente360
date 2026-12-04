# Power Automate — e-mail automático ao suporte (captação)

## Objectivo

Quando um item é criado em **Agentes_Captados_A360**, a equipa de suporte comercial recebe um e-mail com:

- dados da captação;
- ficheiros anexados ao item (BI, PDFs, fotos da câmara, etc.).

A app **não** depende do Outlook do consultor para este envio. Na confirmação fica só o botão de emergência «Reabrir e-mail manual».

## Destinatário

`suportecomercial@zap.co.ao`  
(ou o valor configurado em `VITE_EMAIL_SUPORTE_COMERCIAL` na app — manter alinhado no fluxo)

## Fluxo DEV

Ambiente: **DEV: Paulino Quicassa** (`85de9078-2a11-e636-a7d4-4cfe77ad3656`)  
Nome: **A360 - Email suporte captacao**

### Estado

App: confirmação já aponta para Power Automate; botão manual só de emergência. Publicado em DEV + PROD.

Fluxo DEV: **criado, guardado e activo** (com anexos no e-mail).
- Flow ID: `90f3b3b9-4f7f-4b1f-97ec-b8a1b2696c91`
- URL: https://make.powerautomate.com/environments/85de9078-2a11-e636-a7d4-4cfe77ad3656/flows/90f3b3b9-4f7f-4b1f-97ec-b8a1b2696c91
- Estrutura: Trigger → Delay 2 min → Initialize `AnexosEmail` → Get attachments → Apply to each (content + append) → Send email (V2) com Attachments
- **Teste real 2026-12-04:** item `ID=10` / código `900401` — run Succeeded com anexos + template HTML; assunto `Agente 360 | Nova captação…`; Outra operadora = `Unitel` (sem OData)
- Espelhado em **PROD** (anexos + HTML), activo

### Estrutura em DEV (activa)

1. **SharePoint — When an item is created**
   - Site: `Agentes AO` (`https://zapcoao.sharepoint.com/sites/AgentesAO`)
   - List: `Agentes_Captados_A360`
2. **Delay** — Count `2`, Unit `Minute`
3. **Initialize variable** `AnexosEmail` — Type `Array`, Value `[]`
4. **Get attachments** — mesmo Site/List; **Id** = `ID` do trigger
5. **Apply to each** sobre `Body` de Get attachments
   - **Get attachment content** — Id do item + File Identifier (`Id` do anexo actual)
   - **Append to array variable** `AnexosEmail` com:
     ```json
     {
       "Name": "@items('Apply_to_each')?['DisplayName']",
       "ContentBytes": "@body('Get_attachment_content')"
     }
     ```
6. **Office 365 Outlook — Send an email (V2)**
   - To: `suportecomercial.agentes@zap.co.ao` (e/ou `paulino.quicassa@zap.co.ao` em DEV)
   - Subject / Body HTML profissionais: ver `docs/auditoria/EMAIL_SUPORTE_TEMPLATE.md`
   - Subject: `Agente 360 | Nova captação de agente – [Código] | [Província]` (dinâmico)
   - Body: 3 tabelas HTML (identificação, localização/contactos, comercial) + link **Consultar registo do agente**
   - Choice `OutraOperadora`: usar `triggerOutputs()?['body/OutraOperadora/Value']` (nunca o objecto OData)
   - **Attachments** (array inteiro): `@variables('AnexosEmail')`

## Fluxo PROD

Ambiente: **Soluções ZAP | Geral Prod** (`5da9807d-8220-e193-bfc0-9ba3bc73bd46`)  
Flow ID: `4a4fef75-3763-7381-1422-2776a49e4634`  
URL: https://make.powerautomate.com/environments/5da9807d-8220-e193-bfc0-9ba3bc73bd46/flows/4a4fef75-3763-7381-1422-2776a49e4634

**Estado (2026-12-04):** espelhado a partir do DEV — Delay → `AnexosEmail` → Get attachments → Apply to each → Send email (V2) com Attachments + template HTML.  
To em PROD: `suportecomercial@zap.co.ao`. Estado: **Started**.

## Teste

1. Captar um agente na app com 2+ anexos (PDF + foto).
2. Esperar ~2 minutos.
3. Confirmar caixa de suporte: assunto, corpo e **ficheiros anexados** ao e-mail.
4. Item na lista: https://zapcoao.sharepoint.com/sites/AgentesAO/Lists/Agentes_Captados_A360/AllItems.aspx

## Notas

- Se o e-mail chegar sem anexos, aumentar o Delay ou mudar o trigger para **When an item is created or modified** com filtro em `NomesAnexos` preenchido.
- Permissões: a conta do fluxo precisa de ler a lista + anexos e enviar e-mail.
- A app mantém «Reabrir e-mail manual» na confirmação só como recurso de emergência.
