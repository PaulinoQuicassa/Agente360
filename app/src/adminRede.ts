import type { UtilizadorIdentidade } from "./identidade";

/**
 * Contas com visão de rede completa (maker / admin da solução).
 * Não substituem a autenticação Entra — só alargam a carteira quando a
 * identidade Power Apps já foi obtida.
 */
const EMAILS_ADMIN_REDE = ["paulino.quicassa@zap.co.ao"] as const;

export function eAdminRede(utilizador: UtilizadorIdentidade | null | undefined): boolean {
  const email = utilizador?.email?.trim().toLowerCase() ?? "";
  if (!email) return false;
  return (EMAILS_ADMIN_REDE as readonly string[]).includes(email);
}

export function emailPermitidoComoAdmin(email: string): boolean {
  return (EMAILS_ADMIN_REDE as readonly string[]).includes(email.trim().toLowerCase());
}
