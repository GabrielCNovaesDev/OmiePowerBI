# CEST — `CEST`

> Fonte: https://app.omie.com.br/api/v1/produtos/cest/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Compras, Estoque e Produção › Impostos
- **Descrição:** —
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/cest/`
- **Versão:** v1
- **Métodos:** `ListarCEST`

## Métodos

### ListarCEST

Listar CEST.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cest_listarcest_request | [cest_listarcest_request](#cest_listarcest_request) | ListarCEST Request |

**Retorno:** cest_listarcest_response — ListarCEST Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 20
}
```

## Tipos

### cadastros

Lista os CESTs encontrados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodigo | string(9) | não | Código do CEST. |
| cDescricao | string(150) | não | Descrição do CEST. |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### cest_listarcest_request

ListarCEST Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |
| cCodigo | string(9) | não | Código do CEST. |
| cDescricao | string(150) | não | Descrição do CEST. |

### cest_listarcest_response

ListarCEST Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| total_de_paginas | integer | não | Número total de páginas. |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | Total de registros encontrados. |
| cadastros | cadastrosArray | não | Lista os CESTs encontrados. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
