# Importar — `nfe`

> Fonte: https://app.omie.com.br/api/v1/produtos/nfe/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › NF-e
- **Descrição:** Importação de XML de NF-e
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/nfe/`
- **Versão:** v1
- **Métodos:** `ExcluirNFe`, `ImportarCancNFe`, `ImportarNFe`, `ListarNFe`

## Métodos

### ExcluirNFe

| Parâmetro | Tipo | Descrição |
|---|---|---|
| nfeExcluirRequest | [nfeExcluirRequest](#nfeexcluirrequest) | ExcluirNFe Request |

**Retorno:** nfeExcluirResponse — ExcluirNFe Response

Exemplo de `param`:

```json
{
"cChaveNFe": "",
"nIdImportacao": 0,
"nIdNFe": 0
}
```

### ImportarCancNFe

| Parâmetro | Tipo | Descrição |
|---|---|---|
| nfeCancelarRequest | [nfeCancelarRequest](#nfecancelarrequest) | ImportarCancNFe Request |

**Retorno:** nfeCancelarResponse — ImportarCancNFe Response

Exemplo de `param`:

```json
{
"cAppNome": "GeradorNFe",
"cAppVersao": "1.01.02",
"cAppId": "NFe01",
"cChaveNFe": "",
"cXmlNFeCanc": "",
"cMd5NFeCanc": ""
}
```

### ImportarNFe

| Parâmetro | Tipo | Descrição |
|---|---|---|
| nfeImportarRequest | [nfeImportarRequest](#nfeimportarrequest) | ImportarNFe Request |

**Retorno:** nfeImportarResponse — ImportarNFe Response

Exemplo de `param`:

```json
{
"cAppNome": "GeradorNFe",
"cAppVersao": "1.01.02",
"cAppId": "NFe01",
"cChaveNFe": "",
"cXmlNFe": "",
"cMd5NFe": "",
"cOperacao": "11",
"cOrigem": "API",
"nCliente": 0,
"cCategoria": "1.01.02",
"nContaCorrente": 0,
"codigo_local_estoque": 0,
"lNaoMovEstoque": true,
"lNaoGerarTitulo": false,
"lNaoIncluirCliente": false,
"lNaoIncluirProduto": true
}
```

### ListarNFe

Lista as NFes importadas.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| nfeListarRequest | [nfeListarRequest](#nfelistarrequest) | ListarNFe Request |

**Retorno:** nfeListarResponse — ListarNFe Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 50,
"dDataEmissaoInicial": "30/09/2026",
"dDataEmissaoFinal": "30/09/2026"
}
```

## Tipos

### itens

Itens da Nota Fiscal.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nSequencia | integer | sim | Número da Sequencia. Para os itens da NF identifica qual o item do XML se refere. Para as parcelas da NF identifica o número da parcela. Para os lançamentos no Conta Corrente indentifica o lançamento que será gerado. Permite sequencial de 1 a 999. |
| nIdProduto | integer | não | ID do produto. Caso não informado, fará a pesquisa do produto de acordo com os dados do XML da NF-e. |
| cCategoria | string(20) | não | Código da Categoria. |
| lNaoGerarTitulo | boolean | não | Não gerar título de contas a pagar ou receber para a NF-e. Pode ser: true - inibe a geração do título de Contas a Pagar ou Receber no financeiro. false - Gera o ítulo de Contas a Pagar ou Receber no financeiro. O padrão é true. |
| lote_validade | lote_validadeArray | não | Informações referentes ao lote e validade do produto. A tag só deve ser informada se o produto possuir controle de lote e se a intenção é informar os lotes "manualmente" por API. |
| lNaoMovEstoque | boolean | não | Não movimenta o estoque para o item. Pode ser: true - inibe a movimentação do estoque. false - Gera o movimentação do estoque. O padrão é false. |
| codigo_local_estoque | integer | não | Código do local do estoque. Assumirá o local padrão de estoque caso não informado. |

### itensArray

Este parâmetro é um array do tipo itens

Lista de itens

### itensXml

Dados dos Itens da NF-e.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cProdXml | string(60) | sim | Código do produto no XML da NF-e. Essa informação está localizada na tag "cProd" do XML da NF-e, ela é utilizada para identificar o produto no XML. |
| nIdProdutoXml | integer | sim | ID do produto no Omie que será vinculado ao produto informado na tag "cProdXml". |
| lote_validade | lote_validadeArray | não | Informações referentes ao lote e validade do produto. A tag só deve ser informada se o produto possuir controle de lote e se a intenção é informar os lotes "manualmente" por API. |
| nSequencia | integer | sim | Número da Sequencia. Para os itens da NF identifica qual o item do XML se refere. Para as parcelas da NF identifica o número da parcela. Para os lançamentos no Conta Corrente indentifica o lançamento que será gerado. Permite sequencial de 1 a 999. |

### itensXmlArray

Este parâmetro é um array do tipo itensXml

Lista de itensXml

### lancamentos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nSequencia | integer | sim | Número da Sequencia. Para os itens da NF identifica qual o item do XML se refere. Para as parcelas da NF identifica o número da parcela. Para os lançamentos no Conta Corrente indentifica o lançamento que será gerado. Permite sequencial de 1 a 999. |
| cNaturezaDocumento | string(1) | sim | Natureza do Documento. Pode ser: P - Pagar R - Receber. |
| nValorDocumento | decimal | sim | Valor do Documento. |
| dDataDocumento | string(10) | sim | Data do documento. |
| cTipoDocumento | string(5) | não | Tipo de Documento. |
| cCategoria | string(20) | não | Código da Categoria. |
| nContaCorrente | integer | não | Id da Conta Corrente. |
| cOrigem | string(3) | não | Origem da Nota Fiscal. Códigos Disponíveis: API - Importado via API. |
| cObs | text | não | Observações. |
| nProjeto | integer | não | Id do projeto. |
| nVendedor | integer | não | Id do Vendedor. |

### lancamentosArray

Este parâmetro é um array do tipo lancamentos

Lista de lancamentos

### listagemNfe

Lista de NFes importadas.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAppNome | string(20) | não | Nome do Aplicativo que emitiu a NF-e. Exemplo: GeradorNF-e. |
| cAppVersao | string(20) | não | Versão do Aplicativo que emitiu a NF-e. Exemplo: 1.02.01. |
| cAppId | string(100) | não | Identificação do aplicativo que emitiu a NF-e. Exemplo: ID001 PS: Informe o código que identifica a instalação do aplicativo. Caso o cliente tenha 2 Emissores de NF-e, indique: "01" e "02" ou "10" e "20" e assim por diante. |
| cOperacao | string(2) | não | Tipo de Operação da Nota Fiscal. Códigos Disponíveis: 11 - Venda de produtos 21 - Compra de produtos. |
| cOrigem | string(3) | não | Origem da Nota Fiscal. Códigos Disponíveis: API - Importado via API. |
| nCliente | integer | não | Id do cliente. |
| nIdImportacao | integer | não | ID da Importação da NF-e. |
| nIdNFe | integer | não | ID do NF-e. |
| cChaveNFe | string(44) | não | Chave da NF-e a ser importada. Apenas números com 44 digitos. |
| dDataEmissao | text | não | Data de emissão da NF-e. |
| cNumeroNFe | string(10) | não | Número da NF-e. |
| nValorNFe | decimal | não | Valor da NF-e. |
| cStatus | string(1) | não | Status da importação. Pode ser: 1 - Em processamento. 4 - Importada com sucesso. 9 - Erro na importação. |
| dDataImportacao | text | não | Data da importação. |
| cHoraImportacao | string(8) | não | Hora da importação. |
| cExcluido | string(1) | não | Indica se o registro foi excluído (S ou N). |
| dDataExclusao | text | não | Data de exclusão. |
| cHoraExclusao | string(10) | não | Hora de exclusão. |
| nIdExcusao | integer | não | ID da exclusão. |

### listagemNfeArray

Este parâmetro é um array do tipo listagemNfe

Lista de listagemNfe

### lote_validade

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdLote | integer | não | Id do lote do produto. (Opcional) Se não informado iremos cadastrar um novo lote. |
| nQtdLote | decimal | sim | Informe aqui a quantidade do lote para o produto. |
| cNumLote | string(60) | não | Número do lote do produto. Deve ser informado apenas quando a tag [nIdLote] não for informada, com isso, será criado um novo lote a partir do número informado. |
| cCodAgreg | string(20) | não | Código de agregação do lote do produto. (Opcional). |
| dDataFab | text | não | Data de fabricação do lote. Deve ser informado apenas quando a tag [nIdLote] não for informada. Como default é utilizado a data atual. |
| dDataVal | text | não | Data de validade do lote. Deve ser informado apenas quando a tag [nIdLote] não for informada. |

### lote_validadeArray

Este parâmetro é um array do tipo lote_validade

Lista de lote_validade

### nfeCancelarRequest

ImportarCancNFe Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAppNome | string(20) | não | Nome do Aplicativo que emitiu a NF-e. Exemplo: GeradorNF-e. |
| cAppVersao | string(20) | não | Versão do Aplicativo que emitiu a NF-e. Exemplo: 1.02.01. |
| cAppId | string(100) | não | Identificação do aplicativo que emitiu a NF-e. Exemplo: ID001 PS: Informe o código que identifica a instalação do aplicativo. Caso o cliente tenha 2 Emissores de NF-e, indique: "01" e "02" ou "10" e "20" e assim por diante. |
| cChaveNfe | string(44) | não | Chave da NF-e a ser importada. Apenas números com 44 digitos. |
| nIdImportacao | integer | não | ID da Importação da NF-e. |
| nIdNFe | integer | não | ID do NF-e. |
| cXmlNFeCanc | text | sim | Xml de Cancelamento do CT-e. Preechimento obrigatório. Antes de enviar, converta os seus seguintes caracteres: & para & > para > . |
| cMd5NFeCanc | string(32) | sim | MD5 do arquivo XML importado. Aplique o MD5 sobre o XML antes de realizar o consumo. |

### nfeCancelarResponse

ImportarCancNFe Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdImportacao | integer | não | ID da Importação da NF-e. |
| nIdNFe | integer | não | ID do NF-e. |
| cChaveNFe | string(44) | não | Chave da NF-e a ser importada. Apenas números com 44 digitos. |
| cCodStatus | string(4) | não | Código do Status do processamento. |
| cDesStatus | text | não | Descrição do status de processamento. |

### nfeExcluirRequest

ExcluirNFe Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdImportacao | integer | não | ID da Importação da NF-e. |
| nIdNFe | integer | não | ID do NF-e. |
| cChaveNFe | string(44) | não | Chave da NF-e a ser importada. Apenas números com 44 digitos. |

### nfeExcluirResponse

ExcluirNFe Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdImportacao | integer | não | ID da Importação da NF-e. |
| nIdNFe | integer | não | ID do NF-e. |
| cChaveNFe | string(44) | não | Chave da NF-e a ser importada. Apenas números com 44 digitos. |
| cCodStatus | string(4) | não | Código do Status do processamento. |
| cDesStatus | text | não | Descrição do status de processamento. |

### nfeImportarRequest

ImportarNFe Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAppNome | string(20) | não | Nome do Aplicativo que emitiu a NF-e. Exemplo: GeradorNF-e. |
| cAppVersao | string(20) | não | Versão do Aplicativo que emitiu a NF-e. Exemplo: 1.02.01. |
| cAppId | string(100) | não | Identificação do aplicativo que emitiu a NF-e. Exemplo: ID001 PS: Informe o código que identifica a instalação do aplicativo. Caso o cliente tenha 2 Emissores de NF-e, indique: "01" e "02" ou "10" e "20" e assim por diante. |
| cChaveNFe | string(44) | não | Chave da NF-e a ser importada. Apenas números com 44 digitos. |
| cXmlNFe | text | sim | Xml da NF-e a ser importada. Antes de enviar, converta os seus seguintes caracteres: & para & > para > < para < " para " " para ' \| para \| Após essa conversão aplique o MD5 para enviar no campo "cMd5NFe". |
| cMd5NFe | string(32) | sim | MD5 do arquivo XML importado. Aplique o MD5 sobre o XML antes de realizar o consumo. |
| cOperacao | string(2) | não | Tipo de Operação da Nota Fiscal. Códigos Disponíveis: 11 - Venda de produtos 21 - Compra de produtos. |
| cOrigem | string(3) | não | Origem da Nota Fiscal. Códigos Disponíveis: API - Importado via API. |
| dDataPrevisao | string(10) | não | Data de Previsão do título de contas a pagar/receber. Formato: dd/mm/aaaa. |
| nCliente | integer | não | Id do cliente. |
| nVendedor | integer | não | Id do Vendedor. |
| nProjeto | integer | não | Id do projeto. |
| cCategoria | string(20) | não | Código da Categoria. |
| nContaCorrente | integer | não | Id da Conta Corrente. |
| codigo_local_estoque | integer | não | Código do local do estoque. Assumirá o local padrão de estoque caso não informado. |
| lNaoMovEstoque | boolean | não | Não movimenta o estoque para o item. Pode ser: true - inibe a movimentação do estoque. false - Gera o movimentação do estoque. O padrão é false. |
| lNaoGerarTitulo | boolean | não | Não gerar título de contas a pagar ou receber para a NF-e. Pode ser: true - inibe a geração do título de Contas a Pagar ou Receber no financeiro. false - Gera o ítulo de Contas a Pagar ou Receber no financeiro. O padrão é true. |
| lNaoIncluirCliente | boolean | não | Não adicionar o cliente caso não encontre no Omie. Pode ser: true - inibe a inclusão do cliente. false - Inclui o cliente caso não encontre. O padrão é true. |
| lNaoIncluirProduto | boolean | não | Não adicionar o produto caso não encontre no Omie. Pode ser: true - inibe a inclusão do produto. false - Inclui o produto caso não encontre. O padrão é true. |
| cNumeroPedidoCliente | string itens itensArray(30) | não | Itens da Nota Fiscal. |
| parcelas | parcelasArray | não | Informações complementares das Parcelas da NF-e. Nessa tag é recebido informações para complemento das parcelas já existentes no XML da NF-e enviada. |
| lancamentos | lancamentosArray | não | Lançamentos no Conta Corrente relacionados a Nota Fiscal. (Tarifas,taxas,entre outros). |
| itensXml | itensXmlArray | não | Dados dos Itens da NF-e. Informe aqui a relação dos produtos contidos no XML com o respectivo produto no Omie ERP. Caso a tag "itens" seja preenchida esta tag não deve ser utilizada. |

### nfeImportarResponse

ImportarNFe Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdImportacao | integer | não | ID da Importação da NF-e. |
| nIdNFe | integer | não | ID do NF-e. |
| cChaveNFe | string(44) | não | Chave da NF-e a ser importada. Apenas números com 44 digitos. |
| cCodStatus | string(4) | não | Código do Status do processamento. |
| cDesStatus | text | não | Descrição do status de processamento. |

### nfeListarRequest

ListarNFe Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página resgatada. |
| nRegPorPagina | integer | não | Número de registros retornados por página. O padrão é 20. O limite máximo é 500 por página. |
| dDataEmissaoInicial | string(10) | não | Data de emissão inicial. No formato dd/mm/aaaa. |
| dDataEmissaoFinal | string(10) | não | Data de emissão final. No formato dd/mm/aaaa. |
| dDataInclusaoInicial | string(10) | não | Data de Inclusão Inicial. No formato dd/mm/aaaa. |
| dDataInclusaoFinal | string(10) | não | Data de Inclusão Final. No formato dd/mm/aaaa. |
| nIdImportacao | integer | não | ID da Importação da NF-e. |
| nIdNFe | integer | não | ID do NF-e. |
| cChaveNFe | string(44) | não | Chave da NF-e a ser importada. Apenas números com 44 digitos. |

### nfeListarResponse

ListarNFe Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página resgatada. |
| nTotPaginas | integer | não | Número total de páginas encontradas. |
| nRegistros | integer | não | Número de registros retornados na página. |
| nTotRegistros | integer | não | Número total de registros encontrados. |
| listagemNfe | listagemNfeArray | não | Lista de NFes importadas. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### parcelas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nSequencia | integer | sim | Número da Sequencia. Para os itens da NF identifica qual o item do XML se refere. Para as parcelas da NF identifica o número da parcela. Para os lançamentos no Conta Corrente indentifica o lançamento que será gerado. Permite sequencial de 1 a 999. |
| nValorParcela | decimal | sim | Valor da Parcela. |
| dDataVencimento | string(10) | sim | Data de Vencimento da Parcela. Formato: dd/mm/aaaa. |
| cTipoDocumento | string(5) | não | Tipo de Documento. |
| cCategoria | string(20) | não | Código da Categoria. |
| nContaCorrente | integer | não | Id da Conta Corrente. |
| nsu | string(100) | não | Número Sequencial Único - NSU Para identificar vendas por cartões ou TransactionID TID - Para identificar vendas de comercio eletrônico. |
| cObs | text | não | Observações. |
| nProjeto | integer | não | Id do projeto. |
| nVendedor | integer | não | Id do Vendedor. |
| dDataEntrada | string(10) | não | Data de Entrada da Nota Fiscal. Formato: dd/mm/aaaa. |
| dDataPrevisao | string(10) | não | Data de Previsão do título de contas a pagar/receber. Formato: dd/mm/aaaa. |

### parcelasArray

Este parâmetro é um array do tipo parcelas

Lista de parcelas
