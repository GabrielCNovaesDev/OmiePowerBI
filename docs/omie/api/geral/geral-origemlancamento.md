# Origem do títulos — `OrigemLancamento`

> Fonte: https://app.omie.com.br/api/v1/geral/origemlancamento/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Finanças › Cadastros Auxiliares
- **Descrição:** Lista as origens dos títulos
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/origemlancamento/`
- **Versão:** v1
- **Métodos:** `ListarOrigem`

## Métodos

### ListarOrigem

| Parâmetro | Tipo | Descrição |
|---|---|---|
| origemlancamento_listarorigem_request | [origemlancamento_listarorigem_request](#origemlancamento_listarorigem_request) | ListarOrigem Request |

**Retorno:** origemlancamento_listarorigem_response — ListarOrigem Response

Exemplo de `param`:

```json
{
"codigo": ""
}
```

## Tipos

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### origem

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(4) | não | Código da origem. |
| descricao | string(50) | não | Descrição da origem. |

### origemArray

Este parâmetro é um array do tipo origem

Lista de origem

### origem_lanc_listar_request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(4) | não | Código da origem. |

### origem_lanc_listar_response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página que será listada. |
| total_de_paginas | integer | não | Total de páginas encontradas. |
| registros | integer | não | Número de registros retornados. |
| total_de_registros | integer | não | Total de registros encontrados. |
| origem | origemArray | não | Origens de lançamentos. |

### origemlancamento_listarorigem_request

ListarOrigem Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(4) | não | Código da origem. |

### origemlancamento_listarorigem_response

ListarOrigem Response
