"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { EChartsOption } from "echarts";
import echarts from "@/lib/echarts";
import { compactMoney, money } from "@/lib/format";
import { fmt, type Formato } from "@/lib/ka-format";

export type { Formato };

const ReactECharts = dynamic(() => import("echarts-for-react/esm/core").then((mod) => mod.default), { ssr: false });

const INK = "#1c2430";
const MIST = "#6b7787";
const GRID = "#e4e9ee";
// Um tom por ano, do mais antigo (claro) ao atual (forte).
const CORES_ANO = ["#cbd5e1", "#93c5fd", "#4ea3d9", "#00c2d4", "#0e7490"];

function Chart({ option, height = 280 }: { option: EChartsOption | null; height?: number }) {
  if (!option) return <p className="py-14 text-center text-sm text-mist">Sem dados neste recorte.</p>;
  return <ReactECharts echarts={echarts} option={option} style={{ height }} notMerge lazyUpdate />;
}

const eixoValor = (f: Formato) => ({
  type: "value" as const,
  axisLabel: { color: MIST, formatter: (v: number) => fmt(v, f, true) },
  splitLine: { lineStyle: { color: GRID } },
});

// Rótulo curto em cima da coluna: "1,6 mi", "563 mil", "5,26", "12,3%".
function rotulo(v: number, f: Formato): string {
  if (!Number.isFinite(v) || v === 0) return "";
  if (f === "pct") return `${(v * 100).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`;
  if (f === "preco") return v.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const a = Math.abs(v);
  if (a >= 1_000_000) return `${(v / 1_000_000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mi`;
  if (a >= 10_000) return `${Math.round(v / 1000).toLocaleString("pt-BR")} mil`;
  if (a >= 1000) return `${(v / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mil`;
  return v.toLocaleString("pt-BR", { maximumFractionDigits: f === "money" ? 0 : 1 });
}

// Muitas colunas: rótulo na vertical para não encavalar.
function rotuloColuna(f: Formato, totalColunas: number) {
  const vertical = totalColunas > 16;
  return {
    show: true,
    position: "top" as const,
    distance: 4,
    color: INK,
    fontSize: vertical ? 9 : 10,
    ...(vertical ? { rotate: 90, align: "left" as const, verticalAlign: "middle" as const } : {}),
    formatter: (p: { value: unknown }) => rotulo(Number(p.value), f),
  };
}

const MESES = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];

// Mês a mês, uma coluna por ano lado a lado (comparação entre anos). null = mês sem dado.
export function MesesPorAno({
  anos,
  formato,
  height = 320,
}: {
  anos: Array<{ ano: string; data: Array<number | null> }>;
  formato: Formato;
  height?: number;
}) {
  if (!anos.length) return <Chart option={null} />;
  const cores = CORES_ANO.slice(-anos.length);
  const colunas = 12 * anos.length;
  const option: EChartsOption = {
    color: cores,
    tooltip: { trigger: "axis", axisPointer: { type: "shadow" }, valueFormatter: (v) => (v == null ? "—" : fmt(Number(v), formato)) },
    legend: { bottom: 0, textStyle: { color: MIST }, icon: "roundRect" },
    grid: { left: 8, right: 16, top: colunas > 16 ? 46 : 26, bottom: 40, containLabel: true },
    xAxis: { type: "category", data: MESES, axisLabel: { color: MIST }, axisTick: { show: false } },
    yAxis: eixoValor(formato),
    animationDuration: 900,
    animationEasing: "cubicOut",
    series: anos.map((a, i) => ({
      name: a.ano,
      type: "bar" as const,
      data: a.data,
      barMaxWidth: 16,
      barGap: "8%",
      itemStyle: { borderRadius: [3, 3, 0, 0] },
      label: rotuloColuna(formato, colunas),
      labelLayout: { hideOverlap: true },
      emphasis: { focus: "series" as const },
      animationDelay: (idx: number) => idx * 25 + i * 120,
    })),
  };
  return <Chart option={option} height={height} />;
}

// Faturamento anual com o crescimento sobre o ano anterior.
export function Anual({
  anos,
  valores,
  parcial,
  crescimentoParcial,
}: {
  anos: string[];
  valores: number[];
  parcial?: string;
  // Ano em curso: crescimento sobre o mesmo período do ano anterior, não o ano todo.
  crescimentoParcial?: number | null;
}) {
  if (!anos.length) return <Chart option={null} />;
  const cresc = valores.map((v, i) => {
    if (anos[i] === parcial && crescimentoParcial !== undefined) return crescimentoParcial;
    const ant = i ? (valores[i - 1] ?? 0) : 0;
    return ant ? v / ant - 1 : null;
  });
  const option: EChartsOption = {
    tooltip: {
      trigger: "axis",
      axisPointer: { type: "shadow" },
      formatter: (p: unknown) => {
        const arr = p as Array<{ dataIndex: number; seriesName: string; value: number }>;
        const i = arr[0]?.dataIndex ?? 0;
        const linhas = arr.filter((x) => x.value != null).map((x) => `${x.seriesName}: <b>${money(x.value)}</b>`);
        if (cresc[i] != null) linhas.push(`Crescimento${anos[i] === parcial ? " (mesmo período)" : ""}: <b>${fmt(cresc[i]!, "pct")}</b>`);
        return `${anos[i]}${anos[i] === parcial ? " (parcial)" : ""}<br/>${linhas.join("<br/>")}`;
      },
    },
    grid: { left: 8, right: 16, top: 40, bottom: 8, containLabel: true },
    xAxis: { type: "category", data: anos, axisLabel: { color: INK, fontWeight: 600 }, axisTick: { show: false } },
    yAxis: eixoValor("money"),
    series: [
      {
        name: "Faturamento",
        type: "bar",
        barMaxWidth: 56,
        data: valores.map((v, i) => ({
          value: v,
          itemStyle: { color: anos[i] === parcial ? "#00c2d4" : "#4ea3d9", borderRadius: [6, 6, 0, 0] },
        })),
        label: {
          show: true,
          position: "top",
          color: INK,
          fontSize: 11,
          formatter: (p) => {
            const c = cresc[p.dataIndex];
            const v = rotulo(Number(p.value), "money");
            return c == null ? v : `${v}\n{${c >= 0 ? "up" : "down"}|${c >= 0 ? "▲" : "▼"} ${fmt(Math.abs(c), "pct")}}`;
          },
          rich: { up: { color: "#2f9e6b", fontWeight: 600, fontSize: 10 }, down: { color: "#d1495b", fontWeight: 600, fontSize: 10 } },
        },
        animationDelay: (idx: number) => idx * 150,
      },
    ],
  };
  return <Chart option={option} height={300} />;
}

// Colunas com valor em cima. Lado a lado por padrão; empilhar = colunas sobrepostas
// (uma pilha só, menos as séries com pilha própria). eixoDireito: outra escala.
export type SerieColuna = {
  nome: string;
  data: Array<number | null>;
  cor: string;
  formato?: Formato;
  eixoDireito?: boolean;
  foraDaPilha?: boolean;
};

export function Colunas({
  labels,
  series,
  formato,
  empilhar = false,
  height = 320,
}: {
  labels: string[];
  series: SerieColuna[];
  formato: Formato;
  empilhar?: boolean;
  height?: number;
}) {
  if (!labels.length || !series.length) return <Chart option={null} />;
  const direita = series.find((s) => s.eixoDireito);
  const fmtSerie = (s: SerieColuna) => s.formato ?? formato;
  const grupos = empilhar ? new Set(series.map((s) => (s.foraDaPilha ? s.nome : "pilha"))).size : series.length;
  const colunas = labels.length * grupos;
  const pilha = series.filter((s) => empilhar && !s.foraDaPilha);
  // Total da pilha em cima da última série empilhada.
  const totais = labels.map((_, i) => pilha.reduce((t, s) => t + (s.data[i] ?? 0), 0));
  const option: EChartsOption = {
    tooltip: {
      trigger: "axis",
      axisPointer: { type: "shadow" },
      formatter: (p: unknown) => {
        const arr = p as Array<{ seriesIndex: number; value: number | null; marker: string; axisValueLabel: string; dataIndex: number }>;
        const linhas = arr
          .filter((x) => x.value != null && x.value !== 0)
          .map((x) => {
            const s = series[x.seriesIndex]!;
            return `${x.marker}${s.nome}: <b>${fmt(Number(x.value), fmtSerie(s))}</b>`;
          });
        if (pilha.length > 1) linhas.push(`Total: <b>${fmt(totais[arr[0]?.dataIndex ?? 0] ?? 0, formato)}</b>`);
        return `${arr[0]?.axisValueLabel ?? ""}<br/>${linhas.join("<br/>")}`;
      },
    },
    legend: { bottom: 0, textStyle: { color: MIST }, icon: "roundRect", type: "scroll" },
    grid: { left: 8, right: direita ? 8 : 16, top: colunas > 16 ? 46 : 26, bottom: 40, containLabel: true },
    xAxis: { type: "category", data: labels, axisLabel: { color: MIST }, axisTick: { show: false } },
    yAxis: [eixoValor(formato), ...(direita ? [{ ...eixoValor(fmtSerie(direita)), splitLine: { show: false } }] : [])],
    animationDuration: 900,
    series: series.map((s) => {
      const naPilha = empilhar && !s.foraDaPilha;
      const ultimaDaPilha = naPilha && s === pilha[pilha.length - 1];
      return {
        name: s.nome,
        type: "bar" as const,
        stack: naPilha ? "pilha" : undefined,
        yAxisIndex: s.eixoDireito ? 1 : 0,
        data: s.data,
        barMaxWidth: 26,
        barGap: "10%",
        itemStyle: { color: s.cor, borderRadius: naPilha && !ultimaDaPilha ? 0 : ([3, 3, 0, 0] as number[]) },
        label: naPilha
          ? ultimaDaPilha
            ? { ...rotuloColuna(formato, colunas), formatter: (p: { dataIndex: number }) => rotulo(totais[p.dataIndex] ?? 0, formato) }
            : { show: false }
          : rotuloColuna(fmtSerie(s), colunas),
        labelLayout: { hideOverlap: true },
        emphasis: { focus: "series" as const },
        animationDelay: (idx: number) => idx * 30,
      };
    }),
  };
  return <Chart option={option} height={height} />;
}

// Rosca com o total no centro.
export function Rosca({ data, centro }: { data: Array<{ name: string; value: number; color: string }>; centro: string }) {
  const rows = data.filter((d) => d.value > 0);
  if (!rows.length) return <Chart option={null} />;
  const option: EChartsOption = {
    tooltip: {
      trigger: "item",
      formatter: (p: unknown) => {
        const x = p as { name: string; value: number; percent: number };
        return `${x.name}<br/><b>${money(x.value)}</b> (${x.percent.toLocaleString("pt-BR")}%)`;
      },
    },
    series: [
      {
        type: "pie",
        radius: ["55%", "80%"],
        padAngle: 2,
        itemStyle: { borderRadius: 4 },
        label: { show: true, formatter: "{b}\n{d}%", color: MIST, fontSize: 11 },
        data: rows.map((r) => ({ name: r.name, value: r.value, itemStyle: { color: r.color } })),
        animationType: "scale",
        animationDuration: 900,
      },
    ],
    graphic: [{ type: "text", left: "center", top: "middle", style: { text: centro, fill: INK, fontSize: 15, fontWeight: 600 } }],
  };
  return <Chart option={option} height={280} />;
}

// Mapa de Sergipe por município (malha do IBGE em /geo/sergipe.json), com faixas de
// faturamento e os números de cada cidade ao passar o mouse.
const chaveCidade = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toUpperCase()
    .replace(/\s*\([A-Z]{2}\)\s*$/, "")
    .replace(/[^A-Z0-9]+/g, " ")
    .trim();

let malhaSergipe: Promise<boolean> | null = null;
function carregarMalha() {
  malhaSergipe ??= fetch("/geo/sergipe.json")
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((geo) => {
      echarts.registerMap("sergipe", geo);
      return true;
    })
    .catch(() => {
      malhaSergipe = null;
      return false;
    });
  return malhaSergipe;
}

const FAIXAS_MAPA = ["#cff4f8", "#8fe3ec", "#3fcadb", "#0e9fb3", "#0e6f80"];

export function MapaSergipe({
  dados,
  height = 520,
}: {
  dados: Array<{ cidade: string; uf: string | null; valor: number; clientes: number }>;
  height?: number;
}) {
  const [pronto, setPronto] = useState<boolean | null>(null);
  // Botões de zoom: mudar o zoom (ou a chave) redesenha o mapa a partir dele.
  const [zoom, setZoom] = useState(1);
  const [versao, setVersao] = useState(0);
  useEffect(() => {
    let vivo = true;
    void carregarMalha().then((ok) => vivo && setPronto(ok));
    return () => {
      vivo = false;
    };
  }, []);

  const se = dados.filter((d) => (d.uf ?? "SE") === "SE" && d.valor > 0);
  if (pronto === false) return <p className="py-14 text-center text-sm text-mist">Não foi possível carregar o mapa.</p>;
  if (!pronto) return <div className="animate-pulse rounded-md bg-line/60" style={{ height }} />;
  if (!se.length) return <Chart option={null} />;

  const total = se.reduce((s, d) => s + d.valor, 0);
  const ordem = [...se].sort((a, b) => b.valor - a.valor);
  const porChave = new Map(ordem.map((d, i) => [chaveCidade(d.cidade), { ...d, pos: i + 1 }]));
  const geo = echarts.getMap("sergipe") as unknown as { geoJSON?: { features: Array<{ properties: { name: string } }> } } | undefined;
  const nomes = geo?.geoJSON?.features.map((f) => f.properties.name) ?? [];

  // Faixas por quantil: poucas cidades concentram a venda, uma escala linear deixaria o resto sem cor.
  const valores = ordem.map((d) => d.valor).reverse();
  const corte = (q: number) => valores[Math.min(valores.length - 1, Math.floor(q * valores.length))] ?? 0;
  const limites = [...new Set([0, corte(0.2), corte(0.4), corte(0.6), corte(0.8)])].sort((a, b) => a - b);
  const pieces = limites.map((min, i) => ({
    min,
    max: limites[i + 1],
    label: limites[i + 1] != null ? `${compactMoney(min)} a ${compactMoney(limites[i + 1]!)}` : `acima de ${compactMoney(min)}`,
    color: FAIXAS_MAPA[Math.min(FAIXAS_MAPA.length - 1, i + (FAIXAS_MAPA.length - limites.length))]!,
  }));

  const option: EChartsOption = {
    tooltip: {
      trigger: "item",
      formatter: (p: unknown) => {
        const x = p as { name: string };
        const d = porChave.get(chaveCidade(x.name));
        if (!d) return `<b>${x.name}</b><br/><span style="color:${MIST}">Sem vendas no período</span>`;
        return [
          `<b>${x.name}</b> <span style="color:${MIST}">· ${d.pos}º lugar</span>`,
          `Faturamento: <b>${money(d.valor)}</b>`,
          `Participação em SE: <b>${fmt(total ? d.valor / total : 0, "pct")}</b>`,
          `Clientes: <b>${d.clientes.toLocaleString("pt-BR")}</b>`,
        ].join("<br/>");
      },
    },
    visualMap: {
      type: "piecewise",
      pieces,
      left: 0,
      bottom: 0,
      itemWidth: 14,
      itemHeight: 10,
      textStyle: { color: MIST, fontSize: 11 },
      outOfRange: { color: "#eef2f6" },
    },
    series: [
      {
        type: "map",
        map: "sergipe",
        // Zoom com a roda do mouse ou pelos botões; arrastar move o mapa.
        roam: true,
        zoom,
        scaleLimit: { min: 1, max: 10 },
        layoutCenter: ["55%", "50%"],
        layoutSize: "118%",
        label: { show: false },
        itemStyle: { areaColor: "#eef2f6", borderColor: "#ffffff", borderWidth: 0.8 },
        emphasis: {
          label: { show: true, color: INK, fontSize: 11, fontWeight: 600 },
          itemStyle: { areaColor: "#fbbf24", shadowBlur: 8, shadowColor: "rgba(0,0,0,0.25)" },
        },
        select: { disabled: true },
        data: nomes.map((n) => {
          const d = porChave.get(chaveCidade(n));
          return d ? { name: n, value: d.valor } : { name: n, value: NaN };
        }),
        animationDurationUpdate: 600,
      },
    ],
  };
  const botao = "grid h-7 w-7 place-items-center rounded-md border border-line bg-card text-sm text-ink shadow-sm hover:border-cyan";
  return (
    <div className="relative">
      <div className="absolute right-1 top-1 z-10 flex flex-col gap-1" role="group" aria-label="Zoom do mapa">
        <button type="button" className={botao} aria-label="Aproximar" onClick={() => setZoom((z) => Math.min(10, z * 1.6))}>
          +
        </button>
        <button type="button" className={botao} aria-label="Afastar" onClick={() => setZoom((z) => Math.max(1, z / 1.6))}>
          −
        </button>
        <button
          type="button"
          className={`${botao} text-[10px]`}
          aria-label="Ver o estado inteiro"
          title="Ver o estado inteiro"
          onClick={() => {
            setZoom(1);
            setVersao((v) => v + 1);
          }}
        >
          ⤢
        </button>
      </div>
      <Chart key={versao} option={option} height={height} />
    </div>
  );
}
