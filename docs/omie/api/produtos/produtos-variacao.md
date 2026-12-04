# Produtos - Variação — `ProdutosVariacoes`

> Fonte: https://app.omie.com.br/api/v1/produtos/variacao/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › Produtos
- **Descrição:** Cria/consulta/lista variações dos produtos
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/variacao/`
- **Versão:** v1
- **Métodos:** `ConsultarVariacoes`, `IncluirVariacoes`, `ListarVariacoes`

## Métodos

### ConsultarVariacoes

| Parâmetro | Tipo | Descrição |
|---|---|---|
| variacaoConsultarRequest | [variacaoConsultarRequest](#variacaoconsultarrequest) | ConsultarVariacoes Request |

**Retorno:** variacaoConsultarResponse — ConsultarVariacoes Response

Exemplo de `param`:

```json
{
"nCodProd": 0,
"cCodIntProd": ""
}
```

### IncluirVariacoes

| Parâmetro | Tipo | Descrição |
|---|---|---|
| variacaoIncluirRequest | [variacaoIncluirRequest](#variacaoincluirrequest) | IncluirVariacoes Request |

**Retorno:** variacaoIncluirResponse — IncluirVariacoes Response

Exemplo de `param`:

```json
{
"nCodProd": 0,
"cCodIntProd": "",
"aCaracteristicas": [
{
"nIdCaract": 0
}
],
"aVariacoes": [
{
"nCodProdAssoc": 0,
"cDescrProduto": "",
"cCodProduto": "",
"aValoresCaracteristicas": [
{
"nIdCaract": 0,
"nIdValor": 0
}
]
}
]
}
```

### ListarVariacoes

| Parâmetro | Tipo | Descrição |
|---|---|---|
| variacaoListarRequest | [variacaoListarRequest](#variacaolistarrequest) | ListarVariacoes Request |

**Retorno:** variacaoListarResponse — ListarVariacoes Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 50
}
```

## Tipos

### CaractVariacoes

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdCaract | integer | não | Id da Característica. |
| cNomeCaract | string(30) | não | Nome da característica variante. |
| cConteudoCaract | integer | não | Conteúdo da característica. |

### CaractVariacoesArray

Este parâmetro é um array do tipo CaractVariacoes

Lista de CaractVariacoes

### aCaracteristicas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdCaract | integer | não | Id da Característica. |

### aCaracteristicasArray

Este parâmetro é um array do tipo aCaracteristicas

Lista de aCaracteristicas

### aValoresCaracteristicas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdCaract | integer | não | Id da Característica. |
| nIdValor | integer | sim | Id do valor da característica. |

### aValoresCaracteristicasArray

Este parâmetro é um array do tipo aValoresCaracteristicas

Lista de aValoresCaracteristicas

### aVariacoes

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProdAssoc | integer | não | Código do produto a ser associado a essa variação. Caso informado, não será gerado um novo produto variação e sim, associado a esse produto informado. |
| cDescrProduto | string(120) | não | Descrição do produto. Descrição do nome do produto no Omie. |
| cCodProduto | string(60) | não | Código do Produto exibido na tela de Produtos. |

### aVariacoesArray

Este parâmetro é um array do tipo aVariacoes

Lista de aVariacoes

### ident

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do produto. É o ID do produto e será utilizado apenas nas APIs como chave principal para localizar um produto. Quando um produto for incluído via API, você receberá um ID para esse novo produto. Recomendamos que você guarde essa informação no aplicativo que estiver integrando. Utilize a tag "codigo_produto" do método "ListarProdutos" da API /api/v1/geral/produtos/ para obter essa informação. |
| cCodIntProd | string(60) | não | Código de integração do produto. Esse campo deve ser informado apenas se você incluiu o produto via API e informou um código de integração para o produto. Do contrário, informe sempre a tag "nCodProd". |
| cCodProduto | string(60) | não | Código do Produto exibido na tela de Produtos. |
| cDescrProduto | string(120) | não | Descrição do produto. Descrição do nome do produto no Omie. |

### listaVariacoes

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| ident | ident | não | Identificação do Produto. |
| variacoes | variacoesArray | não | Informação das variações do produto. |

### listaVariacoesArray

Este parâmetro é um array do tipo listaVariacoes

Lista de listaVariacoes

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### variacaoConsultarRequest

ConsultarVariacoes Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do produto. É o ID do produto e será utilizado apenas nas APIs como chave principal para localizar um produto. Quando um produto for incluído via API, você receberá um ID para esse novo produto. Recomendamos que você guarde essa informação no aplicativo que estiver integrando. Utilize a tag "codigo_produto" do método "ListarProdutos" da API /api/v1/geral/produtos/ para obter essa informação. |
| cCodIntProd | string(60) | não | Código de integração do produto. Esse campo deve ser informado apenas se você incluiu o produto via API e informou um código de integração para o produto. Do contrário, informe sempre a tag "nCodProd". |

### variacaoConsultarResponse

ConsultarVariacoes Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| ident | ident | não | Identificação do Produto. |
| variacoes | variacoesArray | não | Informação das variações do produto. |

### variacaoIncluirRequest

IncluirVariacoes Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do produto. É o ID do produto e será utilizado apenas nas APIs como chave principal para localizar um produto. Quando um produto for incluído via API, você receberá um ID para esse novo produto. Recomendamos que você guarde essa informação no aplicativo que estiver integrando. Utilize a tag "codigo_produto" do método "ListarProdutos" da API /api/v1/geral/produtos/ para obter essa informação. |
| cCodIntProd | string(60) | não | Código de integração do produto. Esse campo deve ser informado apenas se você incluiu o produto via API e informou um código de integração para o produto. Do contrário, informe sempre a tag "nCodProd". |
| aCaracteristicas | aCaracteristicasArray | não | Lista com as característica para a criação da variação do produto. É permitido informar no máximo 2 características. |
| aVariacoes | aVariacoesArray | não | Configuração manual da variação do produto. Deve ser preenchido apenas quando deseja informar manualmente as variações do produto. |

### variacaoIncluirResponse

IncluirVariacoes Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodStatus | string(4) | não | Identificação do Produto. |

### variacaoListarRequest

ListarVariacoes Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página que será listada. |
| nRegPorPagina | integer cFiltrarPorDataDe string(10) | não | Informe aqui a data de início do filtro. |
| cFiltrarPorDataAte | string(10) | não | Informe aqui a data de início do filtro. |
| cFiltrarApenasInclusao | string(1) | não | Filtrar apenas registros incluídos para a data. (S/N). |
| cFiltrarApenasAlteracao | string(1) | não | Filtrar apenas registros alterados para a data. (S/N). |
| cExibirCaracteristicas | string(1) | não | Campo S/N para filtrar as características das variacoes. |

### variacaoListarResponse

ListarVariacoes Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página que será listada. |
| nTotPaginas | integer | não | Total de páginas encontradas. |
| nRegistros | integer | não | Número de registros retornados. |
| nTotRegistros | integer | não | Número total de registros. |
| listaVariacoes | listaVariacoesArray | não | Informações das variações. |

### variacoes

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdVariacao | integer | não | Id da variação. Id criado para integrar com a característica do produto. |
| nIdProdVariacao | integer | não | Id do produto variação. Id do produto criado pelas características selecionadas. |
| cDescProdVariacao | string(120) | não | Descrição do produto variação . |
| CaractVariacoes | CaractVariacoesArray | não | Características das variações. |

### variacoesArray

Este parâmetro é um array do tipo variacoes

Lista de variacoes
