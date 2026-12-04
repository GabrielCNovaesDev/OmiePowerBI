# Tarefas — `TarefasCrm`

> Fonte: https://app.omie.com.br/api/v1/crm/tarefas/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** CRM
- **Descrição:** Cria/edita/consulta Tarefas
- **Endpoint:** `POST https://app.omie.com.br/api/v1/crm/tarefas/`
- **Versão:** v1
- **Métodos:** `AlterarTarefa`, `CalendarioTarefas`, `ConsultarTarefa`, `ExcluirTarefa`, `IncluirTarefa`, `ListarEmailsTarefas`, `ListarTarefas`, `UpsertTarefa`

## Métodos

### AlterarTarefa

Altera uma tarefa.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tarefascrm_alterartarefa_request | [tarefascrm_alterartarefa_request](#tarefascrm_alterartarefa_request) | AlterarTarefa Request |

**Retorno:** tarefascrm_alterartarefa_response — AlterarTarefa Response

Exemplo de `param`:

```json
{
"nCodTarefa":0,
"nCodOp":0,
"cCodInt":"",
"nCodUsuario":425605408,
"dData":"30/09/2026",
"cHora":"10:15",
"nCodNotif":99999,
"nCodAtividade":1,
"cDescricao":"Descricao"
}
```

### CalendarioTarefas

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tarefascrm_calendariotarefas_request | [tarefascrm_calendariotarefas_request](#tarefascrm_calendariotarefas_request) | CalendarioTarefas Request |

**Retorno:** tarefascrm_calendariotarefas_response — CalendarioTarefas Response

Exemplo de `param`:

```json
{
"email_vend":"omie@omie.com.br",
"calendar_key":""
}
```

### ConsultarTarefa

Consulta uma tarefa da oportunidade.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tarefascrm_consultartarefa_request | [tarefascrm_consultartarefa_request](#tarefascrm_consultartarefa_request) | ConsultarTarefa Request |

**Retorno:** tarefascrm_consultartarefa_response — ConsultarTarefa Response

Exemplo de `param`:

```json
{
"nCodTarefa":0,
"nCodOp":0,
"cCodInt":""
}
```

### ExcluirTarefa

Exclui um tarefa.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tarefascrm_excluirtarefa_request | [tarefascrm_excluirtarefa_request](#tarefascrm_excluirtarefa_request) | ExcluirTarefa Request |

**Retorno:** tarefascrm_excluirtarefa_response — ExcluirTarefa Response

Exemplo de `param`:

```json
{
"nCodTarefa":0,
"nCodOp":0,
"cCodInt":""
}
```

### IncluirTarefa

Inclui uma tarefa na oportunidade.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tarefascrm_incluirtarefa_request | [tarefascrm_incluirtarefa_request](#tarefascrm_incluirtarefa_request) | IncluirTarefa Request |

**Retorno:** tarefascrm_incluirtarefa_response — IncluirTarefa Response

Exemplo de `param`:

```json
{
"nCodOp":0,
"cCodInt":"",
"nCodUsuario":425605408,
"dData":"30/09/2026",
"cHora":"10:15",
"nCodNotif":99999,
"nCodAtividade":1,
"cDescricao":"Descricao"
}
```

### ListarEmailsTarefas

Lista os emails tarefas.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tarefascrm_listaremailstarefas_request | [tarefascrm_listaremailstarefas_request](#tarefascrm_listaremailstarefas_request) | ListarEmailsTarefas Request |

**Retorno:** tarefascrm_listaremailstarefas_response — ListarEmailsTarefas Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 20
}
```

### ListarTarefas

Tarefas da oportunidade.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tarefascrm_listartarefas_request | [tarefascrm_listartarefas_request](#tarefascrm_listartarefas_request) | ListarTarefas Request |

**Retorno:** tarefascrm_listartarefas_response — ListarTarefas Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 20
}
```

### UpsertTarefa

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tarefascrm_upserttarefa_request | [tarefascrm_upserttarefa_request](#tarefascrm_upserttarefa_request) | UpsertTarefa Request |

**Retorno:** tarefascrm_upserttarefa_response — UpsertTarefa Response

Exemplo de `param`:

```json
{
"nCodTarefa":0,
"nCodOp":0,
"cCodInt":"",
"nCodUsuario":425605408,
"dData":"30/09/2026",
"cHora":"10:15",
"nCodNotif":99999,
"nCodAtividade":1,
"cDescricao":"Descricao"
}
```

## Tipos

### cadastros

Lista os cadastros encontrados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTarefa | integer | não | Código da tarefa. (Gerado internamente, não é visualizado na tela) |
| nCodOp | integer | não | Código da oportunidade. (Gerado internamente, não é visualizado na tela) |
| cCodInt | string(20) | não | Código de integração da tarefa. (Utilizado em títulos criados via API, não é visualizado na tela) |
| nCodUsuario | integer | não | Código do usuário vendedor. (Gerado internamente, não é visualizado na tela) |
| dData | string(10) | não | Data da tarefa. |
| cHora | string(5) | não | Hora da tarefa. |
| nCodNotif | integer | não | Código do envio da notificação por e-mail, Pode ser: 99999 - Não notificar 15 - 15 minutos antes 30 - 30 minutos antes 60 - 1 hora antes 120 - 2 horas antes 180 - 3 horas antes 1001 - 1 dia antes 1002 - 2 dias antes 1003 - 3 dias antes 2001 - 1 semana antes 2002 - 2 semanas antes |
| nCodAtividade | integer | não | Código da atividade. Pode ser: 1 - Ligar 2 - Reunião 3 - Tarefa 4 - E-mail 5 - Almoço 6 - Prazo Final 7 - Nota |
| cDescricao | text | não | Descrição da tarefa. |
| nIncluidoPor | integer | não | Código do usuário que incluiu a tarefa. |
| cImportante | string(1) | não | Indica que é uma atividade importante. |
| cUrgente | string(1) | não | Indica que é uma atividade urgente. |
| cEmExecucao | string(1) | não | Indica que a atividade está em execução. |
| cRealizada | string(1) | não | Indica que a atividade foi realizada/concluída. |
| detalhesOportunidade | detalhesOportunidade | não | Detalhes da Oportunidade. |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### cadastrosEmail

Lista os cadastros de emails encontrados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodOp | integer | não | Código da oportunidade. (Gerado internamente, não é visualizado na tela) |
| nIdEmail | string(150) | não | ID do E-mail. |
| dData | string(10) | não | Data da tarefa. |
| cHora | string(5) | não | Hora da tarefa. |
| cDescricao | text | não | Descrição da tarefa. |
| cImportante | string(1) | não | Indica que é uma atividade importante. |
| cUrgente | string(1) | não | Indica que é uma atividade urgente. |
| cEmailDe | string(200) | não | Email enviado de. |
| cEmailPara | string(200) | não | Email enviado para. |
| cEmailCopia | string(200) | não | Enviar cópia para. |
| cEmailCopiaOculta | string(200) | não | Enviar cópia oculta para. |
| cEmailDados | text | não | Conteúdo do e-mail. |
| cEmailOportunidade | string(100) | não | E-mail da Oportunidade. |
| nQtdeAnexos | integer | não | Quantidade de anexos. |
| detalhesOportunidade | detalhesOportunidade | não | Detalhes da Oportunidade. |

### cadastrosEmailArray

Este parâmetro é um array do tipo cadastrosEmail

Lista de cadastrosEmail

### detalhesOportunidade

Detalhes da Oportunidade.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cDesOportunidade | string(100) | não | Descrição da Oportunidade. |
| nCodUsuario | integer | não | Código do usuário vendedor. (Gerado internamente, não é visualizado na tela) |
| cNomUsuario | string(100) | não | Nome do usuário. |
| cEmailUsuario | string(200) | não | E-Mail do usuário. |
| cDesConta | string(100) | não | Descrição da Conta |
| cDDD1Conta | string(5) | não | DDD do Telefone principal. |
| cTelefone1Conta | string(15) | não | Telefone Principal. |
| cDDD2Conta | string(5) | não | DDD do Celular. |
| cTelefone2Conta | string(15) | não | Telefone secundário. |
| cEnderecoConta | string(200) | não | Endereço. |
| cComplementoConta | string(200) | não | Complemento do endereço. |
| cCEPConta | string(10) | não | CEP. |
| cBairroConta | string(60) | não | Bairro. |
| cCidadeConta | string(50) | não | Cidade. |
| cEstadoConta | string(50) | não | Estado. |
| cNomeContato | string(60) | não | Nome do Contato. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### tarefascrm_alterartarefa_request

AlterarTarefa Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTarefa | integer | não | Código da tarefa. (Gerado internamente, não é visualizado na tela) |
| nCodOp | integer | não | Código da oportunidade. (Gerado internamente, não é visualizado na tela) |
| cCodInt | string(20) | não | Código de integração da tarefa. (Utilizado em títulos criados via API, não é visualizado na tela) |
| nCodUsuario | integer | não | Código do usuário vendedor. (Gerado internamente, não é visualizado na tela) |
| dData | string(10) | não | Data da tarefa. |
| cHora | string(5) | não | Hora da tarefa. |
| nCodNotif | integer | não | Código do envio da notificação por e-mail, Pode ser: 99999 - Não notificar 15 - 15 minutos antes 30 - 30 minutos antes 60 - 1 hora antes 120 - 2 horas antes 180 - 3 horas antes 1001 - 1 dia antes 1002 - 2 dias antes 1003 - 3 dias antes 2001 - 1 semana antes 2002 - 2 semanas antes |
| nCodAtividade | integer | não | Código da atividade. Pode ser: 1 - Ligar 2 - Reunião 3 - Tarefa 4 - E-mail 5 - Almoço 6 - Prazo Final 7 - Nota |
| cDescricao | text | não | Descrição da tarefa. |
| cImportante | string(1) | não | Indica que é uma atividade importante. |
| cUrgente | string(1) | não | Indica que é uma atividade urgente. |
| cEmExecucao | string(1) | não | Indica que a atividade está em execução. |
| cRealizada | string(1) | não | Indica que a atividade foi realizada/concluída. |

### tarefascrm_alterartarefa_response

AlterarTarefa Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTarefa | integer | não | Código da tarefa. (Gerado internamente, não é visualizado na tela) |
| nCodOp | integer | não | Código da oportunidade. (Gerado internamente, não é visualizado na tela) |
| cCodInt | string(20) | não | Código de integração da tarefa. (Utilizado em títulos criados via API, não é visualizado na tela) |
| cCodStatus | string(4) | não | Código do Status |
| cDesStatus | text | não | Descrição do Status |

### tarefascrm_calendariotarefas_request

CalendarioTarefas Request

### tarefascrm_calendariotarefas_response

CalendarioTarefas Response

### tarefascrm_consultartarefa_request

ConsultarTarefa Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTarefa | integer | não | Código da tarefa. (Gerado internamente, não é visualizado na tela) |
| nCodOp | integer | não | Código da oportunidade. (Gerado internamente, não é visualizado na tela) |
| cCodInt | string(20) | não | Código de integração da tarefa. (Utilizado em títulos criados via API, não é visualizado na tela) |

### tarefascrm_consultartarefa_response

ConsultarTarefa Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTarefa | integer | não | Código da tarefa. (Gerado internamente, não é visualizado na tela) |
| nCodOp | integer | não | Código da oportunidade. (Gerado internamente, não é visualizado na tela) |
| cCodInt | string(20) | não | Código de integração da tarefa. (Utilizado em títulos criados via API, não é visualizado na tela) |
| nCodUsuario | integer | não | Código do usuário vendedor. (Gerado internamente, não é visualizado na tela) |
| dData | string(10) | não | Data da tarefa. |
| cHora | string(5) | não | Hora da tarefa. |
| nCodNotif | integer | não | Código do envio da notificação por e-mail, Pode ser: 99999 - Não notificar 15 - 15 minutos antes 30 - 30 minutos antes 60 - 1 hora antes 120 - 2 horas antes 180 - 3 horas antes 1001 - 1 dia antes 1002 - 2 dias antes 1003 - 3 dias antes 2001 - 1 semana antes 2002 - 2 semanas antes |
| nCodAtividade | integer | não | Código da atividade. Pode ser: 1 - Ligar 2 - Reunião 3 - Tarefa 4 - E-mail 5 - Almoço 6 - Prazo Final 7 - Nota |
| cDescricao | text | não | Descrição da tarefa. |
| cImportante | string(1) | não | Indica que é uma atividade importante. |
| cUrgente | string(1) | não | Indica que é uma atividade urgente. |
| cEmExecucao | string(1) | não | Indica que a atividade está em execução. |
| cRealizada | string(1) | não | Indica que a atividade foi realizada/concluída. |
| nIncluidoPor | integer | não | Código do usuário que incluiu a tarefa. |

### tarefascrm_excluirtarefa_request

ExcluirTarefa Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTarefa | integer | não | Código da tarefa. (Gerado internamente, não é visualizado na tela) |
| nCodOp | integer | não | Código da oportunidade. (Gerado internamente, não é visualizado na tela) |
| cCodInt | string(20) | não | Código de integração da tarefa. (Utilizado em títulos criados via API, não é visualizado na tela) |

### tarefascrm_excluirtarefa_response

ExcluirTarefa Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTarefa | integer | não | Código da tarefa. (Gerado internamente, não é visualizado na tela) |
| nCodOp | integer | não | Código da oportunidade. (Gerado internamente, não é visualizado na tela) |
| cCodInt | string(20) | não | Código de integração da tarefa. (Utilizado em títulos criados via API, não é visualizado na tela) |
| cCodStatus | string(4) | não | Código do Status |
| cDesStatus | text | não | Descrição do Status |

### tarefascrm_incluirtarefa_request

IncluirTarefa Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodOp | integer | não | Código da oportunidade. (Gerado internamente, não é visualizado na tela) |
| cCodInt | string(20) | não | Código de integração da tarefa. (Utilizado em títulos criados via API, não é visualizado na tela) |
| nCodUsuario | integer | não | Código do usuário vendedor. (Gerado internamente, não é visualizado na tela) |
| dData | string(10) | não | Data da tarefa. |
| cHora | string(5) | não | Hora da tarefa. |
| nCodNotif | integer | não | Código do envio da notificação por e-mail, Pode ser: 99999 - Não notificar 15 - 15 minutos antes 30 - 30 minutos antes 60 - 1 hora antes 120 - 2 horas antes 180 - 3 horas antes 1001 - 1 dia antes 1002 - 2 dias antes 1003 - 3 dias antes 2001 - 1 semana antes 2002 - 2 semanas antes |
| nCodAtividade | integer | não | Código da atividade. Pode ser: 1 - Ligar 2 - Reunião 3 - Tarefa 4 - E-mail 5 - Almoço 6 - Prazo Final 7 - Nota |
| cDescricao | text | não | Descrição da tarefa. |
| cImportante | string(1) | não | Indica que é uma atividade importante. |
| cUrgente | string(1) | não | Indica que é uma atividade urgente. |
| cEmExecucao | string(1) | não | Indica que a atividade está em execução. |
| cRealizada | string(1) | não | Indica que a atividade foi realizada/concluída. |

### tarefascrm_incluirtarefa_response

IncluirTarefa Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTarefa | integer | não | Código da tarefa. (Gerado internamente, não é visualizado na tela) |
| nCodOp | integer | não | Código da oportunidade. (Gerado internamente, não é visualizado na tela) |
| cCodInt | string(20) | não | Código de integração da tarefa. (Utilizado em títulos criados via API, não é visualizado na tela) |
| cCodStatus | string(4) | não | Código do Status |
| cDesStatus | text | não | Descrição do Status |

### tarefascrm_listaremailstarefas_request

ListarEmailsTarefas Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |
| nCodOp | integer | não | Código da oportunidade. (Gerado internamente, não é visualizado na tela) |
| email_vendedor | text | não | E-Mail do Vendedor |
| codigo_vendedor | integer | não | Código do Vendedor. |
| data_inicial | string(10) | não | Data inicial da tarefa. |
| data_final | string(10) | não | Data final da tarefa. |
| hora_inicial | string(8) | não | Hora inicial da tarefa. |
| hora_final | string(8) | não | Hora final da tarefa. |
| exibir_detalhes | string(1) | não | Exibe os detalhes da tarefa. |
| cImportante | string(1) | não | Indica que é uma atividade importante. |
| cUrgente | string(1) | não | Indica que é uma atividade urgente. |
| cTarefasUsuario | string(1) | não | Retornar apenas tarefas atribuidas ao vendedor (S/N). |

### tarefascrm_listaremailstarefas_response

ListarEmailsTarefas Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| total_de_paginas | integer | não | Número total de páginas |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | total de registros encontrados |
| cadastrosEmail | cadastrosEmailArray | não | Lista os cadastros de emails encontrados. |

### tarefascrm_listartarefas_request

ListarTarefas Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |
| nCodOp | integer | não | Código da oportunidade. (Gerado internamente, não é visualizado na tela) |
| email_vendedor | text | não | E-Mail do Vendedor |
| codigo_vendedor | integer | não | Código do Vendedor. |
| data_inicial | string(10) | não | Data inicial da tarefa. |
| data_final | string(10) | não | Data final da tarefa. |
| hora_inicial | string(8) | não | Hora inicial da tarefa. |
| hora_final | string(8) | não | Hora final da tarefa. |
| exibir_detalhes | string(1) | não | Exibe os detalhes da tarefa. |
| cImportante | string(1) | não | Indica que é uma atividade importante. |
| cUrgente | string(1) | não | Indica que é uma atividade urgente. |
| cEmExecucao | string(1) | não | Indica que a atividade está em execução. |
| cRealizada | string(1) | não | Indica que a atividade foi realizada/concluída. |
| cTarefasUsuario | string(1) | não | Retornar apenas tarefas atribuidas ao vendedor (S/N). |

### tarefascrm_listartarefas_response

ListarTarefas Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| total_de_paginas | integer | não | Número total de páginas |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | total de registros encontrados |
| cadastros | cadastrosArray | não | Lista os cadastros encontrados. |

### tarefascrm_upserttarefa_request

UpsertTarefa Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTarefa | integer | não | Código da tarefa. (Gerado internamente, não é visualizado na tela) |
| nCodOp | integer | não | Código da oportunidade. (Gerado internamente, não é visualizado na tela) |
| cCodInt | string(20) | não | Código de integração da tarefa. (Utilizado em títulos criados via API, não é visualizado na tela) |
| nCodUsuario | integer | não | Código do usuário vendedor. (Gerado internamente, não é visualizado na tela) |
| dData | string(10) | não | Data da tarefa. |
| cHora | string(5) | não | Hora da tarefa. |
| nCodNotif | integer | não | Código do envio da notificação por e-mail, Pode ser: 99999 - Não notificar 15 - 15 minutos antes 30 - 30 minutos antes 60 - 1 hora antes 120 - 2 horas antes 180 - 3 horas antes 1001 - 1 dia antes 1002 - 2 dias antes 1003 - 3 dias antes 2001 - 1 semana antes 2002 - 2 semanas antes |
| nCodAtividade | integer | não | Código da atividade. Pode ser: 1 - Ligar 2 - Reunião 3 - Tarefa 4 - E-mail 5 - Almoço 6 - Prazo Final 7 - Nota |
| cDescricao | text | não | Descrição da tarefa. |
| cImportante | string(1) | não | Indica que é uma atividade importante. |
| cUrgente | string(1) | não | Indica que é uma atividade urgente. |
| cEmExecucao | string(1) | não | Indica que a atividade está em execução. |
| cRealizada | string(1) | não | Indica que a atividade foi realizada/concluída. |

### tarefascrm_upserttarefa_response

UpsertTarefa Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTarefa | integer | não | Código da tarefa. (Gerado internamente, não é visualizado na tela) |
| nCodOp | integer | não | Código da oportunidade. (Gerado internamente, não é visualizado na tela) |
| cCodInt | string(20) | não | Código de integração da tarefa. (Utilizado em títulos criados via API, não é visualizado na tela) |
| cCodStatus | string(4) | não | Código do Status |
| cDesStatus | text | não | Descrição do Status |
