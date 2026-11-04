import { test } from "node:test";
import assert from "node:assert/strict";
import { contactoPrincipalAgente, pareceTelefone } from "../src/contactoAgente.ts";

test("não usa o e-mail do consultor como contacto do agente", () => {
  assert.equal(
    contactoPrincipalAgente({ email: "sebastiao.pongo@zap.co.ao" }),
    "",
  );
  assert.equal(
    contactoPrincipalAgente({
      email: "paulino.quicassa@zap.co.ao",
      contacto: undefined,
      contactoAlt: undefined,
    }),
    "",
  );
});

test("usa o telefone do agente quando existe", () => {
  assert.equal(
    contactoPrincipalAgente({
      contacto: "923 111 222",
      email: "sebastiao.pongo@zap.co.ao",
    }),
    "923 111 222",
  );
  assert.equal(
    contactoPrincipalAgente({
      contactoAlt: "924000111",
      email: "consultor@zap.co.ao",
    }),
    "924000111",
  );
});

test("ignora valores que não são telefone", () => {
  assert.equal(pareceTelefone("sebastiao.pongo@zap.co.ao"), false);
  assert.equal(pareceTelefone("Tel"), false);
  assert.equal(pareceTelefone("923 456 789"), true);
});
