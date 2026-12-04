// Scraper da lista de serviços da API Omie -> Markdown (um arquivo por serviço).
// Uso: curl -sL https://developer.omie.com.br/service-list/ -o <dirRaw>/services.html
//      node scripts/omie-docs/scrape-api.js <dirRaw> docs/omie/api
// <dirRaw> guarda o HTML baixado (cache); use uma pasta temporária fora do repo.
"use strict";
const HOJE = new Date().toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" });
const fs = require("fs");
const path = require("path");

const RAW = process.argv[2];
const OUT = process.argv[3];
const UA = { "User-Agent": "Mozilla/5.0 (doc-scraper)" };

const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", aacute: "á", eacute: "é", iacute: "í", oacute: "ó", uacute: "ú", acirc: "â", ecirc: "ê", ocirc: "ô", atilde: "ã", otilde: "õ", ccedil: "ç", agrave: "à", Aacute: "Á", Eacute: "É", Iacute: "Í", Oacute: "Ó", Uacute: "Ú", Acirc: "Â", Ecirc: "Ê", Ocirc: "Ô", Atilde: "Ã", Otilde: "Õ", Ccedil: "Ç", uuml: "ü", ordm: "º", ordf: "ª", deg: "°", ndash: "–", mdash: "—", laquo: "«", raquo: "»", hellip: "…", rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”" };
function decode(s) {
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-zA-Z]+);/g, (m, n) => (n in ENT ? ENT[n] : m));
}
function text(html) {
  return decode(html.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
}
function cell(s) {
  return s.replace(/\|/g, "\\|").replace(/\n/g, " ");
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(url, file) {
  if (fs.existsSync(file) && fs.statSync(file).size > 1000) return fs.readFileSync(file, "utf8");
  for (let i = 0; i < 4; i++) {
    try {
      const r = await fetch(url, { headers: UA });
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

function parseList(html) {
  const out = [];
  let modulo = "";
  let sub = "";
  const re = /<tr class="active api-categ">([\s\S]*?)<\/tr>|<tr class="row api-item">([\s\S]*?)<\/tr>/g;
  let m;
  while ((m = re.exec(html))) {
    if (m[1]) {
      const strong = /<strong>([\s\S]*?)<\/strong>/.exec(m[1]);
      const p = /<p>([\s\S]*?)<\/p>/.exec(m[1]);
      modulo = strong ? text(strong[1]) : "";
      sub = "";
      out.push({ kind: "modulo", nome: modulo, desc: p ? text(p[1]) : "" });
      continue;
    }
    const row = m[2];
    if (/colspan/.test(row)) {
      sub = text(row);
      continue;
    }
    const a = /<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/.exec(row);
    if (!a) continue;
    const tds = [...row.matchAll(/<td>([\s\S]*?)<\/td>/g)].map((x) => text(x[1]));
    const url = a[1].replace("omie.com.br//", "omie.com.br/");
    out.push({ kind: "servico", modulo, sub, nome: text(a[2]), desc: tds[1] || "", versao: tds[2] || "", url });
  }
  return out;
}

function parseService(html) {
  const titleM = /<h1[^>]*>([\s\S]*?)<\/h1>/.exec(html) || /<title>([\s\S]*?)<\/title>/.exec(html);
  const nomeTecnico = titleM ? text(titleM[1]) : "";
  const iM = html.indexOf("<h2>M&eacute;todos</h2>");
  const iT = html.indexOf("<h2>Tipos Complexos</h2>");
  const metodosHtml = iM >= 0 ? html.slice(iM, iT >= 0 ? iT : undefined) : "";
  const tiposHtml = iT >= 0 ? html.slice(iT) : "";

  const metodos = [];
  const partsM = metodosHtml.split(/<h3 class="method-name">/).slice(1);
  for (const p of partsM) {
    const nome = text(p.slice(0, p.indexOf("</h3>")));
    const afterH3 = p.slice(p.indexOf("</h3>") + 5);
    const iPar = afterH3.search(/<div class="panel|Par&acirc;metros/);
    const desc = text(iPar >= 0 ? afterH3.slice(0, iPar) : "").replace(/^Par.metros:?/, "").trim();
    const params = [];
    for (const r of p.matchAll(/<td class="method-parameter-type">([\s\S]*?)<\/td>\s*<td class="method-parameter-name">([\s\S]*?)<\/td>\s*<td class="method-parameter-docs">([\s\S]*?)<\/td>/g)) {
      params.push({ tipo: text(r[1]), nome: text(r[2]), docs: docsText(r[3]) });
    }
    const ret = /Retorno\s*<span class="pre">([\s\S]*?)<\/a>\s*<\/span>\s*:?([^<]*)/.exec(p) || /Retorno\s*<span class="pre">([\s\S]*?)<\/span>\s*:?([^<]*)/.exec(p);
    const ex = /<pre class="method-example-code">([\s\S]*?)<\/pre>/.exec(p);
    metodos.push({
      nome,
      desc,
      params,
      retorno: ret ? (text(ret[1]) + (ret[2] && ret[2].trim() ? " — " + decode(ret[2].trim()) : "")).trim() : "",
      exemplo: ex ? decode(ex[1].replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]*>/g, "")) : "",
    });
  }

  const tipos = [];
  for (const p of tiposHtml.split(/<div class="complexTypeItem">/).slice(1)) {
    const h = /<h3>([\s\S]*?)<\/h3>/.exec(p);
    if (!h) continue;
    const pre = p.slice(h.index + h[0].length, (p.indexOf("<table") >= 0 ? p.indexOf("<table") : p.length));
    const notas = [...pre.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((x) => text(x[1])).filter(Boolean);
    const campos = [];
    for (const r of p.matchAll(/<td class="parameter-name([^"]*)">([\s\S]*?)<\/td>\s*<td class="parameter-type">([\s\S]*?)<\/td>\s*<td class="parameter-docs">([\s\S]*?)<\/td>/g)) {
      const tipoHtml = r[3];
      const len = /<span class="parameter-lenght">([\s\S]*?)<\/span>/.exec(tipoHtml);
      const tipo = text(tipoHtml.replace(/<span class="parameter-lenght">[\s\S]*?<\/span>/, ""));
      campos.push({
        nome: text(r[2]),
        obrigatorio: /required|obrigat/i.test(r[1]) ? "sim" : /optional/.test(r[1]) ? "não" : "",
        tipo: tipo + (len ? `(${text(len[1])})` : ""),
        docs: docsText(r[4]),
      });
    }
    tipos.push({ nome: text(h[1]), notas, campos });
  }
  return { nomeTecnico, metodos, tipos };
}

function docsText(html) {
  const first = /<div class="first">([\s\S]*?)<\/div>/.exec(html);
  const more = /<div class="more">\s*<a[^>]*>[\s\S]*?<\/a>\s*<div>([\s\S]*?)<\/div>\s*<\/div>/.exec(html);
  let s = first ? text(first[1]) : text(html);
  if (more) {
    const m = text(more[1]);
    if (m && m !== s) s += " " + m;
  }
  return s;
}

function slug(url) {
  const m = /api\/v\d+\/(.+?)\/?$/.exec(url);
  return m ? m[1].replace(/\//g, "-") : url.replace(/\W+/g, "-");
}

function render(sv, d) {
  const L = [];
  L.push(`# ${sv.nome}${d.nomeTecnico ? ` — \`${d.nomeTecnico}\`` : ""}`, "");
  L.push(`> Fonte: ${sv.url.replace("app.omie.com.br/api", "app.omie.com.br/api")} (coletado em ${HOJE} da lista de serviços do Omie Developer).`, "");
  L.push(`- **Módulo:** ${sv.modulo}${sv.sub ? ` › ${sv.sub}` : ""}`);
  L.push(`- **Descrição:** ${sv.desc || "—"}`);
  L.push(`- **Endpoint:** \`POST ${sv.url}\``);
  L.push(`- **Versão:** ${sv.versao || "—"}`);
  L.push(`- **Métodos:** ${d.metodos.map((m) => "`" + m.nome + "`").join(", ") || "—"}`, "");
  L.push("## Métodos", "");
  for (const m of d.metodos) {
    L.push(`### ${m.nome}`, "");
    if (m.desc) L.push(m.desc, "");
    if (m.params.length) {
      L.push("| Parâmetro | Tipo | Descrição |", "|---|---|---|");
      for (const p of m.params) L.push(`| ${cell(p.nome)} | [${cell(p.tipo)}](#${anchor(p.tipo)}) | ${cell(p.docs)} |`);
      L.push("");
    }
    if (m.retorno) L.push(`**Retorno:** ${m.retorno}`, "");
    if (m.exemplo.trim()) L.push("Exemplo de `param`:", "", "```json", m.exemplo.trim(), "```", "");
  }
  L.push("## Tipos", "");
  for (const t of d.tipos) {
    L.push(`### ${t.nome}`, "");
    for (const n of t.notas) L.push(n, "");
    if (t.campos.length) {
      L.push("| Campo | Tipo | Obrig. | Descrição |", "|---|---|---|---|");
      for (const c of t.campos) L.push(`| ${cell(c.nome)} | ${cell(c.tipo)} | ${c.obrigatorio} | ${cell(c.docs)} |`);
      L.push("");
    }
  }
  return L.join("\n");
}
function anchor(s) {
  return s.toLowerCase().replace(/[^a-z0-9_ -]/g, "").replace(/ /g, "-");
}

(async () => {
  fs.mkdirSync(path.join(RAW, "svc"), { recursive: true });
  fs.mkdirSync(OUT, { recursive: true });
  const listHtml = fs.readFileSync(path.join(RAW, "services.html"), "utf8");
  const items = parseList(listHtml);
  const servicos = items.filter((i) => i.kind === "servico");
  const unicos = [...new Map(servicos.map((s) => [s.url, s])).values()];
  console.log("serviços na lista:", servicos.length, "URLs únicas:", unicos.length);

  const resultados = new Map();
  let idx = 0;
  async function worker() {
    while (idx < unicos.length) {
      const sv = unicos[idx++];
      const file = path.join(RAW, "svc", slug(sv.url) + ".html");
      const html = await get(sv.url, file);
      if (!html) {
        resultados.set(sv.url, null);
        continue;
      }
      const d = parseService(html);
      resultados.set(sv.url, d);
      const dir = path.join(OUT, slug(sv.url).split("-")[0]);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, slug(sv.url) + ".md"), render(sv, d));
      await sleep(300);
    }
  }
  await Promise.all([worker(), worker(), worker()]);

  // Índice
  const L = ["# API Omie — índice de serviços", "",
    `Coletado em ${HOJE} de https://developer.omie.com.br/service-list/ e das páginas de cada serviço.`,
    "Um arquivo por serviço, com métodos, parâmetros, exemplos e todos os tipos (campos, tamanhos, descrições).",
    "Regras gerais de chamada (autenticação, paginação, limites): ver [../ajuda/README.md](../ajuda/README.md) e [../README.md](../README.md).", ""];
  let falhas = [];
  for (const it of items) {
    if (it.kind === "modulo") {
      L.push(`## ${it.nome}`, "");
      if (it.desc) L.push(it.desc, "");
      L.push("| Serviço | Grupo | Descrição | Endpoint | Métodos |", "|---|---|---|---|---|");
      continue;
    }
    const d = resultados.get(it.url);
    if (!d) falhas.push(it.url);
    const rel = `${slug(it.url).split("-")[0]}/${slug(it.url)}.md`;
    const mets = d ? d.metodos.map((m) => m.nome).join(", ") : "(falhou)";
    L.push(`| [${cell(it.nome)}](${rel}) | ${cell(it.sub || "Principal")} | ${cell(it.desc)} | \`${it.url.replace("https://app.omie.com.br", "")}\` | ${cell(mets)} |`);
  }
  fs.writeFileSync(path.join(OUT, "README.md"), L.join("\n") + "\n");
  console.log("falhas:", falhas.length, falhas.join(" "));
  const tot = [...resultados.values()].filter(Boolean);
  console.log("métodos:", tot.reduce((a, d) => a + d.metodos.length, 0), "tipos:", tot.reduce((a, d) => a + d.tipos.length, 0));
})();
