import { getClient } from "@microsoft/power-apps/data";
import { dataSourcesInfo } from "../.power/schemas/appschemas/dataSourcesInfo";
import { prepararFicheirosAnexo, sanitizarNomeAnexo } from "./anexosNomes.ts";
import { dentroDoPowerApps } from "./powerHost";

export { sanitizarNomeAnexo, prepararFicheirosAnexo } from "./anexosNomes.ts";

/** Anexos da captação vão para a lista dedicada (não BD_Agentes_Palhativa). */
const DATA_SOURCE = "agentes_captados_a360";

async function ficheiroParaBase64(ficheiro: File): Promise<string> {
  const buffer = await ficheiro.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  let binario = "";
  const bloco = 0x8000;
  for (let i = 0; i < bytes.length; i += bloco) {
    binario += String.fromCharCode(...bytes.subarray(i, i + bloco));
  }
  return btoa(binario);
}

/**
 * «Adicionar anexo» do conector SharePoint. O `pac code add-data-source` não gera esta
 * operação, por isso é registada aqui (o ficheiro gerado pode ser recriado sem a perder).
 * `format: "binary"` é obrigatório: sem ele o SharePoint grava o texto base64, não o ficheiro.
 */
Object.assign(dataSourcesInfo[DATA_SOURCE].apis, {
  CreateAttachment: {
    path: "/{connectionId}/datasets/{dataset}/tables/{table}/items/{itemId}/attachments",
    method: "POST",
    parameters: [
      { name: "connectionId", in: "path", required: true, type: "string" },
      { name: "dataset", in: "path", required: true, type: "string" },
      { name: "table", in: "path", required: true, type: "string" },
      { name: "itemId", in: "path", required: true, type: "integer" },
      { name: "displayName", in: "query", required: true, type: "string" },
      { name: "body", in: "body", required: true, type: "string", format: "binary" },
    ],
    responseInfo: { "200": { type: "object" } },
  },
});

async function gravarAnexo(itemId: number, nome: string, conteudoBase64: string): Promise<boolean> {
  const client = getClient(dataSourcesInfo);
  const resultado = await client.executeAsync<Record<string, unknown>, unknown>({
    connectorOperation: {
      tableName: DATA_SOURCE,
      operationName: "CreateAttachment",
      parameters: {
        table: dataSourcesInfo[DATA_SOURCE].tableId,
        itemId,
        displayName: nome,
        body: conteudoBase64,
      },
    },
  });
  if (!resultado.success) console.warn(`Anexo não gravado: ${nome}`, resultado.error);
  return Boolean(resultado.success);
}

/**
 * Anexa vários ficheiros (PDF, Office, fotos/câmara) ao item Agentes_Captados_A360.
 * Nomes são tornados únicos para evitar falha do SharePoint em fotos repetidas.
 */
export async function anexarFicheirosAoAgente(itemId: number, ficheiros: File[]): Promise<number> {
  if (!ficheiros.length || !dentroDoPowerApps()) return 0;

  const preparados = prepararFicheirosAnexo(ficheiros);
  let gravados = 0;

  // Um de cada vez: gravações em paralelo no mesmo item colidem no SharePoint.
  for (const ficheiro of preparados) {
    try {
      const conteudo = await ficheiroParaBase64(ficheiro);
      if (await gravarAnexo(itemId, sanitizarNomeAnexo(ficheiro.name), conteudo)) gravados += 1;
    } catch (erro) {
      // Um ficheiro com erro não impede os restantes.
      console.warn(`Anexo não gravado: ${ficheiro.name}`, erro);
    }
  }

  return gravados;
}
