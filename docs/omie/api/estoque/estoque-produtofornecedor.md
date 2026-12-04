# Produto x Fornecedor — `ProdutosPorFornecedor`

> Fonte: https://app.omie.com.br/api/v1/estoque/produtofornecedor/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Compras, Estoque e Produção › Cadastros Auxiliares
- **Descrição:** Lista relação entre produtos e fornecedores
- **Endpoint:** `POST https://app.omie.com.br/api/v1/estoque/produtofornecedor/`
- **Versão:** v1
- **Métodos:** `AlterarProdutoFornecedor`, `ExcluirProdutoFornecedor`, `IncluirProdutoFornecedor`, `ListarProdutoFornecedor`

## Métodos

### AlterarProdutoFornecedor

| Parâmetro | Tipo | Descrição |
|---|---|---|
| produtosporfornecedor_alterarprodutofornecedor_request | [produtosporfornecedor_alterarprodutofornecedor_request](#produtosporfornecedor_alterarprodutofornecedor_request) | AlterarProdutoFornecedor Request |

**Retorno:** produtosporfornecedor_alterarprodutofornecedor_response — AlterarProdutoFornecedor Response

Exemplo de `param`:

```json
{
"nCodProd": 0,
"nCodForn": 0,
"cCodigo": "TESTE-107196-ALTERADO",
"cCstIcms": "40"
}
```

### ExcluirProdutoFornecedor

| Parâmetro | Tipo | Descrição |
|---|---|---|
| produtosporfornecedor_excluirprodutofornecedor_request | [produtosporfornecedor_excluirprodutofornecedor_request](#produtosporfornecedor_excluirprodutofornecedor_request) | ExcluirProdutoFornecedor Request |

**Retorno:** produtosporfornecedor_excluirprodutofornecedor_response — ExcluirProdutoFornecedor Response

Exemplo de `param`:

```json
{
"nCodProd": 0,
"nCodForn": 0
}
```

### IncluirProdutoFornecedor

| Parâmetro | Tipo | Descrição |
|---|---|---|
| produtosporfornecedor_incluirprodutofornecedor_request | [produtosporfornecedor_incluirprodutofornecedor_request](#produtosporfornecedor_incluirprodutofornecedor_request) | IncluirProdutoFornecedor Request |

**Retorno:** produtosporfornecedor_incluirprodutofornecedor_response — IncluirProdutoFornecedor Response

Exemplo de `param`:

```json
{
"nCodProd": 0,
"nCodForn": 0,
"cCodigo": "TESTE-107196",
"cCstIcms": "00",
"cCstIpi": "50",
"cCstPis": "01",
"cCstCofins": "01",
"cCustoIcms": "N",
"cCustoIcmsSt": "N",
"cCustoIpi": "N",
"cCustoFrete": "N",
"cCustoOutras": "N",
"cCustoPis": "N",
"cCustoCofins": "N",
"cCustoII": "N",
"cCustoSeguro": "N",
"cCustoDespAduaneira": "N"
}
```

### ListarProdutoFornecedor

Listar os produtos por fornecedores.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| produtosporfornecedor_listarprodutofornecedor_request | [produtosporfornecedor_listarprodutofornecedor_request](#produtosporfornecedor_listarprodutofornecedor_request) | ListarProdutoFornecedor Request |

**Retorno:** produtosporfornecedor_listarprodutofornecedor_response — ListarProdutoFornecedor Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 50
}
```

## Tipos

### cadastros

Lista os cadastros encontrados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodForn | integer | não | Código do fornecedor. (Gerado internamente, não é visualizado na tela). |
| cCodIntForn | string(60) | não | Código de Integração do fornecedor. (Utilizado em fornecedores criados via API, não é visualizado na tela). |
| cCpfCnpj | string(20) | não | CPF / CNPJ do fornecedor. |
| cRazaoSocial | string(60) | não | Razão Social do fornecedor. |
| cNomeFantasia | string(100) | não | Nome Fantasia do fornecedor. |
| produtos | produtosArray | não | Lista de produtos. |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### produtos

Lista de produtos.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do produto. (Gerado internamente, não é visualizado na tela). |
| cCodIntProd | string(60) | não | Código de Integração do produto. (Utilizado em produtos criados via API, não é visualizado na tela). |
| cCodigo | string(60) | não | Código do produto, conforme o fornecedor utiliza. |
| cDescricao | string(120) | não | Descrição do produto. |

### produtosArray

Este parâmetro é um array do tipo produtos

Lista de produtos

### produtosporfornecedor_alterarprodutofornecedor_request

AlterarProdutoFornecedor Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do produto. (Gerado internamente, não é visualizado na tela). |
| cCodIntProd | string(60) | não | Código de Integração do produto. (Utilizado em produtos criados via API, não é visualizado na tela). |
| nCodForn | integer | não | Código do fornecedor. (Gerado internamente, não é visualizado na tela). |
| cCodIntForn | string(60) | não | Código de Integração do fornecedor. (Utilizado em fornecedores criados via API, não é visualizado na tela). |
| cCodigo | string(60) | não | Código do produto, conforme o fornecedor utiliza. |
| cCodCateg | string(20) | não | Código da categoria de entrada do item. |
| cCFOP | string(10) | não | CFOP de entrada do item. |
| cNaoGerarFinanceiro | string(1) | não | Indica que o item do recebimento não deve gerar movimento financeiro (S/N). |
| cNaoCreditarIcms | string(1) | não | Indica que não deve se creditar do ICMS na entrada (S/N). |
| cFixar | string(1) | não | Habilita o aprendizado de fornecedor do produto (S/N). |
| cCodInfAdic | string(8) | não | Código da informação complementar. |
| cCstIcms | string(2) | não | Código da Situação Tributária do ICMS (de entrada). |
| nAliqIcms | decimal | não | Alíquota do ICMS. |
| nAliqIcmsInterna | decimal | não | Alíquota interna do ICMS na entrada. |
| nMvaIcmsSt | decimal | não | Percentual do MVA do ICMS ST. |
| nRedBcIcmsSt | decimal | não | Percentual de redução da base do ICMS ST (de entrada). |
| nFcpIcmsSt | decimal | não | Percentual do FCP do ICMS ST (de entrada). |
| cCstIpi | string(2) | não | Código da Situação Tributária do IPI (de entrada). |
| nAliqIpi | decimal | não | Alíquota do IPI. |
| cCstPis | string(2) | não | Código da Situação Tributária do PIS (de entrada). |
| nAliqPis | decimal | não | Alíquota do PIS (de entrada). |
| cCstCofins | string(2) | não | Código da Situação Tributária do COFINS (de entrada). |
| nAliqCofins | decimal | não | Alíquota do COFINS (de entrada). |
| cAtuPrecoVenda | string(1) | não | Indica que deve atualizar o preço de venda do produto no recebimento (S/N). |
| cAtuSomenteMaior | string(1) | não | Indica que deve atualizar o preço apenas se for maior que o atual (S/N). |
| nPercMarkup | decimal | não | Percentual a ser utilizado para a atualização do preço de venda do produto. |
| cCustoIcms | string(1) | não | Indica que o ICMS é custo de estoque (S/N). |
| cCustoIcmsSt | string(1) | não | Indica que o ICMS ST é custo de estoque (S/N). |
| cCustoIpi | string(1) | não | Indica que o IPI é custo de estoque (S/N). |
| cCustoFrete | string(1) | não | Indica que o Frete é custo de estoque (S/N). |
| cCustoOutras | string(1) | não | Indica que as Despesas Acessórias são custo de estoque (S/N). |
| cCustoPis | string(1) | não | Indica que o PIS é custo de estoque (S/N). |
| cCustoCofins | string(1) | não | Indica que o COFINS é custo de estoque (S/N). |
| cCustoII | string(1) | não | Indica que o II é custo de estoque (S/N). |
| cCustoSeguro | string(1) | não | Indica que o Seguro é custo de estoque (S/N). |
| cCustoDespAduaneira | string(1) | não | Indica que a Despesa Aduaneira é custo de estoque (S/N). |

### produtosporfornecedor_alterarprodutofornecedor_response

AlterarProdutoFornecedor Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do produto. (Gerado internamente, não é visualizado na tela). |
| cCodIntProd | string(60) | não | Código de Integração do produto. (Utilizado em produtos criados via API, não é visualizado na tela). |
| nCodForn | integer | não | Código do fornecedor. (Gerado internamente, não é visualizado na tela). |
| cCodIntForn | string(60) | não | Código de Integração do fornecedor. (Utilizado em fornecedores criados via API, não é visualizado na tela). |
| cCodStatus | string(4) | não | Código de Status. |
| cDesStatus | text | não | Descrição do Status. |

### produtosporfornecedor_excluirprodutofornecedor_request

ExcluirProdutoFornecedor Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do produto. (Gerado internamente, não é visualizado na tela). |
| cCodIntProd | string(60) | não | Código de Integração do produto. (Utilizado em produtos criados via API, não é visualizado na tela). |
| nCodForn | integer | não | Código do fornecedor. (Gerado internamente, não é visualizado na tela). |
| cCodIntForn | string(60) | não | Código de Integração do fornecedor. (Utilizado em fornecedores criados via API, não é visualizado na tela). |

### produtosporfornecedor_excluirprodutofornecedor_response

ExcluirProdutoFornecedor Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do produto. (Gerado internamente, não é visualizado na tela). |
| cCodIntProd | string(60) | não | Código de Integração do produto. (Utilizado em produtos criados via API, não é visualizado na tela). |
| nCodForn | integer | não | Código do fornecedor. (Gerado internamente, não é visualizado na tela). |
| cCodIntForn | string(60) | não | Código de Integração do fornecedor. (Utilizado em fornecedores criados via API, não é visualizado na tela). |
| cCodStatus | string(4) | não | Código de Status. |
| cDesStatus | text | não | Descrição do Status. |

### produtosporfornecedor_incluirprodutofornecedor_request

IncluirProdutoFornecedor Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do produto. (Gerado internamente, não é visualizado na tela). |
| cCodIntProd | string(60) | não | Código de Integração do produto. (Utilizado em produtos criados via API, não é visualizado na tela). |
| nCodForn | integer | não | Código do fornecedor. (Gerado internamente, não é visualizado na tela). |
| cCodIntForn | string(60) | não | Código de Integração do fornecedor. (Utilizado em fornecedores criados via API, não é visualizado na tela). |
| cCodigo | string(60) | não | Código do produto, conforme o fornecedor utiliza. |
| cCodCateg | string(20) | não | Código da categoria de entrada do item. |
| cCFOP | string(10) | não | CFOP de entrada do item. |
| cNaoGerarFinanceiro | string(1) | não | Indica que o item do recebimento não deve gerar movimento financeiro (S/N). |
| cNaoCreditarIcms | string(1) | não | Indica que não deve se creditar do ICMS na entrada (S/N). |
| cFixar | string(1) | não | Habilita o aprendizado de fornecedor do produto (S/N). |
| cCodInfAdic | string(8) | não | Código da informação complementar. |
| cCstIcms | string(2) | não | Código da Situação Tributária do ICMS (de entrada). |
| nAliqIcms | decimal | não | Alíquota do ICMS. |
| nAliqIcmsInterna | decimal | não | Alíquota interna do ICMS na entrada. |
| nMvaIcmsSt | decimal | não | Percentual do MVA do ICMS ST. |
| nRedBcIcmsSt | decimal | não | Percentual de redução da base do ICMS ST (de entrada). |
| nFcpIcmsSt | decimal | não | Percentual do FCP do ICMS ST (de entrada). |
| cCstIpi | string(2) | não | Código da Situação Tributária do IPI (de entrada). |
| nAliqIpi | decimal | não | Alíquota do IPI. |
| cCstPis | string(2) | não | Código da Situação Tributária do PIS (de entrada). |
| nAliqPis | decimal | não | Alíquota do PIS (de entrada). |
| cCstCofins | string(2) | não | Código da Situação Tributária do COFINS (de entrada). |
| nAliqCofins | decimal | não | Alíquota do COFINS (de entrada). |
| cAtuPrecoVenda | string(1) | não | Indica que deve atualizar o preço de venda do produto no recebimento (S/N). |
| cAtuSomenteMaior | string(1) | não | Indica que deve atualizar o preço apenas se for maior que o atual (S/N). |
| nPercMarkup | decimal | não | Percentual a ser utilizado para a atualização do preço de venda do produto. |
| cCustoIcms | string(1) | não | Indica que o ICMS é custo de estoque (S/N). |
| cCustoIcmsSt | string(1) | não | Indica que o ICMS ST é custo de estoque (S/N). |
| cCustoIpi | string(1) | não | Indica que o IPI é custo de estoque (S/N). |
| cCustoFrete | string(1) | não | Indica que o Frete é custo de estoque (S/N). |
| cCustoOutras | string(1) | não | Indica que as Despesas Acessórias são custo de estoque (S/N). |
| cCustoPis | string(1) | não | Indica que o PIS é custo de estoque (S/N). |
| cCustoCofins | string(1) | não | Indica que o COFINS é custo de estoque (S/N). |
| cCustoII | string(1) | não | Indica que o II é custo de estoque (S/N). |
| cCustoSeguro | string(1) | não | Indica que o Seguro é custo de estoque (S/N). |
| cCustoDespAduaneira | string(1) | não | Indica que a Despesa Aduaneira é custo de estoque (S/N). |

### produtosporfornecedor_incluirprodutofornecedor_response

IncluirProdutoFornecedor Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do produto. (Gerado internamente, não é visualizado na tela). |
| cCodIntProd | string(60) | não | Código de Integração do produto. (Utilizado em produtos criados via API, não é visualizado na tela). |
| nCodForn | integer | não | Código do fornecedor. (Gerado internamente, não é visualizado na tela). |
| cCodIntForn | string(60) | não | Código de Integração do fornecedor. (Utilizado em fornecedores criados via API, não é visualizado na tela). |
| cCodStatus | string(4) | não | Código de Status. |
| cDesStatus | text | não | Descrição do Status. |

### produtosporfornecedor_listarprodutofornecedor_request

ListarProdutoFornecedor Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 10. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |

### produtosporfornecedor_listarprodutofornecedor_response

ListarProdutoFornecedor Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| total_de_paginas | integer | não | Número total de páginas. |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | Total de registros encontrados. |
| cadastros | cadastrosArray | não | Lista os cadastros encontrados. |
