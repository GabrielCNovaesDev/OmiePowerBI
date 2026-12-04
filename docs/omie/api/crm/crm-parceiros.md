# Parceiros — `parceiros`

> Fonte: https://app.omie.com.br/api/v1/crm/parceiros/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** CRM › Cadastros Auxiliares
- **Descrição:** Lista dos parceiros e equipes
- **Endpoint:** `POST https://app.omie.com.br/api/v1/crm/parceiros/`
- **Versão:** v1
- **Métodos:** `ListarParceiros`

## Métodos

### ListarParceiros

Parceiros e equipes da oportunidade.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| parceiros_listarparceiros_request | [parceiros_listarparceiros_request](#parceiros_listarparceiros_request) | ListarParceiros Request |

**Retorno:** parceiros_listarparceiros_response — ListarParceiros Response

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
| nCodigo | integer | não | Código do parceiro / equipe. |
| cDescricao | string(30) | não | Descrição do parceiro / equipe. |
| cEmail | string(200) | não | Email do parceiro / equipe. |
| cObservacao | text | não | Observação. |
| cInativo | string(1) | não | Indica se o parceiro / equipe está inativo. |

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

### parceiros_listarparceiros_request

ListarParceiros Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |

### parceiros_listarparceiros_response

ListarParceiros Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| total_de_paginas | integer | não | Número total de páginas. |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | Total de registros encontrados. |
| cadastros | cadastrosArray | não | Lista os cadastros encontrados. |
