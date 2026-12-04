import { test } from "node:test";
import assert from "node:assert/strict";
import { eAdminRede, emailPermitidoComoAdmin } from "../src/adminRede.ts";

test("paulino.quicassa@zap.co.ao é admin da rede", () => {
  assert.equal(emailPermitidoComoAdmin("paulino.quicassa@zap.co.ao"), true);
  assert.equal(emailPermitidoComoAdmin("Paulino.Quicassa@zap.co.ao"), true);
  assert.equal(
    eAdminRede({ nome: "Paulino Quicassa", email: "paulino.quicassa@zap.co.ao" }),
    true,
  );
});

test("outros e-mails não são admin por omissão", () => {
  assert.equal(emailPermitidoComoAdmin("sebastiao.pongo@zap.co.ao"), false);
  assert.equal(eAdminRede({ nome: "Sebastião", email: "sebastiao.pongo@zap.co.ao" }), false);
});
