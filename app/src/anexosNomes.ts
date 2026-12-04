/** Extensões / MIME aceites na captação (documentos + fotos, incl. câmara). */
export const ACEITAR_ANEXOS_DOCUMENTO =
  "image/*,image/heic,image/heif,application/pdf,.pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg,.webp,.heic,.heif,.txt";

export const ACEITAR_ANEXOS_CAMERA = "image/*,image/heic,image/heif";

/** Nome seguro para AttachmentFiles do SharePoint. */
export function sanitizarNomeAnexo(nome: string): string {
  return nome.replace(/[\\/:*?"<>|]/g, "_").trim() || "documento";
}

/** Garante extensão a partir do MIME (fotos da câmara chegam muitas vezes sem nome útil). */
export function nomeComExtensao(ficheiro: { name: string; type: string }): string {
  const bruto = (ficheiro.name || "").trim() || "foto_captura";
  if (/\.[a-z0-9]{1,8}$/i.test(bruto)) return bruto;
  const mime = (ficheiro.type || "").toLowerCase();
  if (mime === "image/jpeg" || mime === "image/jpg") return `${bruto}.jpg`;
  if (mime === "image/png") return `${bruto}.png`;
  if (mime === "image/webp") return `${bruto}.webp`;
  if (mime === "image/heic" || mime === "image/heif") return `${bruto}.heic`;
  if (mime === "image/gif") return `${bruto}.gif`;
  if (mime === "application/pdf") return `${bruto}.pdf`;
  if (mime.includes("wordprocessingml") || mime === "application/msword") return `${bruto}.docx`;
  if (mime.includes("spreadsheetml") || mime === "application/vnd.ms-excel") return `${bruto}.xlsx`;
  if (mime.startsWith("image/")) return `${bruto}.jpg`;
  return bruto;
}

/**
 * Evita colisão de nomes no SharePoint (várias fotos da câmara = image.jpg).
 * `usados` guarda nomes já reservados em minúsculas.
 */
export function nomeAnexoUnico(nomeOriginal: string, usados: Set<string>): string {
  let base = sanitizarNomeAnexo(nomeOriginal);
  const chave = base.toLowerCase();
  if (!usados.has(chave)) {
    usados.add(chave);
    return base;
  }
  const ponto = base.lastIndexOf(".");
  const stem = ponto > 0 ? base.slice(0, ponto) : base;
  const ext = ponto > 0 ? base.slice(ponto) : "";
  let i = 2;
  let candidato = `${stem}_${i}${ext}`;
  while (usados.has(candidato.toLowerCase())) {
    i += 1;
    candidato = `${stem}_${i}${ext}`;
  }
  usados.add(candidato.toLowerCase());
  return candidato;
}

/** Prepara ficheiro para lista + AttachmentFiles (extensão + nome único). */
export function prepararFicheiroAnexo(ficheiro: File, usados: Set<string>): File {
  const comExt = nomeComExtensao(ficheiro);
  const unico = nomeAnexoUnico(comExt, usados);
  if (unico === ficheiro.name) return ficheiro;
  return new File([ficheiro], unico, { type: ficheiro.type || "application/octet-stream", lastModified: ficheiro.lastModified });
}

export function prepararFicheirosAnexo(ficheiros: File[]): File[] {
  const usados = new Set<string>();
  return ficheiros.map((f) => prepararFicheiroAnexo(f, usados));
}
