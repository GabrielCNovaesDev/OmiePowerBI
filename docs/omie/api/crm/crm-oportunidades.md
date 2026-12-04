# Oportunidades — `oportunidades`

> Fonte: https://app.omie.com.br/api/v1/crm/oportunidades/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** CRM
- **Descrição:** Cria/edita/consulta Oportunidades
- **Endpoint:** `POST https://app.omie.com.br/api/v1/crm/oportunidades/`
- **Versão:** v1
- **Métodos:** `AlterarOportunidade`, `ConsultarOportunidade`, `ExcluirOportunidade`, `IncluirOportunidade`, `ListarOportunidades`, `UpsertOportunidade`

## Métodos

### AlterarOportunidade

| Parâmetro | Tipo | Descrição |
|---|---|---|
| oportunidades_alteraroportunidade_request | [oportunidades_alteraroportunidade_request](#oportunidades_alteraroportunidade_request) | AlterarOportunidade Request |

**Retorno:** oportunidades_alteraroportunidade_response — AlterarOportunidade Response

Exemplo de `param`:

```json
{
"identificacao": {
"nCodOp": 7654321,
"cDesOp": "Implantacao Omie - Cliente XYZ (revisado)"
}
}
```

### ConsultarOportunidade

Consulta de oportunidade.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| oportunidades_consultaroportunidade_request | [oportunidades_consultaroportunidade_request](#oportunidades_consultaroportunidade_request) | ConsultarOportunidade Request |

**Retorno:** oportunidades_consultaroportunidade_response — ConsultarOportunidade Response

Exemplo de `param`:

```json
{
"nCodOp": 7654321
}
```

### ExcluirOportunidade

| Parâmetro | Tipo | Descrição |
|---|---|---|
| oportunidades_excluiroportunidade_request | [oportunidades_excluiroportunidade_request](#oportunidades_excluiroportunidade_request) | ExcluirOportunidade Request |

**Retorno:** oportunidades_excluiroportunidade_response — ExcluirOportunidade Response

Exemplo de `param`:

```json
{
"nCodOp": 7654321
}
```

### IncluirOportunidade

Incluir uma oportunidade.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| oportunidades_incluiroportunidade_request | [oportunidades_incluiroportunidade_request](#oportunidades_incluiroportunidade_request) | IncluirOportunidade Request |

**Retorno:** oportunidades_incluiroportunidade_response — IncluirOportunidade Response

Exemplo de `param`:

```json
{
"identificacao": {
"cCodIntOp": "OP-0001",
"cDesOp": "Implantacao Omie - Cliente XYZ",
"nCodContato": 123456,
"nCodSolucao": 123,
"nCodOrigem": 456
},
"ticket": {
"nProdutos": 1500.0,
"nMeses": 12
}
}
```

### ListarOportunidades

Lista de oportunidades.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| oportunidades_listaroportunidades_request | [oportunidades_listaroportunidades_request](#oportunidades_listaroportunidades_request) | ListarOportunidades Request |

**Retorno:** oportunidades_listaroportunidades_response — ListarOportunidades Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 20
}
```

### UpsertOportunidade

Upsert de oportunidade.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| oportunidades_upsertoportunidade_request | [oportunidades_upsertoportunidade_request](#oportunidades_upsertoportunidade_request) | UpsertOportunidade Request |

**Retorno:** oportunidades_upsertoportunidade_response — UpsertOportunidade Response

Exemplo de `param`:

```json
{
"identificacao": {
"cCodIntOp": "OP0001",
"cDesOp": "Implantacao Omie - Cliente XYZ"
}
}
```

## Tipos

### cadastros

Lista os cadastros encontrados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| identificacao | identificacao fasesStatus fasesStatus ticket ticket previsaoTemp previsaoTemp | não | Previsão e Temperatura |
| observacoes | observacoes outrasInf outrasInf envolvidos envolvidos concorrentes concorrentesArray tarefas tarefasArray | não | Lista de tarefas associadas. Só vem com exibir_detalhes=S. |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### concorrentes

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodConc | integer | não | Código do concorrente. (Gerado internamente, não é visualizado na tela) Corresponde ao nCodigo do ListarConcorrentes (crm/concorrentes). |
| cCodIntConc | string(20) | não | Código de integração do concorrente. (Utilizado em títulos criados via API, não é visualizado na tela) Na alteração, localiza o concorrente já vinculado à oportunidade, com prioridade sobre nCodConc: se existir, é atualizado; se não existir, é incluído. |
| cObservacao | text | não | Observação do Concorrente. No ListarOportunidades, só vem com exibir_obs=S. |

### concorrentesArray

Este parâmetro é um array do tipo concorrentes

Lista de concorrentes

### envolvidos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodFinder | integer | não | Código do Finder. (Gerado internamente, não é visualizado na tela) Corresponde ao nCodigo do ListarFinders (crm/finders). |
| nCodParceiro | integer | não | Código do parceiro. Corresponde ao nCodigo do ListarParceiros (crm/parceiros), que traz parceiros e equipes. |
| nCodPrevenda | integer | não | Código da prevenda. (Gerado internamente, não é visualizado na tela) Código de um usuário do CRM: corresponde ao nCodigo do ListarUsuarios (crm/usuarios). |

### fasesStatus

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodFase | integer | não | Código da fase. (Gerado internamente, não é visualizado na tela) Corresponde ao nCodigo do ListarFases (crm/fases). Na inclusão, sem ele a oportunidade entra na primeira fase do funil. |
| nCodStatus | integer | não | Código do status. (Gerado internamente, não é visualizado na tela) Corresponde ao nCodigo do ListarStatus (crm/status), e não à letra usada no filtro status do ListarOportunidades. Na inclusão, sem ele vale o status de situação Ativo. |
| nCodMotivo | integer | não | Código do motivo. (Gerado internamente, não é visualizado na tela) Corresponde ao nCodigo do ListarMotivos (crm/motivos). |
| dNovoLead | string(10) | não | Data do Novo Lead. Data, no formato dd/mm/aaaa, em que a oportunidade entrou na fase de ordem 1 do funil (nOrdem do ListarFases), seja qual for o nome dado à fase. Na inclusão, sem ela vale a data do dia. |
| dQualificacao | string(10) | não | Data da Qualificação. Data, no formato dd/mm/aaaa, em que a oportunidade entrou na fase de ordem 2 do funil (nOrdem do ListarFases), seja qual for o nome dado à fase. |
| dTreinamento | string(10) | não | Data de Treinamento. Data, no formato dd/mm/aaaa, em que a oportunidade entrou na fase de ordem 3 do funil (nOrdem do ListarFases), seja qual for o nome dado à fase. |
| dShowRoom | string(10) | não | Data de ShowRoom. Data, no formato dd/mm/aaaa, em que a oportunidade entrou na fase de ordem 4 do funil (nOrdem do ListarFases), seja qual for o nome dado à fase. |
| dProjeto | string(10) | não | Data de projeto. Data, no formato dd/mm/aaaa, em que a oportunidade entrou na fase de ordem 5 do funil (nOrdem do ListarFases), seja qual for o nome dado à fase. |
| dConclusao | string(10) | não | Data de conclusão. Data, no formato dd/mm/aaaa, em que a oportunidade entrou na fase de ordem 6 do funil (nOrdem do ListarFases), seja qual for o nome dado à fase. |

### identificacao

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodOp | integer | não | Código da oportunidade. (Gerado internamente, não é visualizado na tela) Atribuído automaticamente na inclusão e devolvido em nCodOp da resposta do IncluirOportunidade. Para alterar, consultar ou excluir, informe nCodOp ou cCodIntOp, só um dos dois. |
| cCodIntOp | text | não | Código de integração da oportunidade. (Utilizado em títulos criados via API, não é visualizado na tela) Obrigatório na inclusão, com até 20 caracteres, e não pode repetir o de outra oportunidade. Depois de incluído, serve para localizar a oportunidade e não muda na alteração. |
| cDesOp | string(100) | não | Descrição da oportunidade. Obrigatório na inclusão, com até 100 caracteres, e não pode repetir a descrição de outra oportunidade da empresa. |
| nCodContato | integer | não | Código do contato da oportunidade. Obrigatório na inclusão: a oportunidade sempre tem um contato, como na tela. Corresponde a identificacao.nCod do ListarContatos (crm/contatos). |
| nCodSolucao | integer | não | Código da solução. (Gerado internamente, não é visualizado na tela) Obrigatório na inclusão. Corresponde ao nCodigo do ListarSolucoes (crm/solucoes). |
| nCodOrigem | integer | não | Código da origem. (Gerado internamente, não é visualizado na tela) Obrigatório na inclusão. Corresponde ao nCodigo do ListarOrigens (crm/origens); origem inativa é recusada. |
| nCodConta | integer | não | Código da conta. (Gerado internamente, não é visualizado na tela) Corresponde a identificacao.nCod do ListarContas (crm/contas). Opcional na inclusão: sem ele, a oportunidade vai para a conta padrão de pessoa física do vendedor. Conta bloqueada é recusada. |
| nCodVendedor | integer | não | Código do vendedor. (Gerado internamente, não é visualizado na tela) Código do vendedor do CRM: corresponde ao nCodigo do ListarUsuarios (crm/usuarios). Na inclusão, sem ele o vendedor é o usuário da chamada. |
| cNumOp | string(20) | não | Número da oportunidade. Na inclusão, sem ele a oportunidade é numerada automaticamente. Não aceita os caracteres e não pode repetir o de outra oportunidade. |

### lista_papeis

Lista de Papeis

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cDescricaoPapel | string(20) | não | Descrição do Papel. |
| nOrdemPapel | integer | não | Ordem do Papel. |

### lista_papeisArray

Este parâmetro é um array do tipo lista_papeis

Lista de lista_papeis

### lista_tickets

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cDescricaoTicket | string(20) | não | Descrição do ticket. |
| nOrdemTicket | integer | não | Ordem do Ticket. |

### lista_ticketsArray

Este parâmetro é um array do tipo lista_tickets

Lista de lista_tickets

### observacoes

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cObs | text | não | Observações da Oportunidade No ConsultarOportunidade vem sempre; no ListarOportunidades, só com exibir_obs=S. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### oportunidades_alteraroportunidade_request

AlterarOportunidade Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| identificacao | identificacao fasesStatus fasesStatus ticket ticket previsaoTemp previsaoTemp | não | Previsão e Temperatura |

### oportunidades_alteraroportunidade_response

AlterarOportunidade Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodOp | integer | não | Código da oportunidade. (Gerado internamente, não é visualizado na tela) Atribuído automaticamente na inclusão e devolvido em nCodOp da resposta do IncluirOportunidade. Para alterar, consultar ou excluir, informe nCodOp ou cCodIntOp, só um dos dois. |
| cCodIntOp | text | não | Código de integração da oportunidade. (Utilizado em títulos criados via API, não é visualizado na tela) Obrigatório na inclusão, com até 20 caracteres, e não pode repetir o de outra oportunidade. Depois de incluído, serve para localizar a oportunidade e não muda na alteração. |
| cCodStatus | string(4) | não | Código do Status |
| cDesStatus | text | não | Descrição do Status |

### oportunidades_consultaroportunidade_request

ConsultarOportunidade Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodOp | integer | não | Código da oportunidade. (Gerado internamente, não é visualizado na tela) Atribuído automaticamente na inclusão e devolvido em nCodOp da resposta do IncluirOportunidade. Para alterar, consultar ou excluir, informe nCodOp ou cCodIntOp, só um dos dois. |
| cCodIntOp | text | não | Código de integração da oportunidade. (Utilizado em títulos criados via API, não é visualizado na tela) Obrigatório na inclusão, com até 20 caracteres, e não pode repetir o de outra oportunidade. Depois de incluído, serve para localizar a oportunidade e não muda na alteração. |

### oportunidades_consultaroportunidade_response

ConsultarOportunidade Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| identificacao | identificacao fasesStatus fasesStatus ticket ticket previsaoTemp previsaoTemp | não | Previsão e Temperatura |

### oportunidades_excluiroportunidade_request

ExcluirOportunidade Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodOp | integer | não | Código da oportunidade. (Gerado internamente, não é visualizado na tela) Atribuído automaticamente na inclusão e devolvido em nCodOp da resposta do IncluirOportunidade. Para alterar, consultar ou excluir, informe nCodOp ou cCodIntOp, só um dos dois. |
| cCodIntOp | text | não | Código de integração da oportunidade. (Utilizado em títulos criados via API, não é visualizado na tela) Obrigatório na inclusão, com até 20 caracteres, e não pode repetir o de outra oportunidade. Depois de incluído, serve para localizar a oportunidade e não muda na alteração. |

### oportunidades_excluiroportunidade_response

ExcluirOportunidade Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodOp | integer | não | Código da oportunidade. (Gerado internamente, não é visualizado na tela) Atribuído automaticamente na inclusão e devolvido em nCodOp da resposta do IncluirOportunidade. Para alterar, consultar ou excluir, informe nCodOp ou cCodIntOp, só um dos dois. |
| cCodIntOp | text | não | Código de integração da oportunidade. (Utilizado em títulos criados via API, não é visualizado na tela) Obrigatório na inclusão, com até 20 caracteres, e não pode repetir o de outra oportunidade. Depois de incluído, serve para localizar a oportunidade e não muda na alteração. |
| cCodStatus | string(4) | não | Código do Status |
| cDesStatus | text | não | Descrição do Status |

### oportunidades_incluiroportunidade_request

IncluirOportunidade Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| identificacao | identificacao fasesStatus fasesStatus ticket ticket previsaoTemp previsaoTemp | não | Previsão e Temperatura |

### oportunidades_incluiroportunidade_response

IncluirOportunidade Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodOp | integer | não | Código da oportunidade. (Gerado internamente, não é visualizado na tela) Atribuído automaticamente na inclusão e devolvido em nCodOp da resposta do IncluirOportunidade. Para alterar, consultar ou excluir, informe nCodOp ou cCodIntOp, só um dos dois. |
| cCodIntOp | text | não | Código de integração da oportunidade. (Utilizado em títulos criados via API, não é visualizado na tela) Obrigatório na inclusão, com até 20 caracteres, e não pode repetir o de outra oportunidade. Depois de incluído, serve para localizar a oportunidade e não muda na alteração. |
| cCodStatus | string(4) | não | Código do Status |
| cDesStatus | text | não | Descrição do Status |

### oportunidades_listaroportunidades_request

ListarOportunidades Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. O limite é de 100 registros por página; valor acima de 100 ou não informado é considerado como 100. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API Informe "N" para listar as oportunidades de todas as origens. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Aceita CODIGO (padrão, pela ordem de identificacao.nCodOp) ou DESCRICAO (pela ordem de identificacao.cDesOp); outro valor é recusado. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. S ou N; o padrão é N. |
| email_vendedor | text | não | E-Mail do Vendedor E-mail do vendedor no cadastro de usuários do CRM (ListarUsuarios). Quando informado, define o vendedor do filtro no lugar de codigo_vendedor; e-mail não encontrado é recusado. |
| codigo_vendedor | integer | não | Código do Vendedor. Corresponde ao nCodigo do ListarUsuarios (crm/usuarios). Aplica a visão de oportunidades que esse vendedor tem no CRM. Para trazer só as oportunidades dele, envie também exibir_apenas_op_vendedor=S. |
| ano_previsao_inicial | string(4) | não | Ano de previsão inicial da oportunidade. Filtra por previsaoTemp.nAnoPrev, com 4 dígitos, junto com mes_previsao_inicial e mes_previsao_final. |
| ano_previsao_final | string(4) | não | Ano de previsão final da oportunidade. Filtra por previsaoTemp.nAnoPrev, com 4 dígitos, junto com mes_previsao_inicial e mes_previsao_final. |
| mes_previsao_inicial | string(2) | não | Mês de previsão inicial da oportunidade. Filtra por previsaoTemp.nMesPrev (1 a 12), junto com ano_previsao_inicial e ano_previsao_final. |
| mes_previsao_final | string(2) | não | Mês de previsão final da oportunidade. Filtra por previsaoTemp.nMesPrev (1 a 12), junto com ano_previsao_inicial e ano_previsao_final. |
| data_inclusao_inicial | string(10) | não | Data de inclusão inicial da oportunidade. Filtra por outrasInf.dInclusao, no formato dd/mm/aaaa. |
| data_inclusao_final | string(10) | não | Data de inclusão final da oportunidade. Filtra por outrasInf.dInclusao, no formato dd/mm/aaaa. |
| hora_inclusao_inicial | string(8) | não | Hora de inclusão inicial. Filtra por outrasInf.hInclusao e só é aplicada junto com data_inclusao_inicial e data_inclusao_final. |
| hora_inclusao_final | string(8) | não | Hora de inclusão final. Filtra por outrasInf.hInclusao e só é aplicada junto com data_inclusao_inicial e data_inclusao_final. |
| data_alteracao_inicial | string(10) | não | Data de alteração inicial. Filtra por outrasInf.dAlteracao, no formato dd/mm/aaaa. |
| data_alteracao_final | string(10) | não | Data de alteração final Filtra por outrasInf.dAlteracao, no formato dd/mm/aaaa. |
| hora_alteracao_inicial | string(8) | não | Hora de alteração inicial Filtra por outrasInf.hAlteracao e só é aplicada junto com data_alteracao_inicial e data_alteracao_final. |
| hora_alteracao_final | string(8) | não | Hora de alteração final. Filtra por outrasInf.hAlteracao e só é aplicada junto com data_alteracao_inicial e data_alteracao_final. |
| status | string(20) | não | Status da oportunidade. Pode ser: A - Ativo C - Cancelado P - Perdido S - Suspenso V - Conquistado Para informar mais de um status utilize virgulas. |
| fase | integer | não | Código da fase da oportunidade. Corresponde ao nCodigo do ListarFases (crm/fases) e filtra por fasesStatus.nCodFase. |
| motivo | integer | não | Código do motivo. Corresponde ao nCodigo do ListarMotivos (crm/motivos) e filtra por fasesStatus.nCodMotivo. |
| exibir_detalhes | string(1) | não | Exibe os detalhes da oportunidade. S ou N (padrão N). Com S, a resposta inclui o bloco tarefas. |
| exibir_apenas_op_vendedor | string(1) | não | Exibir apenas as oportunidades que pertencem ao vendedor selecionado. Ativando esse filtro os vendedores com credenciais para visualizar todas as oportunidades passam a se comportam como um usuário comum, que tem acesso apenas as suas próprias oportunidades. Vale junto com codigo_vendedor ou email_vendedor. Com S, a lista traz só as oportunidades em que identificacao.nCodVendedor é esse vendedor. |
| filtrar_por_descricao | string(100) | não | Descrição da oportunidade. Procura o texto em qualquer parte de identificacao.cDesOp. |
| filtrar_por_conta | integer | não | Código da conta. (Gerado internamente, não é visualizado na tela) Corresponde a identificacao.nCod do ListarContas (crm/contas) e filtra por identificacao.nCodConta. |
| exibir_obs | string(1) | não | Exibir as observações da oportunidade (S/N). Preencher com "S" ou "N". Com S, a resposta traz observacoes.cObs e concorrentes.cObservacao; com N (padrão), os dois vêm vazios. |

### oportunidades_listaroportunidades_response

ListarOportunidades Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| total_de_paginas | integer | não | Número total de páginas |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | Total de registros encontrados. |
| cadastros | cadastrosArray | não | Lista os cadastros encontrados. |
| lista_papeis | lista_papeisArray | não | Lista de Papeis |
| lista_tickets | lista_ticketsArray | não | Lista de descrições dos títulos. |

### oportunidades_upsertoportunidade_request

UpsertOportunidade Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| identificacao | identificacao fasesStatus fasesStatus ticket ticket previsaoTemp previsaoTemp | não | Previsão e Temperatura |

### oportunidades_upsertoportunidade_response

UpsertOportunidade Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodOp | integer | não | Código da oportunidade. (Gerado internamente, não é visualizado na tela) Atribuído automaticamente na inclusão e devolvido em nCodOp da resposta do IncluirOportunidade. Para alterar, consultar ou excluir, informe nCodOp ou cCodIntOp, só um dos dois. |
| cCodIntOp | text | não | Código de integração da oportunidade. (Utilizado em títulos criados via API, não é visualizado na tela) Obrigatório na inclusão, com até 20 caracteres, e não pode repetir o de outra oportunidade. Depois de incluído, serve para localizar a oportunidade e não muda na alteração. |
| cCodStatus | string(4) | não | Código do Status |
| cDesStatus | text | não | Descrição do Status |

### outrasInf

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTipo | integer | não | Código do tipo. Corresponde ao nCodigo do ListarTipos (crm/tipos). Na inclusão, é obrigatório quando o bloco outrasInf é enviado; sem o bloco, vale o tipo Cliente Novo. |
| cEmailOp | string(100) | não | E-mail da oportunidade. Gerado automaticamente na inclusão; o valor enviado é ignorado. |
| dInclusao | string(10) | não | Data de inclusão da oportunidade. Preenchido automaticamente; o valor enviado é ignorado. Data no formato dd/mm/aaaa. |
| hInclusao | string(8) | não | Hora de inclusão da oportunidade. Preenchido automaticamente; o valor enviado é ignorado. |
| dAlteracao | string(10) | não | Data de alteração da oportunidade. Preenchido automaticamente; o valor enviado é ignorado. Data no formato dd/mm/aaaa. |
| hAlteracao | string(8) | não | Hora de alteração da oportunidade. Preenchido automaticamente; o valor enviado é ignorado. |

### previsaoTemp

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nTemperatura | integer | não | Temperatura Aceita 10, 25, 40, 60, 80, 90 ou 100. Na inclusão, sem ela vale 10. |
| nMesPrev | integer | não | Mês de previsão de fechamento. De 1 a 12. Na inclusão, sem ele vale o mês de daqui a 20 dias. Mês e ano de previsão não podem ficar antes do mês atual. |
| nAnoPrev | integer | não | Ano de previsão de fechamento. Ano com 4 dígitos, igual ou posterior ao ano atual. Na inclusão, sem ele vale o ano de daqui a 20 dias. |

### tarefas

Lista de tarefas associadas.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntTarefa | string(20) | não | Código de Integração da Tarefa. |
| cDescricaoTarefa | text | não | Descrição da Tarefa. |
| cDataTarefa | string(10) | não | Data da Tarefa. |
| cHoraTarefa | string(5) | não | Hora da Tarefa. |
| cImportante | string(1) | não | Tarefa está definida como "Importante": S/N. |
| cEmExecucao | string(1) | não | Tarefa está definida como "Em Execução": S/N |
| cRealizada | string(1) | não | Tarefa está definida como "Realizada": S/N |
| cUrgente | string(1) | não | Tarefa está definida como "Urgente": S/N |
| nCodAtividade | integer | não | Código do Atividade. |
| cDesAtividade | string(40) | não | Descrição da Atividade. |
| nCodNotificacao | integer | não | Código da Notificação. |
| cDesNotificacao | string(20) | não | Descrição da Notificação. |
| nCodUsuario | integer | não | Código do usuário. Corresponde ao nCodigo do ListarUsuarios (crm/usuarios). |
| cNomUsuario | string(100) | não | Nome do usuário. |
| cEmailUsuario | string(200) | não | E-mail do usuário. |

### tarefasArray

Este parâmetro é um array do tipo tarefas

Lista de tarefas

### ticket

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nProdutos | decimal | não | Valor de produtos. Entra no cálculo de nTicket (nProdutos + nServicos + nRecorrencia × nMeses). Na alteração, o valor enviado substitui o gravado, inclusive 0, e o total é recalculado com os valores já gravados dos demais campos. |
| nServicos | decimal | não | Valor de serviços. Entra no cálculo de nTicket (nProdutos + nServicos + nRecorrencia × nMeses). Na alteração, o valor enviado substitui o gravado, inclusive 0, e o total é recalculado com os valores já gravados dos demais campos. |
| nRecorrencia | decimal | não | Valor da recorrência. Entra no cálculo de nTicket (nProdutos + nServicos + nRecorrencia × nMeses). Na alteração, o valor enviado substitui o gravado, inclusive 0, e o total é recalculado com os valores já gravados dos demais campos. |
| nMeses | integer | não | Meses de contrato. Entra no cálculo de nTicket (nProdutos + nServicos + nRecorrencia × nMeses). Na alteração, o valor enviado substitui o gravado, inclusive 0, e o total é recalculado com os valores já gravados dos demais campos. Não pode passar do limite de meses configurado no CRM. |
| nTicket | decimal | não | Valor do ticket calculado. (Calculado automaticamente) O valor enviado é ignorado. Para mudar o total, altere nProdutos, nServicos, nRecorrencia ou nMeses. |
