/** Destinatário do pedido de criação/validação do agente captado. */
function emailSuportePorDefeito(): string {
  try {
    const valor = (import.meta as ImportMeta & { env?: { VITE_EMAIL_SUPORTE_COMERCIAL?: string } }).env
      ?.VITE_EMAIL_SUPORTE_COMERCIAL;
    return valor?.trim() || "suportecomercial@zap.co.ao";
  } catch {
    return "suportecomercial@zap.co.ao";
  }
}

export const EMAIL_SUPORTE_COMERCIAL = emailSuportePorDefeito();

export function urlItemAgenteSharePoint(id: number): string {
  return `https://zapcoao.sharepoint.com/sites/AgentesAO/Lists/Agentes_Captados_A360/DispForm.aspx?ID=${id}`;
}

export interface ResumoEmailCaptacao {
  codigoAgente: number;
  nome: string;
  provincia: string;
  municipio: string;
  tipoAgente: string;
  email?: string;
  consultor?: string;
  idSharePoint: number;
  quantidadeAnexos: number;
}

export function corpoEmailSuporteCaptacao(resumo: ResumoEmailCaptacao): string {
  return [
    "Olá, Suporte Comercial,",
    "",
    "Foi registada uma nova captação de agente na app Agente 360. Solicitamos a criação/validação do agente na rede.",
    "",
    `Código (Title): ${resumo.codigoAgente}`,
    `Nome: ${resumo.nome}`,
    `Província: ${resumo.provincia}`,
    `Município: ${resumo.municipio}`,
    `Tipo de agente: ${resumo.tipoAgente}`,
    resumo.email ? `Email do agente: ${resumo.email}` : "",
    resumo.consultor ? `Consultor (captador): ${resumo.consultor}` : "",
    `Registo SharePoint (ID ${resumo.idSharePoint}): ${urlItemAgenteSharePoint(resumo.idSharePoint)}`,
    resumo.quantidadeAnexos > 0
      ? `Documentos: ${resumo.quantidadeAnexos} ficheiro(s) anexado(s) ao item na lista Agentes_Captados_A360.`
      : "Documentos: nenhum anexo.",
    "",
    "Com os melhores cumprimentos,",
    "Agente 360",
  ]
    .filter(Boolean)
    .join("\r\n");
}

/** Abre o Outlook (Web) com e-mail pré-preenchido. Devolve false se o popup foi bloqueado. */
export function abrirEmailSuporteCaptacao(resumo: ResumoEmailCaptacao): boolean {
  const deeplink = new URL("https://outlook.office.com/mail/deeplink/compose");
  deeplink.searchParams.set("to", EMAIL_SUPORTE_COMERCIAL);
  deeplink.searchParams.set("subject", `Captação Agente 360 — ${resumo.codigoAgente} — ${resumo.nome}`);
  deeplink.searchParams.set("body", corpoEmailSuporteCaptacao(resumo));

  const janela = window.open(deeplink.toString(), "_blank", "noopener,noreferrer");
  return janela != null;
}
