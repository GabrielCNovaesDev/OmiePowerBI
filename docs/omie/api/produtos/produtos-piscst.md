# PIS - CST — `pisCST`

> Fonte: https://app.omie.com.br/api/v1/produtos/piscst/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Compras, Estoque e Produção › Impostos
- **Descrição:** —
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/piscst/`
- **Versão:** v1
- **Métodos:** `ListarCstPis`

## Métodos

### ListarCstPis

Listar o CST do PIS.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| piscst_listarcstpis_request | [piscst_listarcstpis_request](#piscst_listarcstpis_request) | ListarCstPis Request |

**Retorno:** piscst_listarcstpis_response — ListarCstPis Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 50
}
```

## Tipos

### cadastros

Lista os CSTs do PIS encontrados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | string(2) | não | Código do CST do PIS. |
| cDescricao | string(130) | não | Descrição do CST do PIS. |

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

### piscst_listarcstpis_request

ListarCstPis Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |

### piscst_listarcstpis_response

ListarCstPis Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| total_de_paginas | integer | não | Número total de páginas. |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | Total de registros encontrados. |
| cadastros | cadastrosArray | não | Lista os CSTs do PIS encontrados. |
