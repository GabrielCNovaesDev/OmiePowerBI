# Contas a Pagar - Lançamentos — `LancamentoContaPagar`

> Fonte: https://app.omie.com.br/api/v1/financas/contapagar/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Finanças
- **Descrição:** Cria/edita/consulta títulos a pagar
- **Endpoint:** `POST https://app.omie.com.br/api/v1/financas/contapagar/`
- **Versão:** v1
- **Métodos:** `AlterarContaCorrentePagamento`, `AlterarContaPagar`, `CancelarPagamento`, `ConsultarContaPagar`, `ExcluirContaPagar`, `IncluirContaPagar`, `IncluirContaPagarPorLote`, `LancarPagamento`, `ListarContasPagar`, `ListarPagamentosRealizados`, `UpsertContaPagar`, `UpsertContaPagarPorLote`

## Métodos

### AlterarContaCorrentePagamento

| Parâmetro | Tipo | Descrição |
|---|---|---|
| conta_pagar_alterar_conta_corrente_pagamento | [conta_pagar_alterar_conta_corrente_pagamento](#conta_pagar_alterar_conta_corrente_pagamento) | AlterarContaCorrentePagamento Request |

**Retorno:** lancamentocontapagar_alterarcontacorrentepagamento_response — AlterarContaCorrentePagamento Response

Exemplo de `param`:

```json
{
"codigo_baixa": 1790775001,
"codigo_conta_corrente": 4243125
}
```

### AlterarContaPagar

Altera uma conta a pagar

| Parâmetro | Tipo | Descrição |
|---|---|---|
| conta_pagar_cadastro | [conta_pagar_cadastro](#conta_pagar_cadastro) | UpsertContaPagar Request |

**Retorno:** conta_pagar_cadastro_response — UpsertContaPagar Response

Exemplo de `param`:

```json
{
"codigo_lancamento_integracao": "1790774898",
"codigo_cliente_fornecedor": 4214850,
"data_vencimento": "30/09/2026",
"valor_documento": 100.00,
"codigo_categoria": "2.04.01",
"data_previsao": "30/09/2026",
"id_conta_corrente": 4243124
}
```

### CancelarPagamento

Cancela um pagamento realizado no Contas a Pagar

| Parâmetro | Tipo | Descrição |
|---|---|---|
| conta_pagar_cancelar_pagamento | [conta_pagar_cancelar_pagamento](#conta_pagar_cancelar_pagamento) | CancelarPagamento Request |

**Retorno:** conta_pagar_cancelar_pagamento_resposta — CancelarPagamento Response

Exemplo de `param`:

```json
{
"codigo_baixa": 0
}
```

### ConsultarContaPagar

Consulta uma conta a pagar

| Parâmetro | Tipo | Descrição |
|---|---|---|
| conta_pagar_cadastro_chave | [conta_pagar_cadastro_chave](#conta_pagar_cadastro_chave) | ConsultarContaPagar Request |

**Retorno:** conta_pagar_cadastro — UpsertContaPagar Request

Exemplo de `param`:

```json
{
"codigo_lancamento_omie": 0,
"codigo_lancamento_integracao": ""
}
```

### ExcluirContaPagar

Exclui uma conta a pagar

| Parâmetro | Tipo | Descrição |
|---|---|---|
| conta_pagar_cadastro_chave | [conta_pagar_cadastro_chave](#conta_pagar_cadastro_chave) | ConsultarContaPagar Request |

**Retorno:** conta_pagar_cadastro_response — UpsertContaPagar Response

Exemplo de `param`:

```json
{
"codigo_lancamento_omie": 0,
"codigo_lancamento_integracao": ""
}
```

### IncluirContaPagar

Inclui uma conta a Pagar.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| conta_pagar_cadastro | [conta_pagar_cadastro](#conta_pagar_cadastro) | UpsertContaPagar Request |

**Retorno:** conta_pagar_cadastro_response — UpsertContaPagar Response

Exemplo de `param`:

```json
{
"codigo_lancamento_integracao": "1790774898",
"codigo_cliente_fornecedor": 4214850,
"data_vencimento": "30/09/2026",
"valor_documento": 100.00,
"codigo_categoria": "2.04.01",
"data_previsao": "30/09/2026",
"id_conta_corrente": 4243124
}
```

### IncluirContaPagarPorLote

| Parâmetro | Tipo | Descrição |
|---|---|---|
| conta_pagar_lote | [conta_pagar_lote](#conta_pagar_lote) | UpsertContaPagarPorLote Request |

**Retorno:** conta_pagar_lote_response — UpsertContaPagarPorLote Response

Exemplo de `param`:

```json
{
"lote": 100,
"conta_pagar_cadastro": [
{
"codigo_lancamento_integracao": "1790774898",
"codigo_cliente_fornecedor": 4214850,
"data_vencimento": "30/09/2026",
"valor_documento": 100.00,
"codigo_categoria": "2.04.01",
"data_previsao": "30/09/2026",
"id_conta_corrente": 4243124
},
{
"codigo_lancamento_integracao": "1790774899",
"codigo_cliente_fornecedor": 4214850,
"data_vencimento": "30/09/2026",
"valor_documento": 120.00,
"codigo_categoria": "2.04.01",
"data_previsao": "30/09/2026",
"id_conta_corrente": 4243124
}
]
}
```

### LancarPagamento

Efetua a baixa de um pagamento do contas a pagar.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| conta_pagar_lancar_pagamento | [conta_pagar_lancar_pagamento](#conta_pagar_lancar_pagamento) | LancarPagamento Request |

**Retorno:** conta_pagar_lancar_pagamento_resposta — LancarPagamento Response

Exemplo de `param`:

```json
{
"codigo_lancamento": 0,
"codigo_lancamento_integracao": "",
"codigo_baixa_integracao": "",
"codigo_conta_corrente": 0,
"valor": 100.20,
"desconto": 0,
"juros": 0,
"multa": 0,
"data": "30/09/2026",
"observacao": "Baixa de documento realizada via API."
}
```

### ListarContasPagar

Listar as Contas a Pagar

| Parâmetro | Tipo | Descrição |
|---|---|---|
| lcpListarRequest | [lcpListarRequest](#lcplistarrequest) | ListarContasPagar Request |

**Retorno:** lcpListarResponse — ListarContasPagar Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 20,
"apenas_importado_api": "N"
}
```

### ListarPagamentosRealizados

| Parâmetro | Tipo | Descrição |
|---|---|---|
| conta_pagar_listar_pagamentos_realizados | [conta_pagar_listar_pagamentos_realizados](#conta_pagar_listar_pagamentos_realizados) | ListarPagamentosRealizados Request |

**Retorno:** lancamentocontapagar_listarpagamentosrealizados_response — ListarPagamentosRealizados Response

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

### UpsertContaPagar

Upsert do Contas a Pagar

| Parâmetro | Tipo | Descrição |
|---|---|---|
| conta_pagar_cadastro | [conta_pagar_cadastro](#conta_pagar_cadastro) | UpsertContaPagar Request |

**Retorno:** conta_pagar_cadastro_response — UpsertContaPagar Response

Exemplo de `param`:

```json
{
"codigo_lancamento_integracao": "1790774898",
"codigo_cliente_fornecedor": 4214850,
"data_vencimento": "30/09/2026",
"valor_documento": 100.00,
"codigo_categoria": "2.04.01",
"data_previsao": "30/09/2026",
"id_conta_corrente": 4243124
}
```

### UpsertContaPagarPorLote

Efetua o UPSERT do Contas a Pagar por Lote

| Parâmetro | Tipo | Descrição |
|---|---|---|
| conta_pagar_lote | [conta_pagar_lote](#conta_pagar_lote) | UpsertContaPagarPorLote Request |

**Retorno:** conta_pagar_lote_response — UpsertContaPagarPorLote Response

Exemplo de `param`:

```json
{
"lote": 100,
"conta_pagar_cadastro": [
{
"codigo_lancamento_integracao": "1790774898",
"codigo_cliente_fornecedor": 4214850,
"data_vencimento": "30/09/2026",
"valor_documento": 100.00,
"codigo_categoria": "2.04.01",
"data_previsao": "30/09/2026",
"id_conta_corrente": 4243124
},
{
"codigo_lancamento_integracao": "1790774899",
"codigo_cliente_fornecedor": 4214850,
"data_vencimento": "30/09/2026",
"valor_documento": 120.00,
"codigo_categoria": "2.04.01",
"data_previsao": "30/09/2026",
"id_conta_corrente": 4243124
}
]
}
```

## Tipos

### categorias

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_categoria | string(20) | não | Código da Categoria. Caso não preenchido, assumirá a categoria padrão para o fornecedor informado. Caso não hajá um específico, retornará erro até que um código de categoria válido seja informado. Utilize a tag "codigo" do método "ListarCategorias" da API /api/v1/geral/categorias/ para obter essa informação. Use uma categoria de despesa, ativa e não totalizadora. Se vier vazio e houver o rateio em categorias, a conta assume a primeira categoria do rateio. Na consulta e na listagem, vem sem valor quando a conta está rateada em mais de uma categoria: veja o grupo categorias. |
| valor | decimal | não | Informe valor ou percentual; o que faltar é calculado sobre valor_documento. |
| percentual | decimal | não | Percentual da categoria Informe percentual ou valor; o que faltar é calculado sobre valor_documento. |

### categoriasArray

Este parâmetro é um array do tipo categorias

Lista de categorias

### cnab_integracao_bancaria

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_forma_pagamento | string(3) | não | Código da Forma de Pagamento. Pode ser: TRA - Transferência Bancária. BOL - Pagamento de Boleto. PIX - Transferência via PIX por QR Code. Cada forma aceita só os campos dela. TRA: banco_transferencia, agencia_transferencia, conta_corrente_transferencia, finalidade_transferencia, cpf_cnpj_transferencia e nome_transferencia. BOL: codigo_barras_boleto, juros_boleto e multa_boleto. PIX: pix_qrcode. |
| banco_transferencia | string(3) | não | Código do Banco para Transferência Bancária. |
| agencia_transferencia | string(10) | não | Número da Agência para Transferência Bancária. Até 4 dígitos. |
| conta_corrente_transferencia | string(25) | não | Número da Conta Corrente para Transferência Bancária. Informe com o dígito separado por traço, por exemplo 01234-5. |
| finalidade_transferencia | string(10) | não | Finalidade da transferência. Verificar código da Finalidade de acordo com o banco vinculado ao cadastro da conta corrente informada na tag ["id_conta_corrente"] Pode ser: 00001 - Pagamento de Impostos, Tributos e Taxas 00002 - Pagamento a Concessionárias de Serviço Público 00003 - Pagamento de Dividendos 00004 - Pagamento de Salários 00005 - Pagamento de Fornecedores 00006 - Pagamento de Honorários 00007 - Pagamento de Aluguéis e Taxas e Condomínio 00008 - Pagamento de Duplicatas e Títulos 00009 - Pagamento de Honorários 00010 - Crédito em Conta 00011 - Pagamento a Corretoras 00016 - Crédito em Conta Investimento 00100 - Depósito Judicial 00101 - Pensão Alimentícia 00200 - Transferência Internacional de Reais 00201 - Ajuste Posição Mercado Futuro 00202 - Repasse de valores do BNDES 00203 - Liquidação de compromisso com BNDES 00204 - Compra/Venda de Ações - Bolsas de Valores e Mercado de Balcão 00205 - Contrato referenciado em Ações/Índices de Ações - BV/BMF 00300 - Restituição de Imposto de Renda 00500 - Restitiuição de Prêmio de Seguros 00501 - Pagamento de indenização de Sinistro de Seguro 00502 - Pagamento de Prêmio de Co-seguro 00503 - Restituição de prêmio de Co-seguro 00504 - Pagamento de indenização de Co-seguro 00505 - Pagamento de prêmio de Resseguro 00506 - Restituição de prêmio de Resseguro 00507 - Pagamento de Indenização de Sinistro de Resseguro 00508 - Restituição de Indenização de Sinistro de Resseguro 00509 - Pagamento de Despesas com Sinistros 00510 - Pagamento de Inspeções/Vistorias Prévias 00511 - Pagamento de Resgate de Título de Capitalização 00512 - Pagamento de Sorteio de Título de Capitalização 00513 - Pagamento de Devolução de Mensalidade de Título de Capitalização 00514 - Restituição de Contribuição de Plano Previdenciário 00515 - Pagamento de Benefício Previdenciário de Pecúlio 00516 - Pagamento de Benefício Previdenciário de Pensão 00517 - Pagamento de Benefício Previdenciário de Aposentadoria 00518 - Pagamento de Resgate Previdenciário 00519 - Pagamento de Comissão de Corretagem 00520 - Pagamento de Transferências/Portabilidade de Reserva de Seguro/Previdência 01 - Crédito em Conta 01 - Crédito em Conta Corrente 01.3 - Transferência por Chave PIX (Obrigatório informar a chave pix na tag "pix_qrcode") 02 - Pagamento de Aluguel / Condomínio 03 - Pagamento de Duplicatas e Títulos 04 - Pagamento de Dividendos 05 - Pagamento de Mensalidades Escolares 07 - Pagamento a Fornecedor / Honorários 08 - Pagamento de Câmbio / Fundos / Bolsas 09 - Repasse de Arrecadação / Pagamento de Tributos 11 - DOC / TED para Poupança 12 - DOC / TED para Depósito Judicial 13 - Pensão Alimentícia 14 - Restituição de Imposto de Renda 99 - Outros 99999 - Outros Obrigatória quando codigo_forma_pagamento é TRA. |
| cpf_cnpj_transferencia | string(20) | não | CNPJ ou CPF do Titular. |
| nome_transferencia | string(60) | não | Nome do Titular da Conta Corrente. |
| codigo_barras_boleto | string(70) | não | Código de Barras (de Cobrança Bancária, de Concessionária ou de Impostos) Obrigatório quando codigo_forma_pagamento é BOL. |
| juros_boleto | decimal | não | Percentual de Juros ao Mês do Boleto. |
| multa_boleto | decimal | não | Percentual de Multa por Atraso do Boleto. |
| pix_qrcode | string(300) | não | QR Code do PIX. Com codigo_forma_pagamento PIX, informe o QR Code; o valor do PIX vem dele ou, quando ele não traz valor, de valor_documento. Com TRA e finalidade 01.3, informe a chave PIX. |

### conta_pagar_alterar_conta_corrente_pagamento

AlterarContaCorrentePagamento Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_baixa | integer | não | Código do pagamento (codigo_baixa do LancarPagamento ou da ListarPagamentosRealizados). Tem preferência sobre codigo_baixa_integracao. |
| codigo_baixa_integracao | text | não | Código de integração do pagamento. |
| codigo_conta_corrente | integer | não | Código da conta corrente em que o pagamento está registrado. |

### conta_pagar_cadastro

UpsertContaPagar Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_lancamento_omie | integer | não | Código do Lançamento de Contas a Pagar. Informe esse campo somente para pesquisa. Esse campo não é exibido na tela do Contas a Pagar mas é a chave de integração via API. É uma informação interna, utilizada apenas nas APIs. |
| codigo_lancamento_integracao | string(60) | não | Código de Integração do Lançamento de Contas a Pagar. Preencha esse campo com o código do lançamento do Contas a Pagar no aplicativo que você está integração com o Omie. A função dele é servir como uma mapa de relacionamento entre as aplicações. Ao realizar uma consulta/listagem de Contas a Pagar você conseguirá ver a relação entre o id do Contas a Pagar gerado no Omie e o código do Contas a Pagar existente em sua aplicação. |
| codigo_cliente_fornecedor | integer | não | Código do Favorecido / Fornecedor. Utilize a tag "codigo_cliente_omie" do método "ListarClientes" da API /api/v1/geral/clientes/ para obter essa informação. |
| codigo_cliente_fornecedor_integracao | string(60) | não | Código de Integração do Favorecido / Fornecedor. Esse campo deve ser informado apenas se você incluiu o cliente via API e informou um código de integração para o cliente. Do contrário, informe sempre a tag "codigo_cliente_omie". Nesta API, o código do fornecedor (codigo_cliente_omie do ListarClientes) vai em codigo_cliente_fornecedor. |
| data_vencimento | string(10) | não | Data de Vencimento. Utilize o formato "dd/mm/aaaa". Esse campo indica a data de vencimento do título. |
| valor_documento | decimal | não | Valor da Conta. |
| codigo_categoria | string(20) | não | Código da Categoria. Caso não preenchido, assumirá a categoria padrão para o fornecedor informado. Caso não hajá um específico, retornará erro até que um código de categoria válido seja informado. Utilize a tag "codigo" do método "ListarCategorias" da API /api/v1/geral/categorias/ para obter essa informação. Use uma categoria de despesa, ativa e não totalizadora. Se vier vazio e houver o rateio em categorias, a conta assume a primeira categoria do rateio. Na consulta e na listagem, vem sem valor quando a conta está rateada em mais de uma categoria: veja o grupo categorias. |
| categorias | categoriasArray | não | Rateio da conta entre categorias. Cada item leva codigo_categoria e percentual ou valor (o outro é calculado sobre valor_documento); a soma precisa fechar 100% e o valor do documento, sem repetir categoria. Com um só item, não é gravado rateio e, se codigo_categoria vier vazio, a conta assume essa categoria. Na consulta e na listagem vem sempre ao menos um item; sem rateio, o item é a categoria da conta com 100%. |
| data_previsao | string(10) | não | Data da Previsão de Pagamento. Utilize o formato "dd/mm/aaaa". Caso não informado, assumirá a data de vencimento informada. Esse campo indica a data da previsão do título. |
| id_conta_corrente | integer | não | Código da Conta Corrente. Caso não informado, assumirá o padrão para o fornecedor. Caso não haja um padrão definido, retornará erro até que uma Conta Corrente válida seja informada. Utilize a tag "codigo" do método "PesquisarContaCorrente" da API /api/v1/geral/contacorrente/ para obter essa informação. É também a conta da baixa automática (baixar_documento "S" sem o grupo pagamento) e a conta padrão de pagamento.codigo_conta_corrente. |
| numero_documento_fiscal | string(20) | não | Número da Nota Fiscal associada ao lançamento de Contas a Pagar. Informação localizada na Aba "Detalhes" do Contas a Pagar. |
| data_emissao | string(10) | não | Data de Emissão. Caso não informado, assumirá a data corrente. Informação localizada na Aba "Detalhes" do Contas a Pagar. |
| data_entrada | string(10) | não | Data de Registro. Caso não informado, assumirá a data corrente. Informação localizada na Aba "Detalhes" do Contas a Pagar. |
| codigo_projeto | integer | não | Código do Projeto. Informação localizada na Aba "Detalhes" do Contas a Pagar. Utilize a tag "codigo" do método "ListarProjetos" da API /api/v1/geral/projetos/ para obter essa informação. |
| observacao | text | não | Observações. Utilize o carater ( \| ) pipe como separador de linhas. Informação localizada na Aba "Detalhes" do Contas a Pagar. No ListarContasPagar, vem preenchida só com exibir_obs "S". |
| valor_pis | decimal | não | Valor PIS. Informação localizada na Aba "Impostos Retidos" do Contas a Pagar. |
| retem_pis | string(1) | não | Reter PIS. Informar "S" ou "N". Se não informado, será assumido "N" por padrão. Informação localizada na Aba "Impostos Retidos" do Contas a Pagar. |
| valor_cofins | decimal | não | Valor COFINS. Informação localizada na Aba "Impostos Retidos" do Contas a Pagar. |
| retem_cofins | string(1) | não | Reter COFINS. Informar "S" ou "N". Se não informado, será assumido "N" por padrão. Informação localizada na Aba "Impostos Retidos" do Contas a Pagar. |
| valor_csll | decimal | não | Valor CSLL. Informação localizada na Aba "Impostos Retidos" do Contas a Pagar. |
| retem_csll | string(1) | não | Reter CSLL. Informar "S" ou "N". Se não informado, será assumido "N" por padrão. Informação localizada na Aba "Impostos Retidos" do Contas a Pagar. |
| valor_ir | decimal | não | Valor IR. Informação localizada na Aba "Impostos Retidos" do Contas a Pagar. |
| retem_ir | string(1) | não | Reter IR. Informar "S" ou "N". Se não informado, será assumido "N" por padrão. Informação localizada na Aba "Impostos Retidos" do Contas a Pagar. |
| valor_iss | decimal | não | Valor ISS. Informação localizada na Aba "Impostos Retidos" do Contas a Pagar. |
| retem_iss | string(1) | não | Reter ISS. Informar "S" ou "N". Se não informado, será assumido "N" por padrão. Informação localizada na Aba "Impostos Retidos" do Contas a Pagar. |
| valor_inss | decimal | não | Valor INSS. Informação localizada na Aba "Impostos Retidos" do Contas a Pagar. |
| retem_inss | string(1) | não | Reter INSS. Informar "S" ou "N". Se não informado, será assumido "N" por padrão. Informação localizada na Aba "Impostos Retidos" do Contas a Pagar. |
| distribuicao | distribuicaoArray | não | Distribuição por Departamentos. Cada item leva cCodDep e nPerDep ou nValDep (o outro é calculado sobre valor_documento); a soma precisa fechar 100% e o valor do documento, sem repetir departamento. |
| numero_pedido | string(15) | não | Número do Pedido. Informação localizada na Aba "Diversos" do Contas a Pagar. |
| codigo_tipo_documento | string(5) | não | Código do Tipo de Documento. Informação localizada na Aba "Diversos" do Contas a Pagar. Use a tag "codigo" do método "PesquisarTipoDocumento" da API /api/v1/geral/tiposdoc/. |
| numero_documento | string(20) | não | Número do Documento. Informação localizada na Aba "Diversos" do Contas a Pagar. |
| numero_parcela | string(7) | não | Número da parcela. Utilizar o formato "999/999". Para 1 parcela utilize "001/001" Se não informado assumirá o valor "001/001". Informação localizada na Aba "Diversos" do Contas a Pagar. |
| chave_nfe | string(44) | não | Chave da NF.e. Informação localizada na Aba "Diversos" do Contas a Pagar. Só os números são considerados, e eles precisam somar 44 dígitos. |
| codigo_barras_ficha_compensacao | string(70) | não | Código de Barras Informação localizada na Aba "Diversos" do Contas a Pagar. Só os números são considerados. |
| codigo_vendedor | integer | não | Código do Vendedor. Informação localizada na Aba "Diversos" do Contas a Pagar. Utilize a tag "codigo" do método "ListarVendedores" da API /api/v1/geral/vendedores/ para obter essa informação. |
| id_origem | string(4) | não | Código da Origem. Informação localizada na Aba "Diversos" do Contas a Pagar. Os valores disponíveis são: "APIP" - Integração de Conta a Pagar "BARP" - Conta a Pagar Importada por Código de Barras "COMP" - Parcela a Pagar de Compras "CTEP" - Parcela a Pagar de um CT-e "DEVP" - Conta a Pagar da Devolução de Venda "IMPP" - Parcela a Pagar de uma Nota de Importação "MANP" - Lançamento Manual de Conta a Pagar "NFEP" - Conta a Pagar Importada de uma NF-e "RPTP" - Repetição de Contas a Pagar "XMLP" - Conta a Pagar Importada de um arquivo XML |
| info | info | não | Informações complemetares do cadastro do produto. Em contas a pagar, traz a data, a hora e o usuário da inclusão e da última alteração da conta, além de cImpAPI. Vem preenchido na consulta e na listagem. |
| operacao | string(2) | não | Código da Operação. . Esse campo indica qual tipo de operação está associada ao lançamento de Contas a Pagar. Os valores disponíveis são: "01" - Venda de Serviço "11" - Venda de Produto "12" - Venda de Produto pelo PDV "13" - Devolução de Venda "14" - Remessa de Produto "16" - Nota Complementar de Saída |
| status_titulo | string(3) | não | Status do Título. Essa informação é retornada na consulta/pesquisa dos lançamentos de Contas a Pagar. Valores devolvidos: CANCELADO, PAGO, PAGTO PARCIAL, VENCE HOJE, A VENCER, ATRASADO, EM ABERTO. VENCE HOJE, A VENCER e ATRASADO comparam a data_previsao com a data de hoje. Para filtrar a lista, use os valores de filtrar_por_status (sem espaço). |
| nsu | string(100) | não | DEPRECATED. Continua sendo gravado na inclusão e na alteração e devolvido na consulta e na listagem. |
| acao | text | não | DEPRECATED Continua sendo aplicado na alteração: "A" soma valor_documento ao valor atual, "S" subtrai e, sem valor, valor_documento substitui o valor atual. |
| id_conta_corrente_integracao | string(20) | não | DEPRECATED Informe a conta corrente em id_conta_corrente. |
| bloqueado | string(1) | não | DEPRECATED Continua sendo gravado; com "S", a conta passa a recusar alterações pela API. |
| baixa_bloqueada | string(1) | não | DEPRECATED Continua sendo gravado na inclusão e na alteração e devolvido na consulta e na listagem. |
| codigo_cmc7_cheque | string(40) | não | DEPRECATED Continua sendo gravado na inclusão e na alteração e devolvido na consulta e na listagem. |
| importado_api | string(1) | não | DEPRECATED Para saber se a conta foi incluída pela API, use info.cImpAPI. |
| bloquear_exclusao | string(1) | não | Bloqueia a exclusão do registro. (S/N) |
| cnab_integracao_bancaria | cnab_integracao_bancaria | não | Dados do CNAB e Integração Bancária. |
| servico_tomado | servico_tomado | não | Dados da nota fiscal do serviço tomado. Exige categoria do tipo serviço; numero_nf, serie_nf, codigo_servico e valor_nf são obrigatórios quando o grupo é informado. No ListarContasPagar, vem só com exibir_obs "S". |
| valor_pag | decimal | não | Valor a pagar. Disponível apenas para os métodos de consulta e listagem. |
| aprendizado_rateio | string(1) | não | Aprendizado de rateio de departamento. Preencher com "S" ou "N". Default "N" Quando essa tag for preenchida com "S" será assumido o rateio de departamento para a categoria informada na tag "codigo_categoria". Essa tag é utilizada apenas nos métodos de inclusão e alteração. |
| baixar_documento | string(1) | não | Efetua a baixa automática do documento. Informe "S" ou "N"; padrão "N". Para enviar o grupo pagamento, informe "S". Com "S" e sem o grupo pagamento, a baixa usa o valor do documento menos os impostos retidos, na data_previsao e na id_conta_corrente. |
| conciliar_documento | string(1) | não | Efetua a conciliação do documento automaticamente. Opcional. Preencher com S/N. Tem efeito junto com baixar_documento "S". |
| pagamento | pagamento | não | Detalhes do pagamento(baixa). Informe aqui os detalhes do pagamento do lançamento. Ao preencher esse campo é possível detalhar informações da baixa do documento, como: Valor pago, Desconto, Juros, Multa, etc. Quando essa tag estiver preenchida é obrigatório o preenchimento da tag "baixar_documento" com "S" Caso essa tag não seja preenchida o lançamento será baixado de forma integral de acordo com os valores do lançamento. Essa tag é utilizada apenas nos métodos de Inclusão e Alteração. Informação localizada na Aba "Pagamentos" no cadastro do lançamento. Sem este grupo, a baixa usa o valor do documento menos os impostos retidos, na data_previsao e na id_conta_corrente. |

### conta_pagar_cadastroArray

Este parâmetro é um array do tipo conta_pagar_cadastro

Lista de conta_pagar_cadastro

### conta_pagar_cadastro_chave

ConsultarContaPagar Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_lancamento_omie | integer | não | Código do Lançamento de Contas a Pagar. Informe esse campo somente para pesquisa. Esse campo não é exibido na tela do Contas a Pagar mas é a chave de integração via API. É uma informação interna, utilizada apenas nas APIs. |
| codigo_lancamento_integracao | string(60) | não | Código de Integração do Lançamento de Contas a Pagar. Preencha esse campo com o código do lançamento do Contas a Pagar no aplicativo que você está integração com o Omie. A função dele é servir como uma mapa de relacionamento entre as aplicações. Ao realizar uma consulta/listagem de Contas a Pagar você conseguirá ver a relação entre o id do Contas a Pagar gerado no Omie e o código do Contas a Pagar existente em sua aplicação. |

### conta_pagar_cadastro_response

UpsertContaPagar Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_lancamento_omie | integer | não | Código do Lançamento de Contas a Pagar. Informe esse campo somente para pesquisa. Esse campo não é exibido na tela do Contas a Pagar mas é a chave de integração via API. É uma informação interna, utilizada apenas nas APIs. |
| codigo_lancamento_integracao | string(60) | não | Código de Integração do Lançamento de Contas a Pagar. Preencha esse campo com o código do lançamento do Contas a Pagar no aplicativo que você está integração com o Omie. A função dele é servir como uma mapa de relacionamento entre as aplicações. Ao realizar uma consulta/listagem de Contas a Pagar você conseguirá ver a relação entre o id do Contas a Pagar gerado no Omie e o código do Contas a Pagar existente em sua aplicação. |
| codigo_status | string(4) | não | Código do Status de Processamento. Quando retornar 0 (zero) indica que o processamento foi executado com sucesso. Qualquer outro valor maior que 0 (zero) indica que ocorreu uma falha durante o processo de validação dos dados. |
| descricao_status | text | não | Descrição do Status de Processamento. Descreve o resultado do processando, de acordo com o código de status retornado. |

### conta_pagar_cancelar_pagamento

CancelarPagamento Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_baixa | integer | não | Código para identificar a baixa do título no Contas a Pagar. O código da baixa é atribuído automaticamente e volta em codigo_baixa na resposta. |
| codigo_baixa_integracao | string(20) | não | Código da baixa do integrador para identificar a baixa de um título do contas a pagar. Não pode repetir um código de baixa já cadastrado. Use-o depois no CancelarPagamento. |

### conta_pagar_cancelar_pagamento_resposta

CancelarPagamento Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_baixa | integer | não | Código para identificar a baixa do título no Contas a Pagar. O código da baixa é atribuído automaticamente e volta em codigo_baixa na resposta. |
| codigo_baixa_integracao | string(20) | não | Código da baixa do integrador para identificar a baixa de um título do contas a pagar. Não pode repetir um código de baixa já cadastrado. Use-o depois no CancelarPagamento. |
| codigo_status | string(4) | não | Código do Status de Processamento. Quando retornar 0 (zero) indica que o processamento foi executado com sucesso. Qualquer outro valor maior que 0 (zero) indica que ocorreu uma falha durante o processo de validação dos dados. |
| descricao_status | text | não | Descrição do Status de Processamento. Descreve o resultado do processando, de acordo com o código de status retornado. |

### conta_pagar_lancar_pagamento

LancarPagamento Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_lancamento | integer | não | codigo do lançamento no Omie Corresponde ao codigo_lancamento_omie do ListarContasPagar. Quando codigo_lancamento_integracao também é informado, a conta é localizada por ele. |
| codigo_lancamento_integracao | string(60) | não | Código de Integração do Lançamento de Contas a Pagar. Preencha esse campo com o código do lançamento do Contas a Pagar no aplicativo que você está integração com o Omie. A função dele é servir como uma mapa de relacionamento entre as aplicações. Ao realizar uma consulta/listagem de Contas a Pagar você conseguirá ver a relação entre o id do Contas a Pagar gerado no Omie e o código do Contas a Pagar existente em sua aplicação. |
| codigo_baixa | integer | não | Código para identificar a baixa do título no Contas a Pagar. O código da baixa é atribuído automaticamente e volta em codigo_baixa na resposta. |
| codigo_baixa_integracao | string(20) | não | Código da baixa do integrador para identificar a baixa de um título do contas a pagar. Não pode repetir um código de baixa já cadastrado. Use-o depois no CancelarPagamento. |
| codigo_conta_corrente | integer | não | Código da Conta Corrente. Se não for informada, usa a id_conta_corrente da conta. |
| codigo_conta_corrente_integracao | string(20) | não | Código da Conta Corrente do Integrador. Informe a conta em codigo_conta_corrente. |
| valor | decimal | não | Informe valor ou percentual; o que faltar é calculado sobre valor_documento. |
| desconto | decimal | não | Valor do desconto. |
| juros | decimal | não | Valor do Juros. |
| multa | decimal | não | Valor da multa. |
| data | string(10) | não | Data da Baixa Obrigatória quando o grupo é informado, no formato dd/mm/aaaa. |
| observacao | text | não | Observações. Utilize o carater ( \| ) pipe como separador de linhas. Informação localizada na Aba "Detalhes" do Contas a Pagar. No ListarContasPagar, vem preenchida só com exibir_obs "S". |
| conciliar_documento | string(1) | não | Efetua a conciliação do documento automaticamente. Opcional. Preencher com S/N. Tem efeito junto com baixar_documento "S". |

### conta_pagar_lancar_pagamento_resposta

LancarPagamento Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_lancamento | integer | não | codigo do lançamento no Omie Corresponde ao codigo_lancamento_omie do ListarContasPagar. Quando codigo_lancamento_integracao também é informado, a conta é localizada por ele. |
| codigo_lancamento_integracao | string(60) | não | Código de Integração do Lançamento de Contas a Pagar. Preencha esse campo com o código do lançamento do Contas a Pagar no aplicativo que você está integração com o Omie. A função dele é servir como uma mapa de relacionamento entre as aplicações. Ao realizar uma consulta/listagem de Contas a Pagar você conseguirá ver a relação entre o id do Contas a Pagar gerado no Omie e o código do Contas a Pagar existente em sua aplicação. |
| codigo_baixa | integer | não | Código para identificar a baixa do título no Contas a Pagar. O código da baixa é atribuído automaticamente e volta em codigo_baixa na resposta. |
| codigo_baixa_integracao | string(20) | não | Código da baixa do integrador para identificar a baixa de um título do contas a pagar. Não pode repetir um código de baixa já cadastrado. Use-o depois no CancelarPagamento. |
| liquidado | string(1) | não | "S" quando a conta ficou totalmente paga; "N" quando ainda resta saldo. |
| valor_baixado | decimal | não | Valor baixado Repete o valor informado em valor. |
| codigo_status | string(4) | não | Código do Status de Processamento. Quando retornar 0 (zero) indica que o processamento foi executado com sucesso. Qualquer outro valor maior que 0 (zero) indica que ocorreu uma falha durante o processo de validação dos dados. |
| descricao_status | text | não | Descrição do Status de Processamento. Descreve o resultado do processando, de acordo com o código de status retornado. |

### conta_pagar_listar_pagamentos_realizados

ListarPagamentosRealizados Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| data_de | text | não | Data de pagamento inicial (dd/mm/aaaa). Obrigatória. |
| data_ate | text | não | Data de pagamento final (dd/mm/aaaa). Obrigatória; o período pode ter até 31 dias. |
| codigo_conta_corrente | integer | não | Código da conta corrente em que o pagamento está registrado. |
| codigo_conta_corrente_destino | integer | não | Código da conta corrente para onde se pretende levar os pagamentos. Com ela, a resposta já diz quais não podem ir para lá e por quê. |
| usuario_inclusao | text | não | Usuário que registrou o pagamento (código, e-mail ou nome). |
| data_inclusao_de | text | não | Data inicial em que o pagamento foi registrado no sistema (dd/mm/aaaa). |
| data_inclusao_ate | text | não | Data final em que o pagamento foi registrado no sistema (dd/mm/aaaa). Sem ela, vale a data inicial. |
| hora_inclusao_de | text | não | Hora inicial do registro (hh:mm:ss). Pede data_inclusao_de. |
| hora_inclusao_ate | text | não | Hora final do registro (hh:mm:ss). Pede data_inclusao_de. |
| ultimo_codigo_baixa | integer | não | Para a próxima página, o proximo_codigo_baixa devolvido na anterior. |
| registros_por_pagina | integer | não | Quantidade por página, até 500 (padrão 500). |

### conta_pagar_lote

UpsertContaPagarPorLote Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| lote | integer | não | Número do Lote Número de sua escolha para identificar o envio; volta igual na resposta. |
| conta_pagar_cadastro | conta_pagar_cadastroArray | não | UpsertContaPagar Request |

### conta_pagar_lote_response

UpsertContaPagarPorLote Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| lote | integer | não | Número do Lote Número de sua escolha para identificar o envio; volta igual na resposta. |
| codigo_status | string(4) | não | Código do Status de Processamento. Quando retornar 0 (zero) indica que o processamento foi executado com sucesso. Qualquer outro valor maior que 0 (zero) indica que ocorreu uma falha durante o processo de validação dos dados. |
| descricao_status | text | não | Descrição do Status de Processamento. Descreve o resultado do processando, de acordo com o código de status retornado. |

### dados

O pagamento alterado (um registro).

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_baixa | integer | não | Código do pagamento (o mesmo do CancelarPagamento e do AlterarContaCorrentePagamento). |
| codigo_conta_corrente_anterior | integer | não | Conta corrente em que o pagamento estava. |
| codigo_conta_corrente | integer | não | Código da conta corrente do pagamento. |
| alterada | text | não | S quando a conta foi trocada; N quando o pagamento já estava na conta de destino. |

### dadosArray

Este parâmetro é um array do tipo dados

Lista de dados

### distribuicao

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodDep | string(40) | não | Código do Departamento Use a tag "codigo" do método "ListarDepartamentos" da API /api/v1/geral/departamentos/. |
| cDesDep | string(50) | não | Descrição do Departamento Preenchido na consulta e na listagem; na inclusão e na alteração, informe só cCodDep. |
| nValDep | decimal | não | Valor do rateio |
| nPerDep | decimal | não | Percentual do rateio |

### distribuicaoArray

Este parâmetro é um array do tipo distribuicao

Lista de distribuicao

### info

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dInc | string(10) | não | Data da Inclusão. No formato dd/mm/aaaa. Não deve ser informado na Inclusão/Alteração. |
| hInc | string(8) | não | Hora da Inclusão. No formato hh:mm:ss. Não deve ser informado na Inclusão/Alteração. |
| uInc | string(10) | não | Usuário da Inclusão. Não deve ser informado na Inclusão/Alteração. |
| dAlt | string(10) | não | Data da Alteração. No formato dd/mm/aaaa. Não deve ser informado na Inclusão/Alteração. |
| hAlt | string(8) | não | Hora da Alteração. No formato hh:mm:ss. Não deve ser informado na Inclusão/Alteração. |
| uAlt | string(10) | não | Usuário da Alteração. Não deve ser informado na Inclusão/Alteração. |
| cImpAPI | string(1) | não | Importado pela API (S/N). Não deve ser informado na Inclusão/Alteração. |

### lancamentocontapagar_alterarcontacorrentepagamento_response

AlterarContaCorrentePagamento Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| success | boolean | não | Indica se a ação foi executada com sucesso. |
| dados | dadosArray | não | O pagamento alterado (um registro). |
| mensagem | text | não | Mensagem de erro quando houver falha, ou de conclusão. |

### lancamentocontapagar_listarpagamentosrealizados_response

ListarPagamentosRealizados Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| success | boolean | não | Indica se a ação foi executada com sucesso. |
| dados | dadosArray | não | Os pagamentos encontrados, do mais antigo para o mais novo registro. |
| quantidade | integer | não | Quantidade de pagamentos nesta página. |
| valor_total | decimal | não | Soma dos valores dos pagamentos nesta página. |
| quantidade_pode_trocar | integer | não | Quantos pagamentos desta página podem trocar de conta. |
| valor_pode_trocar | decimal | não | Soma dos valores dos pagamentos desta página que podem trocar de conta. |
| proximo_codigo_baixa | integer | não | Maior que zero quando há mais páginas; envie-o em ultimo_codigo_baixa. Zero quando acabou. |
| conta_corrente_destino | text | não | Nome da conta corrente informada em codigo_conta_corrente_destino, lido do cadastro (vazio sem destino). |
| mensagem | text | não | Mensagem de erro quando houver falha, ou de conclusão. |

### lcpListarRequest

ListarContasPagar Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página devolvida. |
| registros_por_pagina | integer | não | Número de registros por página. Indique quando registro você recuperá para cada página solicitada. Assim, se você tiver 1000 lançamentos registrados, será necessário realizar 10 consultas para obter todos os registros. O limite aplicado é de 100 registros por página; valor acima de 100 ou não informado é considerado como 100. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API. Informar "S" ou "N". O valor padrão para esse campo é "N". |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. O valor padrão para esse campo é "CODIGO". Os valores disponíveis são: "CODIGO" "CODIGO_INTEGRACAO" Aceita também DATA_EMISSAO, DATA_VENCIMENTO e DATA_PAGAMENTO. |
| ordem_descrescente | string(1) | não | Exibir em Ordem Crescente ou Decrescente Informar "S" para exibir os dados em Ordem Descrescente ou "N" para exibir os dados em Ordem Crescente. O valor padrão para esse campo é "N". |
| filtrar_por_data_de | string(10) | não | Data de Inicio do filtro. Utilize o formato "dd/mm/aaaa". Serão consideradas as datas de inclusão e alteração do lançamento de Contas a Pagar conforme definido nos campos "filtrar_apenas_inclusao" e "filtrar_apenas_alteracao". |
| filtrar_por_data_ate | string(10) | não | Data de fim do filtro. Utilize o formato "dd/mm/aaaa". Serão consideradas as datas de inclusão e alteração do lançamento de Contas a Pagar conforme definido nos campos "filtrar_apenas_inclusao" e "filtrar_apenas_alteracao". |
| filtrar_apenas_inclusao | string(1) | não | Filtra os registros exibindos apenas os incluídos. Informar "S" ou "N". O valor padrão para esse campo é "N". |
| filtrar_apenas_alteracao | string(1) | não | Filtra os registros exibindos apenas os alterados. Informar "S" ou "N". O valor padrão para esse campo é "N". |
| filtrar_por_emissao_de | string(10) | não | Data de emissão da conta, no formato dd/mm/aaaa. |
| filtrar_por_registro_de | string(10) | não | Data de registro da conta, no formato dd/mm/aaaa. |
| filtrar_por_emissao_ate | string(10) | não | Data de emissão da conta, no formato dd/mm/aaaa. |
| filtrar_por_registro_ate | string(10) | não | Data de registro da conta, no formato dd/mm/aaaa. |
| filtrar_conta_corrente | integer | não | Filtrar os lançamentos de Contas a Pagar por código da conta corrente. Utilize a tag "codigo" do método "PesquisarContaCorrente" da API /api/v1/geral/contacorrente/ para obter essa informação. |
| filtrar_cliente | integer | não | Filtrar os lançamentos de Contas a Pagar por código do cliente. Utilize a tag "codigo_cliente_omie" do método "ListarClientes" da API /api/v1/geral/clientes/ para obter essa informação. Em contas a pagar, é o fornecedor da conta. |
| filtrar_por_cpf_cnpj | string(20) | não | Filtrar os títulos por CPF/CNPJ. Informar apenas números. O CPF/CNPJ é trocado pelo código do fornecedor e aplicado como filtrar_cliente; sem cadastro com esse documento, a lista vem vazia. |
| filtrar_por_status | string(100) | não | Filtrar por status. Valores disponíveis: CANCELADO, PAGO, LIQUIDADO EMABERTO PAGTO_PARCIAL VENCEHOJE AVENCER ATRASADO VENCEHOJE, AVENCER e ATRASADO comparam a data_previsao com a data de hoje. PAGO traz contas com qualquer valor pago, inclusive parcial; para as quitadas, use LIQUIDADO. |
| filtrar_por_projeto | integer | não | Código do Projeto. Informação localizada na Aba "Detalhes" do Contas a Pagar. Utilize a tag "codigo" do método "ListarProjetos" da API /api/v1/geral/projetos/ para obter essa informação. |
| filtrar_por_vendedor | integer | não | Código do Vendedor. Informação localizada na Aba "Diversos" do Contas a Pagar. Utilize a tag "codigo" do método "ListarVendedores" da API /api/v1/geral/vendedores/ para obter essa informação. |
| filtrar_apenas_titulos_em_aberto | string(1) | não | DEPRECATED. Continua sendo aplicado: com S, traz só as contas ainda não liquidadas. |
| exibir_obs | string(1) | não | Exibir as observações do lançamento (S/N). Preencher com "S" ou "N". Default "N" Com "S", o grupo servico_tomado também vem preenchido. |

### lcpListarResponse

ListarContasPagar Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página devolvida. |
| total_de_paginas | integer | não | Total de páginas para os filtros informados. |
| registros | integer | não | Quantidade de contas devolvidas nesta página. |
| total_de_registros | integer | não | Total de contas encontradas para os filtros informados. |
| conta_pagar_cadastro | conta_pagar_cadastroArray | não | UpsertContaPagar Request |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### pagamento

Detalhes do pagamento(baixa).

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_pagamento_integracao | string(20) | não | Código de integração da baixa, usado depois como codigo_baixa_integracao no CancelarPagamento. Se não for informado, é gerado a partir do código de integração da conta (ou do código da conta). |
| codigo_conta_corrente | integer | não | Código da Conta Corrente. Se não for informada, usa a id_conta_corrente da conta. |
| valor | decimal | não | Informe valor ou percentual; o que faltar é calculado sobre valor_documento. |
| desconto | decimal | não | Valor do desconto. |
| juros | decimal | não | Valor do Juros. |
| multa | decimal | não | Valor da multa. |
| data | string(10) | não | Data da Baixa Obrigatória quando o grupo é informado, no formato dd/mm/aaaa. |
| observacao | text | não | Observações. Utilize o carater ( \| ) pipe como separador de linhas. Informação localizada na Aba "Detalhes" do Contas a Pagar. No ListarContasPagar, vem preenchida só com exibir_obs "S". |

### servico_tomado

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| numero_nf | string(20) | não | Número da Nota Fiscal. |
| serie_nf | string(20) | não | Série da Nota Fiscal. |
| codigo_servico | string(10) | não | Código do serviço (LC116). |
| valor_nf | decimal | não | Valor total da Nota Fiscal. |
| cst_pis | string(2) | não | CST do PIS (Código da Situação Tributária). |
| base_pis | decimal | não | Base de cálculo do PIS. |
| aliquota_pis | decimal | não | Alíquota do PIS (%). |
| valor_pis | decimal | não | Valor PIS. Informação localizada na Aba "Impostos Retidos" do Contas a Pagar. |
| cst_cofins | string(2) | não | CST do COFINS (Código da Situação Tributária). |
| base_cofins | decimal | não | Base de cálculo do COFINS. |
| aliquota_cofins | decimal | não | Alíquota do COFINS (%). |
| valor_cofins | decimal | não | Valor COFINS. Informação localizada na Aba "Impostos Retidos" do Contas a Pagar. |
