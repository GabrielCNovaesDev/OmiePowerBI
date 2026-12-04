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

const MESES = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];

// Mês a mês, uma série por ano (comparação entre anos). null = mês sem dado.
export function MesesPorAno({
  anos,
  formato,
  tipo = "line",
  height = 300,
}: {
  anos: Array<{ ano: string; data: Array<number | null> }>;
  formato: Formato;
  tipo?: "line" | "bar";
  height?: number;
}) {
  if (!anos.length) return <Chart option={null} />;
  const cores = CORES_ANO.slice(-anos.length);
  const option: EChartsOption = {
    color: cores,
    tooltip: { trigger: "axis", valueFormatter: (v) => (v == null ? "—" : fmt(Number(v), formato)) },
    legend: { bottom: 0, textStyle: { color: MIST }, icon: "roundRect" },
    grid: { left: 8, right: 16, top: 20, bottom: 40, containLabel: true },
    xAxis: { type: "category", data: MESES, axisLabel: { color: MIST }, axisTick: { show: false } },
    yAxis: eixoValor(formato),
    animationDuration: 900,
    animationEasing: "cubicOut",
    series: anos.map((a, i) => ({
      name: a.ano,
      type: tipo,
      data: a.data,
      smooth: true,
      connectNulls: false,
      symbolSize: 6,
      barMaxWidth: 14,
      lineStyle: { width: i === anos.length - 1 ? 3 : 2 },
      itemStyle: tipo === "bar" ? { borderRadius: [3, 3, 0, 0] } : undefined,
      emphasis: { focus: "series" },
      animationDelay: (idx: number) => idx * 25 + i * 120,
    })),
  };
  return <Chart option={option} height={height} />;
}

// Faturamento anual com crescimento sobre o ano anterior e meta do ano corrente.
export function Anual({
  anos,
  valores,
  parcial,
  crescimentoParcial,
  meta,
}: {
  anos: string[];
  valores: number[];
  parcial?: string;
  // Ano em curso: crescimento sobre o mesmo período do ano anterior, não o ano todo.
  crescimentoParcial?: number | null;
  meta?: { ano: string; valor: number } | null;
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
    grid: { left: 8, right: 16, top: 34, bottom: 8, containLabel: true },
    xAxis: { type: "category", data: anos, axisLabel: { color: INK, fontWeight: 600 }, axisTick: { show: false } },
    yAxis: eixoValor("money"),
    series: [
      {
        name: "Faturamento",
        type: "bar",
        barMaxWidth: 56,
        data: valores.map((v, i) => ({
          value: v,
          itemStyle: {
            color: anos[i] === parcial ? "#00c2d4" : "#4ea3d9",
            borderRadius: [6, 6, 0, 0],
            opacity: anos[i] === parcial ? 1 : 0.9,
          },
        })),
        label: {
          show: true,
          position: "top",
          color: INK,
          fontSize: 11,
          formatter: (p) => {
            const i = p.dataIndex;
            const c = cresc[i];
            return c == null ? compactMoney(Number(p.value)) : `${compactMoney(Number(p.value))}\n{${c >= 0 ? "up" : "down"}|${c >= 0 ? "▲" : "▼"} ${fmt(Math.abs(c), "pct")}}`;
          },
          rich: { up: { color: "#2f9e6b", fontWeight: 600, fontSize: 10 }, down: { color: "#d1495b", fontWeight: 600, fontSize: 10 } },
        },
        animationDelay: (idx: number) => idx * 150,
      },
      ...(meta
        ? [
            {
              name: `Meta ${meta.ano}`,
              type: "bar" as const,
              barGap: "-100%",
              barMaxWidth: 56,
              z: 0,
              data: anos.map((a) => (a === meta.ano ? meta.valor : null)),
              itemStyle: { color: "rgba(0,194,212,0.08)", borderColor: "#00c2d4", borderType: "dashed" as const, borderWidth: 1.5, borderRadius: [6, 6, 0, 0] },
              label: { show: false },
              emphasis: { disabled: true },
            },
          ]
        : []),
    ],
  };
  return <Chart option={option} height={300} />;
}

// Barras (eixo da esquerda) + linha opcional (eixo da direita).
export function BarrasLinha({
  labels,
  barras,
  linha,
  formatoBarras,
  empilhar = false,
  height = 300,
}: {
  labels: string[];
  barras: Array<{ nome: string; data: number[]; cor: string }>;
  linha?: { nome: string; data: Array<number | null>; cor: string; formato: Formato };
  formatoBarras: Formato;
  empilhar?: boolean;
  height?: number;
}) {
  if (!labels.length) return <Chart option={null} />;
  const option: EChartsOption = {
    tooltip: {
      trigger: "axis",
      axisPointer: { type: "shadow" },
      formatter: (p: unknown) => {
        const arr = p as Array<{ seriesName: string; value: number | null; marker: string; seriesIndex: number; axisValueLabel: string }>;
        const linhas = arr
          .filter((x) => x.value != null && x.value !== 0)
          .map((x) => `${x.marker}${x.seriesName}: <b>${fmt(Number(x.value), linha && x.seriesIndex === barras.length ? linha.formato : formatoBarras)}</b>`);
        return `${arr[0]?.axisValueLabel ?? ""}<br/>${linhas.join("<br/>")}`;
      },
    },
    legend: { bottom: 0, textStyle: { color: MIST }, icon: "roundRect" },
    grid: { left: 8, right: linha ? 8 : 16, top: 20, bottom: 40, containLabel: true },
    xAxis: { type: "category", data: labels, axisLabel: { color: MIST }, axisTick: { show: false } },
    yAxis: [eixoValor(formatoBarras), ...(linha ? [{ ...eixoValor(linha.formato), splitLine: { show: false } }] : [])],
    animationDuration: 900,
    series: [
      ...barras.map((b, i) => ({
        name: b.nome,
        type: "bar" as const,
        stack: empilhar ? "total" : undefined,
        data: b.data,
        barMaxWidth: 26,
        itemStyle: { color: b.cor, borderRadius: empilhar && i < barras.length - 1 ? 0 : ([3, 3, 0, 0] as number[]) },
        animationDelay: (idx: number) => idx * 30,
      })),
      ...(linha
        ? [
            {
              name: linha.nome,
              type: "line" as const,
              yAxisIndex: 1,
              data: linha.data,
              smooth: true,
              symbolSize: 7,
              lineStyle: { width: 2.5, color: linha.cor },
              itemStyle: { color: linha.cor },
            },
          ]
        : []),
    ],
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

// Várias linhas sobre rótulos livres (ex.: preço médio por grupo, mês a mês).
export function Linhas({
  labels,
  series,
  formato,
  height = 280,
}: {
  labels: string[];
  // eixoDireito: série em outra escala (ex.: saco de 25 kg ao lado do pacote de pão).
  series: Array<{ nome: string; data: Array<number | null>; cor: string; eixoDireito?: boolean }>;
  formato: Formato;
  height?: number;
}) {
  if (!labels.length || !series.length) return <Chart option={null} />;
  const temDireito = series.some((s) => s.eixoDireito);
  const option: EChartsOption = {
    tooltip: { trigger: "axis", valueFormatter: (v) => (v == null ? "—" : fmt(Number(v), formato)) },
    legend: { bottom: 0, textStyle: { color: MIST }, icon: "roundRect", type: "scroll" },
    grid: { left: 8, right: 16, top: 20, bottom: 40, containLabel: true },
    xAxis: { type: "category", data: labels, axisLabel: { color: MIST }, axisTick: { show: false } },
    yAxis: [
      { ...eixoValor(formato), scale: true },
      ...(temDireito ? [{ ...eixoValor(formato), scale: true, splitLine: { show: false } }] : []),
    ],
    animationDuration: 900,
    series: series.map((s) => ({
      name: s.nome,
      type: "line" as const,
      yAxisIndex: s.eixoDireito ? 1 : 0,
      data: s.data,
      smooth: true,
      connectNulls: true,
      lineStyle: s.eixoDireito ? { width: 2.2, color: s.cor, type: "dashed" as const } : { width: 2.2, color: s.cor },
      symbolSize: 6,
      itemStyle: { color: s.cor },
      emphasis: { focus: "series" as const },
    })),
  };
  return <Chart option={option} height={height} />;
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
