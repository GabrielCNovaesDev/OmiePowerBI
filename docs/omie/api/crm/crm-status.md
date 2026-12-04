# Status — `status`

> Fonte: https://app.omie.com.br/api/v1/crm/status/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** CRM › Cadastros Auxiliares
- **Descrição:** Lista status possíveis de uma oportunidade
- **Endpoint:** `POST https://app.omie.com.br/api/v1/crm/status/`
- **Versão:** v1
- **Métodos:** `ListarStatus`

## Métodos

### ListarStatus

Status da oportunidade.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| status_listarstatus_request | [status_listarstatus_request](#status_listarstatus_request) | ListarStatus Request |

**Retorno:** status_listarstatus_response — ListarStatus Response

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
| nCodigo | integer | não | Código do status da oportunidade. |
| cDescricao | string(30) | não | Descrição do status da oportunidade. |
| cObservacao | text | não | Observação do status da oportunidade. |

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

### status_listarstatus_request

ListarStatus Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |

### status_listarstatus_response

ListarStatus Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| total_de_paginas | integer | não | Número total de páginas. |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | Total de registros encontrados. |
| cadastros | cadastrosArray | não | Lista os cadastros encontrados. |
