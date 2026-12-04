import { useRef, useState } from "react";
import {
  ACEITAR_ANEXOS_CAMERA,
  ACEITAR_ANEXOS_DOCUMENTO,
  prepararFicheiroAnexo,
} from "./anexosNomes";
import { Icon } from "./Icon";
import { LIMITE_ANEXO_BYTES, mensagemTamanhoAnexo } from "./captacaoRascunho";

type Props = {
  ficheiros: File[];
  onChange: (ficheiros: File[]) => void;
  disabled?: boolean;
};

function rotuloTipo(f: File): string {
  const t = (f.type || "").toLowerCase();
  const n = f.name.toLowerCase();
  if (t.startsWith("image/") || /\.(jpe?g|png|webp|heic|heif|gif)$/i.test(n)) return "Foto";
  if (t === "application/pdf" || n.endsWith(".pdf")) return "PDF";
  if (/\.(docx?|xlsx?)$/i.test(n)) return "Office";
  return "Ficheiro";
}

export function AnexosCaptacao({ ficheiros, onChange, disabled }: Props) {
  const inputDocumento = useRef<HTMLInputElement>(null);
  const inputCamera = useRef<HTMLInputElement>(null);
  const [aviso, setAviso] = useState("");

  function acrescentar(lista: FileList | null, origem: "documento" | "camera") {
    if (!lista?.length) return;
    const usados = new Set(ficheiros.map((f) => f.name.toLowerCase()));
    const novos = [...ficheiros];
    const rejeitados: string[] = [];
    let adicionados = 0;

    for (const bruto of lista) {
      const msg = mensagemTamanhoAnexo(bruto, LIMITE_ANEXO_BYTES);
      if (msg) {
        rejeitados.push(msg);
        continue;
      }
      const nomeCamera =
        origem === "camera" && (!bruto.name || /^image\.(jpe?g|png|heic|heif|webp)$/i.test(bruto.name))
          ? `foto_captura${bruto.name.match(/\.[a-z0-9]+$/i)?.[0] ?? ".jpg"}`
          : bruto.name;
      const base =
        nomeCamera !== bruto.name
          ? new File([bruto], nomeCamera, { type: bruto.type || "image/jpeg", lastModified: bruto.lastModified })
          : bruto;
      const preparado = prepararFicheiroAnexo(base, usados);

      if (novos.some((x) => x.name === preparado.name && x.size === preparado.size && x.lastModified === preparado.lastModified)) {
        continue;
      }
      novos.push(preparado);
      adicionados += 1;
    }

    if (rejeitados.length) setAviso(rejeitados.join(" "));
    else if (adicionados === 0) setAviso("Nenhum ficheiro novo foi adicionado.");
    else setAviso("");
    onChange(novos);
  }

  function remover(indice: number) {
    onChange(ficheiros.filter((_, i) => i !== indice));
  }

  return (
    <div className="field">
      <label>Documentos e fotos</label>
      <div className="anexos-captacao__accoes">
        <button
          type="button"
          className="btn-secondary anexos-captacao__btn"
          disabled={disabled}
          onClick={() => inputDocumento.current?.click()}
        >
          <Icon name="file" />
          Anexar ficheiros
        </button>
        <button
          type="button"
          className="btn-secondary anexos-captacao__btn"
          disabled={disabled}
          onClick={() => inputCamera.current?.click()}
        >
          <Icon name="upload" />
          Tirar fotografia
        </button>
      </div>
      <input
        ref={inputDocumento}
        type="file"
        accept={ACEITAR_ANEXOS_DOCUMENTO}
        multiple
        hidden
        onChange={(e) => {
          acrescentar(e.target.files, "documento");
          e.target.value = "";
        }}
      />
      <input
        ref={inputCamera}
        type="file"
        accept={ACEITAR_ANEXOS_CAMERA}
        capture="environment"
        hidden
        onChange={(e) => {
          acrescentar(e.target.files, "camera");
          e.target.value = "";
        }}
      />
      <div className="hint">
        Pode anexar vários ficheiros (PDF, Word, Excel, imagens) e várias fotos da câmara.
        Cada ficheiro até 10 MB — ficam como anexos do item em Agentes_Captados_A360.
      </div>
      {aviso && (
        <div className="hint" style={{ color: "var(--cor-erro)" }}>
          {aviso}
        </div>
      )}
      {ficheiros.length > 0 && (
        <>
          <div className="hint" style={{ marginTop: 8 }}>
            {ficheiros.length} anexo(s) seleccionado(s)
          </div>
          <ul className="anexos-captacao__lista">
            {ficheiros.map((f, i) => (
              <li key={`${f.name}-${f.lastModified}-${i}`}>
                <span className="anexos-captacao__tipo">{rotuloTipo(f)}</span>
                <span className="anexos-captacao__nome" title={f.name}>
                  {f.name}
                </span>
                <span className="anexos-captacao__tam">
                  {f.size >= 1024 * 1024
                    ? `${(f.size / (1024 * 1024)).toFixed(1)} MB`
                    : `${Math.max(1, Math.round(f.size / 1024))} KB`}
                </span>
                <button
                  type="button"
                  className="link anexos-captacao__remover"
                  disabled={disabled}
                  onClick={() => remover(i)}
                >
                  Remover
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
