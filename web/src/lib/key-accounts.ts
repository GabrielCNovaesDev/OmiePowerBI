// Detalhamento de Key Accounts: vendas pelas NF-e (fato.nf / fato.nf_item),
// produção pelas OPs e recebíveis das grandes redes (títulos, baixas e as contas
// DESCONTO / DEVOLUÇÕES do extrato). Regras replicam as planilhas dos contadores
// da DI PRIMO ("EVOLUÇÃO DAS VENDAS" e "Recebimentos das grandes redes").

import { cacheDados } from "./cache-dados";
import { query } from "./db";
import { todayISO } from "./period";

// ── Redes (pela raiz do CNPJ, como em marcas.ts) ────────────────────────────

export type Rede = {
  id: string;
  nome: string;
  sigla: string;
  cor: string;
  logo?: string;
  raizes: string[];
  // Cadastro sem CNPJ: reconhece pelo nome (regex POSIX sobre maiúsculas sem acento).
  nomeRe?: string;
  // Rede com acordo comercial (desconto contratual, portal, antecipação): entra no
  // rateio das transferências sem cliente para as contas DESCONTO/DEVOLUÇÕES.
  contrato?: boolean;
  // % do acordo sobre a nota (desconto contratual): identifica o desconto sem descrição.
  acordo?: number;
};

export const REDES: Rede[] = [
  { id: "gbarbosa", nome: "GBarbosa (Cencosud)", sigla: "GB", cor: "#E30613", logo: "/logos/clientes/gbarbosa.png", raizes: ["39346861", "09182947"], nomeRe: "GBARBOSA|CENCOSUD", contrato: true },
  { id: "atakarejo", nome: "Atakarejo", sigla: "AT", cor: "#1F2A6B", logo: "/logos/clientes/atakarejo.jpg", raizes: ["73849952"], nomeRe: "ATAKAREJO", contrato: true, acordo: 0.05 },
  { id: "assai", nome: "Assaí (Sendas)", sigla: "AS", cor: "#0D4C92", logo: "/logos/clientes/assai.png", raizes: ["06057223"], nomeRe: "SENDAS|ASSAI", contrato: true, acordo: 0.035 },
  { id: "mateus", nome: "Mateus", sigla: "M", cor: "#E30613", logo: "/logos/clientes/mateus.png", raizes: ["03995515"], nomeRe: "MATEUS SUPERMERCADOS", contrato: true },
  { id: "bombom", nome: "Supermercado Bombom", sigla: "BB", cor: "#7C3AED", logo: "/logos/clientes/bombom.png", raizes: ["04136442"], nomeRe: "BOMBOM" },
  { id: "kibarato", nome: "Ki Barato", sigla: "KB", cor: "#F59E0B", logo: "/logos/clientes/kibarato.png", raizes: ["32860231"], nomeRe: "KI BARATO", contrato: true },
  { id: "ekal", nome: "Ekal Distribuidora", sigla: "EK", cor: "#0EA5A4", logo: "/logos/clientes/ekal.png", raizes: ["28870097"], nomeRe: "EKAL DISTRIBUIDORA" },
  { id: "megga", nome: "Megga Distribuidora", sigla: "MG", cor: "#2563EB", logo: "/logos/clientes/megga.png", raizes: ["07488144"], nomeRe: "MEGGA DISTRIBUIDORA" },
  { id: "jpeixoto", nome: "J. Peixoto", sigla: "JP", cor: "#16A34A", logo: "/logos/clientes/jpeixoto.png", raizes: ["35695317"], nomeRe: "J\\.? ?PEIXOTO" },
  { id: "petrox", nome: "Petrox", sigla: "PX", cor: "#DC2626", logo: "/logos/clientes/petrox.png", raizes: ["05297480"], nomeRe: "PETROX" },
];

export const OUTROS = { id: "outros", nome: "Demais clientes", sigla: "+", cor: "#94A3B8", raizes: [] } satisfies Rede;
export const NAO_ATRIBUIDO = { id: "nao_atribuido", nome: "Sem rede identificada", sigla: "?", cor: "#CBD5E1", raizes: [] } satisfies Rede;

export function redePorId(id: string | null | undefined): Rede {
  return REDES.find((r) => r.id === id) ?? (id === NAO_ATRIBUIDO.id ? NAO_ATRIBUIDO : OUTROS);
}

// CASE SQL: raiz do CNPJ → id da rede; cadastro sem CNPJ, pelo nome.
// Raízes e padrões vêm deste arquivo, nunca do usuário.
function redeCase(cnpjExpr: string, nomeExpr: string): string {
  const raiz = `left(regexp_replace(COALESCE(${cnpjExpr}, ''), '\\D', '', 'g'), 8)`;
  const nome = `translate(upper(COALESCE(${nomeExpr}, '')), 'ÁÀÃÂÉÊÍÓÔÕÚÇ', 'AAAAEEIOOOUC')`;
  const porRaiz = REDES.map((r) => {
    const lista = r.raizes.filter((x) => /^\d{8}$/.test(x)).map((x) => `'${x}'`).join(",");
    return `WHEN ${raiz} IN (${lista}) THEN '${r.id}'`;
  });
  const porNome = REDES.filter((r) => r.nomeRe && !r.nomeRe.includes("'")).map(
    (r) => `WHEN ${raiz} = '' AND ${nome} ~ '${r.nomeRe}' THEN '${r.id}'`
  );
  return `(CASE ${[...porRaiz, ...porNome].join(" ")} ELSE 'outros' END)`;
}

// ── Grupos de produto (mesmos da planilha, pela descrição do item) ──────────

export const GRUPOS = [
  { id: "tradicional", nome: "Tradicional", cor: "#4ea3d9" },
  { id: "integral", nome: "Integral", cor: "#b7793f" },
  { id: "multigraos", nome: "Multigrãos", cor: "#2f9e6b" },
  { id: "zero", nome: "Zero açúcar", cor: "#00c2d4" },
  { id: "zero_lactose", nome: "Zero lactose", cor: "#8b5cf6" },
  { id: "hotdog", nome: "Hot dog", cor: "#e07a3a" },
  { id: "premistura", nome: "Pré-mistura", cor: "#e3b341" },
  { id: "paonettone", nome: "Pãonettone", cor: "#d1495b" },
  { id: "outros", nome: "Outros", cor: "#94a3b8" },
] as const;

export type GrupoId = (typeof GRUPOS)[number]["id"];

const GRUPO_OUTROS = GRUPOS[GRUPOS.length - 1]!;

export function grupoPorId(id: string | null | undefined): (typeof GRUPOS)[number] {
  return GRUPOS.find((g) => g.id === id) ?? GRUPO_OUTROS;
}

const SEM_ACENTO = `translate(upper(COALESCE(i.descricao, '')), 'ÁÀÃÂÄÉÈÊËÍÌÎÏÓÒÕÔÖÚÙÛÜÇ', 'AAAAAEEEEIIIIOOOOOUUUUC')`;
const GRUPO_CASE = `(CASE
  WHEN ${SEM_ACENTO} ~ 'PRE.?MISTURA' THEN 'premistura'
  WHEN ${SEM_ACENTO} ~ 'PAONETTONE|PANETTONE|PAONETONE' THEN 'paonettone'
  WHEN ${SEM_ACENTO} ~ 'LACTOSE' THEN 'zero_lactose'
  WHEN ${SEM_ACENTO} ~ 'ZERO' THEN 'zero'
  WHEN ${SEM_ACENTO} ~ 'MU?I?LTI?GR' THEN 'multigraos'
  WHEN ${SEM_ACENTO} ~ 'INTEGRAL' THEN 'integral'
  WHEN ${SEM_ACENTO} ~ 'HOT ?DOG' THEN 'hotdog'
  WHEN ${SEM_ACENTO} ~ 'TRADICIONAL|ORIGINAL|PAO DE FORMA' THEN 'tradicional'
  ELSE 'outros' END)`;

// Venda = NF de saída não cancelada nem denegada, itens com CFOP de venda
// (x.101–x.103 produção própria/revenda, x.401–x.405 com ST). Bonificação,
// remessa e devolução ao fornecedor ficam fora, como na planilha.
const VENDA_ITENS = `
  SELECT n.app_key, n.data_emissao AS d, n.id_nf, n.codigo_cliente_omie AS cli,
         n.razao_destinatario AS razao, n.cnpj_destinatario AS cnpj,
         ${redeCase("n.cnpj_destinatario", "n.razao_destinatario")} AS rede,
         i.codigo_produto_omie AS prod, i.quantidade AS q, i.valor_total AS v,
         CASE WHEN i.cmc_unitario > 0 THEN i.cmc_unitario * i.quantidade END AS custo,
         ${GRUPO_CASE} AS grupo
  FROM fato.nf n
  JOIN fato.nf_item i ON i.app_key = n.app_key AND i.id_nf = n.id_nf
  WHERE n.app_key = ANY($1::varchar[])
    AND n.tp_nf = '1' AND n.data_cancelamento IS NULL AND COALESCE(n.denegada, 'N') <> 'S'
    AND i.cfop ~ '^[56]\\.(10[1-3]|40[1-5])$'`;

// Custo pela ordem de produção: custo unitário (CMC) com que cada OP deu entrada
// no estoque (fato.estoque_movimento, operação 28), médio por produto e mês. A venda
// usa o custo do mês dela ou, sem produção no mês, o do último mês com produção.
const CUSTO_OP = `custo_op AS (
  SELECT app_key, codigo_produto_omie AS prod, to_char(data, 'YYYY-MM') AS ym,
         SUM(quantidade * cmc) / NULLIF(SUM(quantidade), 0) AS custo
  FROM fato.estoque_movimento
  WHERE app_key = ANY($1::varchar[]) AND operacao = '28' AND tipo = 'entrada'
    AND COALESCE(cancelamento, 'N') <> 'S' AND quantidade > 0 AND cmc > 0
  GROUP BY 1, 2, 3
)`;
const comCustoOp = (alias: string) => `LEFT JOIN LATERAL (
    SELECT c.custo FROM custo_op c
    WHERE c.app_key = ${alias}.app_key AND c.prod = ${alias}.prod AND c.ym <= to_char(${alias}.d, 'YYYY-MM')
    ORDER BY c.ym DESC LIMIT 1
  ) co ON true`;

// Linhas cruas do pg (numeric vem como texto); convertidas logo abaixo de cada consulta.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = Record<string, any>;

// redes/grupos: seleção múltipla (vazio = todos).
export type Filtro = { appKeys: string[]; grupos?: string[]; redes?: string[] };

// Lista da URL ("assai,mateus") → ids válidos, ordenados (a ordem não muda o cache).
export function lerLista(raw: string | undefined, validos: string[]): string[] {
  const ok = new Set(validos);
  return [...new Set((raw ?? "").split(",").map((x) => x.trim()).filter((x) => ok.has(x)))].sort();
}

// Liga/desliga um id na lista e devolve o valor do parâmetro (undefined = sem filtro).
export function alternar(lista: string[] | undefined, id: string): string | undefined {
  const atual = lista ?? [];
  const nova = atual.includes(id) ? atual.filter((x) => x !== id) : [...atual, id];
  return nova.length ? [...nova].sort().join(",") : undefined;
}

// Subconsulta de vendas com os filtros de grupo/rede; devolve SQL e parâmetros ($1 = empresas).
function vendas(f: Filtro): { sql: string; params: unknown[] } {
  const params: unknown[] = [f.appKeys];
  const where: string[] = [];
  if (f.grupos?.length) {
    params.push(f.grupos);
    where.push(`grupo = ANY($${params.length}::text[])`);
  }
  if (f.redes?.length) {
    params.push(f.redes);
    where.push(`rede = ANY($${params.length}::text[])`);
  }
  return { sql: `(SELECT * FROM (${VENDA_ITENS}) x${where.length ? ` WHERE ${where.join(" AND ")}` : ""})`, params };
}

// ── Período ─────────────────────────────────────────────────────────────────

export type Janela = { de: string; ate: string; deAnt: string; ateAnt: string; rotulo: string; ano: number | null };

function menosUmAno(iso: string): string {
  const [y = 0, m = 1, d = 1] = iso.split("-").map(Number);
  const dia = m === 2 && d === 29 ? 28 : d;
  return `${y - 1}-${String(m).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
}

// "2026" = o ano (até hoje, se for o corrente); "12m" = últimos 12 meses.
// A comparação é a mesma janela um ano antes.
export function resolverJanela(raw: string | undefined): Janela {
  const hoje = todayISO();
  const anoAtual = Number(hoje.slice(0, 4));
  if (raw === "12m") {
    const de = `${menosUmAno(hoje).slice(0, 7)}-01`;
    const deAdj = new Date(`${de}T12:00:00`);
    deAdj.setMonth(deAdj.getMonth() + 1);
    const deIso = deAdj.toISOString().slice(0, 10);
    return { de: deIso, ate: hoje, deAnt: menosUmAno(deIso), ateAnt: menosUmAno(hoje), rotulo: "Últimos 12 meses", ano: null };
  }
  const ano = Number(raw) >= 2000 && Number(raw) <= anoAtual ? Number(raw) : anoAtual;
  const ate = ano === anoAtual ? hoje : `${ano}-12-31`;
  return { de: `${ano}-01-01`, ate, deAnt: `${ano - 1}-01-01`, ateAnt: menosUmAno(ate), rotulo: String(ano), ano };
}


// ── Consultas de vendas ─────────────────────────────────────────────────────

export type LinhaMes = { ym: string; valor: number; qtd: number; notas: number; clientes: number; custo: number; valor_com_custo: number };

export const getVendasMensais = cacheDados("ka-vendas-mensais", async (f: Filtro): Promise<LinhaMes[]> => {
  const v = vendas(f);
  const rows = await query<Row>(
    `SELECT to_char(d, 'YYYY-MM') AS ym, SUM(v) AS valor, SUM(q) AS qtd,
            COUNT(DISTINCT id_nf) AS notas, COUNT(DISTINCT cli) AS clientes,
            COALESCE(SUM(custo), 0) AS custo, COALESCE(SUM(v) FILTER (WHERE custo IS NOT NULL), 0) AS valor_com_custo
     FROM ${v.sql} s GROUP BY 1 ORDER BY 1`,
    v.params
  );
  return rows.map((r) => ({
    ym: r.ym,
    valor: Number(r.valor),
    qtd: Number(r.qtd),
    notas: Number(r.notas),
    clientes: Number(r.clientes),
    custo: Number(r.custo),
    valor_com_custo: Number(r.valor_com_custo),
  }));
});

export type LinhaDim = { id: string; valor: number; qtd: number; notas: number; clientes: number; custo: number; valor_com_custo: number; valor_ant: number };

async function porDimensao(dim: "grupo" | "rede", f: Filtro, j: Janela): Promise<LinhaDim[]> {
  const v = vendas(f);
  const p = v.params.length;
  const rows = await query<Row>(
    `SELECT ${dim} AS id,
            SUM(v) FILTER (WHERE d BETWEEN $${p + 1}::date AND $${p + 2}::date) AS valor,
            SUM(q) FILTER (WHERE d BETWEEN $${p + 1}::date AND $${p + 2}::date) AS qtd,
            COUNT(DISTINCT id_nf) FILTER (WHERE d BETWEEN $${p + 1}::date AND $${p + 2}::date) AS notas,
            COUNT(DISTINCT cli) FILTER (WHERE d BETWEEN $${p + 1}::date AND $${p + 2}::date) AS clientes,
            COALESCE(SUM(custo) FILTER (WHERE d BETWEEN $${p + 1}::date AND $${p + 2}::date), 0) AS custo,
            COALESCE(SUM(v) FILTER (WHERE custo IS NOT NULL AND d BETWEEN $${p + 1}::date AND $${p + 2}::date), 0) AS valor_com_custo,
            COALESCE(SUM(v) FILTER (WHERE d BETWEEN $${p + 3}::date AND $${p + 4}::date), 0) AS valor_ant
     FROM ${v.sql} s
     WHERE d BETWEEN $${p + 3}::date AND $${p + 2}::date
     GROUP BY 1`,
    [...v.params, j.de, j.ate, j.deAnt, j.ateAnt]
  );
  return rows
    .map((r) => ({
      id: r.id,
      valor: Number(r.valor ?? 0),
      qtd: Number(r.qtd ?? 0),
      notas: Number(r.notas ?? 0),
      clientes: Number(r.clientes ?? 0),
      custo: Number(r.custo),
      valor_com_custo: Number(r.valor_com_custo),
      valor_ant: Number(r.valor_ant),
    }))
    .sort((a, b) => b.valor - a.valor);
}

export const getVendasPorGrupo = cacheDados("ka-vendas-grupo", (f: Filtro, j: Janela) => porDimensao("grupo", f, j));
export const getVendasPorRede = cacheDados("ka-vendas-rede", (f: Filtro, j: Janela) => porDimensao("rede", f, j));

export type LinhaMunicipio = { cidade: string; uf: string | null; valor: number; clientes: number };

export const getVendasPorMunicipio = cacheDados("ka-vendas-municipio-v2", async (f: Filtro, j: Janela): Promise<LinhaMunicipio[]> => {
  const v = vendas(f);
  const p = v.params.length;
  const rows = await query<Row>(
    // Omie grava "LAGARTO (SE)": tira o "(UF)" do fim, a UF vem da coluna estado.
    `SELECT COALESCE(NULLIF(trim(regexp_replace(upper(c.cidade), '[(][A-Z]{2}[)][[:space:]]*$', '')), ''), 'NÃO INFORMADO') AS cidade,
            upper(c.estado) AS uf,
            SUM(s.v) AS valor, COUNT(DISTINCT s.cli) AS clientes
     FROM ${v.sql} s
     LEFT JOIN dim.cliente c ON c.app_key = s.app_key AND c.codigo_cliente_omie = s.cli
     WHERE s.d BETWEEN $${p + 1}::date AND $${p + 2}::date
     GROUP BY 1, 2 ORDER BY 3 DESC`,
    [...v.params, j.de, j.ate]
  );
  return rows.map((r) => ({ cidade: r.cidade, uf: r.uf, valor: Number(r.valor), clientes: Number(r.clientes) }));
});

export type LinhaCliente = {
  cli: string;
  nome: string;
  cnpj: string | null;
  rede: string;
  valor: number;
  valor_ant: number;
  notas: number;
  qtd: number;
  // Custo pela OP das unidades vendidas (null = nenhum produto com OP no período).
  custo: number | null;
  ultima: string;
};

export const getTopClientes = cacheDados("ka-top-clientes-v2", async (f: Filtro, j: Janela): Promise<LinhaCliente[]> => {
  const v = vendas(f);
  const p = v.params.length;
  const rows = await query<Row>(
    `WITH ${CUSTO_OP}
     SELECT s.cli::text AS cli,
            COALESCE(MAX(NULLIF(c.nome_fantasia, '')), MAX(s.razao)) AS nome, MAX(s.cnpj) AS cnpj, MAX(s.rede) AS rede,
            COALESCE(SUM(s.v) FILTER (WHERE s.d BETWEEN $${p + 1}::date AND $${p + 2}::date), 0) AS valor,
            COALESCE(SUM(s.v) FILTER (WHERE s.d BETWEEN $${p + 3}::date AND $${p + 4}::date), 0) AS valor_ant,
            COUNT(DISTINCT s.id_nf) FILTER (WHERE s.d BETWEEN $${p + 1}::date AND $${p + 2}::date) AS notas,
            COALESCE(SUM(s.q) FILTER (WHERE s.d BETWEEN $${p + 1}::date AND $${p + 2}::date), 0) AS qtd,
            SUM(s.q * co.custo) FILTER (WHERE s.d BETWEEN $${p + 1}::date AND $${p + 2}::date) AS custo,
            MAX(s.d)::text AS ultima
     FROM ${v.sql} s
     ${comCustoOp("s")}
     LEFT JOIN dim.cliente c ON c.app_key = s.app_key AND c.codigo_cliente_omie = s.cli
     WHERE s.d BETWEEN $${p + 3}::date AND $${p + 2}::date
     GROUP BY s.cli
     HAVING SUM(s.v) FILTER (WHERE s.d BETWEEN $${p + 1}::date AND $${p + 2}::date) > 0
     ORDER BY valor DESC LIMIT 15`,
    [...v.params, j.de, j.ate, j.deAnt, j.ateAnt]
  );
  return rows.map((r) => ({
    cli: r.cli,
    nome: r.nome,
    cnpj: r.cnpj,
    rede: r.rede,
    valor: Number(r.valor),
    valor_ant: Number(r.valor_ant),
    notas: Number(r.notas),
    qtd: Number(r.qtd),
    custo: r.custo == null ? null : Number(r.custo),
    ultima: r.ultima,
  }));
});

export type LinhaPreco = { ym: string; grupo: string; valor: number; qtd: number; custo: number; valor_com_custo: number; qtd_com_custo: number };

export const getPrecosMensais = cacheDados("ka-precos-op", async (f: Filtro, j: Janela): Promise<LinhaPreco[]> => {
  const v = vendas(f);
  const p = v.params.length;
  const rows = await query<Row>(
    `WITH ${CUSTO_OP}
     SELECT to_char(s.d, 'YYYY-MM') AS ym, s.grupo, SUM(s.v) AS valor, SUM(s.q) AS qtd,
            COALESCE(SUM(s.q * co.custo), 0) AS custo,
            COALESCE(SUM(s.v) FILTER (WHERE co.custo IS NOT NULL), 0) AS valor_com_custo,
            COALESCE(SUM(s.q) FILTER (WHERE co.custo IS NOT NULL), 0) AS qtd_com_custo
     FROM ${v.sql} s
     ${comCustoOp("s")}
     WHERE s.d BETWEEN $${p + 1}::date AND $${p + 2}::date
     GROUP BY 1, 2 ORDER BY 1, 2`,
    [...v.params, j.de, j.ate]
  );
  return rows.map((r) => ({
    ym: r.ym,
    grupo: r.grupo,
    valor: Number(r.valor),
    qtd: Number(r.qtd),
    custo: Number(r.custo),
    valor_com_custo: Number(r.valor_com_custo),
    qtd_com_custo: Number(r.qtd_com_custo),
  }));
});

// Produção (OPs concluídas) × vendido dos mesmos produtos, por mês.
export type LinhaProducao = { ym: string; produzido: number; vendido: number };
export type ProdutoProducao = { produto: string; grupo: string; produzido: number; vendido: number };

export const getProducao = cacheDados(
  "ka-producao",
  async (appKeys: string[], j: Janela): Promise<{ meses: LinhaProducao[]; produtos: ProdutoProducao[] }> => {
    const params = [appKeys, j.de, j.ate];
    const base = `
      WITH op AS (
        SELECT o.app_key, o.codigo_produto_omie AS prod, to_char(o.data_conclusao, 'YYYY-MM') AS ym, o.quantidade AS q
        FROM fato.ordem_producao o
        WHERE o.app_key = ANY($1::varchar[]) AND o.concluida = 'S'
          AND o.data_conclusao BETWEEN $2::date AND $3::date
      ),
      prods AS (
        SELECT DISTINCT app_key, codigo_produto_omie AS prod FROM fato.ordem_producao WHERE app_key = ANY($1::varchar[])
      ),
      vd AS (
        SELECT s.app_key, s.prod, to_char(s.d, 'YYYY-MM') AS ym, s.q
        FROM (${VENDA_ITENS}) s
        JOIN prods p ON p.app_key = s.app_key AND p.prod = s.prod
        WHERE s.d BETWEEN $2::date AND $3::date
          AND s.d >= (SELECT MIN(data_conclusao) FROM fato.ordem_producao WHERE app_key = ANY($1::varchar[]))
      )`;
    const meses = await query<Row>(
      `${base}
       SELECT ym, SUM(produzido) AS produzido, SUM(vendido) AS vendido FROM (
         SELECT ym, q AS produzido, 0 AS vendido FROM op
         UNION ALL SELECT ym, 0, q FROM vd
       ) t GROUP BY ym ORDER BY ym`,
      params
    );
    const produtos = await query<Row>(
      `${base}
       SELECT COALESCE(p.descricao, t.prod::text) AS produto, SUM(produzido) AS produzido, SUM(vendido) AS vendido
       FROM (
         SELECT app_key, prod, q AS produzido, 0 AS vendido FROM op
         UNION ALL SELECT app_key, prod, 0, q FROM vd
       ) t
       LEFT JOIN dim.produto p ON p.app_key = t.app_key AND p.codigo_produto_omie = t.prod
       GROUP BY 1 HAVING SUM(produzido) > 0 ORDER BY 2 DESC`,
      params
    );
    return {
      meses: meses.map((r) => ({ ym: r.ym, produzido: Number(r.produzido), vendido: Number(r.vendido) })),
      produtos: produtos.map((r) => ({
        produto: r.produto,
        grupo: grupoDaDescricao(r.produto),
        produzido: Number(r.produzido),
        vendido: Number(r.vendido),
      })),
    };
  }
);

// Mesma regra do GRUPO_CASE, para textos já carregados.
export function grupoDaDescricao(desc: string): GrupoId {
  const d = desc
    .toUpperCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
  if (/PRE.?MISTURA/.test(d)) return "premistura";
  if (/PAONETTONE|PANETTONE|PAONETONE/.test(d)) return "paonettone";
  if (/LACTOSE/.test(d)) return "zero_lactose";
  if (/ZERO/.test(d)) return "zero";
  if (/MU?I?LTI?GR/.test(d)) return "multigraos";
  if (/INTEGRAL/.test(d)) return "integral";
  if (/HOT ?DOG/.test(d)) return "hotdog";
  if (/TRADICIONAL|ORIGINAL|PAO DE FORMA/.test(d)) return "tradicional";
  return "outros";
}

// ── Recebíveis das redes ────────────────────────────────────────────────────
//
// Mesmo método da planilha "Recebimentos DiPrimo" dos contadores:
// - Notas: títulos a receber das redes baixados no período (data da última baixa
//   em conta que não seja de abatimento).
// - Abatimentos: lançamentos das contas DESCONTO e NFs DEVOLUÇÕES. Os que trazem
//   cliente e número da NF entram no título dessa nota (e no período dele).
// - Sem descrição clara ("DESCONTO" ou vazio): é desconto contratual o valor que
//   bate com o % do acordo da rede sobre a nota; o que sobra é taxa de antecipação.
// - Transferências sem cliente (ajustes feitos no lote de pagamento): a rede vem da
//   NF citada na descrição, do código de fornecedor ou do lote do mesmo dia; sem
//   nenhuma pista, rateio pelos recebimentos das redes com acordo naquele dia.
// - A taxa de antecipação fica fora do total retido: é o custo de receber antes.

export type TipoRetencao = "contratual" | "sem_detalhe" | "antecipacao" | "portal" | "devolucao" | "verificar" | "estorno";

export const TIPOS_RETENCAO: Array<{ id: TipoRetencao; nome: string; cor: string }> = [
  { id: "contratual", nome: "Desconto contratual", cor: "#4ea3d9" },
  { id: "sem_detalhe", nome: "Desconto sem detalhe", cor: "#93c5fd" },
  { id: "portal", nome: "Taxa de portal / dif. de preço", cor: "#e3b341" },
  { id: "devolucao", nome: "Devolução de venda", cor: "#e06a6a" },
  { id: "verificar", nome: "Compra/devolução de mercadoria (verificar)", cor: "#f4a3a3" },
  { id: "antecipacao", nome: "Taxa de antecipação", cor: "#8b5cf6" },
  { id: "estorno", nome: "Estorno (volta ao banco)", cor: "#94a3b8" },
];

// O que conta como "retido" (a antecipação é custo financeiro, à parte).
export const TIPOS_RETIDO: TipoRetencao[] = ["contratual", "sem_detalhe", "portal", "devolucao", "verificar", "estorno"];

const CONTA_TIPO = `(CASE WHEN upper(cc.descricao) LIKE '%DEVOLU%' AND upper(cc.descricao) NOT LIKE 'BAIXA%' THEN 'dev'
                          WHEN upper(cc.descricao) LIKE 'DESCONTO%' THEN 'desc' END)`;

const semAcento = (s: string | null | undefined) =>
  (s ?? "")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toUpperCase();

type Abatimento = {
  id: string;
  d: string;
  valor: number;
  obs: string | null;
  conta: "desc" | "dev";
  origem: string | null;
  cli: string | null;
  nf: string | null;
  redeCli: string | null;
};

// Pela descrição; "ambiguo" = "DESCONTO" sozinho ou vazio (resolvido pelo % do acordo).
function tipoPelaDescricao(m: Abatimento): TipoRetencao | "ambiguo" {
  if (m.valor < 0 && /^D.BITO DE TRANSFER/.test(semAcento(m.origem))) return "estorno";
  if (m.conta === "dev") return m.valor < 0 ? "verificar" : "devolucao";
  const o = semAcento(m.obs);
  if (/ANTECIPA/.test(o)) return "antecipacao";
  if (/PORTAL|DIF.{0,6}PRE/.test(o)) return "portal";
  if (/CONTRAT|FORNEC|ANIVERS|[0-9],?[0-9]* ?%|FINANCEIRO|ACORDO|SELL ?OUT|AQUIS|BONIFIC|VERBA/.test(o)) return "contratual";
  return "ambiguo";
}

export type LinhaRecebiveis = {
  rede: string;
  notas: number;
  qtd_titulos: number;
  antecipado: number;
  dias_pond: number;
  retido: Record<TipoRetencao, number>;
};

export type RecebiveisRedes = {
  linhas: LinhaRecebiveis[];
  mensal: Array<{ ym: string; notas: number; retido: Record<TipoRetencao, number> }>;
  ultimos: Array<{ data: string; rede: string; tipo: TipoRetencao; valor: number; descricao: string | null; rateado: boolean; nf: string | null }>;
  semDados: boolean;
};

function vazioRetido(): Record<TipoRetencao, number> {
  return { contratual: 0, sem_detalhe: 0, antecipacao: 0, portal: 0, devolucao: 0, verificar: 0, estorno: 0 };
}

export const totalRetido = (r: Record<TipoRetencao, number>) => TIPOS_RETIDO.reduce((s, t) => s + r[t], 0);

const addDias = (iso: string, n: number) => {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

export const getRecebiveisRedes = cacheDados("ka-recebiveis-v2", async (appKeys: string[], j: Janela): Promise<RecebiveisRedes> => {
  // Folga para casar abatimento e título que caem em lados opostos da janela.
  const de = addDias(j.de, -60);
  const ate = addDias(j.ate, 60);
  const redeCli = redeCase("c.cnpj_cpf", "c.razao_social");
  const contas = `contas AS (SELECT app_key, codigo_cc_omie, descricao FROM dim.conta_corrente WHERE app_key = ANY($1::varchar[]))`;

  const [titRows, movRows] = await Promise.all([
    query<Row>(
      `WITH ${contas},
       rec AS (
         SELECT t.app_key, t.codigo_titulo_omie AS id, t.codigo_cliente_omie AS cli, ${redeCli} AS rede,
                NULLIF(ltrim(t.numero_documento_fiscal, '0'), '') AS nf,
                t.valor_titulo AS valor, t.data_vencimento AS venc, MAX(b.data_baixa) AS receb
         FROM fato.titulo t
         JOIN fato.baixa b ON b.app_key = t.app_key AND b.codigo_titulo_omie = t.codigo_titulo_omie
         JOIN contas cc ON cc.app_key = b.app_key AND cc.codigo_cc_omie = b.codigo_cc_omie
         LEFT JOIN dim.cliente c ON c.app_key = t.app_key AND c.codigo_cliente_omie = t.codigo_cliente_omie
         WHERE t.app_key = ANY($1::varchar[]) AND t.natureza = 'R' AND t.status <> 'CANCELADO'
           AND upper(cc.descricao) NOT LIKE '%DESCONTO%' AND upper(cc.descricao) NOT LIKE '%DEVOLU%'
         GROUP BY 1, 2, 3, 4, 5, 6, 7
       )
       SELECT app_key, id::text, cli::text, rede, nf, valor, venc::text, receb::text
       FROM rec WHERE rede <> 'outros' AND receb BETWEEN $2::date AND $3::date`,
      [appKeys, de, ate]
    ),
    query<Row>(
      `WITH ${contas}
       SELECT * FROM (
         SELECT e.app_key, e.codigo_lancamento::text AS id, e.data_lancamento::text AS d, e.valor_documento AS valor,
                e.observacoes AS obs, ${CONTA_TIPO} AS conta, e.origem, e.codigo_cliente_omie::text AS cli,
                NULLIF(ltrim(e.numero_documento_fiscal, '0'), '') AS nf,
                CASE WHEN c.codigo_cliente_omie IS NOT NULL THEN ${redeCli} END AS rede_cli
         FROM fato.extrato_movimento e
         JOIN contas cc ON cc.app_key = e.app_key AND cc.codigo_cc_omie = e.codigo_cc_omie
         LEFT JOIN dim.cliente c ON c.app_key = e.app_key AND c.codigo_cliente_omie = e.codigo_cliente_omie
         WHERE e.app_key = ANY($1::varchar[]) AND e.valor_documento <> 0
           AND COALESCE(e.situacao, '') NOT ILIKE 'Previsto%'
           AND e.data_lancamento BETWEEN $2::date AND $3::date
       ) x WHERE conta IS NOT NULL`,
      [appKeys, de, ate]
    ),
  ]);

  type Titulo = { key: string; app: string; cli: string; rede: string; nf: string | null; valor: number; venc: string; receb: string };
  const titulos: Titulo[] = titRows.map((t) => ({
    key: `${t.app_key}|${t.id}`,
    app: t.app_key,
    cli: t.cli,
    rede: t.rede,
    nf: t.nf,
    valor: Number(t.valor),
    venc: t.venc,
    receb: t.receb,
  }));
  const naJanela = (d: string) => d >= j.de && d <= j.ate;

  // Títulos por cliente + NF (o abatimento traz os dois) e só por NF (citada em transferência).
  const porClienteNf = new Map<string, Titulo[]>();
  const porNf = new Map<string, Titulo[]>();
  for (const t of titulos) {
    if (!t.nf) continue;
    const k1 = `${t.app}|${t.cli}|${t.nf}`;
    porClienteNf.set(k1, [...(porClienteNf.get(k1) ?? []), t]);
    const k2 = `${t.app}|${t.nf}`;
    porNf.set(k2, [...(porNf.get(k2) ?? []), t]);
  }
  const maisProximo = (lista: Titulo[], d: string) =>
    [...lista].sort((a, b) => Math.abs(Date.parse(a.receb) - Date.parse(d)) - Math.abs(Date.parse(b.receb) - Date.parse(d)))[0]!;

  const movs: Array<Abatimento & { app: string }> = movRows.map((m) => ({
    id: m.id,
    app: m.app_key,
    d: m.d,
    valor: Number(m.valor),
    obs: m.obs,
    conta: m.conta,
    origem: m.origem,
    cli: m.cli,
    nf: m.nf,
    redeCli: m.rede_cli,
  }));

  type Atrib = { d: string; rede: string; tipo: TipoRetencao; valor: number; obs: string | null; presumido: boolean; nf: string | null };
  const atribs: Atrib[] = [];

  // 1) Abatimentos ligados a um título (cliente + NF): agrupa por título.
  const porTitulo = new Map<string, { t: Titulo; itens: Array<Abatimento & { tipo: TipoRetencao | "ambiguo" }> }>();
  const soltos: Array<Abatimento & { app: string }> = [];
  for (const m of movs) {
    const cand = m.cli && m.nf ? porClienteNf.get(`${m.app}|${m.cli}|${m.nf}`) : undefined;
    if (!cand?.length) {
      soltos.push(m);
      continue;
    }
    const t = maisProximo(cand, m.d);
    const g = porTitulo.get(t.key) ?? { t, itens: [] };
    g.itens.push({ ...m, tipo: tipoPelaDescricao(m) });
    porTitulo.set(t.key, g);
  }
  for (const { t, itens } of porTitulo.values()) {
    if (!naJanela(t.receb)) continue;
    const acordo = redePorId(t.rede).acordo;
    const temContratual = itens.some((i) => i.tipo === "contratual");
    const ambiguos = itens.filter((i) => i.tipo === "ambiguo");
    // O mais próximo do % do acordo (tolerância de 0,75 p.p.) é o desconto contratual.
    const alvo =
      acordo && !temContratual && t.valor
        ? [...ambiguos].sort((a, b) => Math.abs(a.valor - acordo * t.valor) - Math.abs(b.valor - acordo * t.valor))[0]
        : undefined;
    const alvoOk = alvo && Math.abs(alvo.valor / t.valor - acordo!) <= 0.0075 ? alvo : undefined;
    for (const i of itens) {
      let tipo: TipoRetencao;
      let presumido = false;
      if (i.tipo !== "ambiguo") tipo = i.tipo;
      else {
        presumido = true;
        const temTexto = semAcento(i.obs).includes("DESC");
        if (i === alvoOk) tipo = "contratual";
        else if (acordo) tipo = temContratual || alvoOk || !temTexto ? "antecipacao" : "contratual";
        else tipo = "contratual";
      }
      atribs.push({ d: t.receb, rede: t.rede, tipo, valor: i.valor, obs: i.obs, presumido, nf: t.nf });
    }
  }

  // 2) Sem título: cliente conhecido → rede do cliente; senão pistas na descrição.
  const tipoSolto = (m: Abatimento): TipoRetencao => {
    const t = tipoPelaDescricao(m);
    // Até mai/2026 o Omie lançava um desconto por pagamento, sem NF nem descrição:
    // presumido contratual (mesmo critério da planilha).
    return t === "ambiguo" ? "contratual" : t;
  };
  const fornecedor = (obs: string | null) => semAcento(obs).match(/FORNEC\D{0,3}(\d{3,})/)?.[1];
  const redePelaNf = (m: Abatimento & { app: string }) => {
    const redes = new Set<string>();
    for (const x of semAcento(m.obs).matchAll(/(?:NF|NOTA)\D{0,8}(\d{2,9})/g)) {
      for (const t of porNf.get(`${m.app}|${x[1]!.replace(/^0+/, "")}`) ?? []) redes.add(t.rede);
    }
    return redes.size === 1 ? [...redes][0]! : undefined;
  };
  const resolvidos = new Map<string, string>(); // id → rede
  const redeFornecedor = new Map<string, string>();
  for (const m of soltos) {
    const r = m.redeCli ?? redePelaNf(m);
    if (r) {
      resolvidos.set(m.id, r);
      const f = fornecedor(m.obs);
      if (f && !m.redeCli) redeFornecedor.set(f, r);
    }
  }
  for (const m of soltos) {
    if (resolvidos.has(m.id)) continue;
    const f = fornecedor(m.obs);
    if (f && redeFornecedor.has(f)) resolvidos.set(m.id, redeFornecedor.get(f)!);
  }
  // Lote do dia: transferências do mesmo dia que já apontam todas para uma rede só.
  const loteDia = new Map<string, Set<string>>();
  for (const m of soltos) {
    const r = resolvidos.get(m.id);
    if (r && !m.redeCli) loteDia.set(m.d, (loteDia.get(m.d) ?? new Set()).add(r));
  }
  const redesDeLote = new Set([...loteDia.values()].flatMap((s) => [...s]));
  // Rateio: recebimentos das redes com acordo no dia.
  const contrato = new Set(REDES.filter((r) => r.contrato).map((r) => r.id));
  const recebDia = new Map<string, Map<string, number>>();
  for (const t of titulos) {
    if (!contrato.has(t.rede)) continue;
    const m = recebDia.get(t.receb) ?? new Map<string, number>();
    m.set(t.rede, (m.get(t.rede) ?? 0) + t.valor);
    recebDia.set(t.receb, m);
  }
  for (const m of soltos) {
    if (!naJanela(m.d)) continue;
    const tipo = tipoSolto(m);
    const base = { d: m.d, tipo, obs: m.obs, nf: m.nf };
    const r = resolvidos.get(m.id);
    if (r) {
      atribs.push({ ...base, rede: r, valor: m.valor, presumido: !m.redeCli });
      continue;
    }
    const lote = loteDia.get(m.d);
    if (lote?.size === 1) {
      atribs.push({ ...base, rede: [...lote][0]!, valor: m.valor, presumido: true });
      continue;
    }
    const dia = recebDia.get(m.d);
    // Das redes que receberam no dia, só uma costuma acertar por transferência em lote.
    const deLote = dia ? [...dia.keys()].filter((r) => redesDeLote.has(r)) : [];
    if (deLote.length === 1) {
      atribs.push({ ...base, rede: deLote[0]!, valor: m.valor, presumido: true });
      continue;
    }
    const soma = dia ? [...dia.values()].reduce((s, v) => s + v, 0) : 0;
    if (!dia || !soma) {
      atribs.push({ ...base, rede: NAO_ATRIBUIDO.id, valor: m.valor, presumido: true });
      continue;
    }
    for (const [rede, v] of dia) atribs.push({ ...base, rede, valor: (m.valor * v) / soma, presumido: true });
  }

  // 3) Totais por rede e por mês.
  const porRede = new Map<string, LinhaRecebiveis>();
  const linha = (rede: string) => {
    let l = porRede.get(rede);
    if (!l) {
      l = { rede, notas: 0, qtd_titulos: 0, antecipado: 0, dias_pond: 0, retido: vazioRetido() };
      porRede.set(rede, l);
    }
    return l;
  };
  // Série mensal só das redes com acordo de desconto (as demais diluiriam o % retido).
  const temAcordo = (rede: string) => rede === NAO_ATRIBUIDO.id || contrato.has(rede);
  const porMes = new Map<string, { ym: string; notas: number; retido: Record<TipoRetencao, number> }>();
  const mes = (ym: string) => {
    let m = porMes.get(ym);
    if (!m) {
      m = { ym, notas: 0, retido: vazioRetido() };
      porMes.set(ym, m);
    }
    return m;
  };
  for (const t of titulos) {
    if (!naJanela(t.receb)) continue;
    const l = linha(t.rede);
    l.notas += t.valor;
    l.qtd_titulos += 1;
    if (t.venc > t.receb) {
      l.antecipado += t.valor;
      l.dias_pond += t.valor * Math.round((Date.parse(t.venc) - Date.parse(t.receb)) / 86_400_000);
    }
    if (temAcordo(t.rede)) mes(t.receb.slice(0, 7)).notas += t.valor;
  }
  for (const a of atribs) {
    linha(a.rede).retido[a.tipo] += a.valor;
    if (temAcordo(a.rede)) mes(a.d.slice(0, 7)).retido[a.tipo] += a.valor;
  }
  const ultimos = [...atribs]
    .sort((a, b) => (a.d < b.d ? 1 : a.d > b.d ? -1 : Math.abs(b.valor) - Math.abs(a.valor)))
    .slice(0, 14)
    .map((a) => ({ data: a.d, rede: a.rede, tipo: a.tipo, valor: a.valor, descricao: a.obs, rateado: a.presumido, nf: a.nf }));
  return {
    linhas: [...porRede.values()].sort((a, b) => b.notas - a.notas),
    mensal: [...porMes.values()].sort((a, b) => a.ym.localeCompare(b.ym)),
    ultimos,
    semDados: !titulos.length && !movs.length,
  };
});

// Títulos das redes vencidos e em aberto (cobrança).
export type LinhaVencido = { rede: string; titulos: number; valor: number; mais_antigo: string; dias: number };

export const getVencidosRedes = cacheDados("ka-vencidos", async (appKeys: string[]): Promise<LinhaVencido[]> => {
  const rows = await query<Row>(
    `SELECT ${redeCase("c.cnpj_cpf", "c.razao_social")} AS rede, COUNT(*) AS titulos, SUM(t.valor_aberto) AS valor,
            MIN(t.data_vencimento)::text AS mais_antigo,
            MAX((now() AT TIME ZONE 'America/Sao_Paulo')::date - t.data_vencimento) AS dias
     FROM fato.titulo t
     LEFT JOIN dim.cliente c ON c.app_key = t.app_key AND c.codigo_cliente_omie = t.codigo_cliente_omie
     WHERE t.app_key = ANY($1::varchar[]) AND t.natureza = 'R' AND t.status = 'ATRASADO' AND t.valor_aberto > 0
     GROUP BY 1 ORDER BY 3 DESC`,
    [appKeys]
  );
  return rows.map((r) => ({
    rede: r.rede,
    titulos: Number(r.titulos),
    valor: Number(r.valor),
    mais_antigo: r.mais_antigo,
    dias: Number(r.dias),
  }));
});

// Datas de NF carregadas (para avisar meses sem nota no Omie).
export const getCoberturaNf = cacheDados("ka-cobertura", async (appKeys: string[]) => {
  const rows = await query<{ de: string | null; ate: string | null; n: string }>(
    `SELECT MIN(data_emissao)::text AS de, MAX(data_emissao)::text AS ate, COUNT(*) AS n
     FROM fato.nf WHERE app_key = ANY($1::varchar[]) AND tp_nf = '1'`,
    [appKeys]
  );
  return { de: rows[0]?.de ?? null, ate: rows[0]?.ate ?? null, n: Number(rows[0]?.n ?? 0) };
});
