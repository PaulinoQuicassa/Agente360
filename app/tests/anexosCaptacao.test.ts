import { test } from "node:test";
import assert from "node:assert/strict";
import {
  nomeAnexoUnico,
  nomeComExtensao,
  prepararFicheirosAnexo,
  sanitizarNomeAnexo,
} from "../src/anexosNomes.ts";
import { LIMITE_ANEXO_BYTES, mensagemTamanhoAnexo } from "../src/captacaoRascunho.ts";
import { camposEscritaCaptacao } from "../src/payloadCaptacao.ts";

function ficheiroFake(nome: string, tamanho: number, type = "application/octet-stream"): File {
  const bytes = new Uint8Array(Math.min(tamanho, 16));
  const f = new File([bytes], nome, { type });
  Object.defineProperty(f, "size", { value: tamanho });
  return f;
}

test("sanitizarNomeAnexo remove caracteres inválidos no SharePoint", () => {
  assert.equal(sanitizarNomeAnexo("bi:frente/verso?.jpg"), "bi_frente_verso_.jpg");
  assert.equal(sanitizarNomeAnexo('a\\b|"c"<d>.pdf'), "a_b__c__d_.pdf");
  assert.equal(sanitizarNomeAnexo(""), "documento");
  assert.equal(sanitizarNomeAnexo("ok.png"), "ok.png");
});

test("nomeComExtensao completa fotos da câmara sem extensão", () => {
  assert.equal(nomeComExtensao({ name: "image", type: "image/jpeg" }), "image.jpg");
  assert.equal(nomeComExtensao({ name: "foto_captura", type: "image/png" }), "foto_captura.png");
  assert.equal(nomeComExtensao({ name: "scan", type: "application/pdf" }), "scan.pdf");
  assert.equal(nomeComExtensao({ name: "ja.jpg", type: "image/jpeg" }), "ja.jpg");
});

test("várias fotos da câmara com o mesmo nome ficam únicas", () => {
  const usados = new Set<string>();
  assert.equal(nomeAnexoUnico("image.jpg", usados), "image.jpg");
  assert.equal(nomeAnexoUnico("image.jpg", usados), "image_2.jpg");
  assert.equal(nomeAnexoUnico("image.jpg", usados), "image_3.jpg");
});

test("prepararFicheirosAnexo trata lote misto (pdf + câmaras)", () => {
  const lote = prepararFicheirosAnexo([
    ficheiroFake("BI frente.pdf", 100, "application/pdf"),
    ficheiroFake("image.jpg", 200, "image/jpeg"),
    ficheiroFake("image.jpg", 300, "image/jpeg"),
    ficheiroFake("image", 400, "image/jpeg"),
  ]);
  const nomes = lote.map((f) => f.name);
  assert.equal(nomes[0], "BI frente.pdf");
  assert.equal(nomes[1], "image.jpg");
  assert.equal(nomes[2], "image_2.jpg");
  assert.ok(nomes[3] === "image_3.jpg" || nomes[3].endsWith(".jpg"));
  assert.equal(new Set(nomes.map((n) => n.toLowerCase())).size, nomes.length);
});

test("mensagemTamanhoAnexo rejeita ficheiros acima de 10 MB", () => {
  const ok = ficheiroFake("bi.jpg", 1024);
  assert.equal(mensagemTamanhoAnexo(ok), null);

  const grande = ficheiroFake("pesado.pdf", LIMITE_ANEXO_BYTES + 1);
  const msg = mensagemTamanhoAnexo(grande);
  assert.ok(msg);
  assert.match(msg!, /pesado\.pdf/);
  assert.match(msg!, /10/);
});

test("payload de captação inclui NomesAnexos de vários formatos", () => {
  const nomes = prepararFicheirosAnexo([
    ficheiroFake("bi.jpg", 10, "image/jpeg"),
    ficheiroFake("comprovativo:banco.pdf", 10, "application/pdf"),
    ficheiroFake("image.jpg", 10, "image/jpeg"),
  ]).map((f) => f.name);
  const campos = camposEscritaCaptacao({
    codigoAgente: 900401,
    nome: "Teste Anexos",
    provincia: "Luanda",
    municipio: "Cazenga",
    tipoAgente: "Agente Produto com rappel",
    outraOperadora: false,
    anexos: nomes,
    dataCaptacao: "2026-12-02T12:00:00.000Z",
  });
  assert.match(campos.NomesAnexos ?? "", /bi\.jpg/);
  assert.match(campos.NomesAnexos ?? "", /comprovativo_banco\.pdf/);
  assert.match(campos.NomesAnexos ?? "", /image(_2)?\.jpg/);
});
