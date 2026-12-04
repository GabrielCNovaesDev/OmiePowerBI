# ICMS - Origem da Mercadoria — `icmsOrigem`

> Fonte: https://app.omie.com.br/api/v1/produtos/icmsorigem/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Compras, Estoque e Produção › Impostos
- **Descrição:** —
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/icmsorigem/`
- **Versão:** v1
- **Métodos:** `ListarOrigMerc`

## Métodos

### ListarOrigMerc

Listar a origem da mercadoria do ICMS.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| icmsorigem_listarorigmerc_request | [icmsorigem_listarorigmerc_request](#icmsorigem_listarorigmerc_request) | ListarOrigMerc Request |

**Retorno:** icmsorigem_listarorigmerc_response — ListarOrigMerc Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 50
}
```

## Tipos

### cadastros

Lista as Origem da Mercadoria do ICMS.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | string(1) | não | Código da Origem da Mercadoria do ICMS. |
| cDescricao | string(150) | não | Descrição da Origem da Mercadoria do ICMS. |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### icmsorigem_listarorigmerc_request

ListarOrigMerc Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |

### icmsorigem_listarorigmerc_response

ListarOrigMerc Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| total_de_paginas | integer | não | Número total de páginas. |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | Total de registros encontrados. |
| cadastros | cadastrosArray | não | Lista as Origem da Mercadoria do ICMS. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
