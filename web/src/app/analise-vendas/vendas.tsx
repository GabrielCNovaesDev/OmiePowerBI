import Link from "next/link";
import { AlertTriangle, ArrowDownRight, ArrowUpRight, Factory, MapPin, Store } from "lucide-react";
import { Card, DataTable } from "@/components/ui";
import { MarcaSelo } from "@/components/marca";
import { HBarChart } from "@/components/charts";
import { Anual, Colunas, MapaSergipe, MesesPorAno, Rosca } from "@/components/key-accounts/ka-charts";
import { fmt } from "@/lib/ka-format";
import { BarraProgresso, ContaAte } from "@/components/key-accounts/ka-ui";
import { cn, formatDate, money } from "@/lib/format";
import { hrefWith } from "@/lib/params-shared";
import { todayISO } from "@/lib/period";
import {
  OUTROS,
  getPrecosMensais,
  getProducao,
  getTopClientes,
  getVendasMensais,
  getVendasPorGrupo,
  getVendasPorMunicipio,
  getVendasPorRede,
  grupoPorId,
  redePorId,
  type Filtro,
  alternar,
  type Janela,
  type LinhaMes,
} from "@/lib/key-accounts";

const MES_CURTO = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const rotuloMes = (ym: string) => `${MES_CURTO[Number(ym.slice(5, 7)) - 1]}/${ym.slice(2, 4)}`;

function variacao(atual: number, anterior: number): number | null {
  return anterior > 0 ? atual / anterior - 1 : null;
}

function Delta({ v, sufixo = "vs. ano anterior" }: { v: number | null; sufixo?: string }) {
  if (v == null) return <span className="text-xs text-mist">sem base de comparação</span>;
  const sobe = v >= 0;
  const Icon = sobe ? ArrowUpRight : ArrowDownRight;
  return (
    <span className={cn("inline-flex items-center gap-0.5 text-xs font-medium", sobe ? "text-gain" : "text-loss")}>
      <Icon size={13} aria-hidden="true" />
      {fmt(Math.abs(v), "pct")} <span className="font-normal text-mist">{sufixo}</span>
    </span>
  );
}

function Titulo({ icon: Icon, children, extra }: { icon?: React.ComponentType<{ size?: number }>; children: React.ReactNode; extra?: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-baseline justify-between gap-3">
      <h2 className="flex items-center gap-2 text-sm font-semibold">
        {Icon ? (
          <span className="text-cyan-2">
            <Icon size={15} />
          </span>
        ) : null}
        {children}
      </h2>
      {extra ? <div className="text-xs text-mist">{extra}</div> : null}
    </div>
  );
}

// Séries mês a mês por ano (até 5 anos), a partir das linhas mensais.
function porAno(meses: LinhaMes[], valor: (m: LinhaMes) => number | null, ultimoAno: number) {
  const anos = [...new Set(meses.map((m) => Number(m.ym.slice(0, 4))))].filter((a) => a <= ultimoAno).sort().slice(-5);
  return anos.map((a) => ({
    ano: String(a),
    data: Array.from({ length: 12 }, (_, i) => {
      const m = meses.find((x) => x.ym === `${a}-${String(i + 1).padStart(2, "0")}`);
      return m ? valor(m) : null;
    }),
  }));
}

export async function AbaVendas({
  filtro,
  janela,
  raw,
}: {
  filtro: Filtro;
  janela: Janela;
  raw: Record<string, string | string[] | undefined>;
}) {
  const [meses, grupos, redes, municipios, clientes, precos, producao] = await Promise.all([
    getVendasMensais(filtro),
    getVendasPorGrupo(filtro, janela),
    getVendasPorRede(filtro, janela),
    getVendasPorMunicipio(filtro, janela),
    getTopClientes(filtro, janela),
    getPrecosMensais(filtro, janela),
    getProducao(filtro.appKeys, janela),
  ]);

  const ymDe = janela.de.slice(0, 7);
  const ymAte = janela.ate.slice(0, 7);
  const naJanela = meses.filter((m) => m.ym >= ymDe && m.ym <= ymAte);
  const soma = (rows: LinhaMes[], k: keyof Omit<LinhaMes, "ym">) => rows.reduce((s, m) => s + m[k], 0);
  const fat = redes.reduce((s, r) => s + r.valor, 0);
  const fatAnt = redes.reduce((s, r) => s + r.valor_ant, 0);
  const qtd = redes.reduce((s, r) => s + r.qtd, 0);
  const notas = soma(naJanela, "notas");
  const clientesMes = naJanela.length ? soma(naJanela, "clientes") / naJanela.length : 0;
  const ticket = soma(naJanela, "clientes") ? fat / soma(naJanela, "clientes") : 0;

  const hoje = todayISO();
  const anoCorrente = janela.ano === Number(hoje.slice(0, 4));

  const ultimoAno = Number((janela.ano ?? Number(hoje.slice(0, 4))));
  const anuais = [...new Set(meses.map((m) => m.ym.slice(0, 4)))]
    .filter((a) => Number(a) <= ultimoAno)
    .map((a) => ({ ano: a, valor: meses.filter((m) => m.ym.startsWith(a)).reduce((s, m) => s + m.valor, 0) }));

  const redesKa = redes.filter((r) => r.id !== "outros" && r.valor > 0);
  const fatKa = redesKa.reduce((s, r) => s + r.valor, 0);
  const outros = redes.find((r) => r.id === "outros");

  // Preço médio por grupo e mês; custo só onde o Omie tem CMC.
  const mesesJanela = [...new Set(precos.map((p) => p.ym))].sort();
  const gruposComVenda = grupos.filter((g) => g.qtd > 0).map((g) => g.id);
  const precoBase = gruposComVenda.map((gid) => ({
    nome: grupoPorId(gid).nome,
    cor: grupoPorId(gid).cor,
    data: mesesJanela.map((ym) => {
      const p = precos.find((x) => x.ym === ym && x.grupo === gid);
      return p && p.qtd ? p.valor / p.qtd : null;
    }),
  }));
  // Grupos com preço muito acima dos demais (pré-mistura em saco) vão para o eixo da direita.
  const mediaPreco = (d: Array<number | null>) => {
    const v = d.filter((x): x is number => x != null);
    return v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0;
  };
  const medias = precoBase.map((s) => mediaPreco(s.data)).sort((a, b) => a - b);
  const mediana = medias[Math.floor(medias.length / 2)] ?? 0;
  const precoSeries = precoBase.map((s) => ({
    ...s,
    nome: mediana && mediaPreco(s.data) > mediana * 4 ? `${s.nome} (eixo direito)` : s.nome,
    eixoDireito: mediana > 0 && mediaPreco(s.data) > mediana * 4,
    formato: "preco" as const,
  }));
  const tabelaPreco = mesesJanela.map((ym) => {
    const rows = precos.filter((p) => p.ym === ym);
    const valor = rows.reduce((s, p) => s + p.valor, 0);
    const q = rows.reduce((s, p) => s + p.qtd, 0);
    const vCusto = rows.reduce((s, p) => s + p.valor_com_custo, 0);
    const qCusto = rows.reduce((s, p) => s + p.qtd_com_custo, 0);
    const custo = rows.reduce((s, p) => s + p.custo, 0);
    return {
      ym,
      valor,
      q,
      preco: q ? valor / q : 0,
      custoUnit: qCusto ? custo / qCusto : null,
      precoComCusto: qCusto ? vCusto / qCusto : null,
      cobertura: valor ? vCusto / valor : 0,
      vCusto,
      qCusto,
      custo,
    };
  });

  const href = (patch: Record<string, string | undefined>) => hrefWith(raw, "/analise-vendas", patch);

  return (
    <div className="space-y-6">
      {/* Indicadores */}
      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <Indicador i={0} rotulo={`Faturamento ${janela.rotulo}`}>
          <p className="text-2xl font-semibold tracking-tight text-ink">
            <ContaAte valor={fat} formato="money" />
          </p>
          <Delta v={variacao(fat, fatAnt)} />
        </Indicador>
          <Indicador i={1} rotulo="Volume vendido">
            <p className="text-2xl font-semibold tracking-tight">
              <ContaAte valor={qtd} formato="num" /> <span className="text-xs font-normal text-mist">un.</span>
            </p>
            <Delta v={variacao(qtd, soma(meses.filter((m) => m.ym >= janela.deAnt.slice(0, 7) && m.ym <= janela.ateAnt.slice(0, 7)), "qtd"))} />
          </Indicador>
        <Indicador i={2} rotulo="Participação das redes">
          <p className="text-2xl font-semibold tracking-tight">
            <ContaAte valor={fat ? fatKa / fat : 0} formato="pct" />
          </p>
          <BarraProgresso pct={fat ? fatKa / fat : 0} cor="#4ea3d9" />
          <p className="mt-1 text-xs text-mist">{fmt(fatKa, "money", true)} nas key accounts</p>
        </Indicador>
        <Indicador i={3} rotulo="Ticket médio por cliente/mês">
          <p className="text-2xl font-semibold tracking-tight">
            <ContaAte valor={ticket} formato="money" />
          </p>
          <p className="text-xs text-mist">{fmt(clientesMes, "num")} clientes ativos por mês</p>
        </Indicador>
        <Indicador i={4} rotulo="Notas de venda">
          <p className="text-2xl font-semibold tracking-tight">
            <ContaAte valor={notas} formato="num" />
          </p>
          <p className="text-xs text-mist">média de {fmt(notas ? fat / notas : 0, "money")} por nota</p>
        </Indicador>
      </section>

      {/* Ranking das redes */}
      <Card>
        <Titulo icon={Store} extra={`${janela.rotulo} · comparação com o mesmo período do ano anterior`}>
          Key accounts
        </Titulo>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {redesKa.map((r, i) => {
            const rede = redePorId(r.id);
            const share = fat ? r.valor / fat : 0;
            return (
              <Link
                key={r.id}
                href={href({ rede: alternar(filtro.redes, r.id) })}
                className="ka-rise group rounded-md border border-line bg-paper/60 p-3 transition-all hover:-translate-y-0.5 hover:border-cyan hover:bg-card hover:shadow-md"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="flex items-center gap-2.5">
                  <MarcaSelo marca={rede} size={34} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{rede.nome}</p>
                    <p className="text-xs text-mist">
                      {r.clientes} {r.clientes === 1 ? "loja" : "lojas"} · {r.notas} notas
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold tabular-nums">{fmt(r.valor, "money", true)}</p>
                    <Delta v={variacao(r.valor, r.valor_ant)} sufixo="" />
                  </div>
                </div>
                <div className="mt-2.5 flex items-center gap-2">
                  <BarraProgresso pct={share} cor={rede.cor} />
                  <span className="w-12 text-right text-xs tabular-nums text-mist">{fmt(share, "pct")}</span>
                </div>
              </Link>
            );
          })}
          {outros ? (
            <Link
              href={href({ rede: alternar(filtro.redes, "outros") })}
              className="ka-rise rounded-md border border-dashed border-line p-3 transition-colors hover:border-cyan"
              style={{ animationDelay: `${redesKa.length * 60}ms` }}
            >
              <div className="flex items-center gap-2.5">
                <MarcaSelo marca={OUTROS} size={34} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">{OUTROS.nome}</p>
                  <p className="text-xs text-mist">{outros.clientes} clientes · {outros.notas} notas</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold tabular-nums">{fmt(outros.valor, "money", true)}</p>
                  <Delta v={variacao(outros.valor, outros.valor_ant)} sufixo="" />
                </div>
              </div>
              <div className="mt-2.5 flex items-center gap-2">
                <BarraProgresso pct={fat ? outros.valor / fat : 0} cor={OUTROS.cor} />
                <span className="w-12 text-right text-xs tabular-nums text-mist">{fmt(fat ? outros.valor / fat : 0, "pct")}</span>
              </div>
            </Link>
          ) : null}
        </div>
      </Card>

      {/* Evolução anual e mensal */}
      <section className="grid gap-4 xl:grid-cols-[2fr_3fr]">
        <Card>
          <Titulo extra="Faturamento por ano e crescimento">Vendas anuais</Titulo>
          <Anual
            anos={anuais.map((a) => a.ano)}
            valores={anuais.map((a) => a.valor)}
            parcial={hoje.slice(0, 4)}
            crescimentoParcial={anoCorrente ? variacao(fat, fatAnt) : undefined}
          />
        </Card>
        <Card>
          <Titulo extra="Uma cor por ano">Comparativo mensal entre anos</Titulo>
          <MesesPorAno anos={porAno(meses, (m) => m.valor, ultimoAno)} formato="money" />
        </Card>
      </section>

      <Card>
        <Titulo extra={janela.rotulo}>Vendas e volume por mês</Titulo>
        <Colunas
          labels={naJanela.map((m) => rotuloMes(m.ym))}
          series={[
            { nome: "Faturamento", data: naJanela.map((m) => m.valor), cor: "#4ea3d9" },
            { nome: "Unidades vendidas (eixo direito)", data: naJanela.map((m) => m.qtd), cor: "#e3b341", formato: "num", eixoDireito: true },
          ]}
          formato="money"
        />
      </Card>

      {/* Mix de produtos */}
      <section className="grid gap-4 xl:grid-cols-[2fr_3fr]">
        <Card>
          <Titulo extra={janela.rotulo}>Vendas por grupo de produto</Titulo>
          <Rosca
            centro={fmt(fat, "money", true)}
            data={grupos.map((g) => ({ name: grupoPorId(g.id).nome, value: g.valor, color: grupoPorId(g.id).cor }))}
          />
        </Card>
        <Card>
          <Titulo extra="Clique no grupo para filtrar a tela">Mix de produtos</Titulo>
          <DataTable
            headers={["Grupo", "Faturamento", "Part.", "Unidades", "Preço médio", "vs. ano ant."]}
            rows={grupos
              .filter((g) => g.valor > 0)
              .map((g) => {
                const gr = grupoPorId(g.id);
                return [
                  <Link key={g.id} href={href({ grupo: alternar(filtro.grupos, g.id) })} className="inline-flex items-center gap-2 hover:underline">
                    <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ background: gr.cor }} />
                    {gr.nome}
                  </Link>,
                  money(g.valor),
                  fmt(fat ? g.valor / fat : 0, "pct"),
                  fmt(g.qtd, "num"),
                  g.qtd ? fmt(g.valor / g.qtd, "preco") : "—",
                  <Delta key="d" v={variacao(g.valor, g.valor_ant)} sufixo="" />,
                ];
              })}
            footer={(() => {
              const v = grupos.reduce((t, g) => t + g.valor, 0);
              const va = grupos.reduce((t, g) => t + g.valor_ant, 0);
              const q = grupos.reduce((t, g) => t + g.qtd, 0);
              return ["Total", money(v), fmt(fat ? v / fat : 0, "pct"), fmt(q, "num"), q ? fmt(v / q, "preco") : "—", <Delta key="d" v={variacao(v, va)} sufixo="" />];
            })()}
          />
        </Card>
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        <Card>
          <Titulo extra="Faturamento ÷ unidades, por grupo">Preço médio por mês</Titulo>
          <Colunas labels={mesesJanela.map(rotuloMes)} series={precoSeries} formato="preco" />
        </Card>
        <Card>
          <Titulo extra="Faturamento do mês ÷ clientes que compraram">Ticket médio por cliente</Titulo>
          <MesesPorAno anos={porAno(meses, (m) => (m.clientes ? m.valor / m.clientes : null), ultimoAno)} formato="money" />
        </Card>
        <Card>
          <Titulo extra="Clientes distintos que compraram no mês">Clientes ativos por mês</Titulo>
          <MesesPorAno anos={porAno(meses, (m) => m.clientes, ultimoAno)} formato="num" />
        </Card>
        <Card>
          <Titulo extra="NF-e de venda emitidas">Notas por mês</Titulo>
          <MesesPorAno anos={porAno(meses, (m) => m.notas, ultimoAno)} formato="num" />
        </Card>
        <Card className="xl:col-span-2">
          <Titulo extra="Unidades (pacotes, kg e sacos somados)">Quantidade vendida por mês</Titulo>
          <MesesPorAno anos={porAno(meses, (m) => m.qtd, ultimoAno)} formato="num" />
        </Card>
      </section>

      {/* Municípios: mapa de Sergipe + ranking (inclui cidades de fora do estado) */}
      <Card>
        <Titulo icon={MapPin} extra={`${janela.rotulo} · passe o mouse sobre o mapa`}>
          Vendas por município
        </Titulo>
        <div className="grid gap-4 xl:grid-cols-[3fr_2fr]">
          <MapaSergipe dados={municipios} />
          <div>
            <p className="mb-1 text-[11px] uppercase tracking-[0.12em] text-mist">Maiores cidades</p>
            <HBarChart
              data={municipios.map((m) => ({ name: m.uf && m.uf !== "SE" ? `${m.cidade} (${m.uf})` : m.cidade, value: m.valor }))}
              color="#00c2d4"
            />
            {(() => {
              const fora = municipios.filter((m) => m.uf && m.uf !== "SE").reduce((s, m) => s + m.valor, 0);
              const tot = municipios.reduce((s, m) => s + m.valor, 0);
              return fora > 0 ? (
                <p className="mt-1 text-xs text-mist">
                  Fora de Sergipe: {money(fora)} ({fmt(tot ? fora / tot : 0, "pct")} do faturamento).
                </p>
              ) : null;
            })()}
          </div>
        </div>
      </Card>

      {/* Produção */}
      <Card>
        <Titulo icon={Factory} extra="Ordens de produção concluídas × vendas dos mesmos produtos">
          Produção × vendido × sobra
        </Titulo>
        {producao.meses.length ? (
          <div className="grid gap-4 xl:grid-cols-[3fr_2fr]">
            <div>
              <Colunas
                labels={producao.meses.map((m) => rotuloMes(m.ym))}
                series={[
                  { nome: "Produzido", data: producao.meses.map((m) => m.produzido), cor: "#94a3b8" },
                  { nome: "Vendido", data: producao.meses.map((m) => m.vendido), cor: "#2f9e6b" },
                  {
                    nome: "Sobra (% do vendido, eixo direito)",
                    data: producao.meses.map((m) => (m.vendido ? (m.produzido - m.vendido) / m.vendido : null)),
                    cor: "#d1495b",
                    formato: "pct",
                    eixoDireito: true,
                  },
                ]}
                formato="num"
              />
            </div>
            <DataTable
              headers={["Produto", "Produzido", "Vendido", "Sobra"]}
              rows={producao.produtos.map((p) => {
                const sobra = p.vendido ? (p.produzido - p.vendido) / p.vendido : null;
                return [
                  <span key="p" className="inline-flex items-start gap-2">
                    <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: grupoPorId(p.grupo).cor }} />
                    <span className="text-xs leading-5">{p.produto}</span>
                  </span>,
                  fmt(p.produzido, "num"),
                  fmt(p.vendido, "num"),
                  sobra == null ? "—" : <span className={sobra > 0.1 ? "text-loss" : sobra < 0 ? "text-receive" : "text-gain"}>{fmt(sobra, "pct")}</span>,
                ];
              })}
              footer={(() => {
                const pr = producao.produtos.reduce((t, p) => t + p.produzido, 0);
                const vd = producao.produtos.reduce((t, p) => t + p.vendido, 0);
                return ["Total", fmt(pr, "num"), fmt(vd, "num"), vd ? fmt((pr - vd) / vd, "pct") : "—"];
              })()}
            />
          </div>
        ) : (
          <p className="py-10 text-center text-sm text-mist">Nenhuma ordem de produção concluída no Omie neste período.</p>
        )}
      </Card>

      {/* Preço, custo e margem */}
      <Card>
        <Titulo extra="Preço de custo = custo de entrada da ordem de produção no estoque do Omie">Preço, custo e margem por mês</Titulo>
        <DataTable
          headers={["Mês", "Faturamento", "Unidades", "Preço médio", "Preço de custo (OP)", "Markup", "Margem bruta", "Vendas com custo"]}
          rows={tabelaPreco.map((t) => [
            rotuloMes(t.ym),
            money(t.valor),
            fmt(t.q, "num"),
            fmt(t.preco, "preco"),
            t.custoUnit == null ? <span className="text-mist">sem OP</span> : fmt(t.custoUnit, "preco"),
            ...markupMargem(t.custoUnit, t.precoComCusto),
            <span key="c" className="text-xs text-mist">
              {fmt(t.cobertura, "pct")}
            </span>,
          ])}
          footer={(() => {
            const v = tabelaPreco.reduce((s, t) => s + t.valor, 0);
            const q = tabelaPreco.reduce((s, t) => s + t.q, 0);
            const vc = tabelaPreco.reduce((s, t) => s + t.vCusto, 0);
            const qc = tabelaPreco.reduce((s, t) => s + t.qCusto, 0);
            const c = tabelaPreco.reduce((s, t) => s + t.custo, 0);
            const cu = qc ? c / qc : null;
            return ["Total", money(v), fmt(q, "num"), q ? fmt(v / q, "preco") : "—", cu == null ? "—" : fmt(cu, "preco"), ...markupMargem(cu, qc ? vc / qc : null), fmt(v ? vc / v : 0, "pct")];
          })()}
        />
        {tabelaPreco.every((t) => t.custoUnit == null) ? (
          <p className="mt-2 text-xs text-mist">As ordens de produção no Omie começam em ago/2026: antes disso não há custo.</p>
        ) : null}
      </Card>

      {/* Clientes */}
      <Card padded={false}>
        <div className="px-4 pt-4">
          <Titulo extra={`${janela.rotulo} · 15 maiores`}>Maiores clientes</Titulo>
        </div>
        <DataTable
          headers={["Cliente", "Rede", "Faturamento", "vs. ano ant.", "Notas", "Quantidade", "Preço médio", "Ticket médio", "Custo (OP)", "Última compra"]}
          rows={clientes.map((c) => {
            const rede = redePorId(c.rede);
            return [
              <span key="n" className="text-sm">{c.nome}</span>,
              <span key="r" className="inline-flex items-center gap-1.5 text-xs">
                <MarcaSelo marca={rede} size={16} />
                {rede.nome}
              </span>,
              money(c.valor),
              <Delta key="d" v={variacao(c.valor, c.valor_ant)} sufixo="" />,
              fmt(c.notas, "num"),
              fmt(c.qtd, "num"),
              c.qtd ? fmt(c.valor / c.qtd, "preco") : "—",
              c.notas ? money(c.valor / c.notas) : "—",
              c.custo == null ? <span className="text-mist">sem OP</span> : money(c.custo),
              formatDate(c.ultima),
            ];
          })}
          footer={(() => {
            const v = clientes.reduce((t, c) => t + c.valor, 0);
            const va = clientes.reduce((t, c) => t + c.valor_ant, 0);
            const n = clientes.reduce((t, c) => t + c.notas, 0);
            const q = clientes.reduce((t, c) => t + c.qtd, 0);
            const cu = clientes.some((c) => c.custo != null) ? clientes.reduce((t, c) => t + (c.custo ?? 0), 0) : null;
            return [
              `Total dos ${clientes.length}`,
              "",
              money(v),
              <Delta key="d" v={variacao(v, va)} sufixo="" />,
              fmt(n, "num"),
              fmt(q, "num"),
              q ? fmt(v / q, "preco") : "—",
              n ? money(v / n) : "—",
              cu == null ? "—" : money(cu),
              "",
            ];
          })()}
        />
      </Card>
    </div>
  );
}

// Markup (preço ÷ custo) e margem bruta (1 − custo ÷ preço); margem negativa em vermelho.
function markupMargem(custo: number | null, preco: number | null): React.ReactNode[] {
  if (!custo || !preco) return ["—", "—"];
  const margem = 1 - custo / preco;
  const ruim = margem < 0;
  return [
    `${(preco / custo).toLocaleString("pt-BR", { maximumFractionDigits: 2 })}x`,
    <span key="m" className={cn("inline-flex items-center gap-1", ruim ? "text-loss" : "text-gain")}>
      {ruim ? <AlertTriangle size={12} aria-hidden="true" /> : null}
      {fmt(margem, "pct")}
    </span>,
  ];
}

function Indicador({
  i,
  rotulo,
  icon: Icon,
  children,
}: {
  i: number;
  rotulo: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <div className="ka-rise space-y-1 rounded-md border border-line bg-card px-4 py-3 shadow-sm" style={{ animationDelay: `${i * 70}ms` }}>
      <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-mist">
        {Icon ? <Icon size={12} className="text-cyan-2" /> : null}
        {rotulo}
      </p>
      {children}
    </div>
  );
}

