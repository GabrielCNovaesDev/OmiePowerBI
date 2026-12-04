# Contas a Receber - Lançamentos — `LancamentoContaReceber`

> Fonte: https://app.omie.com.br/api/v1/financas/contareceber/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Finanças
- **Descrição:** Cria/edita/consulta títulos a receber
- **Endpoint:** `POST https://app.omie.com.br/api/v1/financas/contareceber/`
- **Versão:** v1
- **Métodos:** `AlterarContaCorrenteRecebimento`, `AlterarContaReceber`, `AlterarDistribuicaoDepartamento`, `CancelarContaReceber`, `CancelarRecebimento`, `ConciliarRecebimento`, `ConsultarContaReceber`, `DesconciliarRecebimento`, `ExcluirContaReceber`, `ExcluirDistribuicaoDepartamento`, `IncluirContaReceber`, `IncluirContaReceberPorLote`, `IncluirDistribuicaoDepartamento`, `LancarRecebimento`, `ListarContasReceber`, `ListarRecebimentosRealizados`, `UpsertContaReceber`, `UpsertContaReceberPorLote`

## Métodos

### AlterarContaCorrenteRecebimento

| Parâmetro | Tipo | Descrição |
|---|---|---|
| conta_receber_alterar_conta_corrente_recebimento | [conta_receber_alterar_conta_corrente_recebimento](#conta_receber_alterar_conta_corrente_recebimento) | AlterarContaCorrenteRecebimento Request |

**Retorno:** lancamentocontareceber_alterarcontacorrenterecebimento_response — AlterarContaCorrenteRecebimento Response

Exemplo de `param`:

```json
{
"codigo_baixa": 1790775001,
"codigo_conta_corrente": 4243125
}
```

### AlterarContaReceber

Altera um conta a receber

| Parâmetro | Tipo | Descrição |
|---|---|---|
| conta_receber_cadastro | [conta_receber_cadastro](#conta_receber_cadastro) | ConsultarContaReceber Response |

**Retorno:** conta_receber_cadastro_response — CancelarContaReceber Response

Exemplo de `param`:

```json
{
"codigo_lancamento_integracao": "1790774979",
"codigo_cliente_fornecedor": 4214850,
"data_vencimento": "30/09/2026",
"valor_documento": 100.00,
"codigo_categoria": "1.01.02",
"data_previsao": "30/09/2026",
"id_conta_corrente": 4243124
}
```

### AlterarDistribuicaoDepartamento

| Parâmetro | Tipo | Descrição |
|---|---|---|
| rateio_cadastro | [rateio_cadastro](#rateio_cadastro) | AlterarDistribuicaoDepartamento Request |

**Retorno:** conta_receber_cadastro_chave — CancelarContaReceber Request

Exemplo de `param`:

```json
{
"chave_lancamento": 123456,
"codigo_departamento": "1.01",
"percentual_rateio": 30.0,
"valor": 90.0
}
```

### CancelarContaReceber

| Parâmetro | Tipo | Descrição |
|---|---|---|
| conta_receber_cadastro_chave | [conta_receber_cadastro_chave](#conta_receber_cadastro_chave) | CancelarContaReceber Request |

**Retorno:** conta_receber_cadastro_response — CancelarContaReceber Response

Exemplo de `param`:

```json
{
"chave_lancamento": 0
}
```

### CancelarRecebimento

Efetua o cancelamento de um recebimento de Contas a Receber.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| conta_receber_cancelar_recebimento | [conta_receber_cancelar_recebimento](#conta_receber_cancelar_recebimento) | CancelarRecebimento Request |

**Retorno:** conta_receber_cancelar_recebimento_resposta — CancelarRecebimento Response

Exemplo de `param`:

```json
{
"codigo_baixa": 0
}
```

### ConciliarRecebimento

| Parâmetro | Tipo | Descrição |
|---|---|---|
| conta_receber_conciliar_request | [conta_receber_conciliar_request](#conta_receber_conciliar_request) | DesconciliarRecebimento Request |

**Retorno:** conta_receber_conciliar_response — DesconciliarRecebimento Response

Exemplo de `param`:

```json
{
"codigo_baixa": 0
}
```

### ConsultarContaReceber

Consulta uma Conta a Receber

| Parâmetro | Tipo | Descrição |
|---|---|---|
| lcrChave | [lcrChave](#lcrchave) | ConsultarContaReceber Request |

**Retorno:** conta_receber_cadastro — ConsultarContaReceber Response

Exemplo de `param`:

```json
{
"codigo_lancamento_omie": 0,
"codigo_lancamento_integracao": ""
}
```

### DesconciliarRecebimento

Desconciliar o Recebimento

| Parâmetro | Tipo | Descrição |
|---|---|---|
| conta_receber_conciliar_request | [conta_receber_conciliar_request](#conta_receber_conciliar_request) | DesconciliarRecebimento Request |

**Retorno:** conta_receber_conciliar_response — DesconciliarRecebimento Response

Exemplo de `param`:

```json
{
"codigo_baixa": 0
}
```

### ExcluirContaReceber

Exclui uma conta a receber

| Parâmetro | Tipo | Descrição |
|---|---|---|
| conta_receber_cadastro_chave | [conta_receber_cadastro_chave](#conta_receber_cadastro_chave) | CancelarContaReceber Request |

**Retorno:** conta_receber_cadastro_response — CancelarContaReceber Response

Exemplo de `param`:

```json
{
"chave_lancamento": 0
}
```

### ExcluirDistribuicaoDepartamento

| Parâmetro | Tipo | Descrição |
|---|---|---|
| conta_receber_cadastro_chave | [conta_receber_cadastro_chave](#conta_receber_cadastro_chave) | CancelarContaReceber Request |

**Retorno:** conta_receber_cadastro_response — CancelarContaReceber Response

Exemplo de `param`:

```json
{
"chave_lancamento": 123456,
"codigo_lancamento_integracao": "LANC0001"
}
```

### IncluirContaReceber

Inclui uma conta a Receber

| Parâmetro | Tipo | Descrição |
|---|---|---|
| conta_receber_cadastro | [conta_receber_cadastro](#conta_receber_cadastro) | ConsultarContaReceber Response |

**Retorno:** conta_receber_cadastro_response — CancelarContaReceber Response

Exemplo de `param`:

```json
{
"codigo_lancamento_integracao": "1790774979",
"codigo_cliente_fornecedor": 4214850,
"data_vencimento": "30/09/2026",
"valor_documento": 100.00,
"codigo_categoria": "1.01.02",
"data_previsao": "30/09/2026",
"id_conta_corrente": 4243124
}
```

### IncluirContaReceberPorLote

| Parâmetro | Tipo | Descrição |
|---|---|---|
| conta_receber_lote | [conta_receber_lote](#conta_receber_lote) | UpsertContaReceberPorLote Request |

**Retorno:** conta_receber_lote_response — UpsertContaReceberPorLote Response

Exemplo de `param`:

```json
{
"lote": 100,
"conta_receber_cadastro": [
{
"codigo_lancamento_integracao": "1790774979",
"codigo_cliente_fornecedor": 4214850,
"data_vencimento": "30/09/2026",
"valor_documento": 100.00,
"codigo_categoria": "1.01.02",
"data_previsao": "30/09/2026",
"id_conta_corrente": 4243124
},
{
"codigo_lancamento_integracao": "1790774979",
"codigo_cliente_fornecedor": 4214850,
"data_vencimento": "30/09/2026",
"valor_documento": 120.00,
"codigo_categoria": "1.01.02",
"data_previsao": "30/09/2026",
"id_conta_corrente": 4243124
}
]
}
```

### IncluirDistribuicaoDepartamento

| Parâmetro | Tipo | Descrição |
|---|---|---|
| rateio_cadastro | [rateio_cadastro](#rateio_cadastro) | AlterarDistribuicaoDepartamento Request |

**Retorno:** conta_receber_cadastro_chave — CancelarContaReceber Request

Exemplo de `param`:

```json
{
"chave_lancamento": 123456,
"codigo_departamento": "1.01",
"percentual_rateio": 50.0,
"valor": 150.0
}
```

### LancarRecebimento

| Parâmetro | Tipo | Descrição |
|---|---|---|
| conta_receber_lancar_recebimento | [conta_receber_lancar_recebimento](#conta_receber_lancar_recebimento) | LancarRecebimento Request |

**Retorno:** conta_receber_lancar_recebimento_resposta — LancarRecebimento Response

Exemplo de `param`:

```json
{
"codigo_lancamento": 0,
"codigo_baixa": 0,
"codigo_conta_corrente": 0,
"valor": 0,
"data": "",
"observacao": ""
}
```

### ListarContasReceber

Lista as contas a receber cadastradas.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| lcrListarRequest | [lcrListarRequest](#lcrlistarrequest) | ListarContasReceber Request |

**Retorno:** lcrListarResponse — ListarContasReceber Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 20,
"apenas_importado_api": "N"
}
```

### ListarRecebimentosRealizados

| Parâmetro | Tipo | Descrição |
|---|---|---|
| conta_receber_listar_recebimentos_realizados | [conta_receber_listar_recebimentos_realizados](#conta_receber_listar_recebimentos_realizados) | ListarRecebimentosRealizados Request |

**Retorno:** lancamentocontareceber_listarrecebimentosrealizados_response — ListarRecebimentosRealizados Response

Exemplo de `param`:

```json
{
"data_de": "30/11/2026",
"data_ate": "30/11/2026",
"codigo_conta_corrente": 4243124,
"usuario_inclusao": "maria@empresa.com.br",
"data_inclusao_de": "01/12/2026",
"hora_inclusao_de": "17:00:00",
"hora_inclusao_ate": "18:00:00",
"codigo_conta_corrente_destino": 4243125
}
```

### UpsertContaReceber

Executa o Upsert do Contas a receber

| Parâmetro | Tipo | Descrição |
|---|---|---|
| conta_receber_cadastro | [conta_receber_cadastro](#conta_receber_cadastro) | ConsultarContaReceber Response |

**Retorno:** conta_receber_cadastro_response — CancelarContaReceber Response

Exemplo de `param`:

```json
{
"codigo_lancamento_integracao": "1790774979",
"codigo_cliente_fornecedor": 4214850,
"data_vencimento": "30/09/2026",
"valor_documento": 100.00,
"codigo_categoria": "1.01.02",
"data_previsao": "30/09/2026",
"id_conta_corrente": 4243124
}
```

### UpsertContaReceberPorLote

Efetua o UPSERT do Contas a Receber por Lote.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| conta_receber_lote | [conta_receber_lote](#conta_receber_lote) | UpsertContaReceberPorLote Request |

**Retorno:** conta_receber_lote_response — UpsertContaReceberPorLote Response

Exemplo de `param`:

```json
{
"lote": 100,
"conta_receber_cadastro": [
{
"codigo_lancamento_integracao": "1790774979",
"codigo_cliente_fornecedor": 4214850,
"data_vencimento": "30/09/2026",
"valor_documento": 100.00,
"codigo_categoria": "1.01.02",
"data_previsao": "30/09/2026",
"id_conta_corrente": 4243124
},
{
"codigo_lancamento_integracao": "1790774979",
"codigo_cliente_fornecedor": 4214850,
"data_vencimento": "30/09/2026",
"valor_documento": 120.00,
"codigo_categoria": "1.01.02",
"data_previsao": "30/09/2026",
"id_conta_corrente": 4243124
}
]
}
```

## Tipos

### boleto

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cGerado | string(1) | não | Gerou boleto (S/N)? |
| dDtEmBol | string(10) | não | Data de emissão do boleto. |
| cNumBoleto | string(30) | não | Número do boleto. |
| cNumBancario | string(30) | não | Número bancário do boleto. |
| nPerJuros | decimal | não | Percentual de juros. |
| nPerMulta | decimal | não | Percentual de multa. |

### categorias

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_categoria | string(20) | não | Código da Categoria No formato com pontos, o codigo do ListarCategorias. Sem ela na inclusão, vale a primeira categoria de categorias. Na consulta e na listagem, vem vazia quando a conta está rateada em mais de uma categoria (veja categorias). |
| valor | decimal | não | Valor da categoria. Informe valor ou percentual; o outro é calculado pelo valor_documento. |
| percentual | decimal | não | Percentual da categoria Informe percentual ou valor; o outro é calculado pelo valor_documento. |

### categoriasArray

Este parâmetro é um array do tipo categorias

Lista de categorias

### conta_receber_alterar_conta_corrente_recebimento

AlterarContaCorrenteRecebimento Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_baixa | integer | não | Código do recebimento (codigo_baixa do LancarRecebimento ou da ListarRecebimentosRealizados). Tem preferência sobre codigo_baixa_integracao. |
| codigo_baixa_integracao | text | não | Código de integração do recebimento. |
| codigo_conta_corrente | integer | não | Código da conta corrente em que o recebimento está registrado. |

### conta_receber_cadastro

ConsultarContaReceber Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_lancamento_omie | integer | não | Chave do Lançamento Atribuído automaticamente na inclusão e devolvido na resposta. É o chave_lancamento de ExcluirContaReceber e CancelarContaReceber e o codigo_lancamento de LancarRecebimento. |
| codigo_lancamento_integracao | string(60) | não | Código do lançamento gerado pelo integrador. Não pode repetir entre contas a receber. Quando vem junto com codigo_lancamento_omie, é ele que localiza a conta. |
| codigo_cliente_fornecedor | integer | não | Código de Cliente / Fornecedor É o codigo_cliente_omie do ListarClientes e tem prioridade sobre codigo_cliente_fornecedor_integracao. |
| codigo_cliente_fornecedor_integracao | string(60) | não | Código do cliente informado pelo integrador. Usado quando codigo_cliente_fornecedor não é informado. |
| data_vencimento | string(10) | não | Data de Vencimento Aceita datas a partir de 1º de janeiro de cinco anos atrás. |
| valor_documento | decimal | não | Valor do Lançamento |
| codigo_categoria | string(20) | não | Código da Categoria No formato com pontos, o codigo do ListarCategorias. Sem ela na inclusão, vale a primeira categoria de categorias. Na consulta e na listagem, vem vazia quando a conta está rateada em mais de uma categoria (veja categorias). |
| categorias | categoriasArray | não | Rateio da conta entre categorias. Na inclusão e na alteração, só é gravado com duas ou mais categorias, sem repetir categoria; os percentuais precisam somar 100% e os valores, o valor_documento. Sem codigo_categoria na conta, a primeira categoria do rateio passa a ser a categoria da conta. Na consulta e na listagem, a conta sem rateio vem com um item só, com percentual 100. |
| data_previsao | string(10) | não | Data de Previsão de Pagamento/Recebimento Sem ela na inclusão, assume a data_vencimento. É a data que os status VENCEHOJE, AVENCER e ATRASADO do ListarContasReceber comparam com hoje. Aceita datas a partir de 1º de janeiro de cinco anos atrás. |
| id_conta_corrente | integer | não | Id da Conta Corrente É o nCodCC do ListarContasCorrentes. |
| numero_documento | string(20) | não | Número do Documento |
| numero_parcela | string(7) | não | Número da parcela "Formatada" como 999/999 Com repeticao, é recalculada como 001/total. |
| codigo_tipo_documento | string(5) | não | Código para o Tipo de Documento É o codigo do PesquisarTipoDocumento. Sem ele na inclusão, usa o tipo padrão do cliente ou 99999. |
| numero_documento_fiscal | string(20) | não | Número do Documento Fiscal |
| numero_pedido | string(15) | não | Número do Pedido |
| chave_nfe | string(44) | não | Chave de Acesso da NFE Informe os 44 dígitos da chave de acesso; os outros caracteres são removidos. |
| observacao | text | não | Observação No ListarContasReceber, vem quando exibir_obs é S. |
| codigo_barras_ficha_compensacao | string(70) | não | Código de Barras da Ficha de Compensação Só os dígitos são gravados. |
| codigo_cmc7_cheque | string(40) | não | Código CMC7 do Cheque |
| data_emissao | string(10) | não | Data de Emissão |
| id_origem | string(4) | não | Código da Origem. Informação localizada na Aba "Diversos" do Contas a Receber. Os valores disponíveis são: "APIR" - Integração de Conta a Receber "BARR" - Conta a Receber Importada por Código de Barras "CTER" - Parcela a Receber de um CT-e "DEVR" - Conta a Receber da Devolução ao Fornecedor "MANR" - Lançamento Manual de Conta a Receber "NFER" - Conta a Receber Importada de uma NF-e "RPTR" - Repetição de Contas a Receber "VENR" - Parcela a Receber de Vendas "XMLR" - Conta a Receber Importada de um arquivo XML Preenchido automaticamente: APIR na inclusão pela API e RPTR nas parcelas geradas pela repetição. |
| operacao | string(2) | não | Operação |
| valor_pis | decimal | não | Valor do PIS |
| retem_pis | string(1) | não | Indica que o Valor do PIS informado deve ser retido S desconta este imposto do valor recebido quando baixar_documento S é usado sem o bloco recebimento. Padrão N na inclusão. |
| valor_cofins | decimal | não | Valor do COFINS |
| retem_cofins | string(1) | não | Indica que o Valor do COFINS informado deve ser retido S desconta este imposto do valor recebido quando baixar_documento S é usado sem o bloco recebimento. Padrão N na inclusão. |
| valor_csll | decimal | não | Valor do CSLL |
| retem_csll | string(1) | não | Indica que o Valor do CSLL informado deve ser retido S desconta este imposto do valor recebido quando baixar_documento S é usado sem o bloco recebimento. Padrão N na inclusão. |
| valor_ir | decimal | não | Valor do Imposto de Renda |
| retem_ir | string(1) | não | Indica que o Valor do Imposto de Renda informado deve ser retido S desconta este imposto do valor recebido quando baixar_documento S é usado sem o bloco recebimento. Padrão N na inclusão. |
| valor_iss | decimal | não | Valor do ISS |
| retem_iss | string(1) | não | Indica que o Valor do ISS informado deve ser retido S desconta este imposto do valor recebido quando baixar_documento S é usado sem o bloco recebimento. Padrão N na inclusão. |
| valor_inss | decimal | não | Valor do INSS |
| retem_inss | string(1) | não | Indica que o Valor do INSS informado deve ser retido S desconta este imposto do valor recebido quando baixar_documento S é usado sem o bloco recebimento. Padrão N na inclusão. |
| bloqueado | string(1) | não | Bloquear lançamento (S/N) Com S, a conta passa a recusar AlterarContaReceber. |
| bloquear_baixa | string(1) | não | bloquear a baixa do lançamento Com S, LancarRecebimento recusa a baixa da conta. |
| importado_api | string(1) | não | Lançamento gerado pela API Para saber se a conta foi incluída pela API, use info.cImpAPI ou o filtro apenas_importado_api do ListarContasReceber. |
| baixar_documento | string(1) | não | Efetua a baixa automática do documento. |
| conciliar_documento | string(1) | não | Efetua a conciliação do documento automaticamente. |
| acao | text | não | A-Adiciona Valor / S-Subtrai valor / L-Lança valor. |
| lancamento_detalhe | lancamento_detalheArray | não | Detalhes de cupom da conta (nCodInt, COO, CCF), gravados na inclusão. |
| distribuicao | distribuicaoArray | não | Distribuição por Departamentos Na inclusão e na alteração, informe cCodDep com nPerDep ou nValDep (o outro é calculado pelo valor_documento), sem repetir departamento; os percentuais precisam somar 100% e os valores, o valor_documento. |
| status_titulo | string(100) | não | Status do Título Na consulta e na listagem, vem CANCELADO, RECEBIDO, PAGTO PARCIAL, VENCE HOJE, A VENCER, ATRASADO ou EM ABERTO. Para filtrar a listagem, use filtrar_por_status, que tem nomes próprios (ex.: LIQUIDADO, VENCEHOJE). |
| codigo_vendedor | integer | não | Código do Vendedor É o codigo do ListarVendedores. Sem ele na inclusão, assume o vendedor padrão do cliente. |
| codigo_projeto | integer | não | Código do Projeto É o codigo do ListarProjetos. |
| nsu | string(100) | não | Número Sequencial Único - Comprovante de pagamento. |
| data_registro | string(10) | não | Data de Registro |
| tipo_agrupamento | string(1) | não | Tipo de agrupamento dos lançamentos. Pode ser: C-Consolidado (sintético). I-Individual (analítico). Não deve ser preenchido na Inclusão/alteração pois é de preenchimento automático para lançamentos recebidos do PDV. Vem preenchido no ListarContasReceber: I, ou C no lançamento consolidado do PDV. |
| info | info | não | Informações complementares do anexo. Na conta a receber, traz a data, a hora e o usuário da inclusão e da última alteração, preenchidos automaticamente na consulta e na listagem. |
| boleto | boleto | não | Informações do boleto. Na inclusão e na alteração, só cNumBancario é gravado; os demais campos vêm preenchidos na consulta e na listagem. |
| bloquear_exclusao | string(1) | não | Bloqueia a exclusão do registro. (S/N) |
| nCodPedido | integer | não | ID do Pedido de Venda. Quando informado na inclusão do título associa o documento a um Pedido de Venda já existente no Omie. |
| nCodOS | integer | não | ID da Ordem de Serviço. Quando informado na inclusão do título, preenche o campo numero_pedido para a conta a receber. Obs. O campo nCodOS não é alterado internamente. |
| cPedidoCliente | string(30) | não | Número do pedido do cliente. |
| cNumeroContrato | string(20) | não | Número do contrato do cliente. |
| recebimento | recebimento | não | Detalhes do recebimento (baixa). Informe aqui os detalhes do recebimento do lançamento. Ao preencher esse campo é possível detalhar informações da baixa do documento, como: Valor Recebido, Desconto, Juros, Multa, etc. Quando essa tag estiver preenchida é obrigatório o preenchimento da tag "baixar_documento" com "S" Caso essa tag não seja preenchida o lançamento será baixado de forma integral de acordo com os valores do lançamento. Essa tag é utilizada apenas nos métodos de Inclusão e Alteração. Informação localizada na Aba "Recebimentos" no cadastro do lançamento. Sem este bloco, a baixa usa id_conta_corrente, a data_previsao como data e o valor_documento menos os impostos retidos (retem_* = S). |
| repeticao | repeticao | não | Repetição do lançamento. Utilize essa estrutura para cadastrar várias parcela na mesma requisição. Escolha entre as tags "mensal", "semanal" ou "especifico" para definir as datas de vencimento e quantidade de parcelas. Informação localizada na Aba "Repetição" do cadastro do título. Essa tag é utilizada apenas nos métodos de Inclusão e Alteração. A conta informada é a primeira parcela. As parcelas geradas recebem o mesmo rateio de categorias e departamentos e a origem RPTR. Na alteração, só gera parcelas se a conta ainda não tiver repetição e não tiver origem VENR, NFER, DEVR ou ADVR. |
| aprendizado_rateio | string(1) | não | Aprendizado de rateio de departamento. Preencher com "S" ou "N". Default "N" Quando essa tag for preenchida com "S" será assumido o rateio de departamento para a categoria informada na tag "codigo_categoria". Essa tag é utilizada apenas nos métodos de inclusão e alteração. |

### conta_receber_cadastroArray

Este parâmetro é um array do tipo conta_receber_cadastro

Lista de conta_receber_cadastro

### conta_receber_cadastro_chave

CancelarContaReceber Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| chave_lancamento | integer | não | Código do lançamento no Omie. É o codigo_lancamento_omie que IncluirContaReceber e ListarContasReceber devolvem. |
| codigo_lancamento_integracao | string(60) | não | Código do lançamento gerado pelo integrador. Não pode repetir entre contas a receber. Quando vem junto com codigo_lancamento_omie, é ele que localiza a conta. |

### conta_receber_cadastro_response

CancelarContaReceber Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_lancamento_omie | integer | não | Chave do Lançamento Atribuído automaticamente na inclusão e devolvido na resposta. É o chave_lancamento de ExcluirContaReceber e CancelarContaReceber e o codigo_lancamento de LancarRecebimento. |
| codigo_lancamento_integracao | string(60) | não | Código do lançamento gerado pelo integrador. Não pode repetir entre contas a receber. Quando vem junto com codigo_lancamento_omie, é ele que localiza a conta. |
| codigo_status | string(4) | não | "0" quando a operação foi concluída; com outro valor, o motivo vem em descricao_status. |

### conta_receber_cancelar_recebimento

CancelarRecebimento Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_baixa | integer | não | Código para identificar a baixa do título no Contas a Receber. O código da baixa é atribuído automaticamente e volta em codigo_baixa na resposta. |
| codigo_baixa_integracao | string(20) | não | Código da baixa do integrador para identificar a baixa de um título do contas a receber. Não pode repetir. Sem ele, um código é gerado e devolvido na resposta. Use-o depois em CancelarRecebimento, ConciliarRecebimento e DesconciliarRecebimento. |

### conta_receber_cancelar_recebimento_resposta

CancelarRecebimento Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_baixa | integer | não | Código para identificar a baixa do título no Contas a Receber. O código da baixa é atribuído automaticamente e volta em codigo_baixa na resposta. |
| codigo_baixa_integracao | string(20) | não | Código da baixa do integrador para identificar a baixa de um título do contas a receber. Não pode repetir. Sem ele, um código é gerado e devolvido na resposta. Use-o depois em CancelarRecebimento, ConciliarRecebimento e DesconciliarRecebimento. |
| codigo_status | string(4) | não | "0" quando a operação foi concluída; com outro valor, o motivo vem em descricao_status. |

### conta_receber_conciliar_request

DesconciliarRecebimento Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_baixa | integer | não | Código para identificar a baixa do título no Contas a Receber. O código da baixa é atribuído automaticamente e volta em codigo_baixa na resposta. |
| codigo_baixa_integracao | string(20) | não | Código da baixa do integrador para identificar a baixa de um título do contas a receber. Não pode repetir. Sem ele, um código é gerado e devolvido na resposta. Use-o depois em CancelarRecebimento, ConciliarRecebimento e DesconciliarRecebimento. |

### conta_receber_conciliar_response

DesconciliarRecebimento Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_baixa | integer | não | Código para identificar a baixa do título no Contas a Receber. O código da baixa é atribuído automaticamente e volta em codigo_baixa na resposta. |
| codigo_baixa_integracao | string(20) | não | Código da baixa do integrador para identificar a baixa de um título do contas a receber. Não pode repetir. Sem ele, um código é gerado e devolvido na resposta. Use-o depois em CancelarRecebimento, ConciliarRecebimento e DesconciliarRecebimento. |
| codigo_status | string(4) | não | "0" quando a operação foi concluída; com outro valor, o motivo vem em descricao_status. |

### conta_receber_lancar_recebimento

LancarRecebimento Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_lancamento | integer | não | codigo do lançamento no Omie É o codigo_lancamento_omie do IncluirContaReceber e do ListarContasReceber. |
| codigo_lancamento_integracao | string(60) | não | Código do lançamento gerado pelo integrador. Não pode repetir entre contas a receber. Quando vem junto com codigo_lancamento_omie, é ele que localiza a conta. |
| codigo_baixa | integer | não | Código para identificar a baixa do título no Contas a Receber. O código da baixa é atribuído automaticamente e volta em codigo_baixa na resposta. |
| codigo_baixa_integracao | string(20) | não | Código da baixa do integrador para identificar a baixa de um título do contas a receber. Não pode repetir. Sem ele, um código é gerado e devolvido na resposta. Use-o depois em CancelarRecebimento, ConciliarRecebimento e DesconciliarRecebimento. |
| codigo_conta_corrente | integer | não | Código da Conta Corrente. Sem ele, usa o id_conta_corrente da conta. |
| codigo_conta_corrente_integracao | string(20) | não | Código da Conta Corrente do Integrador. Para identificar a conta, informe codigo_conta_corrente, que é obrigatório. |
| valor | decimal | não | Valor da categoria. Informe valor ou percentual; o outro é calculado pelo valor_documento. |
| juros | decimal | não | Valor do Juros. |
| desconto | decimal | não | Valor do desconto. |
| multa | decimal | não | Valor da multa. |
| data | string(10) | não | Data da Baixa Obrigatória quando o bloco é enviado. |
| observacao | text | não | Observação No ListarContasReceber, vem quando exibir_obs é S. |
| bloqueado | string(1) | não | Bloquear lançamento (S/N) Com S, a conta passa a recusar AlterarContaReceber. |
| conciliar_documento | string(1) | não | Efetua a conciliação do documento automaticamente. |
| nsu | string(100) | não | Número Sequencial Único - Comprovante de pagamento. |

### conta_receber_lancar_recebimento_resposta

LancarRecebimento Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_lancamento | integer | não | codigo do lançamento no Omie É o codigo_lancamento_omie do IncluirContaReceber e do ListarContasReceber. |
| codigo_lancamento_integracao | string(60) | não | Código do lançamento gerado pelo integrador. Não pode repetir entre contas a receber. Quando vem junto com codigo_lancamento_omie, é ele que localiza a conta. |
| codigo_baixa | integer | não | Código para identificar a baixa do título no Contas a Receber. O código da baixa é atribuído automaticamente e volta em codigo_baixa na resposta. |
| codigo_baixa_integracao | string(20) | não | Código da baixa do integrador para identificar a baixa de um título do contas a receber. Não pode repetir. Sem ele, um código é gerado e devolvido na resposta. Use-o depois em CancelarRecebimento, ConciliarRecebimento e DesconciliarRecebimento. |
| liquidado | string(1) | não | Indica que o recebimento liquidado. S quando a conta ficou quitada; N quando ainda resta saldo. |
| valor_baixado | decimal | não | Valor baixado É o valor informado em valor. |
| codigo_status | string(4) | não | "0" quando a operação foi concluída; com outro valor, o motivo vem em descricao_status. |

### conta_receber_listar_recebimentos_realizados

ListarRecebimentosRealizados Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| data_de | text | não | Data de recebimento inicial (dd/mm/aaaa). Obrigatória. |
| data_ate | text | não | Data de recebimento final (dd/mm/aaaa). Obrigatória; o período pode ter até 31 dias. |
| codigo_conta_corrente | integer | não | Código da conta corrente em que o recebimento está registrado. |
| codigo_conta_corrente_destino | integer | não | Código da conta corrente para onde se pretende levar os recebimentos. Com ela, a resposta já diz quais não podem ir para lá e por quê. |
| usuario_inclusao | text | não | Usuário que registrou o recebimento (código, e-mail ou nome). |
| data_inclusao_de | text | não | Data inicial em que o recebimento foi registrado no sistema (dd/mm/aaaa). |
| data_inclusao_ate | text | não | Data final em que o recebimento foi registrado no sistema (dd/mm/aaaa). Sem ela, vale a data inicial. |
| hora_inclusao_de | text | não | Hora inicial do registro (hh:mm:ss). Pede data_inclusao_de. |
| hora_inclusao_ate | text | não | Hora final do registro (hh:mm:ss). Pede data_inclusao_de. |
| ultimo_codigo_baixa | integer | não | Para a próxima página, o proximo_codigo_baixa devolvido na anterior. |
| registros_por_pagina | integer | não | Quantidade por página, até 500 (padrão 500). |

### conta_receber_lote

UpsertContaReceberPorLote Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| lote | integer | não | Número do lote de lançamentos de contas a receber. |
| conta_receber_cadastro | conta_receber_cadastroArray | não | ConsultarContaReceber Response |

### conta_receber_lote_response

UpsertContaReceberPorLote Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| lote | integer | não | Número do lote de lançamentos de contas a receber. |
| codigo_status | string(4) | não | "0" quando a operação foi concluída; com outro valor, o motivo vem em descricao_status. |
| descricao_status | text status_lote status_loteArray | não | Traz só as contas processadas, cada uma com codigo_status e descricao_status; relacione pelo codigo_lancamento_integracao, não pela posição. |

### dados

Os recebimentos encontrados, do mais antigo para o mais novo registro.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_baixa | integer | não | Código do recebimento (o mesmo do CancelarRecebimento e do AlterarContaCorrenteRecebimento). |
| codigo_baixa_integracao | text | não | Código de integração do recebimento. |
| codigo_lancamento | integer | não | Código da conta a receber recebida. |
| numero_documento | text | não | Número do documento da conta a receber. |
| parcela | text | não | Parcela da conta a receber. |
| cliente_fornecedor | text | não | Razão social do cliente. |
| valor | decimal | não | Valor recebido. |
| data_baixa | text | não | Data do recebimento (dd/mm/aaaa). |
| codigo_conta_corrente | integer | não | Código da conta corrente do recebimento. |
| conta_corrente | text | não | Nome da conta corrente do recebimento. |
| codigo_conta_corrente_extrato | integer | não | Código da conta corrente em que o recebimento aparece no extrato. Normalmente igual à do recebimento; quando difere, a troca acerta as duas. |
| conta_corrente_extrato | text | não | Nome da conta corrente em que o recebimento aparece no extrato. |
| conciliada | text | não | S quando o recebimento está conciliado com o extrato do banco. |
| usuario_inclusao | text | não | Código do usuário que registrou o recebimento. |
| usuario_inclusao_nome | text | não | Nome do usuário que registrou o recebimento. |
| data_inclusao | text | não | Data em que o recebimento foi registrado (dd/mm/aaaa). |
| hora_inclusao | text | não | Hora em que o recebimento foi registrado (hh:mm:ss). |
| pode_trocar_conta | text | não | S quando a conta corrente do recebimento pode ser trocada; N com o motivo. |
| motivo | text | não | Por que a conta não pode ser trocada (vazio quando pode). |

### dadosArray

Este parâmetro é um array do tipo dados

Lista de dados

### distribuicao

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodDep | string(40) | não | Código do Departamento É o codigo do ListarDepartamentos. |
| cDesDep | string(50) | não | Descrição do Departamento Vem na consulta e na listagem; na inclusão e na alteração, basta cCodDep. |
| nValDep | decimal | não | Valor do rateio |
| nPerDep | decimal | não | Percentual do rateio |

### distribuicaoArray

Este parâmetro é um array do tipo distribuicao

Lista de distribuicao

### especifico

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| repetir_a_cada | integer | não | Informe aqui o intervalo em dias entre cada vencimento do lançamento que será cadastrado. Exemplo: Caso informe uma quantidade de 10 dias, será cadastrado um lançamento com vencimento a cada 10 dias. |
| repetir_por | integer | não | Informe aqui a quantidade de parcelas que serão cadastradas com um limite de até 120 repetições. Conta só as parcelas geradas, além da conta informada: o total fica repetir_por + 1 e numero_parcela vira 001/total. |

### info

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dInc | string(10) | não | Data da Inclusão. No formato dd/mm/aaaa. |
| hInc | string(8) | não | Hora da Inclusão. No formato hh:mm:ss. |
| uInc | string(10) | não | Usuário da Inclusão. |
| dAlt | string(10) | não | Data da Alteração. No formato dd/mm/aaaa. |
| hAlt | string(8) | não | Hora da Alteração. No formato hh:mm:ss. |
| uAlt | string(10) | não | Usuário da Alteração. |
| cImpAPI | string(1) | não | Importado pela API (S/N). Corresponde ao filtro apenas_importado_api do ListarContasReceber. |

### lancamento_detalhe

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodInt | string(20) | não | Código de Integração |

### lancamento_detalheArray

Este parâmetro é um array do tipo lancamento_detalhe

Lista de lancamento_detalhe

### lancamentocontareceber_alterarcontacorrenterecebimento_response

AlterarContaCorrenteRecebimento Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| success | boolean | não | Indica se a ação foi executada com sucesso. |
| dados | dadosArray | não | O recebimento alterado (um registro). |
| mensagem | text | não | Mensagem de erro quando houver falha, ou de conclusão. |

### lancamentocontareceber_listarrecebimentosrealizados_response

ListarRecebimentosRealizados Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| success | boolean | não | Indica se a ação foi executada com sucesso. |
| dados | dadosArray | não | Os recebimentos encontrados, do mais antigo para o mais novo registro. |
| quantidade | integer | não | Quantidade de recebimentos nesta página. |
| valor_total | decimal | não | Soma dos valores dos recebimentos nesta página. |
| quantidade_pode_trocar | integer | não | Quantos recebimentos desta página podem trocar de conta. |
| valor_pode_trocar | decimal | não | Soma dos valores dos recebimentos desta página que podem trocar de conta. |
| proximo_codigo_baixa | integer | não | Maior que zero quando há mais páginas; envie-o em ultimo_codigo_baixa. Zero quando acabou. |
| conta_corrente_destino | text | não | Nome da conta corrente informada em codigo_conta_corrente_destino, lido do cadastro (vazio sem destino). |
| mensagem | text | não | Mensagem de erro quando houver falha, ou de conclusão. |

### lcrChave

ConsultarContaReceber Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_lancamento_omie | integer | não | Chave do Lançamento Atribuído automaticamente na inclusão e devolvido na resposta. É o chave_lancamento de ExcluirContaReceber e CancelarContaReceber e o codigo_lancamento de LancarRecebimento. |
| codigo_lancamento_integracao | string(60) | não | Código do lançamento gerado pelo integrador. Não pode repetir entre contas a receber. Quando vem junto com codigo_lancamento_omie, é ele que localiza a conta. |

### lcrListarRequest

ListarContasReceber Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Página devolvida. |
| registros_por_pagina | integer | não | Até 100 registros por página; valor acima de 100 ou não informado é considerado como 100. |
| apenas_importado_api | string(1) | não | S traz só as contas incluídas pela API. |
| ordenar_por | string(100) | não | Aceita CODIGO, CODIGO_INTEGRACAO, DATA_EMISSAO, DATA_VENCIMENTO, DATA_PAGAMENTO, DATA_INCLUSAO ou DATA_ALTERACAO. |
| ordem_descrescente | string(1) | não | S inverte a ordem. |
| filtrar_por_data_de | string(10) | não | No formato dd/mm/aaaa. Com filtrar_apenas_inclusao S, considera a data de inclusão; com filtrar_apenas_alteracao S, a de alteração; sem nenhum dos dois, inclusão ou alteração. Informada só a data inicial, a final assume hoje, ou a própria inicial se ela for futura. Informada só a final, a inicial assume hoje, ou a própria final se ela for passada. |
| filtrar_por_data_ate | string(10) | não | No formato dd/mm/aaaa. Com filtrar_apenas_inclusao S, considera a data de inclusão; com filtrar_apenas_alteracao S, a de alteração; sem nenhum dos dois, inclusão ou alteração. Informada só a data inicial, a final assume hoje, ou a própria inicial se ela for futura. Informada só a final, a inicial assume hoje, ou a própria final se ela for passada. |
| filtrar_apenas_inclusao | string(1) | não | S faz o período filtrar_por_data_de/filtrar_por_data_ate considerar só a data de inclusão. |
| filtrar_apenas_alteracao | string(1) | não | S faz o período filtrar_por_data_de/filtrar_por_data_ate considerar só a data de alteração. |
| filtrar_por_emissao_de | string(10) | não | Data de emissão da conta, no formato dd/mm/aaaa. Informada só a data inicial, a final assume hoje, ou a própria inicial se ela for futura. Informada só a final, a inicial assume hoje, ou a própria final se ela for passada. |
| filtrar_por_registro_de | string(10) | não | Data de registro da conta, no formato dd/mm/aaaa. Informada só a data inicial, a final assume hoje, ou a própria inicial se ela for futura. Informada só a final, a inicial assume hoje, ou a própria final se ela for passada. |
| filtrar_por_emissao_ate | string(10) | não | Data de emissão da conta, no formato dd/mm/aaaa. Informada só a data inicial, a final assume hoje, ou a própria inicial se ela for futura. Informada só a final, a inicial assume hoje, ou a própria final se ela for passada. |
| filtrar_por_registro_ate | string(10) | não | Data de registro da conta, no formato dd/mm/aaaa. Informada só a data inicial, a final assume hoje, ou a própria inicial se ela for futura. Informada só a final, a inicial assume hoje, ou a própria final se ela for passada. |
| filtrar_conta_corrente | integer | não | Código da Conta Corrente É o nCodCC do ListarContasCorrentes; traz as contas com esse id_conta_corrente. |
| filtrar_apenas_titulos_em_aberto | string(1) | não | S traz só as contas ainda não liquidadas. |
| filtrar_cliente | integer | não | Código do cliente, o codigo_cliente_omie do ListarClientes. Traz só as contas desse cliente; o cliente precisa estar cadastrado. |
| filtrar_por_status | string(100) | não | Filtrar por Status VENCEHOJE, AVENCER e ATRASADO comparam a data_previsao com hoje e trazem só contas não liquidadas. PAGO traz as que têm algum recebimento, inclusive parcial. EMABERTO traz as não liquidadas, LIQUIDADO as quitadas e CANCELADO as canceladas. |
| filtrar_por_cpf_cnpj | string(20) | não | Filtrar os títulos por CPF/CNPJ O CPF/CNPJ é trocado pelo código do cliente e aplicado como filtrar_cliente. |
| filtrar_por_projeto | integer | não | Código do Projeto. Informação localizada na Aba "Detalhes" do Contas a Pagar. Utilize a tag "codigo" do método "ListarProjetos" da API /api/v1/geral/projetos/ para obter essa informação. No Contas a Receber, traz as contas com esse codigo_projeto. |
| filtrar_por_vendedor | integer | não | Código do Vendedor. Informação localizada na Aba "Diversos" do Contas a Pagar. Utilize a tag "codigo" do método "ListarVendedores" da API /api/v1/geral/vendedores/ para obter essa informação. No Contas a Receber, traz as contas com esse codigo_vendedor. |
| exibir_obs | string(1) | não | Exibir as observações do lançamento (S/N). Preencher com "S" ou "N". Default "N" Use S para receber a observacao de cada conta. |

### lcrListarResponse

ListarContasReceber Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Página devolvida. |
| total_de_paginas | integer | não | Total de páginas do filtro. |
| registros | integer | não | Quantidade de contas nesta página. |
| total_de_registros | integer | não | Total de contas encontradas pelo filtro. |
| conta_receber_cadastro | conta_receber_cadastroArray | não | ConsultarContaReceber Response |

### mensal

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| repetir_todo_dia | integer | não | Informe aqui o dia do mês em que cadá lançamento irá vencer . Exemplo: Caso informe dia 30, será cadastrado um lançamento com vencimento para o dia 30 de cada mês. Até 31. A primeira parcela gerada vence no mês seguinte ao da data_vencimento; no mês que não tem esse dia, vence no último dia do mês. |
| repetir_por | integer | não | Informe aqui a quantidade de parcelas que serão cadastradas com um limite de até 120 repetições. Conta só as parcelas geradas, além da conta informada: o total fica repetir_por + 1 e numero_parcela vira 001/total. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### rateio_cadastro

AlterarDistribuicaoDepartamento Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_contribuicao_social | string(2) | não | Código da contribuição social apurada no período, conforme a Tabela 4.3.5. |
| codigo_tipo_credito | string(3) | não | Código do Tipo do Crédito, conforme Tabela 4.3.6. |
| conta_financeira | string(20) | não | Conta Financeira |
| codigo_base_calculo | string(2) | não | Código da Base de Cálculo do Crédito |
| cst_cofins | integer | não | Código da Situação Tributária do COFINS |
| cst_pis | integer | não | Código da Situação Tributária do PIS |
| job | string(5) | não | Job |
| percentual_rateio | decimal | não | Percentual de Rateio |
| codigo_departamento | string(40) | não | Departamento |
| valor | decimal | não | Valor da categoria. Informe valor ou percentual; o outro é calculado pelo valor_documento. |
| valor_fixado | string(1) | não | Indica que o valor foi fixado na distribuição do rateio |
| chave_lancamento | integer | não | Código do lançamento no Omie. É o codigo_lancamento_omie que IncluirContaReceber e ListarContasReceber devolvem. |

### recebimento

Detalhes do recebimento (baixa). = S).

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_recebimento_integracao | string(20) | não | Código de integração do recebimento. Sem ele, é montado a partir do codigo_lancamento_integracao. Depois, use-o como codigo_baixa_integracao em CancelarRecebimento, ConciliarRecebimento e DesconciliarRecebimento. |
| codigo_conta_corrente | integer | não | Código da Conta Corrente. Sem ele, usa o id_conta_corrente da conta. |
| valor | decimal | não | Valor da categoria. Informe valor ou percentual; o outro é calculado pelo valor_documento. |
| desconto | decimal | não | Valor do desconto. |
| juros | decimal | não | Valor do Juros. |
| multa | decimal | não | Valor da multa. |
| data | string(10) | não | Data da Baixa Obrigatória quando o bloco é enviado. |
| observacao | text | não | Observação No ListarContasReceber, vem quando exibir_obs é S. |

### repeticao

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| antecipar | string(1) | não | Antecipar data de vencimento. Indica que a data de vencimento será antecipada aos Sábados, Domingos e Feriados Nacionais. Preencher com "S" ou "N". Preencher com "S" somente umas das tags: antecipar postergar O ajuste vale para a data_previsao das parcelas geradas; a data_vencimento delas fica no dia calculado. |
| postergar | string(1) | não | Postergar data de vencimento. Indica que a data de vencimento será postergada aos Sábados, Domingos e Feriados Nacionais. Preencher com "S" ou "N". Preencher com "S" somente umas das tags: antecipar postergar O ajuste vale para a data_previsao das parcelas geradas; a data_vencimento delas fica no dia calculado. |
| mensal | mensal | não | Repetição mensal. Informe aqui os detalhes da repetição mensal do lançamento. É obrigatório o preenchimento de apenas umas das tags: mensal semanal especifico |
| semanal | semanal | não | Repetição semanal. Informe aqui os detalhes da repetição semanal do lançamento. É obrigatório o preenchimento de apenas umas das tags: mensal semanal especifico |
| especifico | especifico | não | Repetição específica. Informe aqui os detalhes da repetição específica do lançamento. É obrigatório o preenchimento de apenas umas das tags: mensal semanal especifico |

### semanal

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| repetir_dia_semana | string(10) | não | Informe o dia da semana que será o vencimento do lançamento. Pode ser: domingo segunda terca quarta quinta sexta sabado |
| repetir_por | integer | não | Informe aqui a quantidade de parcelas que serão cadastradas com um limite de até 120 repetições. Conta só as parcelas geradas, além da conta informada: o total fica repetir_por + 1 e numero_parcela vira 001/total. |

### status_lote

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_lancamento_omie | integer | não | Chave do Lançamento Atribuído automaticamente na inclusão e devolvido na resposta. É o chave_lancamento de ExcluirContaReceber e CancelarContaReceber e o codigo_lancamento de LancarRecebimento. |
| codigo_lancamento_integracao | string(60) | não | Código do lançamento gerado pelo integrador. Não pode repetir entre contas a receber. Quando vem junto com codigo_lancamento_omie, é ele que localiza a conta. |
| codigo_status | string(4) | não | "0" quando a operação foi concluída; com outro valor, o motivo vem em descricao_status. |

### status_loteArray

Este parâmetro é um array do tipo status_lote

Lista de status_lote
