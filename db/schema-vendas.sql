-- Vendas e produção: NF-e, itens, produtos, ordens de produção e vendedores.
-- Idempotente (só CREATE ... IF NOT EXISTS). Aplicar com: npm run deploy:vendas
-- Carregado pelo ETL só nas empresas com o módulo "key_accounts" ligado
-- (ops.aplicativo.modulos_ativados).

BEGIN;

-- Telas opcionais ligadas por empresa (mesma linha de schema-plataforma.sql).
ALTER TABLE ops.aplicativo ADD COLUMN IF NOT EXISTS modulos_ativados TEXT[] NOT NULL DEFAULT '{}';

-- ─────────────────────────────────────────────────────────────────────────────
-- dim.produto — geral/produtos ListarProdutos
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS dim.produto (
    id                      BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    app_key                 VARCHAR(20)   NOT NULL,
    codigo_produto_omie     BIGINT        NOT NULL,
    codigo                  VARCHAR(60),
    codigo_integracao       VARCHAR(60),
    descricao               VARCHAR(200),
    unidade                 VARCHAR(10),
    ncm                     VARCHAR(12),
    ean                     VARCHAR(20),
    tipo_item               VARCHAR(4),       -- 04 produto acabado, 01 matéria-prima...
    codigo_familia          BIGINT,
    descricao_familia       VARCHAR(80),
    valor_unitario          NUMERIC(15,4),
    inativo                 VARCHAR(1),
    updated_at              TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    UNIQUE (app_key, codigo_produto_omie)
);
COMMENT ON TABLE dim.produto IS 'Cadastro de produtos Omie (ListarProdutos).';

-- ─────────────────────────────────────────────────────────────────────────────
-- dim.vendedor — geral/vendedores ListarVendedores
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS dim.vendedor (
    id                      BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    app_key                 VARCHAR(20)   NOT NULL,
    codigo_vendedor_omie    BIGINT        NOT NULL,
    nome                    VARCHAR(100),
    inativo                 VARCHAR(1),
    updated_at              TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    UNIQUE (app_key, codigo_vendedor_omie)
);

-- ─────────────────────────────────────────────────────────────────────────────
-- fato.nf — produtos/nfconsultar ListarNF (cabeçalho)
-- tp_nf: 0 entrada / 1 saída. fin_nfe: 1 normal, 2 complementar, 3 ajuste, 4 devolução.
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS fato.nf (
    id                      BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    app_key                 VARCHAR(20)   NOT NULL,
    id_nf                   BIGINT        NOT NULL,     -- compl.nIdNF
    id_pedido               BIGINT,
    numero                  VARCHAR(20),
    serie                   VARCHAR(5),
    modelo                  VARCHAR(4),
    tp_nf                   VARCHAR(1),
    fin_nfe                 VARCHAR(1),
    ambiente                VARCHAR(1),
    data_emissao            DATE,
    data_saida              DATE,
    data_cancelamento       DATE,
    denegada                VARCHAR(1),
    codigo_cliente_omie     BIGINT,
    razao_destinatario      VARCHAR(150),
    cnpj_destinatario       VARCHAR(20),
    codigo_categoria        VARCHAR(20),
    chave_nfe               VARCHAR(44),
    valor_nf                NUMERIC(15,2)  NOT NULL DEFAULT 0,
    valor_produtos          NUMERIC(15,2)  NOT NULL DEFAULT 0,
    valor_desconto          NUMERIC(15,2)  NOT NULL DEFAULT 0,
    valor_frete             NUMERIC(15,2)  NOT NULL DEFAULT 0,
    valor_outros            NUMERIC(15,2)  NOT NULL DEFAULT 0,
    valor_icms              NUMERIC(15,2)  NOT NULL DEFAULT 0,
    valor_icms_st           NUMERIC(15,2)  NOT NULL DEFAULT 0,
    valor_ipi               NUMERIC(15,2)  NOT NULL DEFAULT 0,
    valor_pis               NUMERIC(15,2)  NOT NULL DEFAULT 0,
    valor_cofins            NUMERIC(15,2)  NOT NULL DEFAULT 0,
    omie_inclusao_data      DATE,
    omie_alteracao_data     DATE,
    synced_at               TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    UNIQUE (app_key, id_nf)
);
CREATE INDEX IF NOT EXISTS idx_nf_emissao ON fato.nf (app_key, data_emissao);
CREATE INDEX IF NOT EXISTS idx_nf_cliente ON fato.nf (app_key, codigo_cliente_omie);
COMMENT ON TABLE fato.nf IS 'Notas fiscais (NF-e) emitidas e recebidas no Omie: cabeçalho e totais.';

-- ─────────────────────────────────────────────────────────────────────────────
-- fato.nf_item — det[] de cada NF. seq = posição do item na nota (1..n).
-- cmc_*: custo médio contábil do item na emissão (nCMCUnitario/nCMCTotal).
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS fato.nf_item (
    id                      BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    app_key                 VARCHAR(20)   NOT NULL,
    id_nf                   BIGINT        NOT NULL,
    seq                     INTEGER       NOT NULL,
    codigo_produto_omie     BIGINT,
    codigo_produto          VARCHAR(60),
    descricao               VARCHAR(250),
    ncm                     VARCHAR(12),
    cfop                    VARCHAR(6),
    unidade                 VARCHAR(10),
    quantidade              NUMERIC(15,4)  NOT NULL DEFAULT 0,
    valor_unitario          NUMERIC(15,6)  NOT NULL DEFAULT 0,
    valor_produto           NUMERIC(15,2)  NOT NULL DEFAULT 0,
    valor_desconto          NUMERIC(15,2)  NOT NULL DEFAULT 0,
    valor_total             NUMERIC(15,2)  NOT NULL DEFAULT 0,
    cmc_unitario            NUMERIC(15,6),
    cmc_total               NUMERIC(15,2),
    UNIQUE (app_key, id_nf, seq)
);
CREATE INDEX IF NOT EXISTS idx_nf_item_produto ON fato.nf_item (app_key, codigo_produto_omie);
COMMENT ON TABLE fato.nf_item IS 'Itens das notas fiscais (produto, CFOP, quantidade, valor e custo).';

-- ─────────────────────────────────────────────────────────────────────────────
-- fato.ordem_producao — produtos/op ListarOrdemProducao
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS fato.ordem_producao (
    id                      BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    app_key                 VARCHAR(20)   NOT NULL,
    codigo_op               BIGINT        NOT NULL,     -- nCodOP
    numero                  VARCHAR(20),
    codigo_produto_omie     BIGINT,
    quantidade              NUMERIC(15,4)  NOT NULL DEFAULT 0,
    etapa                   VARCHAR(4),
    concluida               VARCHAR(1),
    data_previsao           DATE,
    data_inicio             DATE,
    data_conclusao          DATE,
    data_inclusao           DATE,
    synced_at               TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    UNIQUE (app_key, codigo_op)
);
CREATE INDEX IF NOT EXISTS idx_op_conclusao ON fato.ordem_producao (app_key, data_conclusao);
COMMENT ON TABLE fato.ordem_producao IS 'Ordens de produção do Omie (quantidade produzida por produto e data).';

-- ─────────────────────────────────────────────────────────────────────────────
-- fato.estoque_movimento — estoque/consulta ListarMovimentoEstoque
-- operacao 28 + tipo entrada = entrada da ordem de produção: cmc é o custo
-- unitário do produto fabricado (base do "preço de custo pela OP").
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS fato.estoque_movimento (
    id                      BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    app_key                 VARCHAR(20)   NOT NULL,
    id_mov                  BIGINT        NOT NULL,
    codigo_produto_omie     BIGINT        NOT NULL,
    tipo                    VARCHAR(10)   NOT NULL,     -- entrada | saida
    data                    DATE,
    descricao               VARCHAR(200),
    operacao                VARCHAR(3),                 -- 11 venda, 21 compra, 28 ordem de produção...
    cod_origem              VARCHAR(5),
    des_origem              VARCHAR(80),
    quantidade              NUMERIC(15,4)  NOT NULL DEFAULT 0,
    cmc                     NUMERIC(15,6),
    valor                   NUMERIC(15,6),
    id_doc                  BIGINT,
    id_ajuste               BIGINT,
    codigo_local            BIGINT,
    cancelamento            VARCHAR(1),
    synced_at               TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    UNIQUE (app_key, id_mov, codigo_produto_omie, tipo)
);
CREATE INDEX IF NOT EXISTS idx_estoque_mov_data ON fato.estoque_movimento (app_key, operacao, data);
COMMENT ON TABLE fato.estoque_movimento IS 'Movimentos de estoque do Omie com custo (CMC): vendas, compras, consumo e entrada das ordens de produção.';

COMMIT;
