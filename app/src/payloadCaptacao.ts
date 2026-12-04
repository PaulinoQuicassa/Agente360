import type { DadosEscritaAgente } from "./payloadAgente";
import { OUTRA_OPERADORA_NAO } from "./mercadoOperadoras.ts";

/** Payload tipado para a lista SharePoint Agentes_Captados_A360. */
export function camposEscritaCaptacao(dados: DadosEscritaAgente): Record<string, string | number | undefined> {
  /** Coluna Choice OutraOperadora: "Não" | Unitel|… | texto livre (FillIn). */
  const valorChoice =
    dados.outraOperadora === false
      ? OUTRA_OPERADORA_NAO
      : dados.outraOperadora === true
        ? dados.operadora?.trim() || undefined
        : undefined;
  const comConcorrencia = Boolean(valorChoice && valorChoice !== OUTRA_OPERADORA_NAO);

  return {
    Title: String(dados.codigoAgente),
    CodigoAgente: dados.codigoAgente,
    Nome: dados.nome.trim(),
    Provincia: dados.provincia.trim() || undefined,
    Municipio: dados.municipio.trim() || undefined,
    TipoAgente: dados.tipoAgente,
    Consultor: dados.consultor?.trim() || undefined,
    EmailAgente: dados.email?.trim() || undefined,
    Contacto: dados.contacto?.trim() || undefined,
    ContactoAlt: dados.contactoAlt?.trim() || undefined,
    Morada: dados.morada?.trim() || undefined,
    Regiao: dados.regiao?.trim() || undefined,
    Zona: dados.zona?.trim() || undefined,
    Eixo: dados.eixo?.trim() || undefined,
    Latitude: dados.latitude,
    Longitude: dados.longitude,
    OrigemLocalizacao: dados.origemLocalizacao,
    OutraOperadora: valorChoice,
    Operadora: comConcorrencia ? valorChoice : undefined,
    CapitalPrimeiraCompra: dados.capitalPrimeiraCompra,
    ProdutosConcorrente: comConcorrencia ? dados.produtosConcorrente?.trim() || undefined : undefined,
    MotivoInteresseZap: dados.motivoInteresseZap?.trim() || undefined,
    EstadoCaptacao: dados.estado ?? "Ag-S-Investimentos",
    DataCaptacao: dados.dataCaptacao,
    NomesAnexos: dados.anexos?.length ? dados.anexos.join(", ") : undefined,
    OrigemApp: "Agente360",
  };
}
