"use client";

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
