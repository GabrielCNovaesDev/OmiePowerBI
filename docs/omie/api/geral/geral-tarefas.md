# Tarefas — `Tarefas`

> Fonte: https://app.omie.com.br/api/v1/geral/tarefas/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Geral › Cadastros Auxiliares
- **Descrição:** Cria/consulta/lista variações dos produtos
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/tarefas/`
- **Versão:** v1
- **Métodos:** `AlterarTarefa`, `ConsultarTarefa`, `ExcluirTarefa`, `IncluirTarefa`, `ListarTarefas`, `ObterCalendarioTarefas`, `ObterResumoTarefas`, `ObterTotalTarefas`

## Métodos

### AlterarTarefa

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tarefas_alterartarefa_request | [tarefas_alterartarefa_request](#tarefas_alterartarefa_request) | AlterarTarefa Request |

**Retorno:** tarefas_alterartarefa_response — AlterarTarefa Response

Exemplo de `param`:

```json
{
"nCodTarefa": 987654,
"cDescricao": "Ligar para o cliente (remarcado)",
"dData": "21/10/2026",
"hHora": "10:00"
}
```

### ConsultarTarefa

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tarefas_consultartarefa_request | [tarefas_consultartarefa_request](#tarefas_consultartarefa_request) | ConsultarTarefa Request |

**Retorno:** tarefas_consultartarefa_response — ConsultarTarefa Response

Exemplo de `param`:

```json
{
"nCodTarefa": 987654
}
```

### ExcluirTarefa

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tarefas_excluirtarefa_request | [tarefas_excluirtarefa_request](#tarefas_excluirtarefa_request) | ExcluirTarefa Request |

**Retorno:** tarefas_excluirtarefa_response — ExcluirTarefa Response

Exemplo de `param`:

```json
{
"nCodTarefa": 987654
}
```

### IncluirTarefa

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tarefas_incluirtarefa_request | [tarefas_incluirtarefa_request](#tarefas_incluirtarefa_request) | IncluirTarefa Request |

**Retorno:** tarefas_incluirtarefa_response — IncluirTarefa Response

Exemplo de `param`:

```json
{
"cOrigem": "geral",
"cDescricao": "Ligar para o cliente",
"dData": "20/10/2026",
"hHora": "14:00",
"nCodUserAtb": 123456
}
```

### ListarTarefas

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tarefas_listartarefas_request | [tarefas_listartarefas_request](#tarefas_listartarefas_request) | ListarTarefas Request |

**Retorno:** tarefas_listartarefas_response — ListarTarefas Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 20,
"cOrigem": "geral"
}
```

### ObterCalendarioTarefas

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tarefas_obtercalendariotarefas_request | [tarefas_obtercalendariotarefas_request](#tarefas_obtercalendariotarefas_request) | ObterCalendarioTarefas Request |

**Retorno:** tarefas_obtercalendariotarefas_response — ObterCalendarioTarefas Response

Exemplo de `param`:

```json
{
"dDataInicial": "01/10/2026",
"dDataFinal": "31/10/2026"
}
```

### ObterResumoTarefas

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tarefas_obterresumotarefas_request | [tarefas_obterresumotarefas_request](#tarefas_obterresumotarefas_request) | ObterResumoTarefas Request |

**Retorno:** tarefas_obterresumotarefas_response — ObterResumoTarefas Response

Exemplo de `param`:

```json
{
"cOrigem": "geral"
}
```

### ObterTotalTarefas

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tarefas_obtertotaltarefas_request | [tarefas_obtertotaltarefas_request](#tarefas_obtertotaltarefas_request) | ObterTotalTarefas Request |

**Retorno:** tarefas_obtertotaltarefas_response — ObterTotalTarefas Response

Exemplo de `param`:

```json
{
"cOrigem": "geral",
"nCodDoc": 987654
}
```

## Tipos

### calendario

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dData | string(10) | não | Data relacionada à consulta ou ao agrupamento de tarefas. |
| nPendentes | integer | não | Número de tarefas pendentes para a data. |
| nEmExecucao | integer | não | Número de tarefas em execução para a data. |
| nConcluidas | integer | não | Número de tarefas concluídas para a data. |
| cStatus | text | não | Status de situação geral para o dia. Pode ser: "00" - Nenhuma tarefa mapeada para essa data "01" - Possui tarefas pendentes/execução "02" - Possui tarefas pendentes/execução (atrasados - menor que a data atual) "03" - Todas tarefas já foram concluídas |

### calendarioArray

Este parâmetro é um array do tipo calendario

Lista de calendario

### listaTarefas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTarefa | integer | não | Código único da tarefa. |
| cCodIntTarefa | string cOrigem string 20(20) | não | Origem da tarefa. Para método de criação: Pode ser: oportunidade geral cliente produto servico pedido-venda pedido-compra pedido-importacao contas-pagar contas-receber ordem-producao ordem-servico contrato-servico |
| nCodDoc | integer | não | Id do documento vinculado a tarefa. Esse campo varia conforme a origem da tarefa. Ele permite vincular a tarefa a um documento específico, seja ele relacionado a uma oportunidade, contas a pagar, contas a receber, entre outros. Exemplo: Se a origem da tarefa for "pedido-compra", esse campo reflete o código do pedido de compra. Se a origem da tarefa for "contas-receber", esse campo reflete o código da conta a receber. No cadastro de uma tarefa, quando a origem for "geral", não é permitido informar esse campo. |
| cDescDoc | text | não | Descrição do documento vinculado a tarefa. Exemplo: Se a origem da tarefa for "pedido-compra", esse campo reflete a descrição do pedido de compra. Se a origem da tarefa for "contas-receber", esse campo reflete a descrição da conta a receber. |
| cDescricao | text | não | Descrição da tarefa. |
| dData | text hHora string cImportante string 1(5) | não | Indica se a tarefa é importante (S/N). |
| cUrgente | string(1) | não | Indica se a tarefa é urgente (S/N). |
| nCodSituacao | integer | não | Código da situação da tarefa. |
| cSituacao | string(40) | não | Situação da tarefa. Para métodos de criação e edição: Como default será utilizado "Pendente". Pode ser: pendente (Pendente) em-execucao (Em execução) realizada (Realizada) |
| nCodTipoTarefa | integer | não | Código do tipo de tarefa vinculado. Para métodos de criação e edição: Para obter os tipos de tarefa, utilize o método ObterTiposTarefa da API: /api/v1/geral/tipostarefa/ |
| cDescTipoTarefa | string nCodNotif integer cDescNotif string 20 nCodUserAtb integer(40) | não | Código do usuário atribuído. Para método de criação: Para método de edição: Para obter os possíveis usuários para alocar a tarefa, utilize o método ListarUsuarios da API: /api/v1/geral/usuarios/ |
| cNomeUserAtb | string cDescOrigem string 40(800) | não | Nome da origem da tarefa |

### listaTarefasArray

Este parâmetro é um array do tipo listaTarefas

Lista de listaTarefas

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### resumo

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nHoje | integer | não | Número de tarefas de hoje. |
| nSemanaAtual | integer | não | Número de tarefas da semana atual. |
| nProximaSemana | integer | não | Número de tarefas da próxima semana. |
| nMesAtual | integer | não | Número de tarefas do mês atual. |

### tarefa

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTarefa | integer | não | Código único da tarefa. |
| cCodIntTarefa | string cOrigem string 20(20) | não | Origem da tarefa. Para método de criação: Pode ser: oportunidade geral cliente produto servico pedido-venda pedido-compra pedido-importacao contas-pagar contas-receber ordem-producao ordem-servico contrato-servico |
| nCodDoc | integer | não | Id do documento vinculado a tarefa. Esse campo varia conforme a origem da tarefa. Ele permite vincular a tarefa a um documento específico, seja ele relacionado a uma oportunidade, contas a pagar, contas a receber, entre outros. Exemplo: Se a origem da tarefa for "pedido-compra", esse campo reflete o código do pedido de compra. Se a origem da tarefa for "contas-receber", esse campo reflete o código da conta a receber. No cadastro de uma tarefa, quando a origem for "geral", não é permitido informar esse campo. |
| cDescDoc | text | não | Descrição do documento vinculado a tarefa. Exemplo: Se a origem da tarefa for "pedido-compra", esse campo reflete a descrição do pedido de compra. Se a origem da tarefa for "contas-receber", esse campo reflete a descrição da conta a receber. |
| cDescricao | text | não | Descrição da tarefa. |
| dData | text hHora string cImportante string 1(5) | não | Indica se a tarefa é importante (S/N). |
| cUrgente | string(1) | não | Indica se a tarefa é urgente (S/N). |
| nCodSituacao | integer | não | Código da situação da tarefa. |
| cSituacao | string(40) | não | Situação da tarefa. Para métodos de criação e edição: Como default será utilizado "Pendente". Pode ser: pendente (Pendente) em-execucao (Em execução) realizada (Realizada) |
| nCodTipoTarefa | integer | não | Código do tipo de tarefa vinculado. Para métodos de criação e edição: Para obter os tipos de tarefa, utilize o método ObterTiposTarefa da API: /api/v1/geral/tipostarefa/ |
| cDescTipoTarefa | string nCodNotif integer cDescNotif string 20 nCodUserAtb integer(40) | não | Código do usuário atribuído. Para método de criação: Para método de edição: Para obter os possíveis usuários para alocar a tarefa, utilize o método ListarUsuarios da API: /api/v1/geral/usuarios/ |

### tarefas_alterartarefa_request

AlterarTarefa Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTarefa | integer | não | Código único da tarefa. |
| cCodIntTarefa | string cDescricao text(20) | não | Descrição da tarefa. |
| dData | text hHora string cImportante string 1(5) | não | Indica se a tarefa é importante (S/N). |
| cUrgente | string(1) | não | Indica se a tarefa é urgente (S/N). |
| cSituacao | string(40) | não | Situação da tarefa. Para métodos de criação e edição: Como default será utilizado "Pendente". Pode ser: pendente (Pendente) em-execucao (Em execução) realizada (Realizada) |
| nCodAtividade | integer | não | Código do tipo de tarefa vinculado. Para métodos de criação e edição: Para obter os tipos de tarefa, utilize o método ObterTiposTarefa da API: /api/v1/geral/tipostarefa/ |
| nCodNotif | integer nCodUserAtb integer | não | Código do usuário atribuído. Para método de criação: Para método de edição: Para obter os possíveis usuários para alocar a tarefa, utilize o método ListarUsuarios da API: /api/v1/geral/usuarios/ |

### tarefas_alterartarefa_response

AlterarTarefa Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodStatus | string cDesStatus text nCodTarefa integer(4) | não | Código único da tarefa. |

### tarefas_consultartarefa_request

ConsultarTarefa Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTarefa | integer | não | Código único da tarefa. |

### tarefas_consultartarefa_response

ConsultarTarefa Response

### tarefas_excluirtarefa_request

ExcluirTarefa Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTarefa | integer | não | Código único da tarefa. |

### tarefas_excluirtarefa_response

ExcluirTarefa Response

### tarefas_incluirtarefa_request

IncluirTarefa Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntTarefa | string cOrigem string 20(20) | não | Origem da tarefa. Para método de criação: Pode ser: oportunidade geral cliente produto servico pedido-venda pedido-compra pedido-importacao contas-pagar contas-receber ordem-producao ordem-servico contrato-servico |
| nCodDoc | integer | não | Id do documento vinculado a tarefa. Esse campo varia conforme a origem da tarefa. Ele permite vincular a tarefa a um documento específico, seja ele relacionado a uma oportunidade, contas a pagar, contas a receber, entre outros. Exemplo: Se a origem da tarefa for "pedido-compra", esse campo reflete o código do pedido de compra. Se a origem da tarefa for "contas-receber", esse campo reflete o código da conta a receber. No cadastro de uma tarefa, quando a origem for "geral", não é permitido informar esse campo. |
| cDescricao | text | não | Descrição da tarefa. |
| dData | text hHora string cImportante string 1(5) | não | Indica se a tarefa é importante (S/N). |
| cUrgente | string(1) | não | Indica se a tarefa é urgente (S/N). |
| cSituacao | string(40) | não | Situação da tarefa. Para métodos de criação e edição: Como default será utilizado "Pendente". Pode ser: pendente (Pendente) em-execucao (Em execução) realizada (Realizada) |
| nCodAtividade | integer | não | Código do tipo de tarefa vinculado. Para métodos de criação e edição: Para obter os tipos de tarefa, utilize o método ObterTiposTarefa da API: /api/v1/geral/tipostarefa/ |
| nCodNotif | integer nCodUserAtb integer | não | Código do usuário atribuído. Para método de criação: Para método de edição: Para obter os possíveis usuários para alocar a tarefa, utilize o método ListarUsuarios da API: /api/v1/geral/usuarios/ |

### tarefas_incluirtarefa_response

IncluirTarefa Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodStatus | string cDesStatus text nCodTarefa integer(4) | não | Código único da tarefa. |

### tarefas_listartarefas_request

ListarTarefas Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer nRegPorPagina integer cOrigem string(20) | não | Origem da tarefa. Para método de criação: Pode ser: oportunidade geral cliente produto servico pedido-venda pedido-compra pedido-importacao contas-pagar contas-receber ordem-producao ordem-servico contrato-servico |
| cImportante | string(1) | não | Indica se a tarefa é importante (S/N). |
| cUrgente | string(1) | não | Indica se a tarefa é urgente (S/N). |
| cSituacao | string(40) | não | Situação da tarefa. Para métodos de criação e edição: Como default será utilizado "Pendente". Pode ser: pendente (Pendente) em-execucao (Em execução) realizada (Realizada) |
| cIntervalo | string(30) | não | Filtrar tarefas a partir de intervalos específicos. Quando preenchida essa tag, não informar as tags 'dDataInicial' e 'dDataFinal' Pode ser: hoje semana-atual proxima-semana mes (mês atual) |
| dDataInicial | string(10) | não | Filtrar tarefas a partir dessa data |
| dDataFinal | string(10) | não | Filtrar tarefas até essa data |
| cCriadasPorMim | string(1) | não | Indica se deve retornar apenas as tarefas criadas pelo usuário (S/N). |
| cAtribuidasAMim | string(1) | não | Indica se deve retornar apenas as tarefas atribuídas ao usuário (S/N). |
| nCodDoc | integer | não | Id do documento vinculado a tarefa. Esse campo varia conforme a origem da tarefa. Ele permite vincular a tarefa a um documento específico, seja ele relacionado a uma oportunidade, contas a pagar, contas a receber, entre outros. Exemplo: Se a origem da tarefa for "pedido-compra", esse campo reflete o código do pedido de compra. Se a origem da tarefa for "contas-receber", esse campo reflete o código da conta a receber. No cadastro de uma tarefa, quando a origem for "geral", não é permitido informar esse campo. |
| cOrdenarPor | string(100) | não | Ordem de exibição dos dados. Quando não preenchido o padrão será por código Pode ser: codigo codint data descricao |
| cOrdemDesc | string(1) | não | Indica se a ordem de exibição é decrescente (S/N). Caso não informado, o padrão é "N". |

### tarefas_listartarefas_response

ListarTarefas Response

### tarefas_obtercalendariotarefas_request

ObterCalendarioTarefas Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dDataInicial | string(10) | não | Filtrar tarefas a partir dessa data |
| dDataFinal | string(10) | não | Filtrar tarefas até essa data |
| cOrigem | string(20) | não | Origem da tarefa. Para método de criação: Pode ser: oportunidade geral cliente produto servico pedido-venda pedido-compra pedido-importacao contas-pagar contas-receber ordem-producao ordem-servico contrato-servico |
| cCriadasPorMim | string(1) | não | Indica se deve retornar apenas as tarefas criadas pelo usuário (S/N). |
| cAtribuidasAMim | string(1) | não | Indica se deve retornar apenas as tarefas atribuídas ao usuário (S/N). |

### tarefas_obtercalendariotarefas_response

ObterCalendarioTarefas Response

### tarefas_obterresumotarefas_request

ObterResumoTarefas Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cApenasResumo | string cOrigem string 20(1) | não | Origem da tarefa. Para método de criação: Pode ser: oportunidade geral cliente produto servico pedido-venda pedido-compra pedido-importacao contas-pagar contas-receber ordem-producao ordem-servico contrato-servico |
| cCriadasPorMim | string(1) | não | Indica se deve retornar apenas as tarefas criadas pelo usuário (S/N). |
| cAtribuidasAMim | string(1) | não | Indica se deve retornar apenas as tarefas atribuídas ao usuário (S/N). |

### tarefas_obterresumotarefas_response

ObterResumoTarefas Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodStatus | string cDesStatus text dData string 10(4) | não | Data relacionada à consulta ou ao agrupamento de tarefas. |

### tarefas_obtertotaltarefas_request

ObterTotalTarefas Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cOrigem | string(20) | não | Origem da tarefa. Para método de criação: Pode ser: oportunidade geral cliente produto servico pedido-venda pedido-compra pedido-importacao contas-pagar contas-receber ordem-producao ordem-servico contrato-servico |
| nCodDoc | integer | não | Id do documento vinculado a tarefa. Esse campo varia conforme a origem da tarefa. Ele permite vincular a tarefa a um documento específico, seja ele relacionado a uma oportunidade, contas a pagar, contas a receber, entre outros. Exemplo: Se a origem da tarefa for "pedido-compra", esse campo reflete o código do pedido de compra. Se a origem da tarefa for "contas-receber", esse campo reflete o código da conta a receber. No cadastro de uma tarefa, quando a origem for "geral", não é permitido informar esse campo. |

### tarefas_obtertotaltarefas_response

ObterTotalTarefas Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodStatus | string cDesStatus text nTarefas integer(4) | não | Número de tarefas. |
