import { useEffect, useState } from "react";
import { useEstadoAuth } from "./auth";
import { lerDiagnostico } from "./diagnostico";

const LIMITE_CARREGAMENTO_LENTO_MS = 15000;

export function Carregando({ mensagem = "A carregar…", tentarNovamente }: { mensagem?: string; tentarNovamente?: () => void }) {
  const { utilizador } = useEstadoAuth();
  const [inicio] = useState(() => Date.now());
  const [agora, setAgora] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setAgora(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const decorrido = agora - inicio;
  if (decorrido < LIMITE_CARREGAMENTO_LENTO_MS) return <div className="empty-state">{mensagem}</div>;

  const diag = lerDiagnostico();
  return (
    <div className="empty-state">
      {mensagem}
      <div className="diagnostico-arranque">
        <b>Está a demorar mais do que o normal ({Math.round(decorrido / 1000)} s).</b>
        <div>Passo: {diag.etapa || "—"}</div>
        {diag.erro && <div>Último erro: {diag.erro}</div>}
        <div>Utilizador: {utilizador ? `${utilizador.nome} · ${utilizador.email || "sem e-mail"}` : "ainda não identificado"}</div>
      </div>
      <button
        type="button"
        className="btn-secondary"
        style={{ width: "auto", marginTop: 12, padding: "8px 16px" }}
        onClick={tentarNovamente ?? (() => window.location.reload())}
      >
        Tentar novamente
      </button>
    </div>
  );
}

export function ErroCarregamento({ tentarNovamente }: { tentarNovamente: () => void }) {
  return (
    <div className="empty-state">
      Não foi possível carregar os dados. Verifique a ligação e tente novamente.
      <div style={{ marginTop: 12 }}>
        <button className="btn-secondary" style={{ width: "auto", marginTop: 0, padding: "8px 16px" }} onClick={tentarNovamente}>
          Tentar novamente
        </button>
      </div>
    </div>
  );
}

export function ErroIdentificacaoConsultor({ tentar }: { tentar: () => void }) {
  return (
    <div className="empty-state">
      Não foi possível identificar o consultor no Power Apps. Feche a app, abra de novo ou use o botão abaixo.
      <div style={{ marginTop: 12 }}>
        <button type="button" className="btn-secondary" style={{ width: "auto", marginTop: 0, padding: "8px 16px" }} onClick={tentar}>
          Tentar identificar
        </button>
      </div>
    </div>
  );
}
