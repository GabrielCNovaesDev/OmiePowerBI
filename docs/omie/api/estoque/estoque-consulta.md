# Consulta Estoque — `ConsultaEstoque`

> Fonte: https://app.omie.com.br/api/v1/estoque/consulta/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Compras, Estoque e Produção › Estoque
- **Descrição:** Consulta consolidada do estoque do produto
- **Endpoint:** `POST https://app.omie.com.br/api/v1/estoque/consulta/`
- **Versão:** v1
- **Métodos:** `ConsultaSaldoProduto`, `ListarMovimentoEstoque`, `ListarPosEstoque`, `ListarSaldoPendente`, `MovimentoEstoque`, `PosicaoEstoque`

## Métodos

### ConsultaSaldoProduto

| Parâmetro | Tipo | Descrição |
|---|---|---|
| consultaestoque_consultasaldoproduto_request | [consultaestoque_consultasaldoproduto_request](#consultaestoque_consultasaldoproduto_request) | ConsultaSaldoProduto Request |

**Retorno:** consultaestoque_consultasaldoproduto_response — ConsultaSaldoProduto Response

### ListarMovimentoEstoque

| Parâmetro | Tipo | Descrição |
|---|---|---|
| consultaestoque_listarmovimentoestoque_request | [consultaestoque_listarmovimentoestoque_request](#consultaestoque_listarmovimentoestoque_request) | ListarMovimentoEstoque Request |

**Retorno:** consultaestoque_listarmovimentoestoque_response — ListarMovimentoEstoque Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 50,
"codigo_local_estoque": 0,
"idProd": 0,
"dDtInicial": "30/09/2026",
"dDtFinal": "30/09/2026",
"lista_local_estoque": ""
}
```

### ListarPosEstoque

| Parâmetro | Tipo | Descrição |
|---|---|---|
| consultaestoque_listarposestoque_request | [consultaestoque_listarposestoque_request](#consultaestoque_listarposestoque_request) | ListarPosEstoque Request |

**Retorno:** consultaestoque_listarposestoque_response — ListarPosEstoque Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 50,
"dDataPosicao": "30/09/2026",
"cExibeTodos": "N",
"codigo_local_estoque": 0
}
```

### ListarSaldoPendente

Lista o saldo pendente de estoque.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| consultaestoque_listarsaldopendente_request | [consultaestoque_listarsaldopendente_request](#consultaestoque_listarsaldopendente_request) | ListarSaldoPendente Request |

**Retorno:** consultaestoque_listarsaldopendente_response — ListarSaldoPendente Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 50,
"codigo_local_estoque": 0,
"id_prod": 0,
"tipo": "TODOS"
}
```

### MovimentoEstoque

Consulta do Movimento de Estoque.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| consultaestoque_movimentoestoque_request | [consultaestoque_movimentoestoque_request](#consultaestoque_movimentoestoque_request) | MovimentoEstoque Request |

**Retorno:** consultaestoque_movimentoestoque_response — MovimentoEstoque Response

Exemplo de `param`:

```json
{
"codigo_local_estoque": 0,
"id_prod": 0,
"cod_int": "",
"dataInicial": "30/09/2026",
"dataFinal": "30/09/2026"
}
```

### PosicaoEstoque

| Parâmetro | Tipo | Descrição |
|---|---|---|
| consultaestoque_posicaoestoque_request | [consultaestoque_posicaoestoque_request](#consultaestoque_posicaoestoque_request) | PosicaoEstoque Request |

**Retorno:** consultaestoque_posicaoestoque_response — PosicaoEstoque Response

Exemplo de `param`:

```json
{
"codigo_local_estoque": 0,
"id_prod": 0,
"cod_int": "",
"data": "30/09/2026"
}
```

## Tipos

### ListarEstPosRequest

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página retornada. |
| nRegPorPagina | integer | não | Número de registros retornados na página. |
| dDataPosicao | string(10) | não | Data da posição do estoque. Preenchimento obrigatório. |
| cExibeTodos | string(1) | não | Exibir todos os produtos mesmo que não haja movimento. Padrão: "N" |
| cExibeApenasPDV | string(1) | não | Exibe apenas os produtos marcados para PDV. Esse recurso funciona apenas se o cenário de impostos estiver habilitado. Padrão: "N" |
| cExibeApenasMarketplace | string(1) | não | Exibe apenas os produtos marcados para venda como Marketplace. Padrão: "N" |
| codigo_local_estoque | integer | não | Código do local do estoque. |
| lista_local_estoque | decimal | não | Valor do desconto do item no pedido. |
| cTipoItem | string(2) | não | Código do Tipo do Item. Informação localizada na aba Recomendações Fiscais do cadastro do produto. Preenchimento Opcional. Pode ser: 00 - Mercadoria para Revenda 01 - Matéria Prima 02 - Embalagem 03 - Produto em Processo 04 - Produto Acabado 05 - Subproduto 06 - Produto Intermediário 07 - Material de Uso e Consumo 08 - Ativo Imobilizado 09 - Serviços 10 - Outros Insumos 99 - Outras KT - Kit |
| lista_produtos | lista_produtosArray | não | Lista de produtos por ID, Código de Integração ou código do produto. |

### ListarMovEstoqueResponse

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página retornada. |
| nTotPaginas | integer | não | Número total de páginas. |
| nRegistros | integer | não | Número de registros retornados na página. |
| nTotRegistros | integer | não | total de registros encontrados. |
| movProdutoListar | movProdutoListarArray | não | Movimentação do produto. |

### consultaestoque_consultasaldoproduto_request

ConsultaSaldoProduto Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| descricao_produto | text | não | Filtro de Descrição ou nome do produto |
| ean_produto | text | não | Filtro de Código EAN do produto |
| codigo_produto | text | não | Filtro de Código do produto |
| id_service | integer | sim | Identificação do aplicativo para consultar o saldo do produto em estoque. |

### consultaestoque_consultasaldoproduto_response

ConsultaSaldoProduto Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| success | boolean | não | Indica se a ação foi executada com sucesso. |
| dados | dadosArray | não | Saldo dos produtos consultados. |
| mensagem | text | não | Mensagem de erro quando houver falha, ou "sucesso" quando a ação for concluída. |

### consultaestoque_listarmovimentoestoque_request

ListarMovimentoEstoque Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página retornada. |
| nRegPorPagina | integer | não | Número de registros a serem exibidos por página. |
| idProd | integer | não | Código do Produto. |
| cCodInt | string(60) | não | Código de Integração do Produto. |
| dDtInicial | string(10) | não | Data Inicial de Consulta de Estoque. |
| dDtFinal | string(10) | não | Data Final da Consulta de Estoque. |
| codigo_local_estoque | integer | não | Código do local do estoque. |
| lista_local_estoque | text | não | Lista de Códigos de Locais do Estoque. Separar os IDs por virgula (,) ou informar "TODOS" para listar todos os estoques de estoque. |

### consultaestoque_listarmovimentoestoque_response

ListarMovimentoEstoque Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página retornada. |
| nTotPaginas | integer | não | Número total de páginas. |
| nRegistros | integer | não | Número de registros retornados na página. |
| nTotRegistros | integer | não | Total de registros encontrados. |
| movProdutoListar | movProdutoListarArray | não | Movimentação do produto. |

### consultaestoque_listarposestoque_request

ListarPosEstoque Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página retornada. |
| nRegPorPagina | integer | não | Número de registros a serem exibidos por página. |
| dDataPosicao | string cExibeTodos string 1(10) | não | Exibir todos os produtos mesmo que não haja movimento. Padrão: "N". |
| cExibeApenasPDV | string(1) | não | Exibe apenas os produtos marcados para PDV. Esse recurso funciona apenas se o cenário de impostos estiver habilitado. Padrão: "N". |
| cExibeApenasMarketplace | string(1) | não | Exibe apenas os produtos marcados para venda como Marketplace. Padrão: "N". |
| codigo_local_estoque | integer | não | Código do local do estoque. |
| lista_local_estoque | text | não | Lista de Códigos de Locais do Estoque. Separar os IDs por virgula (,) ou informar "TODOS" para listar todos os estoques de estoque. |
| cTipoItem | string(2) | não | Código do Tipo do Item. Informação localizada na aba Recomendações Fiscais do cadastro do produto. Pode ser: 00 - Mercadoria para Revenda 01 - Matéria Prima 02 - Embalagem 03 - Produto em Processo 04 - Produto Acabado 05 - Subproduto 06 - Produto Intermediário 07 - Material de Uso e Consumo 08 - Ativo Imobilizado 09 - Serviços 10 - Outros Insumos 99 - Outras KT - Kit. |
| lista_produtos | lista_produtosArray | não | Lista de produtos por ID, Código de Integração ou código do produto. |

### consultaestoque_listarposestoque_response

ListarPosEstoque Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página retornada. |
| nTotPaginas | integer | não | Número total de páginas. |
| nRegistros | integer | não | Número de registros retornados na página. |
| nTotRegistros | integer | não | Total de registros encontrados. |

### consultaestoque_listarsaldopendente_request

ListarSaldoPendente Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer registros_por_pagina integer codigo_local_estoque integer | não | Código do local do estoque. |
| lista_local_estoque | text | não | Lista de Códigos de Locais do Estoque. Separar os IDs por virgula (,) ou informar "TODOS" para listar todos os estoques de estoque. |
| id_prod | integer | não | Código do produto. |
| tipo | string(100) | não | Tipo da operação. Pode ser: saida entrada. |

### consultaestoque_listarsaldopendente_response

ListarSaldoPendente Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer total_de_paginas integer registros integer total_de_registros integer saldo_pendente_lista saldo_pendente_listaArray | não | Estoque mínimo para o produto. |

### consultaestoque_movimentoestoque_request

MovimentoEstoque Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_local_estoque | integer | não | Código do local do estoque. |
| id_prod | integer | não | Código do produto. |
| cod_int | string(60) | não | Código de Integração do Produto. Preencher esse campo apenas se não tiver informado o campo "id_prod". |
| dataInicial | string(10) | sim | Data Inicial de Consulta de Estoque. |
| dataFinal | string(10) | sim | Data Final da Consulta de Estoque. |
| tipo_movimento | string(1) | não | Tipo de movimento. Pode ser: S - Saída E - Entrada. |

### consultaestoque_movimentoestoque_response

MovimentoEstoque Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_local_estoque | integer | não | Código do local do estoque. |
| id_prod | integer | não | Código do produto. |
| cod_int | string(60) | não | Código de Integração do Produto. Preencher esse campo apenas se não tiver informado o campo "id_prod". |
| descricao | string(120) | não | Descrição do Produto. |
| movProduto | movProdutoArray | não | Movimentação do produto. |

### consultaestoque_posicaoestoque_request

PosicaoEstoque Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_local_estoque | integer | não | Código do local do estoque. |
| id_prod | integer | não | Código do produto. |
| cod_int | string(60) | não | Código de Integração do Produto. Preencher esse campo apenas se não tiver informado o campo "id_prod". |
| data | string(10) | não | Data da Consulta de Estoque. |
| apenas_saldo | string(1) | não | Exibir apenas saldo em estoque (S/N). Obs: Se preenchido com "S" será exibido somente saldo em estoque. Informações como CMC, pedido de vendas em aberto e estoque mínimo não serão apresentados. Padrão: "N". |

### consultaestoque_posicaoestoque_response

PosicaoEstoque Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_status | text | não | Código de Resposta do Status da Consulta de Estoque. |
| descricao_status | text | não | Descrição de Resposta do Status da Consulta de Estoque. |
| saldo | decimal | não | Saldo de Estoque da Consulta. |
| cmc | decimal | não | Valor do CMC da Consulta de Estoque. |
| pendente | decimal | não | Saldo pendente em pedidos de venda em aberto (não faturados) e não cancelados. |
| estoque_minimo | decimal | não | Estoque mínimo para o produto. |
| codigo_local_estoque | integer | não | Código do local do estoque. |
| reservado | decimal | não | Indica a quantidade reservada do estoque para o produto. |
| fisico | decimal | não | Indica a quantidade física em estoque para o produto. |

### dados

Saldo dos produtos consultados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| descricao_produto | text | não | Filtro de Descrição ou nome do produto |
| unidade_produto | text | não | Unidade de medida do produto |
| codigo_produto | text | não | Filtro de Código do produto |
| quantidade_estoque | integer | não | Quantidade disponível em estoque |

### dadosArray

Este parâmetro é um array do tipo dados

Lista de dados

### lista_produtos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do Produto. (Código interno para integração). |
| cCodInt | string(60) | não | Código de Integração do Produto. |
| cCodigo | string(60) | não | Código do produto. (Visualizado na tela). |

### lista_produtosArray

Este parâmetro é um array do tipo lista_produtos

Lista de lista_produtos

### movPeriodo

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| tipo | string(5) | não | Tipo do lançamento (Anterior,Entrada,Saída,Atual). |
| qtde | decimal | não | Quantidade do Movimento. |
| cmcUnitario | decimal | não | Valor unitário do CMC. |
| cmcTotal | decimal | não | CMC Total. |

### movPeriodoArray

Este parâmetro é um array do tipo movPeriodo

Lista de movPeriodo

### movProduto

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idMov | integer | não | Identificação do Movimento. |
| dtMov | string(10) | não | Data do movimento. |
| codOrigem | string(3) | não | Código da Origem. |
| desOrigem | string(50) | não | Descrição da Origem. |
| numDoc | string(10) | não | Número do Documento (Nota Fiscal). |
| movPeriodo | movPeriodoArray | não | Movimentação no período. |
| numPedido | string(15) | não | Número do Pedido. Identifica o Pedido de Vendas de Produto, Remessa ou Devolução. |
| operacao | string(2) | não | Código da Operação realizada. Pode ser: 00 - Ajuste no estoque 11 - Venda de Produto 12 - Venda de Produto pelo PDV 13 - Devolução de Venda 14 - Remessa de Produto 16 - Nota Complementar de Saída 21 - Compra de Produto 23 - Devolução ao Fornecedor 24 - Retorno de Remessa 26 - Nota Complementar de Entrada 22 - Compra de Produto (Importação) 28 - Ordem de Produção. |
| cancelamento | string(1) | não | Indica se é um movimento de cancelamento de Nota Fiscal (S/N). |
| devolucao | string(1) | não | Indica se é um movimento de devolução de Nota Fiscal (S/N). |
| idAjuste | integer | não | Id do Ajuste de estoque. |
| idDoc | integer | não | ID da Nota Fiscal. |
| idPedido | integer | não | ID do Pedido. Identifica o Pedido de Venda de Produto, Remessa ou Devolução. |
| idCupom | integer | não | ID do Cupom Fiscal. |
| idCte | integer | não | ID do CTE (Conhecimento de Transporte). |
| idRecebimento | integer | não | ID do recebimento. Para notas de entrada. |

### movProdutoArray

Este parâmetro é um array do tipo movProduto

Lista de movProduto

### movProdutoListar

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idMov | integer | não | Identificação do Movimento. |
| dtMov | string(10) | não | Data do movimento. |
| dtEmissao | string(10) | não | Data de emissão. |
| codOrigem | string(3) | não | Código da Origem. |
| desOrigem | string(50) | não | Descrição da Origem. |
| numDoc | string(10) | não | Número do Documento (Nota Fiscal). |
| numPedido | string(15) | não | Número do Pedido. Identifica o Pedido de Vendas de Produto, Remessa ou Devolução. |
| operacao | string(2) | não | Código da Operação realizada. Pode ser: 00 - Ajuste no estoque 11 - Venda de Produto 12 - Venda de Produto pelo PDV 13 - Devolução de Venda 14 - Remessa de Produto 16 - Nota Complementar de Saída 21 - Compra de Produto 23 - Devolução ao Fornecedor 24 - Retorno de Remessa 26 - Nota Complementar de Entrada 22 - Compra de Produto (Importação) 28 - Ordem de Produção. |
| cancelamento | string(1) | não | Indica se é um movimento de cancelamento de Nota Fiscal (S/N). |
| devolucao | string(1) | não | Indica se é um movimento de devolução de Nota Fiscal (S/N). |
| idAjuste | integer | não | Id do Ajuste de estoque. |
| idDoc | integer | não | ID da Nota Fiscal. |
| idPedido | integer | não | ID do Pedido. Identifica o Pedido de Venda de Produto, Remessa ou Devolução. |
| idCupom | integer | não | ID do Cupom Fiscal. |
| idCte | integer | não | ID do CTE (Conhecimento de Transporte). |
| idRecebimento | integer | não | ID do recebimento. Para notas de entrada. |
| codigo_local_estoque | integer | não | Código do local do estoque. |
| idProd | integer | não | Código do Produto. |
| tipo | string(100) | não | Tipo da operação. Pode ser: saida entrada. |
| descricao | string(120) | não | Descrição do Produto. |
| cmc | decimal | não | Valor do CMC da Consulta de Estoque. |
| qtde | decimal | não | Quantidade do Movimento. |
| valor | decimal | não | Valor do movimento. |
| saldo | decimal | não | Saldo de Estoque da Consulta. |
| idItem | integer | não | Id do item do movimento. |

### movProdutoListarArray

Este parâmetro é um array do tipo movProdutoListar

Lista de movProdutoListar

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### produtos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do Produto. (Código interno para integração). |
| cCodInt | string(60) | não | Código de Integração do Produto. |
| cCodigo | string(60) | não | Código do produto. (Visualizado na tela). |
| cDescricao | string(120) | não | Descrição do produto. |
| nPrecoUnitario | decimal | não | Preço Unitário de venda. |
| nSaldo | decimal | não | Saldo do produto. |
| nCMC | decimal | não | Custo Médio Contábil. |
| nPendente | decimal | não | Saldo pendente em pedidos de venda em aberto (não faturados) e não cancelados. |
| estoque_minimo | decimal | não | Estoque mínimo para o produto. |
| codigo_local_estoque | integer | não | Código do local do estoque. |
| reservado | decimal | não | Indica a quantidade reservada do estoque para o produto. |
| fisico | decimal | não | Indica a quantidade física em estoque para o produto. |

### produtosArray

Este parâmetro é um array do tipo produtos

Lista de produtos

### saldo_pendente_lista

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_local_estoque | integer | não | Código do local do estoque. |
| id_prod | integer | não | Código do produto. |
| qtde_saida | decimal | não | Quantidade pendente de saída. |
| qtde_entrada | decimal | não | Quantidade pendente de entrada. |

### saldo_pendente_listaArray

Este parâmetro é um array do tipo saldo_pendente_lista

Lista de saldo_pendente_lista
