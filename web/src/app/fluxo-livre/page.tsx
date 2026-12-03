import { FluxoLivreTabela } from "@/components/fluxo-livre-tabela";
import { PageHeader } from "@/components/shell";
import { cn } from "@/lib/format";
import { getFluxoLivre } from "@/lib/fluxo-livre";
import { hrefWith, readParams } from "@/lib/params";
import { oneParam } from "@/lib/params-shared";
import { todayISO } from "@/lib/period";
import { rotuloEmpresas } from "@/lib/tenant";
import Link from "next/link";

export default async function FluxoLivrePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { filter, raw, tenant } = await readParams(searchParams);
  const anoAtual = Number(todayISO().slice(0, 4));
  const pedido = Number(oneParam(raw, "ano"));
  const ano = pedido >= 2000 && pedido <= anoAtual + 1 ? pedido : anoAtual;
  const dados = await getFluxoLivre(ano, filter);
  const empresa = rotuloEmpresas(tenant);
  const contas = filter.contas?.length ? "contas escolhidas no filtro" : "todas as contas";

  return (
    <div className="space-y-4">
      <PageHeader
        kicker="Dashboards"
        title="Fluxo de Caixa Livre"
        subtitle={`${ano} · realizado do extrato + a realizar dos títulos em aberto pela previsão · ${
          filter.contas?.length ? "contas escolhidas no filtro" : "todas as contas"
        }`}
      />
      <div className="flex flex-wrap gap-2">
        {[anoAtual - 1, anoAtual, anoAtual + 1].map((a) => (
          <Link
            key={a}
            href={hrefWith(raw, "/fluxo-livre", { ano: String(a) })}
            className={cn(
              "rounded border px-4 py-1.5 text-sm",
              a === ano ? "border-cyan bg-cyan text-white" : "border-line bg-card hover:border-cyan"
            )}
          >
            {a}
          </Link>
        ))}
      </div>
      {dados.semDepara ? (
        <p className="rounded-md border border-gold bg-card px-3 py-2 text-sm">
          Esta empresa ainda não tem o de/para de categorias do FCL. Tudo aparece como Não classificado.
        </p>
      ) : null}
      <FluxoLivreTabela
        dados={dados}
        exportInfo={{
          titulo: `Fluxo de Caixa Livre ${ano}`,
          contexto: [empresa, `Ano: ${ano} · realizado do extrato + a realizar dos títulos em aberto · ${contas}`].filter(Boolean),
          arquivo: ["fluxo-caixa-livre", String(ano), empresa].join(" "),
        }}
      />
    </div>
  );
}
