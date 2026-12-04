/**
 * Operadoras do mercado — opções do dropdown SharePoint (OutraOperadora)
 * e da etapa Comercial. Texto livre = FillInChoice no SharePoint.
 */
export const OPERADORAS_MERCADO = ["Unitel", "Movicel", "Africell", "Multichoice"] as const;

export const OUTRA_OPERADORA_NAO = "Não";

/** Opções do Choice na lista (sem texto livre — esse é FillIn). */
export const OUTRA_OPERADORA_CHOICES = [OUTRA_OPERADORA_NAO, ...OPERADORAS_MERCADO] as const;

export type OperadoraMercado = (typeof OPERADORAS_MERCADO)[number];

/** Valor a gravar em OutraOperadora (Choice + FillIn). */
export function valorOutraOperadoraParaGravar(
  trabalhaComOutra: boolean | undefined,
  seleccionada?: string,
  detalheLivre?: string,
): string | undefined {
  if (trabalhaComOutra === false) return OUTRA_OPERADORA_NAO;
  if (trabalhaComOutra !== true) return undefined;
  const sel = seleccionada?.trim() ?? "";
  if (!sel) return undefined;
  if (sel === "Outra") {
    const livre = detalheLivre?.trim();
    return livre || undefined;
  }
  return sel;
}

/** @deprecated use valorOutraOperadoraParaGravar */
export function valorOperadoraParaGravar(
  seleccionada: string,
  detalheOutra?: string,
): string | undefined {
  return valorOutraOperadoraParaGravar(true, seleccionada, detalheOutra);
}
