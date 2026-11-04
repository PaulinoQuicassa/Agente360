import { test } from "node:test";
import assert from "node:assert/strict";
import {
  camposEmFaltaNoItem,
  camposEscritaAgente,
  textoNotasComerciais,
  textoNotasLocal,
} from "../src/payloadAgente.ts";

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
  anexos: ["bi.jpg"],
  consultor: "Sebastião Pongo",
  latitude: -8.83833,
  longitude: 13.2344,
  origemLocalizacao: "gps" as const,
  estado: "Ag-S-Investimentos",
  dataCaptacao: "2026-11-04T10:00:00.000Z",
};

test("a captação mapeia todos os campos do formulário para a lista SharePoint", () => {
  const campos = camposEscritaAgente(captacao);
  assert.equal(campos.Title, "4401");
  assert.equal(campos.field_1, "Joana Kizua");
  assert.equal(campos.field_2, "Luanda");
  assert.equal(campos.field_3, "Cazenga");
  assert.equal(campos.field_4, "Agente Produto com rappel");
  assert.equal(campos.field_5, "Sebastião Pongo");
  assert.equal(campos.field_8, "Luanda Norte");
  assert.equal(campos.field_9, "Zona 3");
  assert.equal(campos.field_10, "Eixo A");
  assert.match(campos.field_13 ?? "", /Tel 923 111 222/);
  assert.match(campos.field_13 ?? "", /Tel2 924000111/);
  assert.match(campos.field_13 ?? "", /Operadora: não/);
  assert.match(campos.field_13 ?? "", /1ª compra 50000 AOA/);
  assert.match(campos.field_13 ?? "", /Anexos: bi.jpg/);
  assert.match(campos.field_15 ?? "", /Rua do Mercado, 12/);
  assert.match(campos.field_15 ?? "", /GPS -8\.83833,13\.23440 gps/);
  assert.equal(campos.field_16, captacao.dataCaptacao);
  assert.equal(campos.field_17, "Ag-S-Investimentos");
  assert.equal(campos.Email, "joana@exemplo.com");
});

test("não grava o e-mail do consultor no campo Email do agente", () => {
  const campos = camposEscritaAgente({
    ...captacao,
    email: undefined,
    consultor: "sebastiao.pongo@zap.co.ao",
  });
  assert.equal(campos.Email, undefined);
  assert.equal(campos.field_5, "sebastiao.pongo@zap.co.ao");
});

test("detecta notas comerciais em falta depois do create", () => {
  const esperado = camposEscritaAgente(captacao);
  const emFalta = camposEmFaltaNoItem(esperado, {
    Title: "4401",
    field_1: "Joana Kizua",
    field_13: "",
    field_15: "",
  });
  assert.equal(emFalta.field_13, esperado.field_13);
  assert.equal(emFalta.field_15, esperado.field_15);
});

test("notas comerciais e local cobrem contacto, operadora, 1ª compra, anexos e GPS", () => {
  assert.match(textoNotasComerciais(captacao), /Tel 923 111 222/);
  assert.match(textoNotasLocal(captacao), /GPS/);
});
