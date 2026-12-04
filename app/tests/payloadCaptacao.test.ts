import { test } from "node:test";
import assert from "node:assert/strict";
import { camposEscritaCaptacao } from "../src/payloadCaptacao.ts";

const captacao = {
  codigoAgente: 4401,
  nome: "Joana Kizua",
  provincia: "Luanda",
  municipio: "Cazenga",
  tipoAgente: "Agente Produto com rappel",
  email: "joana@exemplo.com",
  contacto: "923 111 222",
  contactoAlt: "924000111",
  morada: "Rua do Mercado, 12",
  regiao: "Luanda Norte",
  zona: "Zona 3",
  eixo: "Eixo A",
  outraOperadora: false,
  capitalPrimeiraCompra: 50000,
  motivoInteresseZap: "Melhor cobertura",
  anexos: ["bi.jpg"],
  consultor: "Sebastião Pongo",
  latitude: -8.83833,
  longitude: 13.2344,
  origemLocalizacao: "gps" as const,
  estado: "Ag-S-Investimentos",
  dataCaptacao: "2026-11-04T10:00:00.000Z",
};

test("captação grava metadados na lista Agentes_Captados_A360 (não field_N da Palhativa)", () => {
  const campos = camposEscritaCaptacao(captacao);
  assert.equal(campos.Title, "4401");
  assert.equal(campos.CodigoAgente, 4401);
  assert.equal(campos.Nome, "Joana Kizua");
  assert.equal(campos.Provincia, "Luanda");
  assert.equal(campos.Municipio, "Cazenga");
  assert.equal(campos.TipoAgente, "Agente Produto com rappel");
  assert.equal(campos.Consultor, "Sebastião Pongo");
  assert.equal(campos.EmailAgente, "joana@exemplo.com");
  assert.equal(campos.Contacto, "923 111 222");
  assert.equal(campos.ContactoAlt, "924000111");
  assert.equal(campos.Morada, "Rua do Mercado, 12");
  assert.equal(campos.Regiao, "Luanda Norte");
  assert.equal(campos.Zona, "Zona 3");
  assert.equal(campos.Eixo, "Eixo A");
  assert.equal(campos.Latitude, -8.83833);
  assert.equal(campos.Longitude, 13.2344);
  assert.equal(campos.OrigemLocalizacao, "gps");
  assert.equal(campos.OutraOperadora, "Não");
  assert.equal(campos.Operadora, undefined);
  assert.equal(campos.ProdutosConcorrente, undefined);
  assert.equal(campos.MotivoInteresseZap, "Melhor cobertura");
  assert.equal(campos.CapitalPrimeiraCompra, 50000);
  assert.equal(campos.EstadoCaptacao, "Ag-S-Investimentos");
  assert.equal(campos.DataCaptacao, captacao.dataCaptacao);
  assert.equal(campos.NomesAnexos, "bi.jpg");
  assert.equal(campos.OrigemApp, "Agente360");
  assert.equal((campos as Record<string, unknown>).field_1, undefined);
});

test("outra operadora Choice grava nome da operadora (ou texto livre)", () => {
  const campos = camposEscritaCaptacao({
    ...captacao,
    outraOperadora: true,
    operadora: "Unitel",
    produtosConcorrente: "Fibra + TV",
  });
  assert.equal(campos.OutraOperadora, "Unitel");
  assert.equal(campos.Operadora, "Unitel");
  assert.equal(campos.ProdutosConcorrente, "Fibra + TV");

  const livre = camposEscritaCaptacao({
    ...captacao,
    outraOperadora: true,
    operadora: "TV Cabo Plus",
  });
  assert.equal(livre.OutraOperadora, "TV Cabo Plus");
});
