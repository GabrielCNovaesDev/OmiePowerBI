# NBS — `NBS`

> Fonte: https://app.omie.com.br/api/v1/servicos/nbs/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Serviços e NFS-e › Cadastros Auxiliares
- **Descrição:** Lista os códigos de Nomenclatura Brasileira Serviços (NBS)
- **Endpoint:** `POST https://app.omie.com.br/api/v1/servicos/nbs/`
- **Versão:** v1
- **Métodos:** `ListarNBS`

## Métodos

### ListarNBS

| Parâmetro | Tipo | Descrição |
|---|---|---|
| nbs_listarnbs_request | [nbs_listarnbs_request](#nbs_listarnbs_request) | ListarNBS Request |

**Retorno:** nbs_listarnbs_response — ListarNBS Response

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
| nIdNBS | string(9) | não | Id do NBS. (Gerado internamente, não é visualizado na tela) |
| cCodigo | string(12) | não | Código NBS (Nomenclatura Brasileira de Serviços). |
| cDescricao | string(200) | não | Descrição do NBS (Nomenclatura Brasileira de Serviços). |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### nbs_listarnbs_request

ListarNBS Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |
| apenas_importado_api | string(1) | não | DEPRECATED |

### nbs_listarnbs_response

ListarNBS Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| total_de_paginas | integer | não | Número total de páginas |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | total de registros encontrados |
| cadastros | cadastrosArray | não | Lista os cadastros encontrados. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
