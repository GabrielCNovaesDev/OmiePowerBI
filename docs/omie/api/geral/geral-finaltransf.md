# Finalidade de Transferência — `FinalTransfCadastro`

> Fonte: https://app.omie.com.br/api/v1/geral/finaltransf/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Finanças › Cadastros Auxiliares
- **Descrição:** Lista as Finalidades de Transferência do CNAB
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/finaltransf/`
- **Versão:** v1
- **Métodos:** `ConsultarFinalTransf`, `ListarFinalTransf`

## Métodos

### ConsultarFinalTransf

| Parâmetro | Tipo | Descrição |
|---|---|---|
| final_transf_list_request_consulta | [final_transf_list_request_consulta](#final_transf_list_request_consulta) | ConsultarFinalTransf Request |

**Retorno:** final_transf_cadastro — ConsultarFinalTransf Response

Exemplo de `param`:

```json
{
"banco": "104"
,
"codigo": "01"
}
```

### ListarFinalTransf

| Parâmetro | Tipo | Descrição |
|---|---|---|
| final_transf_list_request | [final_transf_list_request](#final_transf_list_request) | ListarFinalTransf Request |

**Retorno:** final_transf_list_response — ListarFinalTransf Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 50
}
```

## Tipos

### cadastros

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| banco | string(3) | não | Código do Banco / Instituição Financeira |
| codigo | string(10) | não | Código da Finalidade de Transferência |
| descricao | string(100) | não | Descrição da Finalidade de Transferência |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### final_transf_cadastro

ConsultarFinalTransf Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| banco | string(3) | não | Código do Banco / Instituição Financeira |
| codigo | string(10) | não | Código da Finalidade de Transferência |
| descricao | string(100) | não | Descrição da Finalidade de Transferência |

### final_transf_list_request

ListarFinalTransf Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. |
| filtrar_por_banco | string(3) | não | Código do Banco / Instituição Financeira |

### final_transf_list_request_consulta

ConsultarFinalTransf Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| banco | string(3) | não | Código do Banco / Instituição Financeira |
| codigo | string(10) | não | Código da Finalidade de Transferência |

### final_transf_list_response

ListarFinalTransf Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| total_de_paginas | integer | não | Número total de páginas |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | total de registros encontrados |
| cadastros | cadastrosArray | não | Cadastro de finalidades de transferências |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
