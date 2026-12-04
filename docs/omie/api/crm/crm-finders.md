# Finders — `finders`

> Fonte: https://app.omie.com.br/api/v1/crm/finders/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** CRM › Cadastros Auxiliares
- **Descrição:** Lista dos finders cadastrados
- **Endpoint:** `POST https://app.omie.com.br/api/v1/crm/finders/`
- **Versão:** v1
- **Métodos:** `ListarFinders`

## Métodos

### ListarFinders

Finders da oportunidade.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| finders_listarfinders_request | [finders_listarfinders_request](#finders_listarfinders_request) | ListarFinders Request |

**Retorno:** finders_listarfinders_response — ListarFinders Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 20
}
```

## Tipos

### cadastros

Lista os cadastros encontrados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do finder da oportunidade. |
| cNome | string(100) | não | Nome do finder da oportunidade. |
| cEmail | string(200) | não | Email do finder da oportunidade. |
| cObservacao | text | não | Observação do finder da oportunidade. |
| cInativo | string(1) | não | Indica se finder da oportunidade está inativo. |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### finders_listarfinders_request

ListarFinders Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |

### finders_listarfinders_response

ListarFinders Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| total_de_paginas | integer | não | Número total de páginas. |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | Total de registros encontrados. |
| cadastros | cadastrosArray | não | Lista os cadastros encontrados. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
