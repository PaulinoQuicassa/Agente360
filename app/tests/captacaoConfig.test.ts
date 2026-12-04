import { test } from "node:test";
import assert from "node:assert/strict";
import { corpoEmailSuporteCaptacao, urlItemAgenteSharePoint } from "../src/captacaoConfig.ts";

test("corpo do e-mail de suporte inclui código, consultor e link do item", () => {
  const corpo = corpoEmailSuporteCaptacao({
    codigoAgente: 4401,
    nome: "Joana Kizua",
    provincia: "Luanda",
    municipio: "Cazenga",
    tipoAgente: "Agente Produto com rappel",
    consultor: "Sebastião Pongo",
    idSharePoint: 99,
    quantidadeAnexos: 2,
  });
  assert.match(corpo, /4401/);
  assert.match(corpo, /Joana Kizua/);
  assert.match(corpo, /Sebastião Pongo/);
  assert.match(corpo, /2 ficheiro/);
  assert.match(corpo, /Agentes_Captados_A360/);
  assert.ok(corpo.includes(urlItemAgenteSharePoint(99)));
  assert.match(urlItemAgenteSharePoint(99), /Lists\/Agentes_Captados_A360\/DispForm\.aspx\?ID=99/);
});

