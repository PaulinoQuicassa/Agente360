const CHAVE = "agente360.captacao.rascunho.v1";

/** Fallback quando `sessionStorage` não existe (testes Node). */
const memoria = new Map<string, string>();

function lerStorage(chave: string): string | null {
  try {
    if (typeof sessionStorage !== "undefined") return sessionStorage.getItem(chave);
  } catch {
    /* privado / bloqueado */
  }
  return memoria.get(chave) ?? null;
}

function escreverStorage(chave: string, valor: string): void {
  try {
    if (typeof sessionStorage !== "undefined") {
      sessionStorage.setItem(chave, valor);
      return;
    }
  } catch {
    /* continuar para memória */
  }
  memoria.set(chave, valor);
}

function removerStorage(chave: string): void {
  try {
    if (typeof sessionStorage !== "undefined") sessionStorage.removeItem(chave);
  } catch {
    /* ignorar */
  }
  memoria.delete(chave);
}

export type RascunhoCaptacao<T extends object = Record<string, unknown>> = {
  form: T;
  etapa: number;
  actualizadoEm: string;
};

export function guardarRascunhoCaptacao<T extends object>(form: T, etapa: number): void {
  const payload: RascunhoCaptacao<T> = {
    form,
    etapa,
    actualizadoEm: new Date().toISOString(),
  };
  escreverStorage(CHAVE, JSON.stringify(payload));
}

export function lerRascunhoCaptacao<T extends object>(): RascunhoCaptacao<T> | null {
  try {
    const raw = lerStorage(CHAVE);
    if (!raw) return null;
    const dados = JSON.parse(raw) as RascunhoCaptacao<T>;
    if (!dados?.form || typeof dados.etapa !== "number") return null;
    return dados;
  } catch {
    return null;
  }
}

export function limparRascunhoCaptacao(): void {
  removerStorage(CHAVE);
}

/** Limite prático para anexos SharePoint via conector (bytes). */
export const LIMITE_ANEXO_BYTES = 10 * 1024 * 1024;

export function mensagemTamanhoAnexo(ficheiro: File, limite = LIMITE_ANEXO_BYTES): string | null {
  if (ficheiro.size <= limite) return null;
  const mb = (limite / (1024 * 1024)).toFixed(0);
  return `«${ficheiro.name}» excede ${mb} MB. Escolha um ficheiro mais pequeno.`;
}
