# Produtos - Lote — `ProdutosLote`

> Fonte: https://app.omie.com.br/api/v1/produtos/produtoslote/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › Produtos
- **Descrição:** Consulta/lista lotes dos produtos
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/produtoslote/`
- **Versão:** v1
- **Métodos:** `ConsultarLote`, `ListarLotes`

## Métodos

### ConsultarLote

| Parâmetro | Tipo | Descrição |
|---|---|---|
| loteProdutoConsultarRequest | [loteProdutoConsultarRequest](#loteprodutoconsultarrequest) | ConsultarLote Request |

**Retorno:** loteProdutoConsultarResponse — ConsultarLote Response

Exemplo de `param`:

```json
{
"nCodProd": 0,
"cCodIntProd": "",
"nIdLocal": 0
}
```

### ListarLotes

| Parâmetro | Tipo | Descrição |
|---|---|---|
| loteProdutoListarRequest | [loteProdutoListarRequest](#loteprodutolistarrequest) | ListarLotes Request |

**Retorno:** loteProdutoListarResponse — ListarLotes Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 50
}
```

## Tipos

### ident

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do produto. É o ID do produto e será utilizado apenas nas APIs como chave principal para localizar um produto. Quando um produto for incluído via API, você receberá um ID para esse novo produto. Recomendamos que você guarde essa informação no aplicativo que estiver integrando. Utilize a tag "codigo_produto" do método "ListarProdutos" da API /api/v1/geral/produtos/ para obter essa informação. |
| cCodIntProd | string(60) | não | Código de integração do produto. Esse campo deve ser informado apenas se você incluiu o produto via API e informou um código de integração para o produto. Do contrário, informe sempre a tag "nCodProd". |
| cCodProduto | string(60) | não | Código do Produto exibido na tela de Produtos. |
| cDescrProduto | string(120) | não | Descrição do produto. Descrição do nome do produto no Omie. |

### listaLotes

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| ident | ident | não | Identificação do produto. |
| lotes | lotesArray | não | Informações dos lotes do produto. |

### listaLotesArray

Este parâmetro é um array do tipo listaLotes

Lista de listaLotes

### loteProdutoConsultarRequest

ConsultarLote Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do produto. É o ID do produto e será utilizado apenas nas APIs como chave principal para localizar um produto. Quando um produto for incluído via API, você receberá um ID para esse novo produto. Recomendamos que você guarde essa informação no aplicativo que estiver integrando. Utilize a tag "codigo_produto" do método "ListarProdutos" da API /api/v1/geral/produtos/ para obter essa informação. |
| cCodIntProd | string(60) | não | Código de integração do produto. Esse campo deve ser informado apenas se você incluiu o produto via API e informou um código de integração para o produto. Do contrário, informe sempre a tag "nCodProd". |
| nIdLocal | integer | não | Código interno de identificação do local(Estoque). |

### loteProdutoConsultarResponse

ConsultarLote Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| ident | ident | não | Identificação do produto. |
| lotes | lotesArray | não | Informações do lote. |

### loteProdutoListarRequest

ListarLotes Request

### loteProdutoListarResponse

ListarLotes Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer nTotPaginas integer nRegistros integer nTotRegistros integer listaLotes listaLotesArray | não | Informações dos lotes do produto. |

### lotes

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdLote | integer | não | Código interno de identificação do lote. É o ID do lote e será utilizado apenas nas APIs como chave principal para localizar um lote. |
| nIdLocal | integer | não | Código interno de identificação do local(Estoque). |
| cNumLote | string(60) | não | Numero do lote. |
| dDataFabricacao | text | não | Data fabricação do lote. |
| dDataValidade | text | não | Data validade do lote. |
| nQuantDisponivel | decimal | não | Quantidade disponível do lote. |
| nQuantEntrada | decimal | não | Quantidade entrada do lote. |
| nQuantSaida | decimal | não | Quantidade de saídas do lote. |
| nSaldoLote | decimal | não | Quantidade da entrada do produto menos a saída do produto. |
| nQuantReservada | decimal | não | Quantidade reservada do lote. |
| cCodAgregacao | string(20) | não | Código agregado do lote. |
| cObs | string(10) | não | Observação. |

### lotesArray

Este parâmetro é um array do tipo lotes

Lista de lotes

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
