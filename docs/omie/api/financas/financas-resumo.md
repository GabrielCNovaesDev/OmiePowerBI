# Resumo — `ResumoFinancas`

> Fonte: https://app.omie.com.br/api/v1/financas/resumo/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Finanças
- **Descrição:** Resumo de Finanças
- **Endpoint:** `POST https://app.omie.com.br/api/v1/financas/resumo/`
- **Versão:** v1
- **Métodos:** `ObterDetalhesLancamento`, `ObterListaEmAberto`, `ObterListaFinancas`, `ObterResumoFinancas`

## Métodos

### ObterDetalhesLancamento

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ObterDetalhesLancamentoRequest | [ObterDetalhesLancamentoRequest](#obterdetalheslancamentorequest) | ObterDetalhesLancamento Request |

**Retorno:** ObterDetalhesLancamentoResponse — ObterDetalhesLancamento Response

Exemplo de `param`:

```json
{
"nIdTitulo": 0
}
```

### ObterListaEmAberto

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ObterListaEmAbertoRequest | [ObterListaEmAbertoRequest](#obterlistaemabertorequest) | ObterListaEmAberto Request |

**Retorno:** ObterListaEmAbertoResponse — ObterListaEmAberto Response

Exemplo de `param`:

```json
{
"dDia": "30/09/2026",
"cTipo": "P",
"nPagina": 1,
"nRegPorPagina": 50
}
```

### ObterListaFinancas

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ObterListaFinancasRequest | [ObterListaFinancasRequest](#obterlistafinancasrequest) | ObterListaFinancas Request |

**Retorno:** ObterListaFinancasResponse — ObterListaFinancas Response

Exemplo de `param`:

```json
{
"dDia": "30/09/2026",
"cCodCateg": "1.01.01",
"cTipo": "R"
}
```

### ObterResumoFinancas

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ObterResumoFinRequest | [ObterResumoFinRequest](#obterresumofinrequest) | ObterResumoFinancas Request |

**Retorno:** ObterResumoFinResponse — ObterResumoFinancas Response

Exemplo de `param`:

```json
{
"dDia": "30/09/2026",
"lApenasResumo": true
}
```

## Tipos

### ListaEmEberto

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdTitulo | integer | não | Código do lançamento. (Gerado internamente, não é visualizado na tela) |
| nIdCliente | integer | não | Código do cliente ou Fornecedor. (Gerado internamente, não é visualizado na tela) |
| cNomeCliente | string(100) | não | Nome do Cliente ou Fornecedor. |
| vDoc | decimal | não | Valor do lançamento. |
| dVencimento | string(10) | não | Data de vencimento do lançamento. |
| dEmissao | string(10) | não | Data de emissão do lançamento. |
| cCodCateg | string(20) | não | Código da Categoria |
| cDescCateg | text | não | Descrição da categoria. |
| nDiasAtraso | decimal | não | Dias de atraso do lançamento. |
| nQtdeAnexos | integer | não | Indica a quantidade de anexos. |
| nQtdeTarefas | integer | não | Indica a quantidade de tarefas. |
| cIcone | string cCor string 100 cUrlLogoBanco text(100) | não | URL da Imagem do Logo do Banco. |
| cBolGerado | string(1) | não | Indica se o boleto foi gerado. Retornado apenas para contas a receber. |
| cBolPodeGerar | string(1) | não | Indica se o boleto pode ser gerado. (S/N) Retornado apenas para contas a receber. |
| cPixGerado | string(1) | não | Indica se o PIX foi gerado. Retornado apenas para contas a receber. |
| cPixPodeGerar | string(1) | não | Indica se o PIX pode ser gerado. (S/N) Retornado apenas para contas a receber. |

### ListaEmEbertoArray

Este parâmetro é um array do tipo ListaEmEberto

Lista de ListaEmEberto

### ObterDetalhesLancamentoRequest

ObterDetalhesLancamento Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdTitulo | integer | não | Código do lançamento. (Gerado internamente, não é visualizado na tela) |
| cIncluirTarefas | string(1) | não | Indica se deve incluir as tarefas vinculadas ao lançamento no retorno (S/N). Como default é "N". |

### ObterDetalhesLancamentoResponse

ObterDetalhesLancamento Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cTipoLanc | string(1) | não | Tipo do lançamento retornado. P - Lançamento a Pagar R - Lançamento a Receber |
| nIdTitulo | integer | não | Código do lançamento. (Gerado internamente, não é visualizado na tela) |
| nIdCliente | integer | não | Código do cliente ou Fornecedor. (Gerado internamente, não é visualizado na tela) |
| cNomeCliente | string(100) | não | Nome do Cliente ou Fornecedor. |
| cCodCateg | string(20) | não | Código da Categoria |
| cDescCateg | text | não | Descrição da categoria. |
| cDescCtaCorr | string(40) | não | Descrição da conta corrente. |
| dEmissao | string(10) | não | Data de emissão do lançamento. |
| dVencimento | string(10) | não | Data de vencimento do lançamento. |
| dPrevisao | string(10) | não | Data de previsão do Lançamento. |
| nDiasAtraso | decimal | não | Dias de atraso do lançamento. |
| vDoc | decimal | não | Valor do lançamento. |
| cUrlLogoBanco | text | não | URL da Imagem do Logo do Banco. |
| cSituacao | text | não | Situação do lançamento. Ex: Atrasado desde 30/10 Qua |
| cCor | string cIcone string 100 nQtdeAnexos integer(100) | não | Indica a quantidade de anexos. |
| listaAnexos | listaAnexosArray | não | Lista de anexos do lançamento. |
| nQtdeTarefas | integer | não | Indica a quantidade de tarefas. |
| listaTarefas | listaTarefasArray | não | Lista com as tarefas relacionadas ao lançamento. Retornado quando preenchida a tag "cIncluirTarefas" como "S". |
| cBolGerado | string(1) | não | Indica se o boleto foi gerado. Retornado apenas para contas a receber. |
| cBolPodeGerar | string(1) | não | Indica se o boleto pode ser gerado. (S/N) Retornado apenas para contas a receber. |
| boletoInfo | boletoInfo | não | Detalhes do boleto gerado. Retornado apenas para contas a receber. |
| cPixGerado | string(1) | não | Indica se o PIX foi gerado. Retornado apenas para contas a receber. |
| cPixPodeGerar | string(1) | não | Indica se o PIX pode ser gerado. (S/N) Retornado apenas para contas a receber. |
| pixInfo | pixInfo | não | Detalhes do boleto gerado. Retornado apenas para contas a receber. |

### ObterListaEmAbertoRequest

ObterListaEmAberto Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dDia | string(10) | não | Data da Consulta. |
| cTipo | string(1) | sim | Informe aqui o tipo de Lançamento. Pode ser: P - Lançamentos a Pagar. R - Lançamentos a Receber. |
| nCodCliente | integer cNomeCliente string(100) | não | Nome do Cliente ou Fornecedor. |
| nRegPorPagina | integer | não | Número de registros a serem exibidos por página. |
| nPagina | integer | não | Número da página para resgatar os dados. |

### ObterListaEmAbertoResponse

ObterListaEmAberto Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| ListaEmEberto | ListaEmEbertoArray | não | Lista de Lançamentos em aberto. |
| nRegistros | integer nPagina integer | não | Número da página para resgatar os dados. |

### ObterListaFinancasRequest

ObterListaFinancas Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dDia | string(10) | não | Data da Consulta. |
| cCodCateg | string(20) | não | Código da Categoria |
| cTipo | string(1) | sim | Informe aqui o tipo de Lançamento. Pode ser: P - Lançamentos a Pagar. R - Lançamentos a Receber. |

### ObterListaFinancasResponse

ObterListaFinancas Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| listaDetalhesFinancas | listaDetalhesFinancasArray | não | Lista de Lançamentos. |

### ObterResumoFinRequest

ObterResumoFinancas Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dDia | string(10) | não | Data da Consulta. |
| lApenasResumo | boolean | não | Exibir apenas o resumo. Quando true será retornado as estruturas: contaCorrente contaPagar contaReceber Quando false retornará todas as estruturas. Default = true |
| lExibirCategoria | boolean | não | Exibir os valores dos lançamentos por categoria. Quando true será retornado as estruturas: contaPagarCategoria contaReceberCategoria Default = true |

### ObterResumoFinResponse

ObterResumoFinancas Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dDia | string(10) | não | Data da Consulta. |
| contaCorrente | contaCorrente | não | Exibe o total de saldo das contas correntes. |
| contaPagar | contaPagar | não | Exibe os totais dos lançamentos a pagar. |
| contaReceber | contaReceber | não | Exibe os totais dos lançamentos a receber. |
| contaPagarCategoria | contaPagarCategoriaArray | não | Exibe os totais por categoria dos lançamentos a pagar. |
| contaReceberCategoria | contaReceberCategoriaArray | não | Exibe os totais por categoria dos lançamentos a receber. |
| contaPagarAtraso | contaPagarAtrasoArray | não | Exibe os lançamentos a pagar atrasados. |
| contaReceberAtraso | contaReceberAtrasoArray | não | Exibe os lançamentos a receber atrasados. |
| fluxoCaixa | fluxoCaixa | não | Exibe as informações de resumo do caixa. |

### boletoInfo

Detalhes do boleto gerado.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cNumBoleto | string(30) | não | Nosso número (sequencial). |
| cNumBancario | string(30) | não | Nosso número impresso no boleto (formatado). |
| cCodBarras | string(70) | não | Código de barras do boleto. |
| cLinkBoleto | string(500) | não | Link do boleto. |
| dEmissao | string(10) | não | Data de emissão do lançamento. |
| dVencimento | string(10) | não | Data de vencimento do lançamento. |
| nPerJuros | decimal | não | Percentual de juros ao mês. |
| nPerMulta | decimal | não | Percentual de multa. |

### contaCorrente

Exibe o total de saldo das contas correntes.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| vTotal | decimal | não | Valor total. |
| vLimiteCredito | decimal | não | Valor total Saldo + Limite de Crédito. |

### contaPagar

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nTotal | decimal | não | Quantidade de lançamentos. |
| vTotal | decimal | não | Valor total. |
| vAtraso | decimal | não | Valor total dos lançamentos em atraso. |

### contaPagarAtraso

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdTitulo | integer | não | Código do lançamento. (Gerado internamente, não é visualizado na tela) |
| nIdCliente | integer | não | Código do cliente ou Fornecedor. (Gerado internamente, não é visualizado na tela) |
| cNomeCliente | string(100) | não | Nome do Cliente ou Fornecedor. |
| vDoc | decimal | não | Valor do lançamento. |
| dVencimento | string(10) | não | Data de vencimento do lançamento. |
| dEmissao | string(10) | não | Data de emissão do lançamento. |
| cCodCateg | string(20) | não | Código da Categoria |
| cDescCateg | text | não | Descrição da categoria. |
| nDiasAtraso | decimal | não | Dias de atraso do lançamento. |
| cIcone | string cCor string 100 cUrlLogoBanco text(100) | não | URL da Imagem do Logo do Banco. |

### contaPagarAtrasoArray

Este parâmetro é um array do tipo contaPagarAtraso

Lista de contaPagarAtraso

### contaPagarCategoria

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| vTotal | decimal | não | Valor total. |
| nTotal | decimal | não | Quantidade de lançamentos. |
| cCodCateg | string(20) | não | Código da Categoria |
| cDescCateg | text | não | Descrição da categoria. |

### contaPagarCategoriaArray

Este parâmetro é um array do tipo contaPagarCategoria

Lista de contaPagarCategoria

### contaReceber

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nTotal | decimal | não | Quantidade de lançamentos. |
| vTotal | decimal | não | Valor total. |
| vAtraso | decimal | não | Valor total dos lançamentos em atraso. |

### contaReceberAtraso

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdTitulo | integer | não | Código do lançamento. (Gerado internamente, não é visualizado na tela) |
| nIdCliente | integer | não | Código do cliente ou Fornecedor. (Gerado internamente, não é visualizado na tela) |
| cNomeCliente | string(100) | não | Nome do Cliente ou Fornecedor. |
| vDoc | decimal | não | Valor do lançamento. |
| dVencimento | string(10) | não | Data de vencimento do lançamento. |
| dEmissao | string(10) | não | Data de emissão do lançamento. |
| cCodCateg | string(20) | não | Código da Categoria |
| cDescCateg | text | não | Descrição da categoria. |
| nDiasAtraso | decimal | não | Dias de atraso do lançamento. |
| cIcone | string cCor string 100 cUrlLogoBanco text(100) | não | URL da Imagem do Logo do Banco. |

### contaReceberAtrasoArray

Este parâmetro é um array do tipo contaReceberAtraso

Lista de contaReceberAtraso

### contaReceberCategoria

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| vTotal | decimal | não | Valor total. |
| nTotal | decimal | não | Quantidade de lançamentos. |
| cCodCateg | string(20) | não | Código da Categoria |
| cDescCateg | text | não | Descrição da categoria. |

### contaReceberCategoriaArray

Este parâmetro é um array do tipo contaReceberCategoria

Lista de contaReceberCategoria

### fluxoCaixa

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dDia | string(10) | não | Data da Consulta. |
| vPagar | decimal | não | Valor total de títulos a pagar. |
| vReceber | decimal | não | Valor total de títulos a receber. |
| vSaldo | decimal | não | Valor total do saldo bancário. |
| vSaldoPrevisto | decimal | não | Saldo previsto até o final do dia. |

### listaAnexos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdAnexo | integer | não | ID do anexo. Gerado automático na inclusão. Informe esse campo para Obter, Consultar e Excluir o anexo. |
| cCodIntAnexo | string(20) | não | Código de integração do anexo. (Interno, utilizado apenas na integração via API, não é exibido na tela). Utilize esse campo para informar o código do anexo utilizado no seu aplicativo quando incluir o anexo no Omie. Assim, poderá utilizar esse campo para resgatar o anexo desejado. |
| cNomeArquivo | string(100) | não | Nome do arquivo que foi adicionado. Preencha essa tag, apenas se você não tiver ou souber qual é o código de integração do anexo (tag cCodIntAnexo). Caso a tag cCodIntAnexo esteja preenchida, o conteúdo dessa tag será desconsiderado. |
| cTipoArquivo | string(10) | não | Tipo de arquivo. |
| cTabela | string(100) | não | Nome da tabela onde o anexo está incluído. Pode ser: conta-pagar conta-receber |

### listaAnexosArray

Este parâmetro é um array do tipo listaAnexos

Lista de listaAnexos

### listaDetalhesFinancas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdTitulo | integer | não | Código do lançamento. (Gerado internamente, não é visualizado na tela) |
| nIdCliente | integer | não | Código do cliente ou Fornecedor. (Gerado internamente, não é visualizado na tela) |
| cNomeCliente | string(100) | não | Nome do Cliente ou Fornecedor. |
| vDoc | decimal | não | Valor do lançamento. |
| dVencimento | string(10) | não | Data de vencimento do lançamento. |
| dEmissao | string(10) | não | Data de emissão do lançamento. |
| dPrevisao | string(10) | não | Data de previsão do Lançamento. |
| nIdConta | integer | não | Código da Conta Corrente. (Gerado internamente, não é visualizado na tela) |
| cNomeConta | string(40) | não | Nome da Conta Corrente. |
| cNumDocumentoFiscal | string(20) | não | Número do Documento fiscal. |
| cNumDocumento | string(20) | não | Número do documento. |

### listaDetalhesFinancasArray

Este parâmetro é um array do tipo listaDetalhesFinancas

Lista de listaDetalhesFinancas

### listaTarefas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTarefa | integer | não | Código único da tarefa. |
| cCodIntTarefa | string cDescricao string 10(20) | não | Descrição da tarefa. |
| dData | text hHora string nCodDoc integer(5) | não | Id do documento vinculado a tarefa. Esse campo varia conforme a origem da tarefa. Ele permite vincular a tarefa a um documento específico, seja ele relacionado a uma oportunidade, contas a pagar, contas a receber, entre outros. Exemplo: Se a origem da tarefa for "pedido-compra", esse campo reflete o código do pedido de compra. Se a origem da tarefa for "contas-receber", esse campo reflete o código da conta a receber. |
| nCodUserAtb | integer | não | Código do usuário atribuído. |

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

### pixInfo

Detalhes do boleto gerado.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdPix | integer | não | ID do lançamento PIX. O conteúdo desse campo é o código interno gerado pelo Omie ao gerar o PIX. Esse campo não é exibido na tela do Omie, mas é a chave de integração via API. É uma informação interna, utilizada apenas nas APIs. |
| cCodIntPix | string(60) | não | Código do lançamento gerado pelo integrador. |
| dEmissao | text | não | Data de emissão. |
| dVencimento | text | não | Data de vencimento. |
| cCopiaCola | text | não | Código gerado a partir do QR Code para pagamento do PIX. |
| cUrlPix | text | não | Link para obter o PDF do QrCode do PIX. |
| cStatus | string(20) | não | Status do PIX na API do banco. |
| vValor | decimal | não | Valor do PIX. |
