# Pedidos de Venda - Faturamento — `PedidoVendaFaturamento`

> Fonte: https://app.omie.com.br/api/v1/produtos/pedidovendafat/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › Pedidos de Venda
- **Descrição:** Operações de faturamento de pedido
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/pedidovendafat/`
- **Versão:** v1
- **Métodos:** `AssociarCodIntPedidoVenda`, `CancelarPedidoVenda`, `DuplicarPedidoVenda`, `FaturarPedidoVenda`, `ObterPedidosVenda`, `ValidarPedidoVenda`

## Métodos

### AssociarCodIntPedidoVenda

| Parâmetro | Tipo | Descrição |
|---|---|---|
| pvpAssociarCodIntRequest | [pvpAssociarCodIntRequest](#pvpassociarcodintrequest) | AssociarCodIntPedidoVenda Request |

**Retorno:** pvpAssociarCodIntResponse — AssociarCodIntPedidoVenda Response

Exemplo de `param`:

```json
{
"cCodIntPed": "",
"nCodPed": 0
}
```

### CancelarPedidoVenda

Cancela um pedido de venda de produto.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| pvpCancelarRequest | [pvpCancelarRequest](#pvpcancelarrequest) | CancelarPedidoVenda Request |

**Retorno:** pvpCancelarResponse — CancelarPedidoVenda Response

Exemplo de `param`:

```json
{
"cCodIntPed": "",
"nCodPed": 0
}
```

### DuplicarPedidoVenda

Duplica um pedido de venda de produto.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| pvpDuplicarRequest | [pvpDuplicarRequest](#pvpduplicarrequest) | DuplicarPedidoVenda Request |

**Retorno:** pvpDuplicarResponse — DuplicarPedidoVenda Response

Exemplo de `param`:

```json
{
"cCodIntPed": "",
"nCodPed": 0
}
```

### FaturarPedidoVenda

Fatura um pedido de venda de produto.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| pvpFaturarRequest | [pvpFaturarRequest](#pvpfaturarrequest) | FaturarPedidoVenda Request |

**Retorno:** pvpFaturarResponse — FaturarPedidoVenda Response

Exemplo de `param`:

```json
{
"cCodIntPed": "",
"nCodPed": 0
}
```

### ObterPedidosVenda

Retorna a lista de pedidos de venda a serem faturados.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| pvpObterRequest | [pvpObterRequest](#pvpobterrequest) | ObterPedidosVenda Request |

**Retorno:** pvpObterResponse — ObterPedidosVenda Response

Exemplo de `param`:

```json
{
"cEtapa":"50"
}
```

### ValidarPedidoVenda

Valida um pedido de venda de produto para faturamento.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| pvpValidarRequest | [pvpValidarRequest](#pvpvalidarrequest) | ValidarPedidoVenda Request |

**Retorno:** pvpValidarResponse — ValidarPedidoVenda Response

Exemplo de `param`:

```json
{
"cCodIntPed": "",
"nCodPed": 0
}
```

## Tipos

### listaPedidosVenda

Lista de Pedidos encontrados na etapa solicitada.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdPed | integer | não | Código do Pedido de Venda. |
| cNumPedido | string(15) | não | Número do Pedido de Venda. |

### listaPedidosVendaArray

Este parâmetro é um array do tipo listaPedidosVenda

Lista de listaPedidosVenda

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### pvpAssociarCodIntRequest

AssociarCodIntPedidoVenda Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntPed | string(60) | não | Código de Integração do Pedido de Venda de Produto. |
| nCodPed | integer | não | Código do Pedido de Venda de Produto. |

### pvpAssociarCodIntResponse

AssociarCodIntPedidoVenda Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntPed | string(60) | não | Código de Integração do Pedido de Venda de Produto. |
| nCodPed | integer | não | Código do Pedido de Venda de Produto. |
| cCodStatus | string(4) | não | Código do Status. |
| cDescStatus | text | não | Descrição do Status. |

### pvpCancelarRequest

CancelarPedidoVenda Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntPed | string(60) | não | Código de Integração do Pedido de Venda de Produto. |
| nCodPed | integer | não | Código do Pedido de Venda de Produto. |

### pvpCancelarResponse

CancelarPedidoVenda Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntPed | string(60) | não | Código de Integração do Pedido de Venda de Produto. |
| nCodPed | integer | não | Código do Pedido de Venda de Produto. |
| cCodStatus | string(4) | não | Código do Status. |
| cDescStatus | text | não | Descrição do Status. |

### pvpDuplicarRequest

DuplicarPedidoVenda Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntPed | string(60) | não | Código de Integração do Pedido de Venda de Produto. |
| nCodPed | integer | não | Código do Pedido de Venda de Produto. |

### pvpDuplicarResponse

DuplicarPedidoVenda Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntPed | string(60) | não | Código de Integração do Pedido de Venda de Produto. |
| nCodPed | integer | não | Código do Pedido de Venda de Produto. |
| cCodStatus | string(4) | não | Código do Status. |
| cDescStatus | text | não | Descrição do Status. |

### pvpFaturarRequest

FaturarPedidoVenda Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntPed | string(60) | não | Código de Integração do Pedido de Venda de Produto. |
| nCodPed | integer | não | Código do Pedido de Venda de Produto. |

### pvpFaturarResponse

FaturarPedidoVenda Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntPed | string(60) | não | Código de Integração do Pedido de Venda de Produto. |
| nCodPed | integer | não | Código do Pedido de Venda de Produto. |
| cCodStatus | string(4) | não | Código do Status. |
| cDescStatus | text | não | Descrição do Status. |

### pvpObterRequest

ObterPedidosVenda Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cEtapa | string(2) | sim | Código de Etapa do Pedido de Venda de Produto. Valores possíveis: 00 - Lista todos as Propostas. 10 - Lista todos os Pedidos não faturados 20 - Lista os pedidos em separação de estoque. 50 - Lista todos os pedidos a faturar. 60 - Lista todos os pedidos faturados. 70 - Lista todos os pedidos em processo de entrega. |

### pvpObterResponse

ObterPedidosVenda Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cEtapa | string(2) | sim | Código de Etapa do Pedido de Venda de Produto. Valores possíveis: 00 - Lista todos as Propostas. 10 - Lista todos os Pedidos não faturados 20 - Lista os pedidos em separação de estoque. 50 - Lista todos os pedidos a faturar. 60 - Lista todos os pedidos faturados. 70 - Lista todos os pedidos em processo de entrega. |
| listaPedidosVenda | listaPedidosVendaArray | não | Lista de Pedidos encontrados na etapa solicitada. |

### pvpValidarRequest

ValidarPedidoVenda Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntPed | string(60) | não | Código de Integração do Pedido de Venda de Produto. |
| nCodPed | integer | não | Código do Pedido de Venda de Produto. |

### pvpValidarResponse

ValidarPedidoVenda Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntPed | string(60) | não | Código de Integração do Pedido de Venda de Produto. |
| nCodPed | integer | não | Código do Pedido de Venda de Produto. |
| cCodStatus | string(4) | não | Código do Status. |
| cDescStatus | text | não | Descrição do Status. |
