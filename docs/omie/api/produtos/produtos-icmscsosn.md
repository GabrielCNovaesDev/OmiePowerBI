# ICMS - CSOSN — `icmsCSOSN`

> Fonte: https://app.omie.com.br/api/v1/produtos/icmscsosn/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Compras, Estoque e Produção › Impostos
- **Descrição:** —
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/icmscsosn/`
- **Versão:** v1
- **Métodos:** `ListarCSOSN`

## Métodos

### ListarCSOSN

Listar os CSOSN do ICMS.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| icmscsosn_listarcsosn_request | [icmscsosn_listarcsosn_request](#icmscsosn_listarcsosn_request) | ListarCSOSN Request |

**Retorno:** icmscsosn_listarcsosn_response — ListarCSOSN Response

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
| nCodigo | string(3) | não | Código do CSOSN do ICMS. |
| cDescricao | string(120) | não | Descrição do CSOSN do ICMS. |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### icmscsosn_listarcsosn_request

ListarCSOSN Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |

### icmscsosn_listarcsosn_response

ListarCSOSN Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| total_de_paginas | integer | não | Número total de páginas. |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | Total de registros encontrados. |
| cadastros | cadastrosArray | não | Lista os CSOSN do ICMS encontrados. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
