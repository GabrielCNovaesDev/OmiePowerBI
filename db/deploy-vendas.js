require("dotenv").config();
const { Client } = require("pg");
const fs = require("fs");
const path = require("path");

// Aplica db/schema-vendas.sql (idempotente): NF-e, itens, produtos, OPs, vendedores e movimentos de estoque.
async function main() {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  await client.query(fs.readFileSync(path.join(__dirname, "schema-vendas.sql"), "utf8"));
  const { rows } = await client.query(`
    SELECT table_schema || '.' || table_name AS t FROM information_schema.tables
    WHERE (table_schema, table_name) IN (('dim','produto'),('dim','vendedor'),('fato','nf'),('fato','nf_item'),('fato','ordem_producao'),('fato','estoque_movimento'))
    ORDER BY 1`);
  console.log("Schema de vendas aplicado:", rows.map((r) => r.t).join(", "));
  await client.end();
}

main().catch((err) => {
  console.error("Erro:", err.message);
  process.exit(1);
});
