// Exportação de tabelas para Excel (.xlsx) e PDF, feita no navegador a partir
// dos dados que a tela já tem. As bibliotecas são carregadas só no clique, para
// não pesar no carregamento das páginas.
//
// Cada tela monta uma ExpPlanilha (cabeçalho, linhas com nível de hierarquia e
// estilo) e chama exportarExcel / exportarPdf.

export type ExpEstilo = "saldo" | "total" | "grupo" | "subgrupo" | "normal" | "detalhe";

export type ExpCabecalho = { texto: string; colSpan?: number; rowSpan?: number };

export type ExpLinha = {
  // a primeira célula é o rótulo; as demais são valores (null = vazio)
  celulas: Array<string | number | null>;
  nivel: number;
  estilo: ExpEstilo;
  // linha que está recolhida na tela: no Excel fica agrupada e escondida (dá
  // para abrir pelo +), no PDF "como na tela" fica de fora
  oculta?: boolean;
};

export type ExpPlanilha = {
  nome: string; // nome da aba no Excel
  titulo: string;
  contexto: string[]; // linhas abaixo do título (empresa, período, opções)
  cabecalho: ExpCabecalho[][];
  linhas: ExpLinha[];
  rodape?: ExpLinha[];
  formatoExcel: string; // numFmt do Excel para as células numéricas
  formatoPdf: (v: number) => string;
  // "sinal": positivo verde e negativo vermelho; "negativo": só negativo vermelho
  cores: "sinal" | "negativo";
  colunasFixas: number; // colunas congeladas à esquerda no Excel
  larguraRotulo?: number; // largura da 1ª coluna no Excel (caracteres)
  larguraValor?: number;
};

const COR = {
  header: "2A2F36",
  paper: "F7F9FB",
  total: "E3F1EA",
  line: "D7DEE6",
  ink: "1C2430",
  mist: "6B7787",
  gain: "2F9E6B",
  loss: "D1495B",
  white: "FFFFFF",
};

const rgb = (hex: string): [number, number, number] => [
  parseInt(hex.slice(0, 2), 16),
  parseInt(hex.slice(2, 4), 16),
  parseInt(hex.slice(4, 6), 16),
];

function fundoDe(estilo: ExpEstilo): string | null {
  if (estilo === "saldo") return COR.header;
  if (estilo === "total") return COR.total;
  if (estilo === "grupo") return COR.paper;
  return null;
}

function negritoDe(estilo: ExpEstilo): boolean {
  return estilo === "saldo" || estilo === "total" || estilo === "grupo";
}

function corValor(p: ExpPlanilha, estilo: ExpEstilo, v: number): string {
  if (estilo === "saldo") return v < -0.005 ? "FFB4B4" : COR.white;
  if (v < -0.005) return COR.loss;
  if (p.cores === "sinal" && v > 0.005) return COR.gain;
  return estilo === "detalhe" ? COR.mist : COR.ink;
}

export function nomeArquivo(...partes: string[]): string {
  return partes
    .filter(Boolean)
    .join("-")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function baixar(blob: Blob, arquivo: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = arquivo;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function geradoEm(): string {
  return `Gerado em ${new Date().toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })}`;
}

function nomeAba(nome: string, usados: Set<string>): string {
  let base = nome.replace(/[\\/?*[\]:]/g, " ").slice(0, 31).trim() || "Planilha";
  let n = 2;
  let final = base;
  while (usados.has(final.toLowerCase())) {
    const suf = ` (${n++})`;
    final = base.slice(0, 31 - suf.length) + suf;
  }
  usados.add(final.toLowerCase());
  return final;
}

// ---------------------------------------------------------------- Excel

export async function exportarExcel(arquivo: string, planilhas: ExpPlanilha[]) {
  const ExcelJS = (await import("exceljs")).default;
  const wb = new ExcelJS.Workbook();
  wb.creator = "Costa Novaes BI";
  wb.created = new Date();
  const usados = new Set<string>();

  for (const p of planilhas) {
    const ws = wb.addWorksheet(nomeAba(p.nome, usados), {
      properties: { outlineProperties: { summaryBelow: false, summaryRight: false } },
    });
    const nCols = Math.max(...p.cabecalho.map((r) => r.reduce((s, c) => s + (c.colSpan ?? 1), 0)), 1);

    ws.getColumn(1).width = p.larguraRotulo ?? 46;
    for (let c = 2; c <= nCols; c++) ws.getColumn(c).width = p.larguraValor ?? 15;

    // título e contexto
    const t = ws.addRow([p.titulo]);
    t.font = { bold: true, size: 14, color: { argb: COR.ink } };
    for (const linha of [...p.contexto, geradoEm()]) {
      const r = ws.addRow([linha]);
      r.font = { size: 10, color: { argb: COR.mist } };
    }
    ws.addRow([]);

    // cabeçalho (com células mescladas)
    const inicioCab = ws.rowCount + 1;
    const ocupado = new Set<string>();
    p.cabecalho.forEach((linhaCab, i) => {
      const rowNum = inicioCab + i;
      const row = ws.getRow(rowNum);
      let col = 1;
      for (const cel of linhaCab) {
        while (ocupado.has(`${rowNum}:${col}`)) col++;
        const span = cel.colSpan ?? 1;
        const rspan = cel.rowSpan ?? 1;
        row.getCell(col).value = cel.texto;
        if (span > 1 || rspan > 1) ws.mergeCells(rowNum, col, rowNum + rspan - 1, col + span - 1);
        for (let r = rowNum; r < rowNum + rspan; r++) for (let c = col; c < col + span; c++) ocupado.add(`${r}:${c}`);
        col += span;
      }
      for (let c = 1; c <= nCols; c++) {
        const cell = row.getCell(c);
        cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: COR.header } };
        cell.font = { bold: true, size: 10, color: { argb: COR.white } };
        cell.alignment = { horizontal: c === 1 ? "left" : "center", vertical: "middle", wrapText: true };
        cell.border = { left: { style: "thin", color: { argb: "555B63" } } };
      }
      row.height = 20;
    });
    const fimCab = inicioCab + p.cabecalho.length - 1;

    const escrever = (l: ExpLinha, rodape: boolean) => {
      const row = ws.addRow(l.celulas.map((v) => (v === null ? null : v)));
      const fundo = rodape ? COR.paper : fundoDe(l.estilo);
      const negrito = rodape || negritoDe(l.estilo);
      for (let c = 1; c <= nCols; c++) {
        const cell = row.getCell(c);
        if (fundo) cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: fundo } };
        cell.border = { top: { style: "thin", color: { argb: COR.line } } };
        const v = cell.value;
        if (c === 1) {
          cell.alignment = { indent: Math.min(l.nivel * 2, 15), vertical: "middle" };
          cell.font = {
            bold: negrito,
            size: 10,
            color: { argb: l.estilo === "saldo" ? COR.white : l.estilo === "detalhe" ? COR.mist : COR.ink },
          };
        } else if (typeof v === "number") {
          cell.numFmt = p.formatoExcel;
          cell.alignment = { horizontal: "right" };
          cell.font = { bold: negrito, size: 10, color: { argb: corValor(p, l.estilo, v) } };
        }
      }
      if (!rodape && l.nivel > 0) {
        row.outlineLevel = Math.min(l.nivel, 7);
        if (l.oculta) row.hidden = true;
      }
    };
    for (const l of p.linhas) escrever(l, false);
    for (const l of p.rodape ?? []) escrever(l, true);

    ws.views = [{ state: "frozen", xSplit: p.colunasFixas, ySplit: fimCab }];
    // sem fitToPage: junto com outlineProperties o exceljs grava o sheetPr fora da
    // ordem do schema e o Excel recusa a aba ("erro XML")
    ws.pageSetup = { orientation: "landscape", paperSize: 9 };
  }

  const buf = await wb.xlsx.writeBuffer();
  baixar(
    new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }),
    `${arquivo}.xlsx`
  );
}

// ---------------------------------------------------------------- PDF

export async function exportarPdf(arquivo: string, p: ExpPlanilha, modo: "tela" | "tudo") {
  const [{ jsPDF }, { autoTable }] = await Promise.all([import("jspdf"), import("jspdf-autotable")]);

  const linhas = modo === "tela" ? p.linhas.filter((l) => !l.oculta) : p.linhas;
  const texto = (v: string | number | null) => (typeof v === "number" ? p.formatoPdf(v) : (v ?? ""));
  const corpo = linhas.map((l) => l.celulas.map(texto));
  const rodape = (p.rodape ?? []).map((l) => l.celulas.map(texto));
  const nCols = Math.max(...p.cabecalho.map((r) => r.reduce((s, c) => s + (c.colSpan ?? 1), 0)), 1);

  // Mede a largura que cada coluna pede (texto em negrito, a 1pt) e escolhe o
  // papel e a fonte para a tabela caber na largura da página. Só quando nem
  // assim cabe é que as colunas continuam numa página seguinte.
  const medidor = new jsPDF({ unit: "mm" });
  medidor.setFont("helvetica", "bold");
  const larg1pt = (t: string) => (medidor.getStringUnitWidth(t) * 1) / medidor.internal.scaleFactor;
  const PAD = 2.6; // mm de padding horizontal por célula
  const INDENT = 3; // mm por nível
  const pedido: number[] = Array(nCols).fill(0);
  let indentMax = 0;
  [...linhas, ...(p.rodape ?? [])].forEach((l) => {
    l.celulas.forEach((v, i) => {
      if (i === 0) {
        pedido[0] = Math.max(pedido[0]!, larg1pt(texto(v)));
        indentMax = Math.max(indentMax, l.nivel * INDENT);
      }
      else pedido[i] = Math.max(pedido[i]!, larg1pt(texto(v)));
    });
  });
  // o cabeçalho pode quebrar linha, mas a coluna não fica mais estreita que a
  // maior palavra dele (senão uma coluna vazia quebra letra por letra)
  const ultimaCab = p.cabecalho[p.cabecalho.length - 1]!;
  const iniCab = nCols - ultimaCab.reduce((s, c) => s + (c.colSpan ?? 1), 0);
  let colCab = iniCab;
  for (const c of ultimaCab) {
    if ((c.colSpan ?? 1) === 1 && colCab > 0) {
      const palavra = Math.max(...c.texto.split(/\s+/).map(larg1pt));
      pedido[colCab] = Math.max(pedido[colCab]!, palavra);
    }
    colCab += c.colSpan ?? 1;
  }
  const margem = 10;
  let formato: "a4" | "a3" = "a4";
  let fonte = 8;
  let cabe = false;
  const larguraRotulo = (f: number) => Math.min(pedido[0]! * f + indentMax, 75) + PAD;
  const larguraTabela = (f: number) =>
    larguraRotulo(f) + pedido.slice(1).reduce((s, w) => s + w * f + PAD, 0);
  for (const fmt of ["a4", "a3"] as const) {
    // folga para o autoTable, que alarga coluna quando uma palavra do cabeçalho não cabe
    const util = (fmt === "a4" ? 297 : 420) - 2 * margem - 2;
    for (let f = 8; f >= 4.5; f -= 0.5) {
      if (larguraTabela(f) <= util) {
        formato = fmt;
        fonte = f;
        cabe = true;
        break;
      }
    }
    if (cabe) break;
  }
  if (!cabe) {
    formato = "a3";
    fonte = 4.5;
  }
  // a coluna de nomes fica livre para ocupar o espaço que sobrar
  const colunas: Record<number, { cellWidth?: number; minCellWidth?: number; halign?: "left" }> = {
    0: { minCellWidth: larguraRotulo(fonte), halign: "left" },
  };
  for (let i = 1; i < nCols; i++) colunas[i] = { cellWidth: pedido[i]! * fonte + PAD };

  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: formato, compress: true });
  const largura = doc.internal.pageSize.getWidth();

  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(...rgb(COR.ink));
  doc.text(p.titulo, margem, 14);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...rgb(COR.mist));
  let y = 19;
  for (const linha of p.contexto) {
    doc.text(linha, margem, y);
    y += 4.2;
  }
  doc.text(geradoEm(), largura - margem, 14, { align: "right" });

  autoTable(doc, {
    startY: y + 2,
    margin: { left: margem, right: margem, top: 12, bottom: 12 },
    theme: "plain",
    head: p.cabecalho.map((r) =>
      r.map((c) => ({ content: c.texto, colSpan: c.colSpan, rowSpan: c.rowSpan }))
    ),
    body: corpo,
    foot: rodape.length ? rodape : undefined,
    showFoot: "lastPage",
    horizontalPageBreak: !cabe,
    horizontalPageBreakRepeat: Array.from({ length: p.colunasFixas }, (_, i) => i),
    styles: {
      font: "helvetica",
      fontSize: fonte,
      cellPadding: { top: 1.2, bottom: 1.2, left: PAD / 2, right: PAD / 2 },
      textColor: rgb(COR.ink),
      lineColor: rgb(COR.line),
      lineWidth: { top: 0.1 },
      halign: "right",
      overflow: "linebreak",
    },
    headStyles: {
      fillColor: rgb(COR.header),
      textColor: rgb(COR.white),
      fontStyle: "bold",
      fontSize: Math.max(fonte - 0.5, 4.5),
      halign: "center",
      valign: "middle",
    },
    footStyles: { fillColor: rgb(COR.paper), fontStyle: "bold" },
    columnStyles: colunas,
    didParseCell: (data) => {
      if (data.section === "head") {
        if (data.column.index === 0) data.cell.styles.halign = "left";
        return;
      }
      const l = data.section === "body" ? linhas[data.row.index] : (p.rodape ?? [])[data.row.index];
      if (!l) return;
      const estilo = l.estilo;
      const fundo = data.section === "foot" ? COR.paper : fundoDe(estilo);
      if (fundo) data.cell.styles.fillColor = rgb(fundo);
      if (data.section === "foot" || negritoDe(estilo)) data.cell.styles.fontStyle = "bold";
      if (data.column.index === 0) {
        data.cell.styles.halign = "left";
        data.cell.styles.cellPadding = { top: 1.2, bottom: 1.2, left: PAD / 2 + l.nivel * INDENT, right: PAD / 2 };
        data.cell.styles.textColor = rgb(estilo === "saldo" ? COR.white : estilo === "detalhe" ? COR.mist : COR.ink);
      } else {
        const v = l.celulas[data.column.index];
        if (typeof v === "number") data.cell.styles.textColor = rgb(corValor(p, estilo, v));
        else if (estilo === "saldo") data.cell.styles.textColor = rgb(COR.white);
      }
    },
    didDrawPage: () => {
      const alt = doc.internal.pageSize.getHeight();
      doc.setFontSize(7);
      doc.setTextColor(...rgb(COR.mist));
      doc.text(p.titulo, margem, alt - 5);
      doc.text(`Página ${doc.getNumberOfPages()}`, largura - margem, alt - 5, { align: "right" });
    },
  });

  doc.save(`${arquivo}.pdf`);
}
