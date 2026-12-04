# Tarefas - Resumo — `ResumoTarefas`

> Fonte: https://app.omie.com.br/api/v1/crm/tarefas-resumo/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** CRM
- **Descrição:** Resumo de Tarefas
- **Endpoint:** `POST https://app.omie.com.br/api/v1/crm/tarefas-resumo/`
- **Versão:** v1
- **Métodos:** `ObterDetalhesTarefa`, `ObterListaTarefas`, `ObterResumoTarefas`

## Métodos

### ObterDetalhesTarefa

Consulta os detalhes de uma tarefa.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| resumotarefas_obterdetalhestarefa_request | [resumotarefas_obterdetalhestarefa_request](#resumotarefas_obterdetalhestarefa_request) | ObterDetalhesTarefa Request |

**Retorno:** resumotarefas_obterdetalhestarefa_response — ObterDetalhesTarefa Response

Exemplo de `param`:

```json
{
"nIdOportunidade":0,
"nIdTarefa":0
}
```

### ObterListaTarefas

| Parâmetro | Tipo | Descrição |
|---|---|---|
| resumotarefas_obterlistatarefas_request | [resumotarefas_obterlistatarefas_request](#resumotarefas_obterlistatarefas_request) | ObterListaTarefas Request |

**Retorno:** resumotarefas_obterlistatarefas_response — ObterListaTarefas Response

Exemplo de `param`:

```json
{
"dDia":"30/09/2026"
}
```

### ObterResumoTarefas

Resumos das tarefas do CRM.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| resumotarefas_obterresumotarefas_request | [resumotarefas_obterresumotarefas_request](#resumotarefas_obterresumotarefas_request) | ObterResumoTarefas Request |

**Retorno:** resumotarefas_obterresumotarefas_response — ObterResumoTarefas Response

Exemplo de `param`:

```json
{
"dDataInicio":"30/09/2026",
"dDataFim":"30/09/2026",
"cTipoTarefa":""
}
```

## Tipos

### listaDetalhesTarefas

Lista de detalhes da tarefa.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdTarefa | decimal | não | Código da tarefa. (Gerado internamente, não é visualizado na tela) |
| dDataTarefa | string(10) | não | Data da tarefa. |
| cHoraTarefa | string(5) | não | Hora da tarefa. |
| cEmExecucao | string(1) | não | Indica que a atividade está em execução. |
| cRealizada | string(1) | não | Indica que a atividade foi realizada/concluída. |
| nIdResponsavel | integer | não | Código do responsável. (Gerado internamente, não é visualizado na tela) |
| cNomeResponsavel | string(100) | não | Nome do responsável. |
| nIdNotificacao | integer | não | Código da notificação. (Gerado internamente, não é visualizado na tela) |
| nIdOportunidade | integer | não | Código da oportunidade. (Gerado internamente, não é visualizado na tela) |
| cNomeOportunidade | string(100) | não | Nome da oportunidade. |
| cEmailOportunidade | string(100) | não | E-mail da oportunidade. |
| nIdContato | integer | não | Código do contato. (Gerado internamente, não é visualizado na tela) |
| cNomeContato | string(100) | não | Nome do contato. |
| cCargoContato | string(60) | não | Cargo do contato. |
| cEmailContato | string(200) | não | E-mail do contato. |
| cTelefoneContato | string(100) | não | Telefone do contato. |
| cCelularContato | string(100) | não | Celular do contato. |
| nIdAtividade | integer | não | Código da atividade. (Gerado internamente, não é visualizado na tela) |
| cNomeAtividade | string(40) | não | Nome da atividade. |
| cImportante | string(1) | não | Indica que é uma atividade importante. |
| cUrgente | string(1) | não | Indica que é uma atividade urgente. |
| nIdVendedor | integer | não | Código do usuário vendedor. (Gerado internamente, não é visualizado na tela) |
| cNomeVendedor | string(100) | não | Nome do usuário. |
| nIdConta | integer | não | Código da conta. (Gerado internamente, não é visualizado na tela) |
| cNomeConta | string(100) | não | Nome da conta. |
| nIdSolucao | integer | não | Código da solução |
| cNomeSolucao | string(100) | não | Nome da solução. |

### listaDetalhesTarefasArray

Este parâmetro é um array do tipo listaDetalhesTarefas

Lista de listaDetalhesTarefas

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### resumoTarefasExecucao

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dDia | string(10) | não | Data da consulta |
| nTarefas | decimal | não | Quantidade de tarefas. |

### resumoTarefasFuturas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dDia | string(10) | não | Data da consulta |
| nTarefas | decimal | não | Quantidade de tarefas. |

### resumoTarefasHoje

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dDia | string(10) | não | Data da consulta |
| nTarefas | decimal | não | Quantidade de tarefas. |

### resumoTarefasRealizadas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dDia | string(10) | não | Data da consulta |
| nTarefas | decimal | não | Quantidade de tarefas. |

### resumoTarefasTodos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dDia | string(10) | não | Data da consulta |
| nTarefas | decimal | não | Quantidade de tarefas. |

### resumotarefas_obterdetalhestarefa_request

ObterDetalhesTarefa Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdOportunidade | integer | não | Código da oportunidade. (Gerado internamente, não é visualizado na tela) |
| nIdTarefa | decimal | não | Código da tarefa. (Gerado internamente, não é visualizado na tela) |

### resumotarefas_obterdetalhestarefa_response

ObterDetalhesTarefa Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dDataEmail | string(10) | não | Data em que deve ser enviado o e-mail de notificação. |
| cHoraEmail | string(5) | não | Hora em que deve ser enviado o e-mail de notificação. |
| cEnviadoEmail | string(1) | não | Indica que foi enviado o e-mail de notificação. |
| cDescricaoTarefa | text | não | Descrição da tarefa. |

### resumotarefas_obterlistatarefas_request

ObterListaTarefas Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dDia | string(10) | não | Data da consulta |
| nPagina | integer | não | Número da página. |
| nRegPorPagina | integer | não | Número de registros por página. |

### resumotarefas_obterlistatarefas_response

ObterListaTarefas Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| listaDetalhesTarefas | listaDetalhesTarefasArray | não | Lista de detalhes da tarefa. |
| nRegistros | integer | não | Número de registros. |
| nPagina | integer | não | Número da página. |
| nTotPaginas | integer | não | Número total de páginas. |
| nTotRegistros | integer | não | Número total de registros. |

### resumotarefas_obterresumotarefas_request

ObterResumoTarefas Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dDataInicio | string(10) | não | Data Inicial de Consulta. |
| dDataFim | string(10) | não | Data final de Consulta. |
| cTipoTarefa | string(1) | não | Código do tipo da tarefa. O valor default desse campo é zero, o que significa que todas as listas serão retornadas. Pode ser: 0 - Todas os resumos 1 - Apenas Tarefas Futuras 2 - Apenas Tarefas para Hoje 3 - Apenas Tarefas em Execução 4 - Apenas Tarefas Realizadas 9 - Apenas Tarefas Totalizadas |

### resumotarefas_obterresumotarefas_response

ObterResumoTarefas Response
