# Motivos — `motivos`

> Fonte: https://app.omie.com.br/api/v1/crm/motivos/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** CRM › Cadastros Auxiliares
- **Descrição:** Lista motivos de conclusão de uma oportunidade
- **Endpoint:** `POST https://app.omie.com.br/api/v1/crm/motivos/`
- **Versão:** v1
- **Métodos:** `AlterarMotivo`, `ExcluirMotivo`, `IncluirMotivo`, `ListarMotivos`

## Métodos

### AlterarMotivo

| Parâmetro | Tipo | Descrição |
|---|---|---|
| motivos_alterarmotivo_request | [motivos_alterarmotivo_request](#motivos_alterarmotivo_request) | AlterarMotivo Request |

**Retorno:** motivos_alterarmotivo_response — AlterarMotivo Response

Exemplo de `param`:

```json
{
"nCodigo": 1234567,
"cDescricao": "Preço acima do concorrente"
}
```

### ExcluirMotivo

| Parâmetro | Tipo | Descrição |
|---|---|---|
| motivos_excluirmotivo_request | [motivos_excluirmotivo_request](#motivos_excluirmotivo_request) | ExcluirMotivo Request |

**Retorno:** motivos_excluirmotivo_response — ExcluirMotivo Response

Exemplo de `param`:

```json
{
"nCodigo": 1234567,
"cConfirmo": "S"
}
```

### IncluirMotivo

| Parâmetro | Tipo | Descrição |
|---|---|---|
| motivos_incluirmotivo_request | [motivos_incluirmotivo_request](#motivos_incluirmotivo_request) | IncluirMotivo Request |

**Retorno:** motivos_incluirmotivo_response — IncluirMotivo Response

Exemplo de `param`:

```json
{
"cDescricao": "Preço acima do concorrente"
}
```

### ListarMotivos

Motivos da oportunidade.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| motivos_listarmotivos_request | [motivos_listarmotivos_request](#motivos_listarmotivos_request) | ListarMotivos Request |

**Retorno:** motivos_listarmotivos_response — ListarMotivos Response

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
| nCodigo | integer | não | Código do motivo da oportunidade. |
| cDescricao | string(40) | não | Descrição do motivo da oportunidade. |
| cObservacao | text | não | Observação da oportunidade. |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### motivos_alterarmotivo_request

AlterarMotivo Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do motivo da oportunidade. |
| cDescricao | string(40) | não | Descrição do motivo da oportunidade. |
| cObservacao | string(2000) | não | Observação livre, até 2000 caracteres. |

### motivos_alterarmotivo_response

AlterarMotivo Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do motivo da oportunidade. |
| cDescricao | string(40) | não | Descrição do motivo da oportunidade. |
| cCodStatus | string(5) | não | 0 quando deu certo. |
| cDescStatus | string(200) | não | Resumo do que foi feito. |

### motivos_excluirmotivo_request

ExcluirMotivo Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do motivo da oportunidade. |
| cConfirmo | string(1) | sim | S para confirmar a exclusão. Só envie depois de o usuário confirmar. |

### motivos_excluirmotivo_response

ExcluirMotivo Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do motivo da oportunidade. |
| cCodStatus | string(5) | não | 0 quando deu certo. |
| cDescStatus | string(200) | não | Resumo do que foi feito. |

### motivos_incluirmotivo_request

IncluirMotivo Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cDescricao | string(40) | não | Descrição do motivo da oportunidade. |
| cObservacao | string(2000) | não | Observação livre, até 2000 caracteres. |

### motivos_incluirmotivo_response

IncluirMotivo Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do motivo da oportunidade. |
| cDescricao | string(40) | não | Descrição do motivo da oportunidade. |
| cCodStatus | string(5) | não | 0 quando deu certo. |
| cDescStatus | string(200) | não | Resumo do que foi feito. |

### motivos_listarmotivos_request

ListarMotivos Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |

### motivos_listarmotivos_response

ListarMotivos Response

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
