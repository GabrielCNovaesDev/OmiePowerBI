// Formatação dos números da tela Key Accounts (servidor e cliente).
import { compactMoney, money } from "./format";

export type Formato = "money" | "num" | "pct" | "preco";

const num = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 0 });
const preco = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2 });

export function fmt(v: number, f: Formato, compacto = false): string {
  if (!Number.isFinite(v)) return "—";
  if (f === "money") return compacto ? compactMoney(v) : money(v);
  if (f === "preco") return preco.format(v);
  if (f === "pct") return `${(v * 100).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`;
  if (compacto && Math.abs(v) >= 1000) {
    return Math.abs(v) >= 1_000_000 ? `${(v / 1_000_000).toFixed(1)} mi` : `${(v / 1000).toFixed(1)} mil`;
  }
  return num.format(v);
}
