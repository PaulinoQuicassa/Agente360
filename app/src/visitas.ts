import { useEffect, useState } from "react";
import { ControlodevisitasAgentesService } from "./generated";
import { mesmaPessoaQue, tempoRelativo, type ActividadeRecente } from "./sharepoint";
import type {
  OPCOES_FLYBANNER,
  OPCOES_MERCHANDISING,
  OPCOES_PLACA_PONTO_ZAP,
  OPCOES_STOCK_BOXES,
  OPCOES_TEM_NAO_TEM,
  OPCOES_USA_MOBILE,
  OPCOES_ZAPADINHAS_PONTOS,
  TipoAgenteVisita,
  TipoVisita,
} from "./sharepoint";

/**
 * Lista SharePoint "Controlo de visitas Agentes" (site AgentesAO): ~56 000
 * registos em uso diário, onde cada item é a visita e o checklist juntos.
 * Só "Datadavisita", "Created" e "Modified" estão indexadas — qualquer filtro
 * tem de começar por uma delas ou o SharePoint recusa acima dos 5000 itens.
 */
export const MENSAGEM_ERRO_GRAVACAO = "Não foi possível guardar os dados. Verifique a ligação e tente novamente.";

type Flybanner = (typeof OPCOES_FLYBANNER)[number];
type Merchandising = (typeof OPCOES_MERCHANDISING)[number];
type PlacaPontoZap = (typeof OPCOES_PLACA_PONTO_ZAP)[number];
type TemNaoTem = (typeof OPCOES_TEM_NAO_TEM)[number];
type StockBoxes = (typeof OPCOES_STOCK_BOXES)[number];
type ZapadinhasPontos = (typeof OPCOES_ZAPADINHAS_PONTOS)[number];
type UsaMobile = (typeof OPCOES_USA_MOBILE)[number];

export interface DadosVisita {
  codigoAgente: number;
  tipoAgente: TipoAgenteVisita;
  tipoVisita: TipoVisita;
  nomeParceiro: string;
  contactoAgente: string;
  pontosVenda: string;
  observacoes: string;
  latitude: number;
  longitude: number;
}

export interface DadosChecklist {
  flybanner: Flybanner;
  merchandising: Merchandising;
  placaPontoZap: PlacaPontoZap;
  pendurantes: TemNaoTem;
  boxeDemonstracao: TemNaoTem;
  pinturaParede: TemNaoTem;
  stockDeBoxes: StockBoxes;
  zapadinhasPontos: ZapadinhasPontos;
  usaZapAgentesMobile: UsaMobile;
  ussd: boolean;
  antigoMobile: boolean;
  novoMobile: boolean;
  web: boolean;
  observacao: string;
  proximaVisita: string;
}

export interface Visita {
  id: number;
  codigoAgente: number;
  nomeParceiro: string;
  tipoAgente: string;
  tiposVisita: string[];
  dataVisita: string;
  /** Created do SharePoint — melhor para “há X min” na actividade recente. */
  criadoEm: string;
  proximaVisita: string;
  latitude?: number;
  longitude?: number;
  contactoAgente?: number;
  pontosVenda?: number;
  observacao: string;
  utilizador: string;
  emailAutor?: string;
  flybanner: string;
  merchandising: string;
  placaPontoZap: string;
  pendurantes: string;
  boxeDemonstracao: string;
  pinturaParede: string;
  stockDeBoxes: string;
  zapadinhas: string[];
  usaZapAgentesMobile: string[];
  ussd: boolean;
  antigoMobile: boolean;
  novoMobile: boolean;
  web: boolean;
  /** Um item sem nenhuma resposta de checklist é uma visita por completar. */
  temChecklist: boolean;
}

/** O conector devolve escolhas como {Value, Id}; o REST puro devolve a string. */
function valorEscolha(bruto: unknown): string {
  if (typeof bruto === "string") return bruto;
  if (bruto && typeof bruto === "object" && "Value" in bruto) {
    return String((bruto as { Value?: unknown }).Value ?? "");
  }
  return "";
}

function valoresEscolha(bruto: unknown): string[] {
  if (Array.isArray(bruto)) return bruto.map(valorEscolha).filter(Boolean);
  const unico = valorEscolha(bruto);
  return unico ? [unico] : [];
}

function apenasData(iso: string): string {
  if (!iso) return "";
  return iso.slice(0, 10);
}

/** Data civil do dispositivo (Angola), não a data UTC de toISOString(). */
function dataCivil(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function mapearAutor(bruto: Record<string, unknown>): { nome: string; email?: string } {
  const autor = bruto.Author as
    | { DisplayName?: string; Title?: string; Email?: string; EMail?: string; Claims?: string }
    | string
    | undefined;
  if (!autor) return { nome: "" };
  if (typeof autor === "string") return { nome: autor };
  const emailDirecto = (autor.Email ?? autor.EMail ?? "").trim();
  const claims = autor.Claims?.trim() ?? "";
  const emailClaims = claims.includes("@") ? claims.replace(/^.*\|/, "").trim() : "";
  return {
    nome: (autor.DisplayName ?? autor.Title ?? "").trim(),
    email: emailDirecto || emailClaims || undefined,
  };
}

function mapearVisita(bruto: Record<string, unknown>): Visita {
  const flybanner = valorEscolha(bruto.Flybanner);
  const merchandising = valorEscolha(bruto.Marchadising);
  const placaPontoZap = valorEscolha(bruto.PlacapontoZap);
  const stockDeBoxes = valorEscolha(bruto.StockdeBoxes);
  const zapadinhas = valoresEscolha(bruto.Zapadinhas);
  const autor = mapearAutor(bruto);

  return {
    id: Number(bruto.ID) || 0,
    codigoAgente: Number(bruto.Codigo) || 0,
    nomeParceiro: String(bruto.Nomedoparceiro ?? ""),
    tipoAgente: valorEscolha(bruto.Agente),
    tiposVisita: valoresEscolha(bruto.TiposdeVisitas),
    dataVisita: String(bruto.Datadavisita ?? bruto.Created ?? ""),
    criadoEm: String(bruto.Created ?? bruto.Datadavisita ?? ""),
    proximaVisita: String(bruto.DatadaPr_x00f3_ximaVisita ?? ""),
    latitude: typeof bruto.Latitude === "number" ? bruto.Latitude : undefined,
    longitude: typeof bruto.Longitude === "number" ? bruto.Longitude : undefined,
    contactoAgente: typeof bruto.ContactodoAgente === "number" ? bruto.ContactodoAgente : undefined,
    pontosVenda: typeof bruto.N_x00ba_depontosdevenda === "number" ? bruto.N_x00ba_depontosdevenda : undefined,
    observacao: String(bruto.Observa_x00e7__x00e3_o ?? ""),
    utilizador: autor.nome,
    emailAutor: autor.email,
    flybanner,
    merchandising,
    placaPontoZap,
    pendurantes: valorEscolha(bruto.PendurantesAbertoefechado),
    boxeDemonstracao: valorEscolha(bruto.Boxedemostra_x00e7__x00e3_o),
    pinturaParede: valorEscolha(bruto.PinturadeParede),
    stockDeBoxes,
    zapadinhas,
    usaZapAgentesMobile: valoresEscolha(bruto.MeiosdigitaisusadopeloAgente),
    ussd: bruto.UsaMeiodecarregamentoUSSD === true,
    antigoMobile: bruto.UsaoantigoZapAgentesMobile === true,
    novoMobile: bruto.UsaonovoZapAgentesMobile === true,
    web: bruto.UsaZapAgentesWeb === true,
    temChecklist: Boolean(flybanner || merchandising || placaPontoZap || stockDeBoxes || zapadinhas.length),
  };
}

/**
 * As colunas de escolha múltipla exigem a anotação de tipo do conector; sem
 * ela o SharePoint rejeita o array. Os tipos gerados declaram estes campos
 * como objecto único, pelo que o payload é montado à parte e convertido no
 * ponto de chamada.
 */
const TIPO_COLECCAO_ESCOLHA = "#Collection(Microsoft.Azure.Connectors.SharePoint.SPListExpandedReference)";

function escolhaMultipla(campo: string, valores: readonly string[]): Record<string, unknown> {
  return {
    [`${campo}@odata.type`]: TIPO_COLECCAO_ESCOLHA,
    [campo]: valores.map((Value) => ({ Value })),
  };
}

function numeroOuIndefinido(texto: string): number | undefined {
  const digitos = texto.replace(/\D/g, "");
  if (!digitos) return undefined;
  const n = Number(digitos);
  return Number.isFinite(n) ? n : undefined;
}

/** Contacto numérico da lista de visitas → texto para ecrãs. */
export function contactoVisitaComoTexto(valor?: number): string {
  if (valor == null || !Number.isFinite(valor)) return "";
  return String(Math.trunc(valor));
}

/**
 * Cria o item logo na submissão do ecrã Visitar, para que a localização e a
 * hora reais do local fiquem gravadas mesmo que o checklist não chegue a ser
 * preenchido. Os quatro booleanos são obrigatórios na lista e ficam a falso
 * até o checklist os confirmar.
 */
export async function criarVisita(dados: DadosVisita): Promise<number> {
  const hoje = dataCivil();
  const payload: Record<string, unknown> = {
    Codigo: dados.codigoAgente,
    Nomedoparceiro: dados.nomeParceiro.trim() || undefined,
    Agente: dados.tipoAgente,
    Datadavisita: hoje,
    Latitude: dados.latitude,
    Longitude: dados.longitude,
    ContactodoAgente: numeroOuIndefinido(dados.contactoAgente),
    N_x00ba_depontosdevenda: numeroOuIndefinido(dados.pontosVenda),
    Observa_x00e7__x00e3_o: dados.observacoes.trim() || undefined,
    UsaMeiodecarregamentoUSSD: false,
    UsaZapAgentesWeb: false,
    UsaonovoZapAgentesMobile: false,
    UsaoantigoZapAgentesMobile: false,
    ...escolhaMultipla("TiposdeVisitas", [dados.tipoVisita]),
  };

  const resultado = await ControlodevisitasAgentesService.create(payload as never);
  if (!resultado.success || !resultado.data) {
    throw resultado.error ?? new Error(MENSAGEM_ERRO_GRAVACAO);
  }
  invalidarCacheResumoVisitas();
  return Number(resultado.data.ID) || 0;
}

export async function obterVisita(id: number): Promise<Visita | null> {
  if (!id) return null;
  const resultado = await ControlodevisitasAgentesService.get(String(id));
  if (!resultado.success || !resultado.data) return null;
  return mapearVisita(resultado.data as unknown as Record<string, unknown>);
}

export interface DadosActualizarVisita {
  tipoAgente?: TipoAgenteVisita;
  tipoVisita?: TipoVisita;
  nomeParceiro?: string;
  contactoAgente?: string;
  pontosVenda?: string;
  observacoes?: string;
  latitude?: number;
  longitude?: number;
  dataVisita?: string;
}

/**
 * Actualiza campos da visita e, opcionalmente, do checklist no mesmo item.
 * A observação do formulário de visita substitui o campo Observação completo
 * quando enviada (na edição o consultor vê o texto já unificado).
 */
export async function actualizarVisita(
  id: number,
  dados: DadosActualizarVisita,
  checklist?: Partial<DadosChecklist>,
): Promise<Visita> {
  if (!id) throw new Error(MENSAGEM_ERRO_GRAVACAO);

  const payload: Record<string, unknown> = {};
  if (dados.tipoAgente) payload.Agente = dados.tipoAgente;
  if (dados.tipoVisita) Object.assign(payload, escolhaMultipla("TiposdeVisitas", [dados.tipoVisita]));
  if (dados.nomeParceiro !== undefined) payload.Nomedoparceiro = dados.nomeParceiro.trim() || undefined;
  if (dados.contactoAgente !== undefined) {
    payload.ContactodoAgente = numeroOuIndefinido(dados.contactoAgente);
  }
  if (dados.pontosVenda !== undefined) {
    payload.N_x00ba_depontosdevenda = numeroOuIndefinido(dados.pontosVenda);
  }
  if (dados.observacoes !== undefined) {
    payload.Observa_x00e7__x00e3_o = dados.observacoes.trim() || undefined;
  }
  if (dados.latitude != null) payload.Latitude = dados.latitude;
  if (dados.longitude != null) payload.Longitude = dados.longitude;
  if (dados.dataVisita) payload.Datadavisita = apenasData(dados.dataVisita);

  if (checklist) {
    if (checklist.flybanner) payload.Flybanner = checklist.flybanner;
    if (checklist.merchandising) payload.Marchadising = checklist.merchandising;
    if (checklist.placaPontoZap) payload.PlacapontoZap = checklist.placaPontoZap;
    if (checklist.pendurantes) payload.PendurantesAbertoefechado = checklist.pendurantes;
    if (checklist.boxeDemonstracao) payload.Boxedemostra_x00e7__x00e3_o = checklist.boxeDemonstracao;
    if (checklist.pinturaParede) payload.PinturadeParede = checklist.pinturaParede;
    if (checklist.stockDeBoxes) payload.StockdeBoxes = checklist.stockDeBoxes;
    if (checklist.ussd !== undefined) payload.UsaMeiodecarregamentoUSSD = checklist.ussd;
    if (checklist.antigoMobile !== undefined) payload.UsaoantigoZapAgentesMobile = checklist.antigoMobile;
    if (checklist.novoMobile !== undefined) payload.UsaonovoZapAgentesMobile = checklist.novoMobile;
    if (checklist.web !== undefined) payload.UsaZapAgentesWeb = checklist.web;
    if (checklist.proximaVisita !== undefined) {
      payload.DatadaPr_x00f3_ximaVisita = checklist.proximaVisita || undefined;
    }
    if (checklist.observacao !== undefined && dados.observacoes === undefined) {
      payload.Observa_x00e7__x00e3_o = checklist.observacao.trim() || undefined;
    }
    if (checklist.zapadinhasPontos) {
      Object.assign(payload, escolhaMultipla("Zapadinhas", [checklist.zapadinhasPontos]));
    }
    if (checklist.usaZapAgentesMobile) {
      Object.assign(
        payload,
        escolhaMultipla("MeiosdigitaisusadopeloAgente", [checklist.usaZapAgentesMobile]),
      );
    }
  }

  const resultado = await ControlodevisitasAgentesService.update(String(id), payload as never);
  if (!resultado.success) {
    throw resultado.error ?? new Error(MENSAGEM_ERRO_GRAVACAO);
  }
  invalidarCacheResumoVisitas();
  const actualizada = await obterVisita(id);
  if (!actualizada) throw new Error(MENSAGEM_ERRO_GRAVACAO);
  return actualizada;
}

/**
 * Completa o item criado pelo ecrã Visitar. A lista só tem um campo de
 * observação, por isso a nota do checklist é acrescentada à da visita em vez
 * de a substituir.
 */
export async function guardarChecklist(idVisita: number, dados: DadosChecklist): Promise<void> {
  const existente = await ControlodevisitasAgentesService.get(String(idVisita));
  const observacaoVisita = existente.success ? String(existente.data?.Observa_x00e7__x00e3_o ?? "") : "";
  const nota = dados.observacao.trim();
  const observacao = [observacaoVisita.trim(), nota].filter(Boolean).join("\n");

  const payload: Record<string, unknown> = {
    Flybanner: dados.flybanner,
    Marchadising: dados.merchandising,
    PlacapontoZap: dados.placaPontoZap,
    PendurantesAbertoefechado: dados.pendurantes,
    Boxedemostra_x00e7__x00e3_o: dados.boxeDemonstracao,
    PinturadeParede: dados.pinturaParede,
    StockdeBoxes: dados.stockDeBoxes,
    UsaMeiodecarregamentoUSSD: dados.ussd,
    UsaoantigoZapAgentesMobile: dados.antigoMobile,
    UsaonovoZapAgentesMobile: dados.novoMobile,
    UsaZapAgentesWeb: dados.web,
    DatadaPr_x00f3_ximaVisita: dados.proximaVisita || undefined,
    Observa_x00e7__x00e3_o: observacao || undefined,
    ...escolhaMultipla("Zapadinhas", [dados.zapadinhasPontos]),
    ...escolhaMultipla("MeiosdigitaisusadopeloAgente", [dados.usaZapAgentesMobile]),
  };

  const resultado = await ControlodevisitasAgentesService.update(String(idVisita), payload as never);
  if (!resultado.success) {
    throw resultado.error ?? new Error(MENSAGEM_ERRO_GRAVACAO);
  }
  invalidarCacheResumoVisitas();
}

/**
 * "Codigo" não está indexada e o SharePoint recusa indexá-la enquanto a lista
 * estiver acima do limite de 5000 itens. A alternativa é atacar sempre pela
 * "Datadavisita", que está indexada: um mês de visitas cabe folgadamente no
 * limite, e as janelas correm em paralelo para custarem um só tempo de ida e
 * volta.
 */
const MESES_HISTORICO = 12;

function primeiroDiaDoMes(base: Date, deslocamento: number): string {
  return dataCivil(new Date(base.getFullYear(), base.getMonth() + deslocamento, 1));
}

function filtroPeriodo(inicio: string, fim: string): string {
  return `Datadavisita ge '${inicio}T00:00:00Z' and Datadavisita lt '${fim}T00:00:00Z'`;
}

/** Visitas do consultor logado (Author) — filtro no cliente; OData Author/Codigo falha na lista. */
export function visitaDoConsultor(
  visita: Pick<Visita, "utilizador" | "emailAutor">,
  utilizador: { nome: string; email: string },
): boolean {
  const emailVisita = visita.emailAutor?.trim().toLowerCase();
  const emailSessao = utilizador.email.trim().toLowerCase();
  if (emailVisita && emailSessao && emailVisita === emailSessao) return true;
  return mesmaPessoaQue(visita.utilizador, utilizador);
}

interface OpcoesJanelasVisitas {
  campos?: string[];
  utilizador?: { nome: string; email: string } | null;
  codigoAgente?: number;
}

async function porJanelasMensais(meses: number, opcoes: OpcoesJanelasVisitas = {}): Promise<Visita[]> {
  const hoje = new Date();
  const janelas = Array.from({ length: meses }, (_, i) => [primeiroDiaDoMes(hoje, -i), primeiroDiaDoMes(hoje, 1 - i)]);

  const paginas: Awaited<ReturnType<typeof ControlodevisitasAgentesService.getAll>>[] = [];
  for (const [inicio, fim] of janelas) {
    try {
      paginas.push(
        await Promise.race([
          ControlodevisitasAgentesService.getAll({
            top: 1500,
            orderBy: ["Datadavisita desc"],
            select: opcoes.campos,
            filter: filtroPeriodo(inicio, fim),
          }),
          new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error("Tempo esgotado ao carregar visitas")), 12000),
          ),
        ]),
      );
    } catch {
      /* um mês falhou — os outros continuam; o resumo não bloqueia o arranque */
    }
  }

  if (paginas.every((p) => !p.success)) {
    throw paginas[0]?.error ?? new Error("Falha ao carregar visitas");
  }

  let lista = paginas
    .filter((p) => p.success)
    .flatMap((p) => p.data.map((r) => mapearVisita(r as unknown as Record<string, unknown>)));

  if (opcoes.utilizador?.nome || opcoes.utilizador?.email) {
    lista = lista.filter((v) => visitaDoConsultor(v, opcoes.utilizador!));
  }
  if (opcoes.codigoAgente) {
    lista = lista.filter((v) => v.codigoAgente === opcoes.codigoAgente);
  }

  return lista.sort((a, b) => b.dataVisita.localeCompare(a.dataVisita));
}

export function visitasDoAgente(
  codigoAgente: number,
  utilizador?: { nome: string; email: string } | null,
): Promise<Visita[]> {
  return porJanelasMensais(MESES_HISTORICO, { utilizador, codigoAgente });
}

export interface ResumoVisitas {
  hoje: number;
  esteMes: number;
  mesAnterior: number;
  proximos7Dias: number;
  /** Agentes distintos (código) com visita registada no mês corrente. */
  agentesVisitadosEsteMes: number;
  /** Próxima visita agendada para hoje (campo DatadaPróximaVisita). */
  agendadosHoje: number;
}

/**
 * Duas janelas chegam: o mês corrente dá as contagens e o anterior a
 * comparação, truncada ao mesmo dia do mês para não medir onze dias contra
 * trinta. As próximas visitas saem das datas agendadas nesses registos,
 * porque "DatadaPróximaVisita" também não está indexada e não pode liderar
 * um filtro.
 */
function calcularResumoVisitas(visitas: Visita[]): ResumoVisitas {
  const agora = new Date();
  const hoje = dataCivil(agora);
  const inicioMes = primeiroDiaDoMes(agora, 0);
  const inicioMesAnterior = primeiroDiaDoMes(agora, -1);
  const mesmoDiaMesAnterior = `${inicioMesAnterior.slice(0, 8)}${hoje.slice(8)}`;
  const daqui7Dias = dataCivil(new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() + 7));
  const visitasNoMes = visitas.filter((v) => apenasData(v.dataVisita) >= inicioMes);
  const agentesVisitadosEsteMes = new Set(
    visitasNoMes.map((v) => v.codigoAgente).filter((c) => c > 0),
  ).size;

  return {
    hoje: visitas.filter((v) => apenasData(v.dataVisita) === hoje).length,
    esteMes: visitasNoMes.length,
    mesAnterior: visitas.filter((v) => {
      const d = apenasData(v.dataVisita);
      return d >= inicioMesAnterior && d <= mesmoDiaMesAnterior;
    }).length,
    proximos7Dias: visitas.filter((v) => {
      const d = apenasData(v.proximaVisita);
      return d >= hoje && d <= daqui7Dias;
    }).length,
    agentesVisitadosEsteMes,
    agendadosHoje: visitas.filter((v) => apenasData(v.proximaVisita) === hoje).length,
  };
}

export async function resumoVisitas(utilizador: { nome: string; email: string }): Promise<ResumoVisitas> {
  if (!utilizador.nome.trim() && !utilizador.email.trim()) {
    return { hoje: 0, esteMes: 0, mesAnterior: 0, proximos7Dias: 0, agentesVisitadosEsteMes: 0, agendadosHoje: 0 };
  }
  const visitas = await porJanelasMensais(2, { utilizador });
  return calcularResumoVisitas(visitas);
}

/** Entradas do feed “Actividade Recente” a partir das visitas do consultor. */
export function actividadesDeVisitas(
  visitas: Visita[],
  nomesPorCodigo?: Map<number, string>,
  limite = 20,
): ActividadeRecente[] {
  return [...visitas]
    .sort((a, b) => {
      const ta = new Date(a.criadoEm || a.dataVisita).getTime();
      const tb = new Date(b.criadoEm || b.dataVisita).getTime();
      if (tb !== ta) return tb - ta;
      return b.id - a.id;
    })
    .slice(0, limite)
    .map((v) => {
      const em = v.criadoEm || v.dataVisita;
      const nome = nomesPorCodigo?.get(v.codigoAgente) || v.nomeParceiro;
      return {
        id: v.id,
        codigoAgente: v.codigoAgente,
        tipo: "visitado" as const,
        titulo: `Visita · ${v.codigoAgente}`,
        subtitulo: [nome, v.tiposVisita[0]].filter(Boolean).join(" · "),
        quando: tempoRelativo(em),
        em,
      };
    });
}

export function agentesPorVisitar(totalCarteira: number, agentesVisitadosEsteMes: number): number {
  if (totalCarteira <= 0) return 0;
  return Math.max(0, totalCarteira - agentesVisitadosEsteMes);
}

type PacoteResumoVisitas = { resumo: ResumoVisitas; visitas: Visita[] };

let promessaResumo: Promise<PacoteResumoVisitas> | null = null;
let chaveResumoAtiva = "";
let resumoEmCache: ResumoVisitas | null = null;
let visitasResumoEmCache: Visita[] = [];

async function carregarResumoVisitas(utilizador: { nome: string; email: string }): Promise<PacoteResumoVisitas> {
  const chave = `${utilizador.nome}\0${utilizador.email}`;
  if (promessaResumo && chaveResumoAtiva === chave) return promessaResumo;
  chaveResumoAtiva = chave;
  promessaResumo = (async () => {
    if (!utilizador.nome.trim() && !utilizador.email.trim()) {
      const vazio: PacoteResumoVisitas = {
        resumo: { hoje: 0, esteMes: 0, mesAnterior: 0, proximos7Dias: 0, agentesVisitadosEsteMes: 0, agendadosHoje: 0 },
        visitas: [],
      };
      resumoEmCache = vazio.resumo;
      visitasResumoEmCache = [];
      return vazio;
    }
    const visitas = await porJanelasMensais(2, { utilizador });
    const resumo = calcularResumoVisitas(visitas);
    resumoEmCache = resumo;
    visitasResumoEmCache = visitas;
    return { resumo, visitas };
  })().catch((e) => {
    promessaResumo = null;
    throw e;
  });
  return promessaResumo;
}

export function invalidarCacheResumoVisitas() {
  promessaResumo = null;
  chaveResumoAtiva = "";
  resumoEmCache = null;
  visitasResumoEmCache = [];
}

export function useResumoVisitas(
  utilizador: { nome: string; email: string } | null,
  opcoes?: { adiarMs?: number; activo?: boolean },
): { resumo: ResumoVisitas | null; visitas: Visita[]; carregando: boolean; erro: boolean } {
  const adiarMs = opcoes?.adiarMs ?? 0;
  const activo = opcoes?.activo ?? true;
  const [resumo, setResumo] = useState<ResumoVisitas | null>(() => resumoEmCache);
  const [visitas, setVisitas] = useState<Visita[]>(() => visitasResumoEmCache);
  const [carregando, setCarregando] = useState(() => activo && !resumoEmCache);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    let cancelado = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    if (!activo) {
      setCarregando(false);
      return () => {
        cancelado = true;
      };
    }

    if (!utilizador?.nome && !utilizador?.email) {
      setResumo(null);
      setVisitas([]);
      setCarregando(true);
      setErro(false);
      return () => {
        cancelado = true;
      };
    }

    // Mostra cache de imediato, mas volta a pedir ao SharePoint — senão a
    // dashboard fica com "Visitas hoje" antigo depois de gravar uma visita.
    if (resumoEmCache) {
      setResumo(resumoEmCache);
      setVisitas(visitasResumoEmCache);
      setCarregando(false);
    }

    const executar = () => {
      if (!resumoEmCache) setCarregando(true);
      setErro(false);
      // Força novo pedido (o write já invalidou; ao reabrir a home também).
      promessaResumo = null;
      chaveResumoAtiva = "";
      carregarResumoVisitas(utilizador)
        .then((dados) => {
          if (!cancelado) {
            setResumo(dados.resumo);
            setVisitas(dados.visitas);
            setCarregando(false);
          }
        })
        .catch(() => {
          if (!cancelado) {
            setErro(true);
            setCarregando(false);
          }
        });
    };

    if (adiarMs > 0) timer = setTimeout(executar, adiarMs);
    else executar();

    return () => {
      cancelado = true;
      if (timer) clearTimeout(timer);
    };
  }, [activo, adiarMs, utilizador?.nome, utilizador?.email]);

  return { resumo, visitas, carregando, erro };
}

interface EstadoVisitas {
  visitas: Visita[];
  carregando: boolean;
  erro: boolean;
  tentarNovamente: () => void;
}

export function useVisitasDoAgente(
  codigoAgente: number,
  utilizador: { nome: string; email: string } | null,
): EstadoVisitas {
  const [visitas, setVisitas] = useState<Visita[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    let cancelado = false;
    setCarregando(true);
    setErro(false);
    if (!utilizador?.nome && !utilizador?.email) {
      setVisitas([]);
      setCarregando(true);
      return () => {
        cancelado = true;
      };
    }
    visitasDoAgente(codigoAgente, utilizador)
      .then((dados) => {
        if (!cancelado) {
          setVisitas(dados);
          setCarregando(false);
        }
      })
      .catch(() => {
        if (!cancelado) {
          setErro(true);
          setCarregando(false);
        }
      });
    return () => {
      cancelado = true;
    };
  }, [codigoAgente, tentativa, utilizador?.nome, utilizador?.email]);

  return { visitas, carregando, erro, tentarNovamente: () => setTentativa((t) => t + 1) };
}
