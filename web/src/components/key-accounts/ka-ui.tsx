"use client";

import { useEffect, useRef, useState } from "react";
import { fmt, type Formato } from "@/lib/ka-format";

function reduzMovimento() {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

// Número que conta de 0 até o valor quando aparece na tela.
export function ContaAte({ valor, formato, duracao = 900 }: { valor: number; formato: Formato; duracao?: number }) {
  const [atual, setAtual] = useState(valor);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (reduzMovimento() || !ref.current) {
      setAtual(valor);
      return;
    }
    let raf = 0;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        obs.disconnect();
        const t0 = performance.now();
        const passo = (t: number) => {
          const p = Math.min(1, (t - t0) / duracao);
          setAtual(valor * (1 - Math.pow(1 - p, 3)));
          if (p < 1) raf = requestAnimationFrame(passo);
        };
        setAtual(0);
        raf = requestAnimationFrame(passo);
      },
      { threshold: 0.3 }
    );
    obs.observe(ref.current);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [valor, duracao]);
  return (
    <span ref={ref} className="tabular-nums">
      {fmt(atual, formato)}
    </span>
  );
}

// Barra de progresso que enche ao aparecer (meta, participação…).
export function BarraProgresso({ pct, cor = "#00c2d4", marca }: { pct: number; cor?: string; marca?: number }) {
  const [w, setW] = useState(0);
  useEffect(() => {
    const id = requestAnimationFrame(() => setW(Math.max(0, Math.min(1, pct))));
    return () => cancelAnimationFrame(id);
  }, [pct]);
  return (
    <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-line/60" role="presentation">
      <div
        className="h-full rounded-full transition-[width] duration-1000 ease-out motion-reduce:transition-none"
        style={{ width: `${w * 100}%`, background: `linear-gradient(90deg, ${cor}99, ${cor})` }}
      />
      {marca != null ? (
        <div className="absolute top-0 h-full w-0.5 bg-ink/50" style={{ left: `${Math.min(1, Math.max(0, marca)) * 100}%` }} />
      ) : null}
    </div>
  );
}
