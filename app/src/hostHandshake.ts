import { getContext, type IContext } from "@microsoft/power-apps/app";
import { marcarHostPowerApps } from "./powerHost";

/**
 * Uma só chamada a getContext(). O SDK não guarda a promessa — duas chamadas
 * em paralelo disparam dois executePluginAsync e no telemóvel o player pode
 * nunca responder. O ecrã «A abrir…» do player só desaparece depois do
 * postMessage initCommunicationWithPort, que o SDK envia nesta chamada.
 */
let promessaContexto: Promise<IContext | null> | null = null;

export function obterContextoHost(): Promise<IContext | null> {
  if (!promessaContexto) {
    promessaContexto = getContext()
      .then((ctx) => {
        marcarHostPowerApps();
        return ctx;
      })
      .catch(() => {
        promessaContexto = null;
        return null;
      });
  }
  return promessaContexto;
}

export function iniciarLigacaoHost(): void {
  void obterContextoHost();
}
