# Concorrentes — `concorrentes`

> Fonte: https://app.omie.com.br/api/v1/crm/concorrentes/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** CRM › Cadastros Auxiliares
- **Descrição:** Lista dos concorrentes cadastrados
- **Endpoint:** `POST https://app.omie.com.br/api/v1/crm/concorrentes/`
- **Versão:** v1
- **Métodos:** `AlterarConcorrente`, `ExcluirConcorrente`, `IncluirConcorrente`, `ListarConcorrentes`

## Métodos

### AlterarConcorrente

Altera um concorrente do CRM.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| concorrentes_alterarconcorrente_request | [concorrentes_alterarconcorrente_request](#concorrentes_alterarconcorrente_request) | AlterarConcorrente Request |

**Retorno:** concorrentes_alterarconcorrente_response — AlterarConcorrente Response

Exemplo de `param`:

```json
{
"nCodigo": 1234567,
"cDescricao": "Concorrente Exemplo Ltda"
}
```

### ExcluirConcorrente

Exclui um concorrente do CRM.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| concorrentes_excluirconcorrente_request | [concorrentes_excluirconcorrente_request](#concorrentes_excluirconcorrente_request) | ExcluirConcorrente Request |

**Retorno:** concorrentes_excluirconcorrente_response — ExcluirConcorrente Response

Exemplo de `param`:

```json
{
"nCodigo": 1234567,
"cConfirmo": "S"
}
```

### IncluirConcorrente

Inclui um concorrente no CRM.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| concorrentes_incluirconcorrente_request | [concorrentes_incluirconcorrente_request](#concorrentes_incluirconcorrente_request) | IncluirConcorrente Request |

**Retorno:** concorrentes_incluirconcorrente_response — IncluirConcorrente Response

Exemplo de `param`:

```json
{
"cDescricao": "Concorrente Exemplo Ltda"
}
```

### ListarConcorrentes

Concorrentes da oportunidade.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| concorrentes_listarconcorrentes_request | [concorrentes_listarconcorrentes_request](#concorrentes_listarconcorrentes_request) | ListarConcorrentes Request |

**Retorno:** concorrentes_listarconcorrentes_response — ListarConcorrentes Response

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
| nCodigo | integer | não | Código do concorrente de oportunidade. |
| cDescricao | string(40) | não | Descrição do concorrente de oportunidade. |
| cObservacao | text | não | Observação do concorrente de oportunidade. |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### concorrentes_alterarconcorrente_request

AlterarConcorrente Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do concorrente de oportunidade. |
| cDescricao | string(40) | não | Descrição do concorrente de oportunidade. |
| cObservacao | string(2000) | não | Observação livre, até 2000 caracteres. |

### concorrentes_alterarconcorrente_response

AlterarConcorrente Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do concorrente de oportunidade. |
| cDescricao | string(40) | não | Descrição do concorrente de oportunidade. |
| cCodStatus | string(5) | não | 0 quando deu certo. |
| cDescStatus | string(200) | não | Resumo do que foi feito. |

### concorrentes_excluirconcorrente_request

ExcluirConcorrente Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do concorrente de oportunidade. |
| cConfirmo | string(1) | sim | S para confirmar a exclusão. Só envie depois de o usuário confirmar. |

### concorrentes_excluirconcorrente_response

ExcluirConcorrente Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do concorrente de oportunidade. |
| cCodStatus | string(5) | não | 0 quando deu certo. |
| cDescStatus | string(200) | não | Resumo do que foi feito. |

### concorrentes_incluirconcorrente_request

IncluirConcorrente Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cDescricao | string(40) | não | Descrição do concorrente de oportunidade. |
| cObservacao | string(2000) | não | Observação livre, até 2000 caracteres. |

### concorrentes_incluirconcorrente_response

IncluirConcorrente Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do concorrente de oportunidade. |
| cDescricao | string(40) | não | Descrição do concorrente de oportunidade. |
| cCodStatus | string(5) | não | 0 quando deu certo. |
| cDescStatus | string(200) | não | Resumo do que foi feito. |

### concorrentes_listarconcorrentes_request

ListarConcorrentes Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |

### concorrentes_listarconcorrentes_response

ListarConcorrentes Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| total_de_paginas | integer | não | Número total de páginas. |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | Total de registros encontrados. |
| cadastros | cadastrosArray | não | Lista os cadastros encontrados. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
