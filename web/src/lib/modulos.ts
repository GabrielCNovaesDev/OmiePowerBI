// Telas que podem ser ligadas/desligadas por empresa (ops.aplicativo.modulos_desativados).
// O Resumo é a página inicial e fica sempre ligado; "Qualidade & Sync" não é módulo
// de empresa: só aparece para o papel desenvolvedor.

export type ModuloId =
  | "saldo"
  | "fluxo"
  | "fluxo_previsto"
  | "fluxo_livre"
  | "resultado"
  | "dre"
  | "previsto"
  | "receitas"
  | "custos"
  | "despesas"
  | "nfs"
  | "analise_vendas"
  | "key_accounts"
  | "qa"
  | "validacao"
  | "check"
  | "diario"
  | "mensal"
  | "receber"
  | "pagar"
  | "titulos"
  | "extrato";

export type Modulo = {
  id: ModuloId;
  label: string;
  grupo: "Dashboards" | "Relatórios";
  // Rota da tela; módulos sem rota são partes de outra tela.
  href?: string;
  descricao?: string;
  // Tela feita para empresas específicas: fica desligada até ser ligada na empresa
  // (ops.aplicativo.modulos_ativados).
  optIn?: boolean;
};

export const MODULOS: Modulo[] = [
  { id: "saldo", label: "Saldo", grupo: "Dashboards", href: "/saldo" },
  { id: "fluxo", label: "Fluxo de Caixa", grupo: "Dashboards", href: "/fluxo" },
  {
    id: "fluxo_previsto",
    label: "Fluxo de Caixa — Previsto",
    grupo: "Dashboards",
    descricao: "Modos Previsto e Atual + Previsto dentro do Fluxo de Caixa",
  },
  { id: "fluxo_livre", label: "Fluxo de Caixa Livre", grupo: "Dashboards", href: "/fluxo-livre" },
  { id: "resultado", label: "Resultados", grupo: "Dashboards", href: "/resultado" },
  { id: "dre", label: "DRE", grupo: "Dashboards", href: "/dre" },
  { id: "previsto", label: "Previsto x Realizado", grupo: "Dashboards", href: "/previsto" },
  { id: "receitas", label: "Receitas", grupo: "Dashboards", href: "/receitas" },
  { id: "custos", label: "Custos", grupo: "Dashboards", href: "/custos" },
  { id: "despesas", label: "Despesas", grupo: "Dashboards", href: "/despesas" },
  { id: "nfs", label: "NFs", grupo: "Dashboards", href: "/nfs" },
  {
    id: "analise_vendas",
    label: "Análise das Vendas",
    grupo: "Dashboards",
    href: "/analise-vendas",
    descricao: "Vendas por NF-e, produtos, preço e custo, produção e municípios (carrega NF-e, OPs e estoque)",
    optIn: true,
  },
  {
    id: "key_accounts",
    label: "Key Accounts",
    grupo: "Dashboards",
    href: "/key-accounts",
    descricao: "Recebíveis das grandes redes: descontos, devoluções e antecipação",
    optIn: true,
  },
  { id: "qa", label: "Q&A", grupo: "Dashboards", href: "/qa" },
  { id: "validacao", label: "Validação Omie", grupo: "Relatórios", href: "/validacao" },
  { id: "check", label: "Check Panel", grupo: "Relatórios", href: "/check" },
  { id: "diario", label: "Relatório Diário", grupo: "Relatórios", href: "/diario" },
  { id: "mensal", label: "Relatório Mensal", grupo: "Relatórios", href: "/mensal" },
  { id: "receber", label: "Contas a receber", grupo: "Relatórios", href: "/receber" },
  { id: "pagar", label: "Contas a pagar", grupo: "Relatórios", href: "/pagar" },
  { id: "titulos", label: "Lançamentos", grupo: "Relatórios", href: "/titulos" },
  { id: "extrato", label: "Extrato", grupo: "Relatórios", href: "/extrato" },
];

const IDS = new Set<string>(MODULOS.map((m) => m.id));

export const MODULOS_OPT_IN: string[] = MODULOS.filter((m) => m.optIn).map((m) => m.id);

// SQL dos módulos desligados de ops.aplicativo (alias "a"): os gravados como
// desligados + os opcionais que a empresa não ligou. Parâmetro: MODULOS_OPT_IN.
export function modulosDesligadosSql(alias: string, param: string): string {
  return `ARRAY(SELECT DISTINCT x FROM unnest(${alias}.modulos_desativados || ARRAY(
    SELECT unnest(${param}::text[]) EXCEPT SELECT unnest(${alias}.modulos_ativados))) AS x)`;
}

export const ROTA_DESENVOLVEDOR = "/sync";

export function isModuloId(value: string): value is ModuloId {
  return IDS.has(value);
}

export function moduloDaRota(pathname: string): ModuloId | null {
  const hit = MODULOS.find((m) => m.href && (pathname === m.href || pathname.startsWith(`${m.href}/`)));
  return hit?.id ?? null;
}

// Rotas que o menu deve esconder para o usuário atual.
export function rotasOcultas(desativados: string[], desenvolvedor: boolean): string[] {
  const off = new Set(desativados);
  const rotas = MODULOS.filter((m) => m.href && off.has(m.id)).map((m) => m.href!);
  if (!desenvolvedor) rotas.push(ROTA_DESENVOLVEDOR);
  return rotas;
}
