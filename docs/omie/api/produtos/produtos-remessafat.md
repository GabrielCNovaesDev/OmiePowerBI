# Remessa de Produtos - Faturamento — `RemessaProdutoFaturamento`

> Fonte: https://app.omie.com.br/api/v1/produtos/remessafat/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › Pedidos de Venda
- **Descrição:** Operações de faturamento da Remessa
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/remessafat/`
- **Versão:** v1
- **Métodos:** `CancelarRemessa`, `ConcluirRemessa`, `ConferirRemessa`, `DuplicarRemessa`

## Métodos

### CancelarRemessa

Cancelar remessa de produto.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| remessaFatCancelarRequest | [remessaFatCancelarRequest](#remessafatcancelarrequest) | CancelarRemessa Request |

**Retorno:** remessaFatCancelarResponse — CancelarRemessa Response

Exemplo de `param`:

```json
{
"nCodRem": 0,
"cCodIntRem": ""
}
```

### ConcluirRemessa

Concluir remessa de produto.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| remessaFatConcluirRequest | [remessaFatConcluirRequest](#remessafatconcluirrequest) | ConcluirRemessa Request |

**Retorno:** remessaFatConcluirResponse — ConcluirRemessa Response

Exemplo de `param`:

```json
{
"nCodRem": 0,
"cCodIntRem": ""
}
```

### ConferirRemessa

Conferir remessa de produto.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| remessaFatConferirRequest | [remessaFatConferirRequest](#remessafatconferirrequest) | ConferirRemessa Request |

**Retorno:** remessaFatConferirResponse — ConferirRemessa Response

Exemplo de `param`:

```json
{
"nCodRem": 0,
"cCodIntRem": ""
}
```

### DuplicarRemessa

Duplicar remessa de produto.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| remessaFatDuplicarRequest | [remessaFatDuplicarRequest](#remessafatduplicarrequest) | DuplicarRemessa Request |

**Retorno:** remessaFatDuplicarResponse — DuplicarRemessa Response

Exemplo de `param`:

```json
{
"nCodRem": 0,
"cCodIntRem": ""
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

### remessaFatCancelarRequest

CancelarRemessa Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodRem | integer | não | Código da Remessa. |
| cCodIntRem | string(60) | não | Código de Integração da Remessa. |

### remessaFatCancelarResponse

CancelarRemessa Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodRem | integer | não | Código da Remessa. |
| cCodIntRem | string(60) | não | Código de Integração da Remessa. |
| cCodStatus | string(4) | não | Código do Status. |
| cDescStatus | text | não | Descrição do Status. |

### remessaFatConcluirRequest

ConcluirRemessa Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodRem | integer | não | Código da Remessa. |
| cCodIntRem | string(60) | não | Código de Integração da Remessa. |

### remessaFatConcluirResponse

ConcluirRemessa Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodRem | integer | não | Código da Remessa. |
| cCodIntRem | string(60) | não | Código de Integração da Remessa. |
| cCodStatus | string(4) | não | Código do Status. |
| cDescStatus | text | não | Descrição do Status. |

### remessaFatConferirRequest

ConferirRemessa Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodRem | integer | não | Código da Remessa. |
| cCodIntRem | string(60) | não | Código de Integração da Remessa. |

### remessaFatConferirResponse

ConferirRemessa Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodRem | integer | não | Código da Remessa. |
| cCodIntRem | string(60) | não | Código de Integração da Remessa. |
| cCodStatus | string(4) | não | Código do Status. |
| cDescStatus | text | não | Descrição do Status. |

### remessaFatDuplicarRequest

DuplicarRemessa Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodRem | integer | não | Código da Remessa. |
| cCodIntRem | string(60) | não | Código de Integração da Remessa. |

### remessaFatDuplicarResponse

DuplicarRemessa Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodRem | integer | não | Código da Remessa. |
| cCodIntRem | string(60) | não | Código de Integração da Remessa. |
| cCodStatus | string(4) | não | Código do Status. |
| cDescStatus | text | não | Descrição do Status. |
