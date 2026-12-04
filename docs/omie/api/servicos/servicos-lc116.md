# LC 116 — `LC116`

> Fonte: https://app.omie.com.br/api/v1/servicos/lc116/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Serviços e NFS-e › Cadastros Auxiliares
- **Descrição:** Lista os códigos da Lei Complementar 116
- **Endpoint:** `POST https://app.omie.com.br/api/v1/servicos/lc116/`
- **Versão:** v1
- **Métodos:** `ListarLC116`

## Métodos

### ListarLC116

| Parâmetro | Tipo | Descrição |
|---|---|---|
| lc116_listarlc116_request | [lc116_listarlc116_request](#lc116_listarlc116_request) | ListarLC116 Request |

**Retorno:** lc116_listarlc116_response — ListarLC116 Response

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
| cCodigo | string(10) | não | Código do Serviço. |
| cDescricao | string(40) | não | Descrição do Serviço. |
| cDescrCompleta | text | não | Descrição Completa do Serviço. |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### lc116_listarlc116_request

ListarLC116 Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |
| cCodigo | string(10) | não | Código do Serviço. |
| apenas_importado_api | string(1) | não | DEPRECATED |

### lc116_listarlc116_response

ListarLC116 Response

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
