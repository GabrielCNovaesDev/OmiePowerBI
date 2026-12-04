# Tipos de Tributação — `TipoTributacao`

> Fonte: https://app.omie.com.br/api/v1/servicos/tipotrib/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Serviços e NFS-e › Cadastros Auxiliares
- **Descrição:** Lista os tipos de tributação
- **Endpoint:** `POST https://app.omie.com.br/api/v1/servicos/tipotrib/`
- **Versão:** v1
- **Métodos:** `ListarTiposTrib`

## Métodos

### ListarTiposTrib

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tipotributacao_listartipostrib_request | [tipotributacao_listartipostrib_request](#tipotributacao_listartipostrib_request) | ListarTiposTrib Request |

**Retorno:** tipotributacao_listartipostrib_response — ListarTiposTrib Response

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
| cIdTrib | string(2) | não | Id do Tipo de Tributação no Município. (Gerado internamente, não é visualizado na tela) |
| cTipo | string(60) | não | Código do Tipo de Tributação no Município. |
| cDescricao | string(10) | não | Descrição do Tipo de Tributação no Município. |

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

### tipotributacao_listartipostrib_request

ListarTiposTrib Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |
| apenas_importado_api | string(1) | não | DEPRECATED |

### tipotributacao_listartipostrib_response

ListarTiposTrib Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| total_de_paginas | integer | não | Número total de páginas |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | total de registros encontrados |
| cadastros | cadastrosArray | não | Lista os cadastros encontrados. |
