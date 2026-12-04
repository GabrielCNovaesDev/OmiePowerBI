# Vendedores — `VendedoresCadastro`

> Fonte: https://app.omie.com.br/api/v1/geral/vendedores/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Serviços e NFS-e › Cadastros Auxiliares
- **Descrição:** Cria/edita/consulta o cadastro de vendedores
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/vendedores/`
- **Versão:** v1
- **Métodos:** `AlterarVendedor`, `ConsultarVendedor`, `ExcluirVendedor`, `IncluirVendedor`, `ListarVendedores`, `UpsertVendedor`

## Métodos

### AlterarVendedor

Altera os dados de um vendedor

| Parâmetro | Tipo | Descrição |
|---|---|---|
| vendAlterarRequest | [vendAlterarRequest](#vendalterarrequest) | AlterarVendedor Request |

**Retorno:** vendAlterarResponse — AlterarVendedor Response

Exemplo de `param`:

```json
{
"codigo": 0,
"codInt": "123",
"nome": "",
"inativo": "N",
"email": "teste@minhaempresa.com.br",
"fatura_pedido": "S",
"visualiza_pedido": "N",
"comissao": 10.00
}
```

### ConsultarVendedor

Consulta os dados de um vendedor

| Parâmetro | Tipo | Descrição |
|---|---|---|
| vendConsultarRequest | [vendConsultarRequest](#vendconsultarrequest) | ConsultarVendedor Request |

**Retorno:** vendConsultarResponse — ConsultarVendedor Response

Exemplo de `param`:

```json
{
"codigo": 0,
"codInt": "123"
}
```

### ExcluirVendedor

Exclui um vendedor

| Parâmetro | Tipo | Descrição |
|---|---|---|
| vendExcluirRequest | [vendExcluirRequest](#vendexcluirrequest) | ExcluirVendedor Request |

**Retorno:** vendExcluirResponse — ExcluirVendedor Response

Exemplo de `param`:

```json
{
"codigo": 0,
"codInt": "123"
}
```

### IncluirVendedor

Inclui um vendedor

| Parâmetro | Tipo | Descrição |
|---|---|---|
| vendincluirRequest | [vendincluirRequest](#vendincluirrequest) | IncluirVendedor Request |

**Retorno:** vendIncluirResponse — IncluirVendedor Response

Exemplo de `param`:

```json
{
"codInt": "123",
"nome": "",
"inativo": "N",
"email": "teste@minhaempresa.com.br",
"fatura_pedido": "S",
"visualiza_pedido": "N",
"comissao": 10.00
}
```

### ListarVendedores

Listagem de Vendedores

| Parâmetro | Tipo | Descrição |
|---|---|---|
| vendListarRequest | [vendListarRequest](#vendlistarrequest) | ListarVendedores Request |

**Retorno:** vendListarResponse — ListarVendedores Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 100,
"apenas_importado_api": "N"
}
```

### UpsertVendedor

Inclui / Altera um vendedor

| Parâmetro | Tipo | Descrição |
|---|---|---|
| vendUpsertRequest | [vendUpsertRequest](#vendupsertrequest) | UpsertVendedor Request |

**Retorno:** vendUpsertResponse — UpsertVendedor Response

Exemplo de `param`:

```json
{
"codigo": 0,
"codInt": "123",
"nome": "",
"inativo": "N",
"email": "teste@minhaempresa.com.br",
"fatura_pedido": "S",
"visualiza_pedido": "N",
"comissao": 10.00
}
```

## Tipos

### cadastro

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | integer | não | Código do Vendedor |
| codInt | string(30) | não | Código de Integração do Vendedor |
| nome | string(70) | não | Nome do Vendedor |
| inativo | string(1) | não | Indica se o vendedor está inativo [S/N] |
| email | string(100) | não | E-mail do vendedor. |
| fatura_pedido | string(1) | não | O vendedor pode faturar um pedido? Informe "S" ou "N". |
| visualiza_pedido | string(1) | não | Visualiza apenas os pedidos em que é o vendedor. Informar "S" ou "N". |
| comissao | decimal | não | Percentual de Comissão. |

### cadastroArray

Este parâmetro é um array do tipo cadastro

Lista de cadastro

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### vendAlterarRequest

AlterarVendedor Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | integer | não | Código do Vendedor |
| codInt | string(30) | não | Código de Integração do Vendedor |
| nome | string(70) | não | Nome do Vendedor |
| inativo | string(1) | não | Indica se o vendedor está inativo [S/N] |
| email | string(100) | não | E-mail do vendedor. |
| fatura_pedido | string(1) | não | O vendedor pode faturar um pedido? Informe "S" ou "N". |
| visualiza_pedido | string(1) | não | Visualiza apenas os pedidos em que é o vendedor. Informar "S" ou "N". |
| comissao | decimal | não | Percentual de Comissão. |

### vendAlterarResponse

AlterarVendedor Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | integer | não | Código do Vendedor |
| codInt | string(30) | não | Código de Integração do Vendedor |
| status | string(4) | não | Status do processamento |
| descricao | text | não | Descrição do status |

### vendConsultarRequest

ConsultarVendedor Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | integer | não | Código do Vendedor |
| codInt | string(30) | não | Código de Integração do Vendedor |

### vendConsultarResponse

ConsultarVendedor Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | integer | não | Código do Vendedor |
| codInt | string(30) | não | Código de Integração do Vendedor |
| nome | string(70) | não | Nome do Vendedor |
| inativo | string(1) | não | Indica se o vendedor está inativo [S/N] |
| email | string(100) | não | E-mail do vendedor. |
| fatura_pedido | string(1) | não | O vendedor pode faturar um pedido? Informe "S" ou "N". |
| visualiza_pedido | string(1) | não | Visualiza apenas os pedidos em que é o vendedor. Informar "S" ou "N". |
| comissao | decimal | não | Percentual de Comissão. |

### vendExcluirRequest

ExcluirVendedor Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | integer | não | Código do Vendedor |
| codInt | string(30) | não | Código de Integração do Vendedor |

### vendExcluirResponse

ExcluirVendedor Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | integer | não | Código do Vendedor |
| codInt | string(30) | não | Código de Integração do Vendedor |
| status | string(4) | não | Status do processamento |
| descricao | text | não | Descrição do status |

### vendIncluirResponse

IncluirVendedor Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | integer | não | Código do Vendedor |
| codInt | string(30) | não | Código de Integração do Vendedor |
| status | string(4) | não | Status do processamento |
| descricao | text | não | Descrição do status |

### vendListarRequest

ListarVendedores Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer registros_por_pagina integer apenas_importado_api string ordenar_por string 100 ordem_descrescente string 1 filtrar_por_data_de string 10 filtrar_por_data_ate string 10 filtrar_apenas_inclusao string 1 filtrar_apenas_alteracao string 1 filtrar_por_email string 100(1) | não | Filtrar os vendedores por e-mail |
| filtrar_por_nome | string(100) | não | Filtrar os vendedores por nome |

### vendListarResponse

ListarVendedores Response

### vendUpsertRequest

UpsertVendedor Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | integer | não | Código do Vendedor |
| codInt | string(30) | não | Código de Integração do Vendedor |
| nome | string(70) | não | Nome do Vendedor |
| inativo | string(1) | não | Indica se o vendedor está inativo [S/N] |
| email | string(100) | não | E-mail do vendedor. |
| fatura_pedido | string(1) | não | O vendedor pode faturar um pedido? Informe "S" ou "N". |
| visualiza_pedido | string(1) | não | Visualiza apenas os pedidos em que é o vendedor. Informar "S" ou "N". |
| comissao | decimal | não | Percentual de Comissão. |

### vendUpsertResponse

UpsertVendedor Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | integer | não | Código do Vendedor |
| codInt | string(30) | não | Código de Integração do Vendedor |
| status | string(4) | não | Status do processamento |
| descricao | text | não | Descrição do status |

### vendincluirRequest

IncluirVendedor Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codInt | string(30) | não | Código de Integração do Vendedor |
| nome | string(70) | não | Nome do Vendedor |
| inativo | string(1) | não | Indica se o vendedor está inativo [S/N] |
| email | string(100) | não | E-mail do vendedor. |
| fatura_pedido | string(1) | não | O vendedor pode faturar um pedido? Informe "S" ou "N". |
| visualiza_pedido | string(1) | não | Visualiza apenas os pedidos em que é o vendedor. Informar "S" ou "N". |
| comissao | decimal | não | Percentual de Comissão. |
