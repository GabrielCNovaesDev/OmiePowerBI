# Tipo de Cálculo — `TipoCalculo`

> Fonte: https://app.omie.com.br/api/v1/produtos/tpcalc/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Compras, Estoque e Produção › Impostos
- **Descrição:** —
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/tpcalc/`
- **Versão:** v1
- **Métodos:** `ListarTpCalc`

## Métodos

### ListarTpCalc

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tipocalculo_listartpcalc_request | [tipocalculo_listartpcalc_request](#tipocalculo_listartpcalc_request) | ListarTpCalc Request |

**Retorno:** tipocalculo_listartpcalc_response — ListarTpCalc Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 50
}
```

## Tipos

### cadastros

Lista os CSOSN do ICMS encontrados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | string(1) | não | Código do Tipo de Cálculo. |
| cDescricao | string(40) | não | Descrição do Tipo de Cálculo. |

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

### tipocalculo_listartpcalc_request

ListarTpCalc Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |

### tipocalculo_listartpcalc_response

ListarTpCalc Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| total_de_paginas | integer | não | Número total de páginas. |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | Total de registros encontrados. |
| cadastros | cadastrosArray | não | Lista os CSOSN do ICMS encontrados. |
