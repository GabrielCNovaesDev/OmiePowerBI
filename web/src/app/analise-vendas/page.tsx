import { PageHeader } from "@/components/shell";
import { Standby } from "@/components/ui";
import { MarcaSelo } from "@/components/marca";
import { Chips, LimparFiltros, Periodos } from "@/components/key-accounts/ka-filtros";
import { hrefWith, oneParam } from "@/lib/params-shared";
import { readParams } from "@/lib/params";
import { todayISO } from "@/lib/period";
import { GRUPOS, REDES, alternar, getCoberturaNf, lerLista, resolverJanela } from "@/lib/key-accounts";
import { AbaVendas } from "./vendas";

export default async function AnaliseVendasPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { filter, raw } = await readParams(searchParams);
  const appKeys = filter.appKeys ?? [];
  const janela = resolverJanela(oneParam(raw, "ano"));
  // Seleção múltipla: ?rede=assai,mateus&grupo=integral,tradicional
  const grupos = lerLista(oneParam(raw, "grupo"), GRUPOS.map((g) => g.id));
  const redes = lerLista(oneParam(raw, "rede"), [...REDES.map((r) => r.id), "outros"]);
  const cobertura = await getCoberturaNf(appKeys);

  const anoAtual = Number(todayISO().slice(0, 4));
  const primeiroAno = cobertura.de ? Number(cobertura.de.slice(0, 4)) : anoAtual;
  const anos = Array.from({ length: anoAtual - primeiroAno + 1 }, (_, i) => String(primeiroAno + i));
  const href = (patch: Record<string, string | undefined>) => hrefWith(raw, "/analise-vendas", patch);

  return (
    <div className="space-y-6">
      <PageHeader
        kicker="Faturamento e produção"
        title="Análise das Vendas"
        subtitle="Vendas pelas NF-e emitidas no Omie, produtos, preço e custo, produção pelas ordens de produção e vendas por município."
      />

      <Periodos anos={anos} anoAtual={anoAtual} janela={janela} href={href} />

      <div className="space-y-2">
        <Chips
          rotulo="Rede"
          limpar={redes.length ? href({ rede: undefined }) : undefined}
          itens={[
            ...REDES.map((r) => ({ id: r.id, label: r.nome, selo: <MarcaSelo marca={r} size={16} /> })),
            { id: "outros", label: "Demais clientes", selo: null },
          ]}
          ativos={redes}
          href={(id) => href({ rede: alternar(redes, id) })}
        />
        <Chips
          rotulo="Produto"
          limpar={grupos.length ? href({ grupo: undefined }) : undefined}
          itens={GRUPOS.map((g) => ({
            id: g.id,
            label: g.nome,
            selo: <span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: g.cor }} />,
          }))}
          ativos={grupos}
          href={(id) => href({ grupo: alternar(grupos, id) })}
        />
        {redes.length || grupos.length ? <LimparFiltros href={href({ rede: undefined, grupo: undefined })} n={redes.length + grupos.length} /> : null}
      </div>

      {cobertura.n === 0 ? (
        <Standby
          title="Notas fiscais ainda não carregadas"
          reason="Esta tela usa as NF-e, os produtos, as ordens de produção e o estoque do Omie. A carga desses dados roda junto com a carga diária, nas empresas com a tela ligada."
        />
      ) : (
        <AbaVendas filtro={{ appKeys, grupos, redes }} janela={janela} raw={raw} />
      )}
    </div>
  );
}
