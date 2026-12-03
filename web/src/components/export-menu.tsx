"use client";

import { useEffect, useRef, useState } from "react";
import { Download, FileSpreadsheet, FileText, Loader2 } from "lucide-react";

export type FormatoExport = "excel" | "pdf-tela" | "pdf-tudo";

const OPCOES: Array<{ id: FormatoExport; rotulo: string; dica: string; icone: typeof FileText }> = [
  { id: "excel", rotulo: "Excel (.xlsx)", dica: "Todos os níveis, agrupados como na tela", icone: FileSpreadsheet },
  { id: "pdf-tela", rotulo: "PDF — como na tela", dica: "Só as linhas abertas agora", icone: FileText },
  { id: "pdf-tudo", rotulo: "PDF — todos os níveis", dica: "Abre tudo antes de gerar", icone: FileText },
];

// Botão "Exportar" com menu de formatos. Quem usa passa a função que gera o
// arquivo; o botão cuida do estado de carregamento e do erro.
export function ExportMenu({ onExport }: { onExport: (formato: FormatoExport) => Promise<void> }) {
  const [aberto, setAberto] = useState(false);
  const [gerando, setGerando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!aberto) return;
    const fora = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setAberto(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    document.addEventListener("mousedown", fora);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", fora);
      document.removeEventListener("keydown", esc);
    };
  }, [aberto]);

  async function gerar(formato: FormatoExport) {
    setAberto(false);
    setErro(null);
    setGerando(true);
    try {
      await onExport(formato);
    } catch (e) {
      console.error(e);
      setErro("Não foi possível gerar o arquivo.");
    } finally {
      setGerando(false);
    }
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        disabled={gerando}
        aria-haspopup="menu"
        aria-expanded={aberto}
        className="flex items-center gap-1.5 rounded border border-line bg-card px-3 py-1 text-xs hover:border-cyan disabled:opacity-60"
      >
        {gerando ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Download className="h-3.5 w-3.5" />}
        {gerando ? "Gerando…" : "Exportar"}
      </button>
      {aberto ? (
        <div role="menu" className="absolute right-0 z-30 mt-1 w-60 rounded-md border border-line bg-card p-1 shadow-lg">
          {OPCOES.map((o) => (
            <button
              key={o.id}
              type="button"
              role="menuitem"
              onClick={() => gerar(o.id)}
              className="flex w-full items-start gap-2 rounded px-2 py-1.5 text-left hover:bg-paper"
            >
              <o.icone className="mt-0.5 h-4 w-4 shrink-0 text-cyan-2" />
              <span>
                <span className="block text-xs font-medium text-ink">{o.rotulo}</span>
                <span className="block text-[11px] text-mist">{o.dica}</span>
              </span>
            </button>
          ))}
        </div>
      ) : null}
      {erro ? <p className="absolute right-0 mt-1 whitespace-nowrap text-[11px] text-loss">{erro}</p> : null}
    </div>
  );
}
