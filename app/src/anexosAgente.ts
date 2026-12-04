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

type OperacaoAnexo = {
  tableName: string;
  operationName: string;
  parameters: Record<string, unknown>;
};

async function tentarOperacaoAnexo(operacao: OperacaoAnexo): Promise<boolean> {
  const client = getClient(dataSourcesInfo);
  const resultado = await client.executeAsync<Record<string, unknown>, unknown>({
    connectorOperation: operacao,
  });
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
  const id = String(itemId);

  for (const ficheiro of preparados) {
    const fileContent = await ficheiroParaBase64(ficheiro);
    const nome = sanitizarNomeAnexo(ficheiro.name);

    const tentativas: OperacaoAnexo[] = [
      {
        tableName: DATA_SOURCE,
        operationName: "CreateAttachment",
        parameters: { id, displayName: nome, body: fileContent },
      },
      {
        tableName: DATA_SOURCE,
        operationName: "CreateAttachment",
        parameters: { id, fileName: nome, body: fileContent },
      },
      {
        tableName: DATA_SOURCE,
        operationName: "PostItemAttachment",
        parameters: { id, fileName: nome, fileContent },
      },
      {
        tableName: DATA_SOURCE,
        operationName: "AddAttachment",
        parameters: { id, fileName: nome, fileContent },
      },
    ];

    let ok = false;
    for (const op of tentativas) {
      try {
        if (await tentarOperacaoAnexo(op)) {
          ok = true;
          break;
        }
      } catch {
        // tenta a operação seguinte
      }
    }
    if (ok) gravados += 1;
  }

  return gravados;
}
