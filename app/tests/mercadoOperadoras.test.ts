import { test } from "node:test";
import assert from "node:assert/strict";
import {
  OUTRA_OPERADORA_NAO,
  valorOutraOperadoraParaGravar,
} from "../src/mercadoOperadoras.ts";

test("OutraOperadora: Não, catálogo ou texto livre (FillIn)", () => {
  assert.equal(valorOutraOperadoraParaGravar(false), OUTRA_OPERADORA_NAO);
  assert.equal(valorOutraOperadoraParaGravar(true, "Movicel"), "Movicel");
  assert.equal(valorOutraOperadoraParaGravar(true, "Outra", "TV Cabo"), "TV Cabo");
  assert.equal(valorOutraOperadoraParaGravar(true, "Outra", "  "), undefined);
  assert.equal(valorOutraOperadoraParaGravar(undefined, "Unitel"), undefined);
});
