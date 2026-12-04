# Tipos — `tipos`

> Fonte: https://app.omie.com.br/api/v1/crm/tipos/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** CRM › Cadastros Auxiliares
- **Descrição:** Lista os tipos disponíveis de uma oportunidade
- **Endpoint:** `POST https://app.omie.com.br/api/v1/crm/tipos/`
- **Versão:** v1
- **Métodos:** `AlterarTipoOportunidade`, `ExcluirTipoOportunidade`, `IncluirTipoOportunidade`, `ListarTipos`

## Métodos

### AlterarTipoOportunidade

Altera um tipo de oportunidade do CRM.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tipos_alterartipooportunidade_request | [tipos_alterartipooportunidade_request](#tipos_alterartipooportunidade_request) | AlterarTipoOportunidade Request |

**Retorno:** tipos_alterartipooportunidade_response — AlterarTipoOportunidade Response

Exemplo de `param`:

```json
{
"nCodigo": 1234567,
"cDescricao": "Renovação de contrato"
}
```

### ExcluirTipoOportunidade

Exclui um tipo de oportunidade do CRM.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tipos_excluirtipooportunidade_request | [tipos_excluirtipooportunidade_request](#tipos_excluirtipooportunidade_request) | ExcluirTipoOportunidade Request |

**Retorno:** tipos_excluirtipooportunidade_response — ExcluirTipoOportunidade Response

Exemplo de `param`:

```json
{
"nCodigo": 1234567,
"cConfirmo": "S"
}
```

### IncluirTipoOportunidade

Inclui um tipo de oportunidade no CRM.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tipos_incluirtipooportunidade_request | [tipos_incluirtipooportunidade_request](#tipos_incluirtipooportunidade_request) | IncluirTipoOportunidade Request |

**Retorno:** tipos_incluirtipooportunidade_response — IncluirTipoOportunidade Response

Exemplo de `param`:

```json
{
"cDescricao": "Renovação de contrato"
}
```

### ListarTipos

Tipos de oportunidades.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tipos_listartipos_request | [tipos_listartipos_request](#tipos_listartipos_request) | ListarTipos Request |

**Retorno:** tipos_listartipos_response — ListarTipos Response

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
| nCodigo | integer | não | Código do tipo de oportunidade. |
| cDescricao | string(30) | não | Descrição do tipo de oportunidade. |
| cObservacao | text | não | Observação do tipo de oportunidade. |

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

### tipos_alterartipooportunidade_request

AlterarTipoOportunidade Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do tipo de oportunidade. |
| cDescricao | string(30) | não | Descrição do tipo de oportunidade. |
| cObservacao | string(2000) | não | Observação livre, até 2000 caracteres. |

### tipos_alterartipooportunidade_response

AlterarTipoOportunidade Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do tipo de oportunidade. |
| cDescricao | string(30) | não | Descrição do tipo de oportunidade. |
| cCodStatus | string(5) | não | 0 quando deu certo. |
| cDescStatus | string(200) | não | Resumo do que foi feito. |

### tipos_excluirtipooportunidade_request

ExcluirTipoOportunidade Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do tipo de oportunidade. |
| cConfirmo | string(1) | sim | S para confirmar a exclusão. Só envie depois de o usuário confirmar. |

### tipos_excluirtipooportunidade_response

ExcluirTipoOportunidade Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do tipo de oportunidade. |
| cCodStatus | string(5) | não | 0 quando deu certo. |
| cDescStatus | string(200) | não | Resumo do que foi feito. |

### tipos_incluirtipooportunidade_request

IncluirTipoOportunidade Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cDescricao | string(30) | não | Descrição do tipo de oportunidade. |
| cObservacao | string(2000) | não | Observação livre, até 2000 caracteres. |

### tipos_incluirtipooportunidade_response

IncluirTipoOportunidade Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do tipo de oportunidade. |
| cDescricao | string(30) | não | Descrição do tipo de oportunidade. |
| cCodStatus | string(5) | não | 0 quando deu certo. |
| cDescStatus | string(200) | não | Resumo do que foi feito. |

### tipos_listartipos_request

ListarTipos Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |

### tipos_listartipos_response

ListarTipos Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| total_de_paginas | integer | não | Número total de páginas. |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | Total de registros encontrados. |
| cadastros | cadastrosArray | não | Lista os cadastros encontrados. |
