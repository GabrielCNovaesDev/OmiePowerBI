// Scraper da coleção "APIs e Webhooks" da central de ajuda Omie -> Markdown.
// Uso: node scripts/omie-docs/scrape-help.js <dirRaw> docs/omie/ajuda
// <dirRaw> guarda o HTML baixado (cache); use uma pasta temporária fora do repo.
"use strict";
const HOJE = new Date().toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" });
const fs = require("fs");
const path = require("path");
const RAW = process.argv[2];
const OUT = process.argv[3];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
function decode(s) {
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-zA-Z]+);/g, (m, n) => (n in ENT ? ENT[n] : m));
}
const strip = (h) => decode(h.replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]*>/g, ""));

async function get(url, file) {
  if (fs.existsSync(file) && fs.statSync(file).size > 1000) return fs.readFileSync(file, "utf8");
  for (let i = 0; i < 4; i++) {
    try {
      const r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (doc-scraper)" } });
      if (r.ok) {
        const t = await r.text();
        fs.writeFileSync(file, t);
        return t;
      }
      console.error("HTTP", r.status, url);
    } catch (e) {
      console.error("ERR", e.message, url);
    }
    await sleep(2000 * (i + 1));
  }
  return null;
}

// HTML do corpo do artigo (Intercom) -> Markdown simples.
function toMd(html) {
  let h = html;
  h = h.replace(/<(script|style|svg|button)[\s\S]*?<\/\1>/gi, "");
  // blocos de código
  const codes = [];
  h = h.replace(/<pre[^>]*>([\s\S]*?)<\/pre>/gi, (_, c) => {
    codes.push(strip(c).replace(/\n+$/, ""));
    return `\n\n@@CODE${codes.length - 1}@@\n\n`;
  });
  // tabelas
  h = h.replace(/<table[^>]*>([\s\S]*?)<\/table>/gi, (_, t) => {
    const rows = [...t.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)].map((r) =>
      [...r[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/gi)].map((c) => inline(c[1]).replace(/\|/g, "\\|").replace(/\s*\n\s*/g, " ").trim())
    );
    if (!rows.length) return "";
    const n = Math.max(...rows.map((r) => r.length));
    const pad = (r) => "| " + Array.from({ length: n }, (_, i) => r[i] || "").join(" | ") + " |";
    return "\n\n" + [pad(rows[0]), "|" + " --- |".repeat(n), ...rows.slice(1).map(pad)].join("\n") + "\n\n";
  });
  h = h.replace(/<a[^>]*>\s*(<img[^>]*>)\s*<\/a>/gi, "$1");
  h = h.replace(/<img[^>]*>/gi, "\n\n_(imagem omitida)_\n\n");
  h = h.replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, (_, t) => `\n\n## ${inline(t).trim()}\n\n`);
  h = h.replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, (_, t) => `\n\n### ${inline(t).trim()}\n\n`);
  h = h.replace(/<h[3-6][^>]*>([\s\S]*?)<\/h[3-6]>/gi, (_, t) => `\n\n#### ${inline(t).trim()}\n\n`);
  // listas (aninhamento simples)
  let depth = 0;
  h = h.replace(/<(\/?)(ul|ol|li)[^>]*>/gi, (_, close, tag) => {
    tag = tag.toLowerCase();
    if (tag === "li") return close ? "" : `\n${"  ".repeat(Math.max(depth - 1, 0))}- `;
    depth += close ? -1 : 1;
    return "\n";
  });
  h = h.replace(/<\/?(p|div|section|blockquote)[^>]*>/gi, "\n");
  h = inline(h);
  h = h.replace(/[ \t​]+\n/g, "\n").replace(/\n{3,}/g, "\n\n");
  h = h.replace(/^([ ]*)-[ ]*\n+(?=\S)/gm, "$1- ");
  h = h.replace(/@@CODE(\d+)@@/g, (_, i) => "```\n" + codes[+i] + "\n```");
  return h.trim();
}
function inline(h) {
  return decode(
    h
      .replace(/<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, u, t) => {
        const tx = t.replace(/<[^>]*>/g, "").trim();
        return tx ? `[${tx}](${u})` : u;
      })
      .replace(/<(b|strong)[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, t) => (t.replace(/<[^>]*>/g, "").trim() ? (/^\s/.test(t) ? " " : "") + `**${t.replace(/<[^>]*>/g, "").trim()}**` + (/\s$/.test(t) ? " " : "") : ""))
      .replace(/<(i|em)[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, t) => (t.trim() ? `_${t.trim()}_` : ""))
      .replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, (_, t) => "`" + t.replace(/<[^>]*>/g, "") + "`")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]*>/g, "")
  );
}

function slugOf(url) {
  return /articles\/(\d+-[^/?#]+)/.exec(url)[1];
}

(async () => {
  const dirA = path.join(RAW, "help", "art");
  fs.mkdirSync(dirA, { recursive: true });
  fs.mkdirSync(OUT, { recursive: true });

  const cols = [
    ["3045828-apis-e-webhooks", "APIs e Webhooks (raiz)"],
    ["3648931-configurando-integracoes", "Configurando integrações"],
    ["3648932-exemplos-de-api", "Exemplos de API"],
    ["5717429-exemplos-de-integracoes", "Exemplos de integrações"],
    ["9769216-webhooks", "Webhooks"],
  ];
  const membro = new Map(); // url -> coleção (a mais específica)
  const ordem = [];
  for (const [id, nome] of cols) {
    const html = await get(`https://ajuda.omie.com.br/pt-BR/collections/${id}`, path.join(RAW, "help", `col-${id}.html`));
    const links = [...new Set([...html.matchAll(/https:\/\/ajuda\.omie\.com\.br\/pt-BR\/articles\/[^"?#]*/g)].map((m) => m[0]))];
    for (const u of links) {
      if (!membro.has(u) || id !== cols[0][0]) membro.set(u, nome);
      if (!ordem.includes(u)) ordem.push(u);
    }
  }

  const artigos = [];
  for (const url of ordem) {
    const s = slugOf(url);
    const html = await get(url, path.join(dirA, s + ".html"));
    if (!html) {
      artigos.push({ url, s, falhou: true, colecao: membro.get(url) });
      continue;
    }
    const t = /<h1 class="mb-1[^"]*"[^>]*>([\s\S]*?)<\/h1>/.exec(html);
    const titulo = t ? strip(t[1]).trim() : s;
    const descM = /<meta name="description" content="([^"]*)"/.exec(html);
    const updM = /(Atualizado [^<]{0,40}?)(?=Sum|$)/.exec(strip(html.slice(0, html.indexOf("<article") > 0 ? html.indexOf("<article") + 5000 : 0)));
    const a0 = html.indexOf("<article");
    const a1 = html.indexOf("</article>", a0);
    const corpo = a0 >= 0 ? toMd(html.slice(html.indexOf(">", a0) + 1, a1)) : "";
    const md = [
      `# ${titulo}`,
      "",
      `> Fonte: ${url}`,
      `> Coleção: ${membro.get(url)} · coletado em ${HOJE}${updM ? " · " + updM[1].trim() : ""}`,
      "",
      corpo,
      "",
    ].join("\n");
    fs.writeFileSync(path.join(OUT, s + ".md"), md);
    artigos.push({ url, s, titulo, desc: descM ? decode(descM[1]) : "", colecao: membro.get(url) });
    await sleep(400);
  }

  const L = ["# Central de ajuda Omie — APIs e Webhooks", "",
    `Coletado em ${HOJE} de https://ajuda.omie.com.br/pt-BR/collections/3045828-apis-e-webhooks e subcoleções.`,
    "Um arquivo por artigo, convertido para Markdown (imagens ficam como links para o CDN da Omie).", ""];
  for (const [, nome] of cols) {
    const lista = artigos.filter((a) => a.colecao === nome);
    if (!lista.length) continue;
    L.push(`## ${nome}`, "", "| Artigo | Resumo |", "|---|---|");
    for (const a of lista) L.push(a.falhou ? `| ${a.url} (falhou) | |` : `| [${a.titulo.replace(/\|/g, "\\|")}](${a.s}.md) | ${(a.desc || "").replace(/\|/g, "\\|")} |`);
    L.push("");
  }
  fs.writeFileSync(path.join(OUT, "README.md"), L.join("\n"));
  console.log("artigos:", artigos.length, "falhas:", artigos.filter((a) => a.falhou).length);
  for (const [, nome] of cols) console.log(nome, artigos.filter((a) => a.colecao === nome).length);
})();
