export function iniciais(nome: string): string {
  return nome
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0]?.toUpperCase())
    .join("");
}

export function formatarData(data: string): string {
  return data ? new Date(data).toLocaleDateString("pt-PT", { day: "2-digit", month: "short", year: "numeric" }) : "—";
}

/** Equivalente ao formato "[$-pt-PT]# ##0,00" usado na app canvas. */
export function formatarMoeda(valor: number): string {
  return `${valor.toLocaleString("pt-PT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} AOA`;
}

export function formatarNumero(valor: number): string {
  return valor.toLocaleString("pt-PT");
}
