# COFINS - CST — `cofinsCST`

> Fonte: https://app.omie.com.br/api/v1/produtos/cofinscst/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Compras, Estoque e Produção › Impostos
- **Descrição:** —
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/cofinscst/`
- **Versão:** v1
- **Métodos:** `ListarCstCofins`

## Métodos

### ListarCstCofins

Listar CST do COFINS.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cofinscst_listarcstcofins_request | [cofinscst_listarcstcofins_request](#cofinscst_listarcstcofins_request) | ListarCstCofins Request |

**Retorno:** cofinscst_listarcstcofins_response — ListarCstCofins Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 50
}
```

## Tipos

### cadastros

Lista os CST do COFINS encontrados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | string(2) | não | Código do CST do COFINS. |
| cDescricao | string(130) | não | Descrição do CST do COFINS. |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### cofinscst_listarcstcofins_request

ListarCstCofins Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |

### cofinscst_listarcstcofins_response

ListarCstCofins Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| total_de_paginas | integer | não | Número total de páginas. |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | Total de registros encontrados. |
| cadastros | cadastrosArray | não | Lista os CST do COFINS encontrados. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
