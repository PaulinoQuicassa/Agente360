/** Número de telefone do agente — nunca e-mail (o campo Email da BD é muitas vezes o do consultor). */
export function pareceTelefone(valor?: string): boolean {
  if (!valor?.trim()) return false;
  if (valor.includes("@")) return false;
  return valor.replace(/\D/g, "").length >= 6;
}

export function contactoPrincipalAgente(agente: {
  contacto?: string;
  contactoAlt?: string;
  email?: string;
}): string {
  return [agente.contacto, agente.contactoAlt].find((v) => pareceTelefone(v))?.trim() ?? "";
}
