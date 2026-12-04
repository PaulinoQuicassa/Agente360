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
  const { entrarComoAdmin } = useEstadoAuth();
  const [emailAdmin, setEmailAdmin] = useState("");
  const [erroAdmin, setErroAdmin] = useState("");

  function confirmarAdmin() {
    setErroAdmin("");
    if (!entrarComoAdmin(emailAdmin)) {
      setErroAdmin("E-mail não autorizado como administrador da solução.");
      return;
    }
  }

  return (
    <div className="empty-state">
      Não foi possível identificar o consultor automaticamente no Power Apps. Feche a app, abra de novo pelo player
      (make.powerapps.com → Apps → Agente 360 → Play) e use «Tentar identificar».
      <div style={{ marginTop: 12 }}>
        <button type="button" className="btn-secondary" style={{ width: "auto", marginTop: 0, padding: "8px 16px" }} onClick={tentar}>
          Tentar identificar
        </button>
      </div>
      <div className="card" style={{ marginTop: 16, textAlign: "left" }}>
        <div className="section-title" style={{ marginTop: 0 }}>Administrador / maker</div>
        <p className="hint" style={{ marginBottom: 8 }}>
          Se é o criador da solução e o Power Apps não devolveu a sessão, introduza o e-mail Entra autorizado
          (ex.: paulino.quicassa@zap.co.ao). A gravação no SharePoint continua a usar a sua conta Microsoft.
        </p>
        <div className="field">
          <label>E-mail administrador</label>
          <input
            type="email"
            value={emailAdmin}
            onChange={(e) => setEmailAdmin(e.target.value)}
            placeholder="paulino.quicassa@zap.co.ao"
            autoComplete="username"
          />
        </div>
        {erroAdmin && <div className="hint" style={{ color: "var(--cor-erro)" }}>{erroAdmin}</div>}
        <button type="button" className="btn-primary" style={{ marginTop: 8 }} onClick={confirmarAdmin}>
          Continuar como administrador
        </button>
      </div>
    </div>
  );
}
