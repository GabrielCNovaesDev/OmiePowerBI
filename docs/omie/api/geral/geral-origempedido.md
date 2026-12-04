# Origem do Pedido — `OrigemPedido`

> Fonte: https://app.omie.com.br/api/v1/geral/origempedido/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › Cadastros Auxiliares
- **Descrição:** Lista as origens de pedidos disponíveis
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/origempedido/`
- **Versão:** v1
- **Métodos:** `ListarOrigem`

## Métodos

### ListarOrigem

Lista Origem de pedidos.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| origempedido_listarorigem_request | [origempedido_listarorigem_request](#origempedido_listarorigem_request) | ListarOrigem Request |

**Retorno:** origempedido_listarorigem_response — ListarOrigem Response

Exemplo de `param`:

```json
{
"codigo": ""
}
```

## Tipos

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### origem

Origens de pedido.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(3) | não | Código da origem. |
| descricao | string(80) | não | Descrição da origem. |

### origemArray

Este parâmetro é um array do tipo origem

Lista de origem

### origem_ped_listar_request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(3) | não | Código da origem. |

### origem_ped_listar_response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página que será listada. |
| total_de_paginas | integer | não | Total de páginas encontradas. |
| registros | integer | não | Número de registros retornados. |
| total_de_registros | integer | não | Total de registros encontrados. |
| origem | origemArray | não | Origens de pedido. |

### origempedido_listarorigem_request

ListarOrigem Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(3) | não | Código da origem. |

### origempedido_listarorigem_response

ListarOrigem Response
