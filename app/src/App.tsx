import { lazy, Suspense, type ReactNode } from "react";
import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./Layout";

const Dashboard = lazy(() => import("./Dashboard").then((m) => ({ default: m.Dashboard })));
const Captar = lazy(() => import("./screens").then((m) => ({ default: m.Captar })));
const Confirm = lazy(() => import("./screens").then((m) => ({ default: m.Confirm })));
const Agentes = lazy(() => import("./screens").then((m) => ({ default: m.Agentes })));
const Perfil = lazy(() => import("./screens").then((m) => ({ default: m.Perfil })));
const Visitar = lazy(() => import("./screens").then((m) => ({ default: m.Visitar })));
const Checklist = lazy(() => import("./screens").then((m) => ({ default: m.Checklist })));
const VisitaConcluida = lazy(() => import("./screens").then((m) => ({ default: m.VisitaConcluida })));
const Rappel = lazy(() => import("./screens").then((m) => ({ default: m.Rappel })));
const Mais = lazy(() => import("./screens").then((m) => ({ default: m.Mais })));
const Captados = lazy(() => import("./Captados").then((m) => ({ default: m.Captados })));
const EditarCaptado = lazy(() => import("./Captados").then((m) => ({ default: m.EditarCaptado })));
const EditarVisita = lazy(() => import("./screens").then((m) => ({ default: m.EditarVisita })));

function ACarregarRota() {
  return <div className="empty-state">A abrir o ecrã…</div>;
}

function Rota({ children }: { children: ReactNode }) {
  return <Suspense fallback={<ACarregarRota />}>{children}</Suspense>;
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Rota><Dashboard /></Rota>} />
          <Route path="/captar" element={<Rota><Captar /></Rota>} />
          <Route path="/confirm" element={<Rota><Confirm /></Rota>} />
          <Route path="/captados" element={<Rota><Captados /></Rota>} />
          <Route path="/captados/editar" element={<Rota><EditarCaptado /></Rota>} />
          <Route path="/agentes" element={<Rota><Agentes /></Rota>} />
          <Route path="/perfil" element={<Rota><Perfil /></Rota>} />
          <Route path="/visitar" element={<Rota><Visitar /></Rota>} />
          <Route path="/checklist" element={<Rota><Checklist /></Rota>} />
          <Route path="/visita/editar" element={<Rota><EditarVisita /></Rota>} />
          <Route path="/visita-concluida" element={<Rota><VisitaConcluida /></Rota>} />
          <Route path="/rappel" element={<Rota><Rappel /></Rota>} />
          <Route path="/mais" element={<Rota><Mais /></Rota>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
