# Pesquisar Títulos — `PesquisarTitulos`

> Fonte: https://app.omie.com.br/api/v1/financas/pesquisartitulos/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Finanças
- **Descrição:** Lista de títulos a pagar e receber
- **Endpoint:** `POST https://app.omie.com.br/api/v1/financas/pesquisartitulos/`
- **Versão:** v1
- **Métodos:** `ObterURLBoleto`, `PesquisarExcluidos`, `PesquisarLancamentos`

## Métodos

### ObterURLBoleto

DEPRECATED

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ltLinkBoletoRequest | [ltLinkBoletoRequest](#ltlinkboletorequest) | ObterURLBoleto Request |

**Retorno:** ltLinkBoletoResponse — ObterURLBoleto Response

Exemplo de `param`:

```json
{
"nCodTitulo": 0,
"cCodIntTitulo": ""
}
```

### PesquisarExcluidos

DEPRECATED

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ltListarExcluidosRequest | [ltListarExcluidosRequest](#ltlistarexcluidosrequest) | PesquisarExcluidos Request |

**Retorno:** ltListarExcluidosResponse — PesquisarExcluidos Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 20
}
```

### PesquisarLancamentos

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ltPesquisarRequest | [ltPesquisarRequest](#ltpesquisarrequest) | PesquisarLancamentos Request |

**Retorno:** ltPesquisarResponse — PesquisarLancamentos Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 20
}
```

## Tipos

### aCodCateg

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodCateg | string(20) | não | Código da categoria. |
| nValor | decimal | não | Valor da categoria |
| nPerc | decimal | não | Percentual da categoria |

### aCodCategArray

Este parâmetro é um array do tipo aCodCateg

Lista de aCodCateg

### cabecTitulo

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTitulo | integer | não | Código do titulo. (Gerado internamente, não é visualizado na tela) |
| cCodIntTitulo | string(60) | não | Código de integração do título. (Utilizado em títulos criados via API, não é visualizado na tela) |
| cNumTitulo | string(20) | não | Número do título. (Informado pelo usuário / visualizado na tela) |
| dDtEmissao | string(10) | não | Data de emissão do título. |
| dDtVenc | string(10) | não | Data de vencimento do título. |
| dDtPrevisao | string(10) | não | Data de previsão de Pagamento/Recebimento. |
| dDtPagamento | string(10) | não | Data de pagamento do título. |
| nCodCliente | integer | não | Código de Cliente / Fornecedor. (Gerado internamente, não é visualizado na tela) |
| cCPFCNPJCliente | string(20) | não | Filtrar os títulos por CPF/CNPJ do cliente. |
| nCodCtr | integer | não | Código do contrato associado ao título. (Gerado internamente, não é visualizado na tela) |
| cNumCtr | string(60) | não | Número do contrato associado ao título. (Informado pelo usuário / visualizado na tela) |
| nCodOS | integer | não | Código do Pedido de Venda / Ordem de Serviço. (Gerado internamente, não é visualizado na tela) |
| cNumOS | string(15) | não | Número do pedido de venda / Ordem de Serviço. (visualizado na tela) |
| nCodCC | integer | não | Código da conta corrente. (Gerado internamente, não é visualizado na tela) |
| cStatus | string(100) | não | Status do título. Pode ser: CANCELADO RECEBIDO LIQUIDADO EMABERTO PAGTO_PARCIAL VENCEHOJE AVENCER ATRASADO |
| cNatureza | string(1) | não | Natureza do título. Pode ser: P - Contas a Pagar R - Contas a Receber |
| cTipo | string(5) | não | Tipo de documento. Pode ser: ADI - Adiantamento BOL - Boleto CRT - Cartão CHQ - Cheque CON - Convênios CRE - Crediário DRF - DARF DAS - DAS DEB - Débito em conta DIN - Dinheiro DOC - DOC GUIA - Guia de Recolhimento PROT - Protesto REC - Recibo RPA - RPA TED - TED TRA - Transferência 99999 - Outros |
| cOperacao | string(2) | não | Operação do título. Pode ser: 01 - Venda de Serviço 11 - Venda de Produto 12 - Venda de Produto pelo PDV 13 - Devolução de Venda 14 - Remessa de Produto 16 - Nota Complementar de Saída 21 - Compra de Produto 22 - Compra de Produto (Importação) 23 - Devolução ao Fornecedor 24 - Retorno de Remessa 26 - Nota Complementar de Entrada 28 - Ordem de Produção |
| cNumDocFiscal | string(20) | não | Número do documento fiscal (NF-e, NFC-e, NFS-e, etc) (Informado pelo usuário / visualizado na tela) |
| cCodCateg | string(20) | não | Código da categoria. |
| aCodCateg | aCodCategArray cNumParcela string(7) | não | Número da parcela "Formatada" como 999/999 |
| nValorTitulo | decimal | não | Valor do título. |
| nValorPIS | decimal | não | Valor do PIS. |
| cRetPIS | string(1) | não | Indica que o Valor do PIS informado deve ser retido. |
| nValorCOFINS | decimal | não | Valor do COFINS. |
| cRetCOFINS | string(1) | não | Indica que o Valor do COFINS informado deve ser retido. |
| nValorCSLL | decimal | não | Valor do CSLL. |
| cRetCSLL | string(1) | não | Indica que o Valor do CSLL informado deve ser retido. |
| nValorIR | decimal | não | Valor do Imposto de Renda. |
| cRetIR | string(1) | não | Indica que o Valor do Imposto de Renda informado deve ser retido. |
| nValorISS | decimal | não | Valor do ISS. |
| cRetISS | string(1) | não | Indica que o Valor do ISS informado deve ser retido. |
| nValorINSS | decimal | não | Valor do INSS. |
| cRetINSS | string(1) | não | Indica que o Valor do INSS informado deve ser retido. |
| observacao | text | não | Observações do título. |
| cCodProjeto | integer | não | Código do projeto. (Gerado internamente, não é visualizado na tela) |
| cCodVendedor | integer | não | Código do vendedor. (Gerado internamente, não é visualizado na tela) |
| nCodComprador | integer | não | Código do comprador. (Gerado internamente, não é visualizado na tela) |
| cCodigoBarras | string(70) | não | Código de Barras do título. |
| cNSU | string(100) | não | Número Sequencial Único - Comprovante de pagamento. |
| nCodNF | integer | não | Código da Nota Fiscal. |
| dDtRegistro | string(10) | não | Data de registro da NF. |
| cNumBoleto | string(30) | não | Número do Boleto. |
| cChaveNFe | string(44) | não | Chave da NF-e, CT-e, NFC-e de origem. |
| cOrigem | string(4) | não | Origem do lançamento. Pode ser: APBP Integração de Pagamento de Conta APBR Integração de Recebimento de Conta APEP Integração de Lançamento de Despesa APER Integração de Lançamento de Receita APIP Integração de Conta a Pagar APIR Integração de Conta a Receber BARP Conta a Pagar Importada por Código de Barras BARR Conta a Receber Importada por Código de Barras BAXP Pagamento de Conta a Pagar BAXR Recebimento de Conta a Receber COMP Parcela a Pagar de Compras DEVP Conta a Pagar da Devolução de Venda DEVR Conta a Receber da Devolução ao Fornecedor EXTP Lançamento Manual de Despesa EXTR Lançamento Manual de Receita IMPP Parcela a Pagar de uma Nota de Importação MANP Lançamento Manual de Conta a Pagar MANR Lançamento Manual de Conta a Receber NFEP Conta a Pagar Importada de uma NF-e NFER Conta a Receber Importada de uma NF-e OFXP Pagamento Importado de um arquivo OFX OFXR Recebimento Importado de um arquivo OFX RPTP Repetição de Contas a Pagar RPTR Repetição de Contas a Receber TRAP Débito de Transf. entre Contas Correntes TRAR Crédito de Transf. entre Contas Correntes VENR Parcela a Receber de Vendas XMLP Conta a Pagar Importada de um arquivo XML XMLR Conta a Receber Importada de um arquivo XML |
| nCodTitRepet | integer | não | Código do título original que gerou a repetição dos lançamentos. |
| dDtCanc | string(10) | não | Data de Cancelamento do título. |
| departamentos | departamentosArray | não | Distribuição por departamentos. |
| info | info | não | Informações complemetares. |

### departamentos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodDepartamento | string(40) | não | Código do Departamento. |
| nDistrPercentual | decimal | não | Percentual da distribuição. |
| nDistrValor | decimal | não | Valor da distribuição. |
| nValorFixo | string(1) | não | Indica que o valor foi fixado na distribuição (S/N). |

### departamentosArray

Este parâmetro é um array do tipo departamentos

Lista de departamentos

### info

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dInc | string(10) | não | Data da Inclusão. No formato dd/mm/aaaa. |
| hInc | string(8) | não | Hora da Inclusão. No formato hh:mm:ss. |
| uInc | string(10) | não | Usuário da Inclusão. |
| dAlt | string(10) | não | Data da Alteração. No formato dd/mm/aaaa. |
| hAlt | string(8) | não | Hora da Alteração. No formato hh:mm:ss. |
| uAlt | string(10) | não | Usuário da Alteração. |
| cImpAPI | string(1) | não | Importado pela API (S/N). |

### lancamentos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodLanc | integer | não | Código do lançamento |
| cCodIntLanc | string(20) | não | Código de Integração do Lançamento |
| nIdLancCC | integer | não | Código do Lançamento na Conta Corrente |
| dDtLanc | string(10) | não | Data do Lançamento |
| nValLanc | decimal | não | Valor do Lançamento |
| nMulta | decimal | não | Multa para o título |
| nJuros | decimal | não | Juros para o título |
| nDesconto | decimal | não | Descontos do título |
| nCodCC | integer | não | Código da conta corrente. (Gerado internamente, não é visualizado na tela) |
| cNatureza | string(1) | não | Natureza do título. Pode ser: P - Contas a Pagar R - Contas a Receber |
| cObsLanc | text | não | Observação para o lançamento |

### lancamentosArray

Este parâmetro é um array do tipo lancamentos

Lista de lancamentos

### ltLinkBoletoRequest

ObterURLBoleto Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTitulo | integer | não | Código do titulo. (Gerado internamente, não é visualizado na tela) |
| cCodIntTitulo | string(60) | não | Código de integração do título. (Utilizado em títulos criados via API, não é visualizado na tela) |
| dDtEmissao | string(10) | não | Data de emissão do título. |
| cAtualizarData | string(1) | não | Atualizar a data de vencimento do título, caso esteja vencido. |

### ltLinkBoletoResponse

ObterURLBoleto Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTitulo | integer | não | Código do titulo. (Gerado internamente, não é visualizado na tela) |
| cCodIntTitulo | string(60) | não | Código de integração do título. (Utilizado em títulos criados via API, não é visualizado na tela) |
| cLinkBoleto | string(500) | não | Link do boleto |

### ltListarExcluidosRequest

PesquisarExcluidos Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página retornada |
| nRegPorPagina | integer | não | Número de registros por página. |
| dDtInicial | string(10) | não | Data inicial do período. |
| dDtFinal | string(10) | não | Data final do período. |

### ltListarExcluidosResponse

PesquisarExcluidos Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página retornada |
| nTotPaginas | integer | não | Número total de páginas |
| nRegistros | integer | não | Número de registros retornados na página. |
| nTotRegistros | integer | não | total de registros encontrados |
| titulosExcluidos | titulosExcluidosArray | não | Lista os lançamentos excluídos em um determinado período. |

### ltPesquisarRequest

PesquisarLancamentos Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página retornada |
| nRegPorPagina | integer | não | Número de registros por página. |
| cOrdenarPor | string(100) | não | Ordem de exibição do dados. Pode ser: CODIGO CODIGO_INTEGRACAO |
| cOrdemDecrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |
| nCodTitulo | integer | não | Código do titulo. (Gerado internamente, não é visualizado na tela) |
| cCodIntTitulo | string(60) | não | Código de integração do título. (Utilizado em títulos criados via API, não é visualizado na tela) |
| cNumTitulo | string(20) | não | Número do título. (Informado pelo usuário / visualizado na tela) |
| dDtEmisDe | string(10) | não | Filtrar os títulos pela data de emissão - a partir de. |
| dDtEmisAte | string(10) | não | Filtrar os títulos pela data de emissão - até. |
| dDtVencDe | string(10) | não | Filtrar os títulos pela data de vencimento - a partir de. |
| dDtVencAte | string(10) | não | Filtrar os títulos pela data de vencimento - até. |
| dDtPagtoDe | string(10) | não | Filtrar os títulos pela data de pagamento - a partir de. |
| dDtPagtoAte | string(10) | não | Filtrar os títulos pela data de pagamento - até. |
| dDtPrevDe | string(10) | não | Data de previsão |
| dDtPrevAte | string(10) | não | Data de previsão |
| dDtRegDe | string(10) | não | Data de registro |
| dDtRegAte | string(10) | não | Data de registro |
| nCodCliente | integer | não | Código de Cliente / Fornecedor. (Gerado internamente, não é visualizado na tela) |
| cCPFCNPJCliente | string(20) | não | Filtrar os títulos por CPF/CNPJ do cliente. |
| nCodCtr | integer | não | Código do contrato associado ao título. (Gerado internamente, não é visualizado na tela) |
| cNumCtr | string(60) | não | Número do contrato associado ao título. (Informado pelo usuário / visualizado na tela) |
| nCodOS | integer | não | Código do Pedido de Venda / Ordem de Serviço. (Gerado internamente, não é visualizado na tela) |
| cNumOS | string(15) | não | Número do pedido de venda / Ordem de Serviço. (visualizado na tela) |
| nCodCC | integer | não | Código da conta corrente. (Gerado internamente, não é visualizado na tela) |
| cStatus | string(100) | não | Status do título. Pode ser: CANCELADO RECEBIDO LIQUIDADO EMABERTO PAGTO_PARCIAL VENCEHOJE AVENCER ATRASADO |
| cNatureza | string(1) | não | Natureza do título. Pode ser: P - Contas a Pagar R - Contas a Receber |
| cTipo | string(5) | não | Tipo de documento. Pode ser: ADI - Adiantamento BOL - Boleto CRT - Cartão CHQ - Cheque CON - Convênios CRE - Crediário DRF - DARF DAS - DAS DEB - Débito em conta DIN - Dinheiro DOC - DOC GUIA - Guia de Recolhimento PROT - Protesto REC - Recibo RPA - RPA TED - TED TRA - Transferência 99999 - Outros |
| cOperacao | string(2) | não | Operação do título. Pode ser: 01 - Venda de Serviço 11 - Venda de Produto 12 - Venda de Produto pelo PDV 13 - Devolução de Venda 14 - Remessa de Produto 16 - Nota Complementar de Saída 21 - Compra de Produto 22 - Compra de Produto (Importação) 23 - Devolução ao Fornecedor 24 - Retorno de Remessa 26 - Nota Complementar de Entrada 28 - Ordem de Produção |
| cNumDocFiscal | string(20) | não | Número do documento fiscal (NF-e, NFC-e, NFS-e, etc) (Informado pelo usuário / visualizado na tela) |
| cCodigoBarras | string(70) | não | Código de Barras do título. |
| nCodProjeto | integer | não | Código do projeto. (Gerado internamente, não é visualizado na tela) |
| nCodVendedor | integer | não | Código do vendedor. (Gerado internamente, não é visualizado na tela) |
| nCodComprador | integer | não | Código do comprador. (Gerado internamente, não é visualizado na tela) |
| cCodCateg | string(20) | não | Código da categoria. |
| dDtIncDe | string(10) | não | Data de inclusão |
| dDtIncAte | string(10) | não | Data de inclusão |
| dDtAltDe | string(10) | não | Data de alteração |
| dDtAltAte | string(10) | não | Data de alteração |
| dDtCancDe | string dDtCancAte string 10 cChaveNFe string 44(10) | não | Chave da NF-e, CT-e, NFC-e de origem. |
| lDadosCad | boolean | não | Exibir dados cadastrais como Data de Inclusão, Alteração do Título. Pode ser: true false Default false. |

### ltPesquisarResponse

PesquisarLancamentos Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página retornada |
| nTotPaginas | integer | não | Número total de páginas |
| nRegistros | integer | não | Número de registros retornados na página. |
| nTotRegistros | integer | não | total de registros encontrados |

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
| cLiquidado | string(1) | não | Indica se o título está liquidado. Pode ser: S - Sim, indicado que o título está quitado. N - Não, indicando que o título ainda está em aberto. |
| nValPago | decimal | não | Valor total pago para o título. |
| nValAberto | decimal | não | Valor total em aberto para o título. |
| nDesconto | decimal | não | Descontos do título |
| nJuros | decimal | não | Juros para o título |
| nMulta | decimal | não | Multa para o título |
| nValLiquido | decimal | não | Valor líquido (nValPago - nDesconto + Juros + nMulta) |

### titulosEncontrados

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cabecTitulo | cabecTitulo | não | Informações sobre o título encontrado |
| lancamentos | lancamentosArray | não | Lançamentos realizados para o título |
| resumo | resumo | não | Resumo dos pagamentos realizados para o título |

### titulosEncontradosArray

Este parâmetro é um array do tipo titulosEncontrados

Lista de titulosEncontrados

### titulosExcluidos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTitulo | integer | não | Código do titulo. (Gerado internamente, não é visualizado na tela) |
| dDataExc | string(10) | não | Data de exclusão. |
| cHoraExc | string(8) | não | Hora de exclusão. |
| cUsuarioExc | string(10) | não | Usuário da exclusão, |
| cAcao | string(3) | não | Tipo de ação executada. Pode ser: E - Conta a pagar/receber excluída. |

### titulosExcluidosArray

Este parâmetro é um array do tipo titulosExcluidos

Lista de titulosExcluidos
