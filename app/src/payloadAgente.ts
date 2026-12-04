/** Texto comercial e de local da captação → colunas field_13 / field_15 (máx. 255). */
export const LIMITE_CAMPO_TEXTO = 255;

export interface DadosNotasComerciais {
  contacto?: string;
  contactoAlt?: string;
  outraOperadora?: boolean;
  operadora?: string;
  capitalPrimeiraCompra?: number;
  produtosConcorrente?: string;
  motivoInteresseZap?: string;
  anexos?: string[];
}

export interface DadosNotasLocal {
  morada?: string;
  latitude?: number;
  longitude?: number;
  origemLocalizacao?: "gps" | "pesquisa" | "mapa";
}

export interface DadosEscritaAgente extends DadosNotasComerciais, DadosNotasLocal {
  codigoAgente: number;
  nome: string;
  provincia: string;
  municipio: string;
  tipoAgente: string;
  email?: string;
  zona?: string;
  eixo?: string;
  regiao?: string;
  consultor?: string;
  estado?: string;
  dataCaptacao?: string;
}

function cortarCampo(texto: string, max = LIMITE_CAMPO_TEXTO): string {
  const t = texto.trim();
  return t.length <= max ? t : `${t.slice(0, max - 1)}…`;
}

export function textoNotasComerciais(dados: DadosNotasComerciais): string {
  const partes: string[] = [];
  if (dados.contacto?.trim()) partes.push(`Tel ${dados.contacto.trim()}`);
  if (dados.contactoAlt?.trim()) partes.push(`Tel2 ${dados.contactoAlt.trim()}`);
  if (dados.outraOperadora) partes.push(`Operadora: ${dados.operadora?.trim() || "sim"}`);
  else if (dados.outraOperadora === false) partes.push("Operadora: não");
  if (dados.capitalPrimeiraCompra != null && Number.isFinite(dados.capitalPrimeiraCompra)) {
    partes.push(`1ª compra ${dados.capitalPrimeiraCompra} AOA`);
  }
  if (dados.anexos?.length) partes.push(`Anexos: ${dados.anexos.join(", ")}`);
  return partes.join(" · ");
}

export function textoNotasLocal(dados: DadosNotasLocal): string {
  const partes: string[] = [];
  if (dados.morada?.trim()) partes.push(dados.morada.trim());
  if (dados.latitude != null && dados.longitude != null) {
    const origem = dados.origemLocalizacao ? ` ${dados.origemLocalizacao}` : "";
    partes.push(`GPS ${dados.latitude.toFixed(5)},${dados.longitude.toFixed(5)}${origem}`);
  }
  return partes.join(" · ");
}

export function validarCamposNotasAgente(dados: DadosNotasComerciais & DadosNotasLocal): string | null {
  if (textoNotasComerciais(dados).length > LIMITE_CAMPO_TEXTO) {
    return "Resumo comercial demasiado longo (telefones, operadora ou lista de anexos). Reduza o texto ou remova anexos da lista.";
  }
  if (textoNotasLocal(dados).length > LIMITE_CAMPO_TEXTO) {
    return "Morada ou localização demasiado longa para a lista. Encurte a morada.";
  }
  return null;
}

/** Colunas da BD_Agentes_Palhativa preenchidas na captação. */
export function camposEscritaAgente(dados: DadosEscritaAgente): Record<string, string | undefined> {
  const comercial = textoNotasComerciais(dados);
  const local = textoNotasLocal(dados);
  return {
    Title: String(dados.codigoAgente),
    field_1: dados.nome.trim(),
    field_2: dados.provincia.trim() || undefined,
    field_3: dados.municipio.trim() || undefined,
    field_4: dados.tipoAgente,
    field_5: dados.consultor?.trim() || undefined,
    field_8: dados.regiao?.trim() || undefined,
    field_9: dados.zona?.trim() || undefined,
    field_10: dados.eixo?.trim() || undefined,
    field_13: comercial ? cortarCampo(comercial) : undefined,
    field_15: local ? cortarCampo(local) : undefined,
    field_16: dados.dataCaptacao,
    field_17: dados.estado,
    Email: dados.email?.trim() || undefined,
  };
}

/** Campos que a captação gravou mas o item lido não tem. */
export function camposEmFaltaNoItem(
  esperado: Record<string, string | undefined>,
  lido: Record<string, unknown> | null | undefined,
): Record<string, string> {
  const emFalta: Record<string, string> = {};
  if (!lido) {
    for (const [chave, valor] of Object.entries(esperado)) {
      if (valor) emFalta[chave] = valor;
    }
    return emFalta;
  }
  for (const [chave, valor] of Object.entries(esperado)) {
    if (!valor) continue;
    const actual = lido[chave];
    if (actual == null || String(actual).trim() === "") emFalta[chave] = valor;
  }
  return emFalta;
}
