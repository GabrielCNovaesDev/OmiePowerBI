import { AlarmClock, Info, Landmark, Receipt, Shuffle } from "lucide-react";
import { Card, DataTable } from "@/components/ui";
import { MarcaSelo } from "@/components/marca";
import { Colunas, Rosca } from "@/components/key-accounts/ka-charts";
import { fmt } from "@/lib/ka-format";
import { BarraProgresso, ContaAte } from "@/components/key-accounts/ka-ui";
import { cn, formatDate, money } from "@/lib/format";
import {
  TIPOS_RETENCAO,
  getRecebiveisRedes,
  getVencidosRedes,
  redePorId,
  type Janela,
  type LinhaRecebiveis,
  type TipoRetencao,
} from "@/lib/key-accounts";

const MES_CURTO = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const rotuloMes = (ym: string) => `${MES_CURTO[Number(ym.slice(5, 7)) - 1]}/${ym.slice(2, 4)}`;

// Colunas do resumo da planilha: desconto contratual inclui "sem detalhe" e estornos;
// devoluções incluem os lançamentos a verificar. A taxa de antecipação é custo
// financeiro: fica fora do total retido, mas sai do que entra no banco.
function colunas(r: Record<TipoRetencao, number>) {
  const desconto = r.contratual + r.sem_detalhe + r.estorno;
  const devolucoes = r.devolucao + r.verificar;
  return { desconto, portal: r.portal, devolucoes, antecipacao: r.antecipacao, total: desconto + r.portal + devolucoes };
}

const dias = (v: number) => `${v.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} d`;

function Pct({ v, alerta = 0.15 }: { v: number; alerta?: number }) {
  return (
    <span
      className={cn(
        "inline-block min-w-14 rounded px-1.5 py-0.5 text-right text-xs tabular-nums",
        v >= alerta ? "bg-loss/10 text-loss" : v >= alerta / 2 ? "bg-warn/15 text-ink" : "bg-gain/10 text-gain"
      )}
    >
      {fmt(v, "pct")}
    </span>
  );
}

export async function AbaRecebiveis({ appKeys, janela }: { appKeys: string[]; janela: Janela }) {
  const [rec, vencidos] = await Promise.all([getRecebiveisRedes(appKeys, janela), getVencidosRedes(appKeys)]);
  // "Demais clientes" fica fora: só devoluções avulsas, sem acordo comercial.
  const todas = rec.linhas.filter((l) => l.rede !== "outros" && (l.notas > 0 || colunas(l.retido).total !== 0));
  // Totais e indicadores só com as redes de acordo comercial (como na planilha);
  // as demais aparecem à parte, para não diluir o % retido.
  const comAcordo = (rede: string) => redePorId(rede).contrato || rede === "nao_atribuido";
  const linhas = todas.filter((l) => comAcordo(l.rede));
  const semAcordo = todas.filter((l) => !comAcordo(l.rede));
  const tot = linhas.reduce(
    (acc, l) => {
      const c = colunas(l.retido);
      acc.notas += l.notas;
      acc.desconto += c.desconto;
      acc.portal += c.portal;
      acc.devolucoes += c.devolucoes;
      acc.antecipacao += c.antecipacao;
      acc.total += c.total;
      acc.antecipado += l.antecipado;
      acc.diasPond += l.dias_pond;
      return acc;
    },
    { notas: 0, desconto: 0, portal: 0, devolucoes: 0, antecipacao: 0, total: 0, antecipado: 0, diasPond: 0 }
  );
  const banco = tot.notas - tot.total - tot.antecipacao;
  const prazo = tot.antecipado ? tot.diasPond / tot.antecipado : 0;
  const custoAnt = tot.antecipado ? tot.antecipacao / tot.antecipado : 0;
  const custoMes = prazo ? (custoAnt / prazo) * 30 : 0;
  const naoAtribuido = rec.linhas.find((l) => l.rede === "nao_atribuido");
  const vencidosRedes = vencidos.filter((v) => v.rede !== "outros");
  const totalVencidoRedes = vencidosRedes.reduce((s, v) => s + v.valor, 0);
  const tiposGrafico = TIPOS_RETENCAO.filter((t) => t.id !== "estorno" && t.id !== "antecipacao");
  const composicao = tiposGrafico.map((t) => ({
    name: t.nome,
    color: t.cor,
    value: linhas.reduce((s, l) => s + l.retido[t.id], 0),
  }));

  if (rec.semDados) {
    return (
      <Card>
        <p className="py-12 text-center text-sm text-mist">Nenhum recebimento das redes neste período.</p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <Bloco i={0} rotulo="Notas recebidas das redes" icon={Receipt}>
          <ContaAte valor={tot.notas} formato="money" />
          <p className="text-xs font-normal text-mist">títulos baixados no período</p>
        </Bloco>
        <Bloco i={1} rotulo="Entrou no banco" icon={Landmark}>
          <ContaAte valor={banco} formato="money" />
          <BarraProgresso pct={tot.notas ? banco / tot.notas : 0} cor="#2f9e6b" />
        </Bloco>
        <Bloco i={2} rotulo="Total retido pelas redes" tom="loss">
          <ContaAte valor={tot.total} formato="money" />
          <p className="text-xs font-normal text-mist">
            <b className="text-loss">{fmt(tot.notas ? tot.total / tot.notas : 0, "pct")}</b> do valor das notas
          </p>
        </Bloco>
        <Bloco i={3} rotulo="Recebido antecipado" icon={AlarmClock}>
          <ContaAte valor={tot.antecipado} formato="money" />
          <p className="text-xs font-normal text-mist">prazo médio de {dias(prazo)}</p>
        </Bloco>
        <Bloco i={4} rotulo="Custo da antecipação">
          <ContaAte valor={custoAnt} formato="pct" />
          <p className="text-xs font-normal text-mist">
            {money(tot.antecipacao)} · {fmt(custoMes, "pct")} ao mês
          </p>
        </Bloco>
      </section>

      {/* Resumo por rede (aba "Resumo" da planilha) */}
      <Card padded={false}>
        <div className="flex items-baseline justify-between gap-3 px-4 pt-4">
          <h2 className="text-sm font-semibold">O que entrou no banco e o que ficou retido, por rede</h2>
          <p className="text-xs text-mist">{janela.rotulo} · % sobre o valor das notas</p>
        </div>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-header text-left text-[11px] uppercase tracking-[0.08em] text-white">
              <tr>
                {["Rede", "Valor das notas", "Entrou no banco", "Desc. contratual", "Portal / dif. preço", "Devoluções", "Total retido", "Valor antecipado", "Prazo médio", "Taxa de antecipação", "Custo total", "Custo ao mês"].map(
                  (h) => (
                    <th key={h} className="whitespace-nowrap px-3 py-2 font-medium">
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {linhas.map((l, i) => (
                <LinhaRede key={l.rede} l={l} i={i} />
              ))}
              {semAcordo.length ? (
                <tr className="bg-paper/60">
                  <td colSpan={12} className="px-3 pb-1 pt-3 text-[11px] uppercase tracking-[0.12em] text-mist">
                    Sem acordo comercial (fora do total)
                  </td>
                </tr>
              ) : null}
              {semAcordo.map((l, i) => (
                <LinhaRede key={l.rede} l={l} i={linhas.length + i} />
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-ink/20 bg-paper font-semibold">
                <td className="px-3 py-2">Total</td>
                <td className="px-3 py-2 tabular-nums">{money(tot.notas)}</td>
                <td className="px-3 py-2 tabular-nums">{money(banco)}</td>
                <Celula v={tot.desconto} base={tot.notas} />
                <Celula v={tot.portal} base={tot.notas} />
                <Celula v={tot.devolucoes} base={tot.notas} />
                <td className="whitespace-nowrap px-3 py-2 tabular-nums">
                  {money(tot.total)} <Pct v={tot.notas ? tot.total / tot.notas : 0} />
                </td>
                <td className="whitespace-nowrap px-3 py-2 tabular-nums">{money(tot.antecipado)}</td>
                <td className="whitespace-nowrap px-3 py-2 tabular-nums">{prazo ? dias(prazo) : "—"}</td>
                <td className="whitespace-nowrap px-3 py-2 tabular-nums">{money(tot.antecipacao)}</td>
                <td className="whitespace-nowrap px-3 py-2 tabular-nums">{tot.antecipado ? fmt(custoAnt, "pct") : "—"}</td>
                <td className="whitespace-nowrap px-3 py-2 tabular-nums">{prazo ? fmt(custoMes, "pct") : "—"}</td>
              </tr>
            </tfoot>
          </table>
        </div>
        {naoAtribuido && colunas(naoAtribuido.retido).total ? (
          <p className="flex items-start gap-2 px-4 py-3 text-xs text-mist">
            <Shuffle size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
            {money(colunas(naoAtribuido.retido).total)} em abatimentos sem cliente caíram em dias sem recebimento de nenhuma rede e
            ficaram em “Sem rede identificada”.
          </p>
        ) : null}
      </Card>

      <section className="grid gap-4 xl:grid-cols-[3fr_2fr]">
        <Card>
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="text-sm font-semibold">Retenções mês a mês</h2>
            <p className="text-xs text-mist">colunas empilhadas por tipo · % retido sobre as notas no eixo direito</p>
          </div>
          <Colunas
            labels={rec.mensal.map((m) => rotuloMes(m.ym))}
            series={[
              ...tiposGrafico.map((t) => ({
                nome: t.nome,
                cor: t.cor,
                data: rec.mensal.map((m) => m.retido[t.id]),
              })),
              {
                nome: "% retido (eixo direito)",
                cor: "#1c2430",
                formato: "pct" as const,
                eixoDireito: true,
                foraDaPilha: true,
                data: rec.mensal.map((m) => (m.notas ? colunas(m.retido).total / m.notas : null)),
              },
            ]}
            formato="money"
            empilhar
            height={340}
          />
        </Card>
        <Card>
          <h2 className="mb-3 text-sm font-semibold">Composição do que foi retido</h2>
          <Rosca data={composicao} centro={fmt(tot.total, "money", true)} />
        </Card>
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        <Card padded={false}>
          <div className="flex items-baseline justify-between px-4 pt-4">
            <h2 className="text-sm font-semibold">Cobrança: títulos das redes vencidos e em aberto</h2>
            <p className="text-xs text-mist">posição de hoje</p>
          </div>
          <div className="mt-3">
            <DataTable
              headers={["Rede", "Títulos", "Em aberto", "Vencido desde", "Atraso máx."]}
              rows={vencidosRedes.map((v) => {
                const r = redePorId(v.rede);
                return [
                  <span key="r" className="inline-flex items-center gap-2">
                    <MarcaSelo marca={r} size={18} />
                    {r.nome}
                  </span>,
                  String(v.titulos),
                  <b key="v" className="text-loss">
                    {money(v.valor)}
                  </b>,
                  formatDate(v.mais_antigo),
                  `${v.dias} dias`,
                ];
              })}
              footer={vencidosRedes.length ? ["Total", String(vencidosRedes.reduce((s, v) => s + v.titulos, 0)), money(totalVencidoRedes), "", ""] : undefined}
            />
          </div>
        </Card>
        <Card padded={false}>
          <div className="flex items-baseline justify-between px-4 pt-4">
            <h2 className="text-sm font-semibold">Últimos abatimentos</h2>
            <p className="text-xs text-mist">contas DESCONTO e DEVOLUÇÕES</p>
          </div>
          <ul className="mt-2 divide-y divide-line">
            {rec.ultimos.map((u, i) => {
              const r = redePorId(u.rede);
              const t = TIPOS_RETENCAO.find((x) => x.id === u.tipo)!;
              return (
                <li key={i} className="flex items-center gap-3 px-4 py-2 text-sm">
                  <MarcaSelo marca={r} size={22} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate">
                      <span className="mr-1.5 inline-block rounded px-1.5 py-0.5 text-[10px] font-medium text-white" style={{ background: t.cor }}>
                        {t.nome}
                      </span>
                      <span className="text-xs text-mist">{u.descricao || "sem descrição no Omie"}</span>
                    </p>
                    <p className="text-[11px] text-mist">
                      {formatDate(u.data)} · {r.nome}
                      {u.nf ? ` · NF ${u.nf}` : ""}
                      {u.rateado ? " · atribuído pelos recebimentos do dia" : ""}
                    </p>
                  </div>
                  <span className={cn("tabular-nums", u.valor < 0 ? "text-gain" : "text-loss")}>{money(u.valor)}</span>
                </li>
              );
            })}
          </ul>
        </Card>
      </section>

      <details className="rounded-md border border-line bg-card px-4 py-3 text-xs text-mist">
        <summary className="flex cursor-pointer items-center gap-2 text-sm font-medium text-ink">
          <Info size={14} aria-hidden="true" /> Como os números são calculados
        </summary>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>
            <b>Valor das notas</b>: títulos a receber das redes, pelo dia do recebimento (última baixa em conta bancária). As redes são
            identificadas pela raiz do CNPJ de cada loja.
          </li>
          <li>
            <b>Retido</b>: lançamentos do extrato nas contas DESCONTO e NFs DEVOLUÇÕES DE VENDAS. Cada lançamento traz a NF a que se refere
            e é ligado ao título da mesma nota e cliente.
          </li>
          <li>
            <b>Tipo</b>: pela descrição no Omie (“antecipação”, “portal”/“dif. de preço”, “contrato”, “devolução”). Quando a descrição é só
            “DESCONTO” ou está vazia, o lançamento que bate com o percentual do acordo da rede sobre a nota (Atakarejo 5%, Assaí 3,5%) é o
            desconto contratual e o restante é taxa de antecipação. Antes de jun/2026 os lançamentos vinham somados e sem descrição: contam
            como desconto contratual.
          </li>
          <li>
            Lançamentos sem cliente vão para a rede pela NF citada na descrição, pelo código de fornecedor, pelo lote do mesmo dia ou, em
            último caso, para a rede que recebeu no dia (rateado pelo valor quando mais de uma rede recebeu).
          </li>
          <li>
            <b>Total retido</b> = desconto contratual + portal + devoluções. A taxa de antecipação fica à parte. <b>Entrou no banco</b> =
            notas − total retido − taxa de antecipação.
          </li>
          <li>
            <b>Antecipado</b>: notas recebidas antes do vencimento; prazo médio ponderado pelo valor. Custo total = taxa ÷ valor antecipado;
            ao mês = custo total ÷ prazo × 30.
          </li>
        </ul>
      </details>
    </div>
  );
}

function Celula({ v, base }: { v: number; base: number }) {
  return (
    <td className="whitespace-nowrap px-3 py-2 tabular-nums">
      {v ? (
        <>
          {money(v)} <span className="text-[11px] text-mist">{fmt(base ? v / base : 0, "pct")}</span>
        </>
      ) : (
        <span className="text-mist">—</span>
      )}
    </td>
  );
}

function LinhaRede({ l, i }: { l: LinhaRecebiveis; i: number }) {
  const r = redePorId(l.rede);
  const c = colunas(l.retido);
  const banco = l.notas - c.total - c.antecipacao;
  const prazo = l.antecipado ? l.dias_pond / l.antecipado : 0;
  const custo = l.antecipado ? c.antecipacao / l.antecipado : 0;
  return (
    <tr className="ka-rise border-t border-line even:bg-paper/70" style={{ animationDelay: `${i * 50}ms` }}>
      <td className="px-3 py-2">
        <span className="inline-flex items-center gap-2 font-medium">
          <MarcaSelo marca={r} size={22} />
          {r.nome}
        </span>
      </td>
      <td className="whitespace-nowrap px-3 py-2 tabular-nums">{money(l.notas)}</td>
      <td className="whitespace-nowrap px-3 py-2 tabular-nums">{money(banco)}</td>
      <Celula v={c.desconto} base={l.notas} />
      <Celula v={c.portal} base={l.notas} />
      <Celula v={c.devolucoes} base={l.notas} />
      <td className="whitespace-nowrap px-3 py-2 tabular-nums font-medium">
        {money(c.total)} {l.notas ? <Pct v={c.total / l.notas} /> : null}
      </td>
      <td className="whitespace-nowrap px-3 py-2 tabular-nums">{l.antecipado ? money(l.antecipado) : <span className="text-mist">—</span>}</td>
      <td className="whitespace-nowrap px-3 py-2 tabular-nums">{prazo ? dias(prazo) : "—"}</td>
      <td className="whitespace-nowrap px-3 py-2 tabular-nums">{c.antecipacao ? money(c.antecipacao) : <span className="text-mist">—</span>}</td>
      <td className="whitespace-nowrap px-3 py-2 tabular-nums">{custo ? fmt(custo, "pct") : "—"}</td>
      <td className="whitespace-nowrap px-3 py-2 tabular-nums">{custo && prazo ? fmt((custo / prazo) * 30, "pct") : "—"}</td>
    </tr>
  );
}

function Bloco({
  i,
  rotulo,
  icon: Icon,
  tom,
  children,
}: {
  i: number;
  rotulo: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
  tom?: "loss";
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn("ka-rise space-y-1 rounded-md border bg-card px-4 py-3 shadow-sm", tom === "loss" ? "border-loss/30" : "border-line")}
      style={{ animationDelay: `${i * 70}ms` }}
    >
      <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-mist">
        {Icon ? <Icon size={12} className="text-cyan-2" /> : null}
        {rotulo}
      </p>
      <div className={cn("text-2xl font-semibold tracking-tight", tom === "loss" ? "text-loss" : "text-ink")}>{children}</div>
    </div>
  );
}
