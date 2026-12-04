import { NavLink, Outlet, useLocation } from "react-router-dom";
import { BotaoVoltar } from "./BotaoVoltar";
import { Icon, IconSprite, type IconName } from "./Icon";
import { LogoZap } from "./LogoZap";
import { useEstadoAuth } from "./auth";
import { iniciais } from "./formatacao";
import { destinoVoltar } from "./navegacao";

const headers: Record<string, { title: string; sub: string }> = {
  "/": { title: "Rede de Agentes", sub: "Rede de Agentes · Visão geral" },
  "/captar": { title: "Captar Agente", sub: "Novo registo na rede" },
  "/confirm": { title: "Confirmação", sub: "Captação concluída" },
  "/captados": { title: "Captados", sub: "Agentes captados nesta app" },
  "/captados/editar": { title: "Editar captação", sub: "Actualizar dados do agente captado" },
  "/agentes": { title: "Agentes", sub: "A sua carteira" },
  "/perfil": { title: "Visão 360º", sub: "Perfil completo do agente" },
  "/visitar": { title: "Visitar", sub: "Registar visita ao agente" },
  "/checklist": { title: "Checklist de Visita", sub: "Materiais e serviços" },
  "/visita/editar": { title: "Editar visita", sub: "Actualizar visita e checklist" },
  "/visita-concluida": { title: "Confirmação", sub: "Visita concluída" },
  "/rappel": { title: "Simulador de Rappel", sub: "Cálculo de comissão" },
  "/mais": { title: "Mais", sub: "Comunicações e opções da app" },
};

const nav: { to: string; label: string; icon: IconName; fab?: boolean }[] = [
  { to: "/", label: "Início", icon: "home" },
  { to: "/agentes", label: "Agentes", icon: "people" },
  { to: "/captar", label: "Captar", icon: "plus", fab: true },
  { to: "/visitar", label: "Visitar", icon: "pin" },
  { to: "/mais", label: "Mais", icon: "menu" },
];

function subtituloInicio(faseAuth: "loading" | "ready" | "error", utilizador: { nome: string } | null): string {
  if (faseAuth === "loading" && !utilizador) return "A identificar o consultor…";
  if (faseAuth === "error" && !utilizador) return "Consultor não identificado — use «Tentar novamente» no ecrã.";
  return "Rede de Agentes · Visão geral";
}

function linkActive(path: string, pathname: string) {
  if (path === "/") return pathname === "/";
  if (path === "/agentes") return pathname === "/agentes" || pathname === "/perfil";
  if (path === "/visitar") {
    return (
      pathname === "/visitar" ||
      pathname === "/checklist" ||
      pathname === "/visita/editar" ||
      pathname === "/visita-concluida"
    );
  }
  if (path === "/mais") return pathname === "/mais" || pathname === "/rappel" || pathname.startsWith("/captados");
  if (path === "/captar") return pathname === "/captar" || pathname === "/confirm";
  return pathname === path;
}

export function Layout() {
  const { pathname, search } = useLocation();
  const voltarPara = destinoVoltar(pathname, search);
  const header = headers[pathname] ?? headers["/"];
  const { fase: faseAuth, utilizador } = useEstadoAuth();
  const titulo = pathname === "/" ? `Olá, ${utilizador?.nome ?? "Agente"}` : header.title;
  const sub = pathname === "/" ? subtituloInicio(faseAuth, utilizador) : header.sub;

  return (
    <div className="nav-shell">
      <IconSprite />
      <header className="app-header">
        <div className="app-header__row1">
          <div className="app-header__start">
            {voltarPara ? <BotaoVoltar para={voltarPara} rotulo="Voltar" /> : null}
            <div className="app-header__brand">
              <LogoZap />
              <span className="app-header__brand-name">AGENTE 360</span>
            </div>
          </div>
          <div className="app-header__avatar" title={utilizador?.email}>
            {utilizador ? iniciais(utilizador.nome) : "—"}
          </div>
        </div>
        <h1 className="app-header__title">{titulo}</h1>
        <p className="app-header__sub">{sub}</p>
      </header>

      <aside className="nav-shell__sidebar">
        {nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={() =>
              `nav-shell__sidebar-link${linkActive(item.to, pathname) ? " nav-shell__sidebar-link--active" : ""}`
            }
          >
            <Icon name={item.icon} />
            {item.label}
          </NavLink>
        ))}
        <NavLink
          to="/rappel"
          className={() =>
            `nav-shell__sidebar-link${pathname === "/rappel" ? " nav-shell__sidebar-link--active" : ""}`
          }
        >
          <Icon name="wallet" />
          Rappel
        </NavLink>
      </aside>

      <main className="nav-shell__content">
        <Outlet />
      </main>

      <nav className="nav-shell__bottombar">
        {nav.map((item) =>
          item.fab ? (
            <NavLink key={item.to} to={item.to} className="nav-shell__fab" aria-label={item.label}>
              <Icon name={item.icon} />
            </NavLink>
          ) : (
            <NavLink
              key={item.to}
              to={item.to}
              className={() =>
                `nav-shell__bottombar-link${linkActive(item.to, pathname) ? " nav-shell__bottombar-link--active" : ""}`
              }
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </NavLink>
          ),
        )}
      </nav>
    </div>
  );
}
