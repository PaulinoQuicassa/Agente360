import { test } from "node:test";
import assert from "node:assert/strict";
import {
  LIMITE_ANEXO_BYTES,
  guardarRascunhoCaptacao,
  limparRascunhoCaptacao,
  lerRascunhoCaptacao,
  mensagemTamanhoAnexo,
} from "../src/captacaoRascunho.ts";

test("mensagemTamanhoAnexo rejeita ficheiros acima do limite", () => {
  const grande = { name: "bi.pdf", size: LIMITE_ANEXO_BYTES + 1 } as File;
  const ok = { name: "bi.pdf", size: LIMITE_ANEXO_BYTES } as File;
  assert.match(mensagemTamanhoAnexo(grande) ?? "", /excede/);
  assert.equal(mensagemTamanhoAnexo(ok), null);
});

test("rascunho de captação grava e limpa no sessionStorage", () => {
  limparRascunhoCaptacao();
  assert.equal(lerRascunhoCaptacao(), null);
  guardarRascunhoCaptacao({ nome: "Agente Teste", provincia: "Luanda" }, 2);
  const lido = lerRascunhoCaptacao<{ nome: string; provincia: string }>();
  assert.equal(lido?.form.nome, "Agente Teste");
  assert.equal(lido?.etapa, 2);
  limparRascunhoCaptacao();
  assert.equal(lerRascunhoCaptacao(), null);
});
