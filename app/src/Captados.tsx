import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useUtilizadorAtual } from "./auth";
import { Carregando, ErroCarregamento, ErroIdentificacaoConsultor } from "./estadoCarregamento";
import { useEstadoAuth } from "./auth";
import { Icon } from "./Icon";
import {
  OPERADORAS_MERCADO,
  OUTRA_OPERADORA_NAO,
  valorOutraOperadoraParaGravar,
} from "./mercadoOperadoras";
import {
  TIPOS_AGENTE,
  actualizarAgenteCaptado,
  formatarData,
  formatarNumero,
  listarAgentesCaptados,
  obterAgenteCaptado,
  type Agente,
  type TipoAgente,
} from "./sharepoint";

export function Captados() {
  const navigate = useNavigate();
  const { fase: faseAuth, utilizador, tentarIdentificar } = useEstadoAuth();
  const [itens, setItens] = useState<Agente[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    if (faseAuth !== "ready" || !utilizador) {
      setCarregando(false);
      return;
    }
    let cancelado = false;
    setCarregando(true);
    setErro(false);
    listarAgentesCaptados(utilizador)
      .then((lista) => {
        if (!cancelado) setItens(lista);
      })
      .catch(() => {
        if (!cancelado) {
          setErro(true);
          setItens([]);
        }
      })
      .finally(() => {
        if (!cancelado) setCarregando(false);
      });
    return () => {
      cancelado = true;
    };
  }, [faseAuth, tentativa, utilizador?.nome, utilizador?.email]);

  if (faseAuth === "loading" && !utilizador) {
    return <Carregando mensagem="A identificar o consultor…" />;
  }
  if (faseAuth === "error" && !utilizador) {
    return <ErroIdentificacaoConsultor tentar={tentarIdentificar} />;
  }
  if (erro && !carregando) {
    return <ErroCarregamento tentarNovamente={() => setTentativa((t) => t + 1)} />;
  }

  return (
    <>
      <div className="section-title" style={{ marginTop: 2 }}>
        Agentes captados
        <span className="link">{carregando ? "A carregar…" : `${formatarNumero(itens.length)}`}</span>
      </div>
      <p className="hint" style={{ marginBottom: 12 }}>
        Captações em Agentes_Captados_A360. Pode editar os dados enquanto o suporte conclui a criação no SAP.
      </p>
      <Link to="/captar" className="btn-primary" style={{ display: "block", textAlign: "center", marginBottom: 12 }}>
        Nova captação
      </Link>
      {carregando && <Carregando mensagem="A carregar captados…" />}
      {!carregando && itens.length === 0 && (
        <div className="empty-state">Ainda não há agentes captados nesta conta.</div>
      )}
      {!carregando &&
        itens.map((a) => (
          <button
            type="button"
            key={a.id}
            className="agent-item"
            style={{ width: "100%", textAlign: "left", border: "none", background: "transparent", cursor: "pointer" }}
            onClick={() => navigate(`/captados/editar?id=${a.id}`)}
          >
            <div className="agent-avatar" style={{ background: "var(--cor-azul)" }}>
              <Icon name="user-plus" />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="agent-name">{a.nome}</div>
              <div className="agent-meta">
                {a.codigoAgente} · {[a.municipio, a.provincia].filter(Boolean).join(", ")}
                {a.operadora ? ` · ${a.operadora}` : ""}
                {a.dataCaptacao ? ` · ${formatarData(a.dataCaptacao)}` : ""}
              </div>
            </div>
            <Icon name="chevron" />
          </button>
        ))}
    </>
  );
}

export function EditarCaptado() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const id = Number(params.get("id") || 0);
  const utilizador = useUtilizadorAtual();
  const [agente, setAgente] = useState<Agente | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [aGravar, setAGravar] = useState(false);

  const [nome, setNome] = useState("");
  const [provincia, setProvincia] = useState("");
  const [municipio, setMunicipio] = useState("");
  const [tipoAgente, setTipoAgente] = useState<TipoAgente>(TIPOS_AGENTE[0]);
  const [email, setEmail] = useState("");
  const [contacto, setContacto] = useState("");
  const [contactoAlt, setContactoAlt] = useState("");
  const [morada, setMorada] = useState("");
  const [regiao, setRegiao] = useState("");
  const [zona, setZona] = useState("");
  const [eixo, setEixo] = useState("");
  const [outraSimNao, setOutraSimNao] = useState<"" | "sim" | "nao">("");
  const [operadora, setOperadora] = useState("");
  const [operadoraOutra, setOperadoraOutra] = useState("");
  const [produtos, setProdutos] = useState("");
  const [motivo, setMotivo] = useState("");
  const [capital, setCapital] = useState("");

  useEffect(() => {
    if (!id) {
      setCarregando(false);
      setErro("Captação não indicada.");
      return;
    }
    let cancelado = false;
    setCarregando(true);
    obterAgenteCaptado(id)
      .then((a) => {
        if (cancelado) return;
        if (!a) {
          setErro("Captação não encontrada.");
          return;
        }
        setAgente(a);
        setNome(a.nome);
        setProvincia(a.provincia);
        setMunicipio(a.municipio);
        setTipoAgente(a.tipoAgente);
        setEmail(a.email ?? "");
        setContacto(a.contacto ?? "");
        setContactoAlt(a.contactoAlt ?? "");
        setMorada(a.morada ?? "");
        setRegiao(a.regiao ?? "");
        setZona(a.zona ?? "");
        setEixo(a.eixo ?? "");
        if (a.outraOperadora === false) setOutraSimNao("nao");
        else if (a.outraOperadora === true) {
          setOutraSimNao("sim");
          const op = a.operadora ?? "";
          if (op && !(OPERADORAS_MERCADO as readonly string[]).includes(op) && op !== OUTRA_OPERADORA_NAO) {
            setOperadora("Outra");
            setOperadoraOutra(op);
          } else setOperadora(op);
        }
        setProdutos(a.produtosConcorrente ?? "");
        setMotivo(a.motivoInteresseZap ?? "");
        setCapital(a.capitalPrimeiraCompra != null ? String(a.capitalPrimeiraCompra) : "");
      })
      .catch(() => {
        if (!cancelado) setErro("Não foi possível carregar a captação.");
      })
      .finally(() => {
        if (!cancelado) setCarregando(false);
      });
    return () => {
      cancelado = true;
    };
  }, [id]);

  async function submeter(e: FormEvent) {
    e.preventDefault();
    if (!agente || aGravar) return;
    if (!nome.trim() || !contacto.trim()) {
      setErro("Nome e contacto principal são obrigatórios.");
      return;
    }
    setAGravar(true);
    setErro("");
    const capitalN =
      capital.trim() ? Number(capital.replace(/\s/g, "").replace(",", ".")) : undefined;
    try {
      await actualizarAgenteCaptado(agente.id, {
        codigoAgente: agente.codigoAgente,
        nome,
        provincia,
        municipio,
        tipoAgente,
        email: email.trim() || undefined,
        contacto: contacto.trim(),
        contactoAlt: contactoAlt.trim() || undefined,
        morada: morada.trim() || undefined,
        regiao: regiao.trim() || undefined,
        zona: zona.trim() || undefined,
        eixo: eixo.trim() || undefined,
        latitude: agente.latitude,
        longitude: agente.longitude,
        origemLocalizacao: agente.origemLocalizacao,
        outraOperadora: outraSimNao === "sim" ? true : outraSimNao === "nao" ? false : undefined,
        operadora: valorOutraOperadoraParaGravar(
          outraSimNao === "sim" ? true : outraSimNao === "nao" ? false : undefined,
          operadora,
          operadoraOutra,
        ),
        produtosConcorrente: outraSimNao === "sim" ? produtos.trim() || undefined : undefined,
        motivoInteresseZap: motivo.trim() || undefined,
        capitalPrimeiraCompra: capitalN != null && Number.isFinite(capitalN) ? capitalN : undefined,
        consultor: agente.consultor || utilizador?.nome,
        anexos: agente.anexos,
      });
      navigate("/captados");
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Falha ao gravar alterações.");
    } finally {
      setAGravar(false);
    }
  }

  if (carregando) return <Carregando mensagem="A carregar captação…" />;
  if (!agente) {
    return (
      <div className="empty-state">
        {erro || "Captação não encontrada."}
        <button type="button" className="btn-secondary" style={{ marginTop: 12 }} onClick={() => navigate("/captados")}>
          Voltar
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submeter}>
      <div className="section-title" style={{ marginTop: 2 }}>
        Editar captação · {agente.codigoAgente}
      </div>
      <div className="field">
        <label>Nome</label>
        <input value={nome} onChange={(e) => setNome(e.target.value)} required />
      </div>
      <div className="field">
        <label>Tipo</label>
        <select value={tipoAgente} onChange={(e) => setTipoAgente(e.target.value as TipoAgente)}>
          {TIPOS_AGENTE.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label>Província</label>
        <input value={provincia} onChange={(e) => setProvincia(e.target.value)} />
      </div>
      <div className="field">
        <label>Município</label>
        <input value={municipio} onChange={(e) => setMunicipio(e.target.value)} />
      </div>
      <div className="field">
        <label>Morada</label>
        <input value={morada} onChange={(e) => setMorada(e.target.value)} />
      </div>
      <div className="field">
        <label>Região / Zona / Eixo</label>
        <input placeholder="Região" value={regiao} onChange={(e) => setRegiao(e.target.value)} />
        <input placeholder="Zona" value={zona} onChange={(e) => setZona(e.target.value)} style={{ marginTop: 8 }} />
        <input placeholder="Eixo" value={eixo} onChange={(e) => setEixo(e.target.value)} style={{ marginTop: 8 }} />
      </div>
      <div className="field">
        <label>Contacto</label>
        <input value={contacto} onChange={(e) => setContacto(e.target.value)} required />
      </div>
      <div className="field">
        <label>Contacto alt.</label>
        <input value={contactoAlt} onChange={(e) => setContactoAlt(e.target.value)} />
      </div>
      <div className="field">
        <label>Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div className="field">
        <label>Outra operadora?</label>
        <div className="wizard-opcoes">
          <label className="wizard-radio">
            <input type="radio" checked={outraSimNao === "sim"} onChange={() => setOutraSimNao("sim")} /> Sim
          </label>
          <label className="wizard-radio">
            <input type="radio" checked={outraSimNao === "nao"} onChange={() => setOutraSimNao("nao")} /> Não
          </label>
        </div>
      </div>
      {outraSimNao === "sim" && (
        <>
          <div className="field">
            <label>Operadora</label>
            <select value={operadora} onChange={(e) => setOperadora(e.target.value)}>
              <option value="">Seleccione…</option>
              {OPERADORAS_MERCADO.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
              <option value="Outra">Outra (texto livre)</option>
            </select>
          </div>
          {operadora === "Outra" && (
            <div className="field">
              <label>Nome da operadora</label>
              <input value={operadoraOutra} onChange={(e) => setOperadoraOutra(e.target.value)} />
            </div>
          )}
          <div className="field">
            <label>Produtos concorrente</label>
            <input value={produtos} onChange={(e) => setProdutos(e.target.value)} />
          </div>
        </>
      )}
      <div className="field">
        <label>Motivo interesse ZAP</label>
        <input value={motivo} onChange={(e) => setMotivo(e.target.value)} />
      </div>
      <div className="field">
        <label>Capital 1ª compra</label>
        <input value={capital} onChange={(e) => setCapital(e.target.value)} inputMode="decimal" />
      </div>
      {erro && <div className="hint" style={{ color: "var(--cor-erro)" }}>{erro}</div>}
      <button type="submit" className="btn-primary" disabled={aGravar}>
        {aGravar ? "A guardar…" : "Guardar alterações"}
      </button>
      <button type="button" className="btn-secondary" style={{ marginTop: 8 }} onClick={() => navigate("/captados")}>
        Cancelar
      </button>
    </form>
  );
}
