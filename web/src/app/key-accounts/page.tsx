import { PageHeader } from "@/components/shell";
import { Periodos } from "@/components/key-accounts/ka-filtros";
import { hrefWith, oneParam } from "@/lib/params-shared";
import { readParams } from "@/lib/params";
import { todayISO } from "@/lib/period";
import { resolverJanela } from "@/lib/key-accounts";
import { AbaRecebiveis } from "./recebiveis";

// Recebíveis das grandes redes (planilha "Recebimentos DiPrimo" dos contadores).
const PRIMEIRO_ANO = 2025;

export default async function KeyAccountsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { filter, raw } = await readParams(searchParams);
  const appKeys = filter.appKeys ?? [];
  const janela = resolverJanela(oneParam(raw, "ano"));
  const anoAtual = Number(todayISO().slice(0, 4));
  const anos = Array.from({ length: anoAtual - PRIMEIRO_ANO + 1 }, (_, i) => String(PRIMEIRO_ANO + i));
  const href = (patch: Record<string, string | undefined>) => hrefWith(raw, "/key-accounts", patch);

  return (
    <div className="space-y-6">
      <PageHeader
        kicker="Recebíveis das grandes redes"
        title="Key Accounts"
        subtitle="O que entrou no banco e o que cada rede reteve de cada recebimento: desconto contratual, taxa de portal, devoluções e o custo da antecipação."
      />
      <Periodos anos={anos} anoAtual={anoAtual} janela={janela} href={href} />
      <AbaRecebiveis appKeys={appKeys} janela={janela} />
    </div>
  );
}
