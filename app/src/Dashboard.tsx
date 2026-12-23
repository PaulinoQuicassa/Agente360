import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useEstadoAuth } from "./auth";
import { Carregando, ErroCarregamento, ErroIdentificacaoConsultor } from "./estadoCarregamento";
import { Icon } from "./Icon";
import {
  actividadeRecente,
  contarPorProvincia,
  formatarNumero,
  fundirActividadesRecentes,
  indicadoresDashboard,
  useAgentesReais,
} from "./sharepoint";
import { actividadesDeVisitas, agentesPorVisitar, useResumoVisitas, type ResumoVisitas } from "./visitas";

const CORES_BARRA = ["var(--cor-azul)", "var(--cor-magenta)", "var(--cor-amarelo-escuro)"];

function Delta({ valor, sufixo = "vs. mês ant." }: { valor: number; sufixo?: string }) {
  if (valor > 0) return <div className="delta up">▲ +{formatarNumero(valor)} {sufixo}</div>;
  if (valor < 0) return <div className="delta down">▼ {formatarNumero(valor)} {sufixo}</div>;
  return <div className="delta">= {sufixo}</div>;
}

function IndicadoresVisitas({
  resumo,
  carregando,
  erro,
  porVisitar,
}: {
  resumo: ResumoVisitas | null;
  carregando: boolean;
  erro: boolean;
  porVisitar: number | undefined;
}) {
  if (erro) {
    return (
      <div className="hint" style={{ marginBottom: 12 }}>
        Não foi possível carregar visitas da lista Controlo de visitas Agentes.
      </div>
    );
  }

  const valor = (n?: number) => (carregando || n === undefined ? "…" : formatarNumero(n));
  return (
    <>
      <div className="section-title">Visitas<span className="link">{carregando ? "A carregar…" : "As suas visitas · 2 meses"}</span></div>
      <div className="kpi-scroll">
        <div className="kpi-card"><div className="kpi-icon kpi-azul" style={{ background: "#E5F3FB" }}><Icon name="pin" /></div><div className="num">{valor(resumo?.hoje)}</div><div className="label">Visitas hoje</div></div>
        <div className="kpi-card"><div className="kpi-icon kpi-verde" style={{ background: "#E6F4E6" }}><Icon name="clipboard" /></div><div className="num">{valor(resumo?.esteMes)}</div><div className="label">Visitas este mês</div>{resumo && <Delta valor={resumo.esteMes - resumo.mesAnterior} sufixo="vs. período igual" />}</div>
        <div className="kpi-card"><div className="kpi-icon kpi-magenta" style={{ background: "#FBE4EF" }}><Icon name="pin" /></div><div className="num">{valor(resumo?.agendadosHoje)}</div><div className="label">Agendadas hoje</div></div>
        <div className="kpi-card"><div className="kpi-icon kpi-amarelo" style={{ background: "#FFF7D6" }}><Icon name="people" /></div><div className="num">{valor(porVisitar)}</div><div className="label">Por visitar (mês)</div></div>
        <div className="kpi-card"><div className="kpi-icon kpi-azul" style={{ background: "#E5F3FB" }}><Icon name="pin" /></div><div className="num">{valor(resumo?.proximos7Dias)}</div><div className="label">Agendadas 7 dias</div></div>
      </div>
    </>
  );
}

function estiloActividade(tipo: "captado" | "actualizado" | "visitado") {
  if (tipo === "captado") return { background: "#FFF7D6", color: "#8A6D00", icon: "user-plus" as const };
  if (tipo === "visitado") return { background: "#E6F4E6", color: "#0B6A0B", icon: "pin" as const };
  return { background: "#E5F3FB", color: "var(--cor-azul)", icon: "user-check" as const };
}

export function Dashboard() {
  const { fase: faseAuth, utilizador, tentarIdentificar } = useEstadoAuth();
  const authPronto = faseAuth === "ready";
  const { agentes, carregando, progresso, erro, tentarNovamente } = useAgentesReais(utilizador, { activo: authPronto });
  const {
    resumo,
    visitas,
    carregando: carregandoVisitas,
    erro: erroVisitas,
  } = useResumoVisitas(utilizador, { activo: authPronto, adiarMs: 1500 });
  const indicadores = useMemo(() => indicadoresDashboard(agentes), [agentes]);
  const provincias = useMemo(() => contarPorProvincia(agentes), [agentes]);
  const porVisitar =
    resumo && agentes.length > 0 ? agentesPorVisitar(agentes.length, resumo.agentesVisitadosEsteMes) : undefined;
  const actividades = useMemo(() => {
    const nomes = new Map<number, string>();
    for (const a of agentes) {
      if (a.codigoAgente > 0 && a.nome) nomes.set(a.codigoAgente, a.nome);
    }
    return fundirActividadesRecentes(
      actividadeRecente(agentes, utilizador, 8),
      actividadesDeVisitas(visitas, nomes, 8),
      8,
    );
  }, [agentes, utilizador, visitas]);
  const maxProvincia = provincias[0]?.total ?? 0;

  if (faseAuth === "loading" && !utilizador) {
    return <Carregando mensagem="A identificar o consultor no Power Apps…" />;
  }
  if (faseAuth === "error" && !utilizador) {
    return <ErroIdentificacaoConsultor tentar={tentarIdentificar} />;
  }

  const semAgentes = agentes.length === 0;
  const avisoCarteira = erro && semAgentes
    ? <ErroCarregamento tentarNovamente={tentarNovamente} />
    : carregando && semAgentes
      ? (
        <div className="hint" style={{ marginBottom: 12 }}>
          {progresso > 0
            ? `A carregar a sua carteira… (${formatarNumero(progresso)})`
            : "A carregar a sua carteira…"}
        </div>
      )
      : null;

  const aCarregarActividade = (carregando && semAgentes) || (carregandoVisitas && actividades.length === 0);

  return (
    <>
      {avisoCarteira}
      <div className="section-title">
        Indicadores da carteira
        <span className="link">{carregando ? `${formatarNumero(agentes.length)} agentes` : `${formatarNumero(agentes.length)} na carteira`}</span>
      </div>
      <div className="kpi-scroll">
        <div className="kpi-card"><div className="kpi-icon kpi-azul" style={{ background: "#E5F3FB" }}><Icon name="people" /></div><div className="num">{carregando && semAgentes ? "…" : formatarNumero(indicadores.total)}</div><div className="label">Agentes na carteira</div>{!(carregando && semAgentes) && <Delta valor={indicadores.novosEsteMes} sufixo="este mês" />}</div>
        <div className="kpi-card"><div className="kpi-icon kpi-verde" style={{ background: "#E6F4E6" }}><Icon name="user-check" /></div><div className="num">{carregando && semAgentes ? "…" : formatarNumero(indicadores.comInvestimentos)}</div><div className="label">Com investimentos</div></div>
        <div className="kpi-card"><div className="kpi-icon kpi-amarelo" style={{ background: "#FFF7D6" }}><Icon name="user-plus" /></div><div className="num">{carregando && semAgentes ? "…" : formatarNumero(indicadores.novosEsteMes)}</div><div className="label">Novos este mês</div>{!(carregando && semAgentes) && <Delta valor={indicadores.deltaNovos} />}</div>
        <div className="kpi-card"><div className="kpi-icon kpi-magenta" style={{ background: "#FBE4EF" }}><Icon name="clipboard" /></div><div className="num">{carregando && semAgentes ? "…" : formatarNumero(indicadores.semInvestimentos)}</div><div className="label">Sem investimentos</div></div>
        <div className="kpi-card"><div className="kpi-icon kpi-azul" style={{ background: "#E5F3FB" }}><Icon name="people" /></div><div className="num">{carregando && semAgentes ? "…" : formatarNumero(indicadores.produto)}</div><div className="label">Agentes Produto</div></div>
        <div className="kpi-card"><div className="kpi-icon kpi-amarelo" style={{ background: "#FFF7D6" }}><Icon name="people" /></div><div className="num">{carregando && semAgentes ? "…" : formatarNumero(indicadores.zapadinha)}</div><div className="label">Agentes Zapadinha</div></div>
      </div>
      <IndicadoresVisitas resumo={resumo} carregando={carregandoVisitas} erro={erroVisitas} porVisitar={porVisitar} />
      <div className="cta-row">
        <Link to="/captar" className="cta cta-captar"><Icon name="plus" /><span className="cta-label">CAPTAR</span><span className="cta-sub">Novo agente para a rede</span></Link>
        <Link to="/visitar" className="cta cta-visitar"><Icon name="pin" /><span className="cta-label">VISITAR</span><span className="cta-sub">Registar visita a agente</span></Link>
      </div>
      <div className="cta-row">
        <Link to="/rappel" className="cta cta-rappel"><Icon name="wallet" /><span className="cta-label">SIMULADOR DE RAPPEL</span><span className="cta-sub">Calcular comissão do agente</span></Link>
      </div>
      <div className="section-title">Agentes por Província<Link to="/agentes" className="link">Ver todos</Link></div>
      <div className="card prov-list">
        {carregando && semAgentes && <div className="empty-state" style={{ padding: 8 }}>A carregar províncias…</div>}
        {!carregando && provincias.length === 0 && <div className="empty-state" style={{ padding: 8 }}>Sem agentes na lista.</div>}
        {provincias.map((p, i) => (
          <div className="bar-row" key={p.provincia}>
            <div className="prov" title={p.provincia}>{p.provincia}</div>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${maxProvincia ? (p.total / maxProvincia) * 100 : 0}%`, background: CORES_BARRA[i % CORES_BARRA.length] }} />
            </div>
            <div className="val">{formatarNumero(p.total)}</div>
          </div>
        ))}
      </div>
      <div className="section-title">Actividade Recente<Link to="/agentes" className="link">Ver todos</Link></div>
      <div className="card">
        {aCarregarActividade && <div className="empty-state" style={{ padding: 8 }}>A carregar actividade…</div>}
        {!aCarregarActividade && actividades.length === 0 && <div className="empty-state" style={{ padding: 8 }}>Sem alterações recentes.</div>}
        {actividades.map((item) => {
          const estilo = estiloActividade(item.tipo);
          return (
            <Link to={`/perfil?agente=${item.codigoAgente}`} key={`${item.tipo}-${item.id}`} className="activity-item">
              <div className="activity-icon activity-add" style={{ background: estilo.background, color: estilo.color }}>
                <Icon name={estilo.icon} />
              </div>
              <div>
                <div className="activity-title">{item.titulo}</div>
                <div className="activity-sub">{item.subtitulo}</div>
              </div>
              <div className="activity-time">{item.quando}</div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
