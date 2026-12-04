# Tipos de Tarefas — `TiposTarefaCRM`

> Fonte: https://app.omie.com.br/api/v1/crm/tipostarefa/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** CRM › Cadastros Auxiliares
- **Descrição:** Criar/edita/consulta e exclui Tipos de Tarefas
- **Endpoint:** `POST https://app.omie.com.br/api/v1/crm/tipostarefa/`
- **Versão:** v1
- **Métodos:** `AlterarTipoTarefa`, `ConsultarTipoTarefa`, `ExcluirTipoTarefa`, `IncluirTipoTarefa`, `ListarTiposTarefa`

## Métodos

### AlterarTipoTarefa

Alterar tipo de tarefa.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tipostarefacrm_alterartipotarefa_request | [tipostarefacrm_alterartipotarefa_request](#tipostarefacrm_alterartipotarefa_request) | AlterarTipoTarefa Request |

**Retorno:** tipostarefacrm_alterartipotarefa_response — AlterarTipoTarefa Response

Exemplo de `param`:

```json
{
"nIdTipoTarefa": 0,
"cDescricao": "",
"nMinutos": 50,
"cSyncCalend": "S"
}
```

### ConsultarTipoTarefa

Consulta tipo de tarefa.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tipostarefacrm_consultartipotarefa_request | [tipostarefacrm_consultartipotarefa_request](#tipostarefacrm_consultartipotarefa_request) | ConsultarTipoTarefa Request |

**Retorno:** tipostarefacrm_consultartipotarefa_response — ConsultarTipoTarefa Response

Exemplo de `param`:

```json
{
"nIdTipoTarefa":0
}
```

### ExcluirTipoTarefa

Excluir tipo de tarefa.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tipostarefacrm_excluirtipotarefa_request | [tipostarefacrm_excluirtipotarefa_request](#tipostarefacrm_excluirtipotarefa_request) | ExcluirTipoTarefa Request |

**Retorno:** tipostarefacrm_excluirtipotarefa_response — ExcluirTipoTarefa Response

Exemplo de `param`:

```json
{
"nIdTipoTarefa":0
}
```

### IncluirTipoTarefa

Incluir tipo de tarefa.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tipostarefacrm_incluirtipotarefa_request | [tipostarefacrm_incluirtipotarefa_request](#tipostarefacrm_incluirtipotarefa_request) | IncluirTipoTarefa Request |

**Retorno:** tipostarefacrm_incluirtipotarefa_response — IncluirTipoTarefa Response

Exemplo de `param`:

```json
{
"cDescricao": "",
"nMinutos": 50,
"cSyncCalend": "S"
}
```

### ListarTiposTarefa

Lista tipos de tarefa.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tipostarefacrm_listartipostarefa_request | [tipostarefacrm_listartipostarefa_request](#tipostarefacrm_listartipostarefa_request) | ListarTiposTarefa Request |

**Retorno:** tipostarefacrm_listartipostarefa_response — ListarTiposTarefa Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 50
}
```

## Tipos

### cadastros

Lista os tipos de tarefa.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdTipoTarefa | integer | não | Id do Tipo de Tarefa. |
| cDescricao | string(40) | não | Descrição para o tipo de tarefa. |
| nMinutos | integer | não | Duração padrão (em minutos) da tarefa. |
| cSyncCalend | string(1) | não | Indica se deve sincronizar com o calendário. Valores possíveis: S - Sim N - Não. |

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

### tipostarefacrm_alterartipotarefa_request

AlterarTipoTarefa Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdTipoTarefa | integer | não | Id do Tipo de Tarefa. |
| cDescricao | string(40) | não | Descrição para o tipo de tarefa. |
| nMinutos | integer | não | Duração padrão (em minutos) da tarefa. |
| cSyncCalend | string(1) | não | Indica se deve sincronizar com o calendário. Valores possíveis: S - Sim N - Não. |

### tipostarefacrm_alterartipotarefa_response

AlterarTipoTarefa Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdTipoTarefa | integer | não | Id do Tipo de Tarefa. |
| cCodStatus | string(4) | não | Código do status. |
| cDescStatus | text | não | Descrição do status. |

### tipostarefacrm_consultartipotarefa_request

ConsultarTipoTarefa Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdTipoTarefa | integer | não | Id do Tipo de Tarefa. |

### tipostarefacrm_consultartipotarefa_response

ConsultarTipoTarefa Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdTipoTarefa | integer | não | Id do Tipo de Tarefa. |
| cDescricao | string(40) | não | Descrição para o tipo de tarefa. |
| nMinutos | integer | não | Duração padrão (em minutos) da tarefa. |
| cSyncCalend | string(1) | não | Indica se deve sincronizar com o calendário. Valores possíveis: S - Sim N - Não. |

### tipostarefacrm_excluirtipotarefa_request

ExcluirTipoTarefa Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdTipoTarefa | integer | não | Id do Tipo de Tarefa. |

### tipostarefacrm_excluirtipotarefa_response

ExcluirTipoTarefa Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdTipoTarefa | integer | não | Id do Tipo de Tarefa. |
| cCodStatus | string(4) | não | Código do status. |
| cDescStatus | text | não | Descrição do status. |

### tipostarefacrm_incluirtipotarefa_request

IncluirTipoTarefa Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cDescricao | string(40) | não | Descrição para o tipo de tarefa. |
| nMinutos | integer | não | Duração padrão (em minutos) da tarefa. |
| cSyncCalend | string(1) | não | Indica se deve sincronizar com o calendário. Valores possíveis: S - Sim N - Não. |

### tipostarefacrm_incluirtipotarefa_response

IncluirTipoTarefa Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdTipoTarefa | integer | não | Id do Tipo de Tarefa. |
| cCodStatus | string(4) | não | Código do status. |
| cDescStatus | text | não | Descrição do status. |

### tipostarefacrm_listartipostarefa_request

ListarTiposTarefa Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |

### tipostarefacrm_listartipostarefa_response

ListarTiposTarefa Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| total_de_paginas | integer | não | Número total de páginas. |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | Total de registros encontrados. |
| cadastros | cadastrosArray | não | Lista os tipos de tarefa. |
