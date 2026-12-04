# IPI - CST — `ipiCST`

> Fonte: https://app.omie.com.br/api/v1/produtos/ipicst/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Compras, Estoque e Produção › Impostos
- **Descrição:** —
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/ipicst/`
- **Versão:** v1
- **Métodos:** `ListarCstIpi`

## Métodos

### ListarCstIpi

Listar CST do IPI.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ipicst_listarcstipi_request | [ipicst_listarcstipi_request](#ipicst_listarcstipi_request) | ListarCstIpi Request |

**Retorno:** ipicst_listarcstipi_response — ListarCstIpi Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 50
}
```

## Tipos

### cadastros

Lista os CSTs do IPI encontrados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | string(2) | não | Código do CST do IPI. |
| cDescricao | string(40) | não | Descrição do CST do IPI. |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### ipicst_listarcstipi_request

ListarCstIpi Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |

### ipicst_listarcstipi_response

ListarCstIpi Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| total_de_paginas | integer | não | Número total de páginas. |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | Total de registros encontrados. |
| cadastros | cadastrosArray | não | Lista os CSTs do IPI encontrados. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
