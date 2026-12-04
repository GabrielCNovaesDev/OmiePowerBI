# CFOP — `CFOP`

> Fonte: https://app.omie.com.br/api/v1/produtos/cfop/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Compras, Estoque e Produção › Impostos
- **Descrição:** —
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/cfop/`
- **Versão:** v1
- **Métodos:** `ListarCFOP`

## Métodos

### ListarCFOP

Listar as CFOPs

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cfop_listarcfop_request | [cfop_listarcfop_request](#cfop_listarcfop_request) | ListarCFOP Request |

**Retorno:** cfop_listarcfop_response — ListarCFOP Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 50
}
```

## Tipos

### cadastros

Lista os CFOPs encontrados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | string(10) | não | Código do CFOP. |
| cDescricao | string(60) | não | Descrição do CFOP. |
| cObservacao | string(200) | não | Observação do CFOP. |
| cTipo | string(1) | não | Tipo do CFOP. E-Entrada / S-Saída |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### cfop_listarcfop_request

ListarCFOP Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |
| filtrar_por_codigo | integer | não | Filtrar CFOP por código |
| filtrar_por_descricao | string(100) | não | Filtrar CFOP por descrição |

### cfop_listarcfop_response

ListarCFOP Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| total_de_paginas | integer | não | Número total de páginas |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | total de registros encontrados |
| cadastros | cadastrosArray | não | Lista os CFOPs encontrados. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
