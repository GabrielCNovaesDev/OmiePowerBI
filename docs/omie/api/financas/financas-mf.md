# Movimentos Financeiros — `MovimentosFinanceiros`

> Fonte: https://app.omie.com.br/api/v1/financas/mf/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Finanças
- **Descrição:** Consulta de pagamentos, baixas, lançamentos no Conta Corrente.
- **Endpoint:** `POST https://app.omie.com.br/api/v1/financas/mf/`
- **Versão:** v1
- **Métodos:** `ListarMovimentos`

## Métodos

### ListarMovimentos

| Parâmetro | Tipo | Descrição |
|---|---|---|
| mfListarRequest | [mfListarRequest](#mflistarrequest) | ListarMovimentos Request |

**Retorno:** mfListarResponse — ListarMovimentos Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 500
}
```

## Tipos

### categorias

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodCateg | string(20) | não | Código da categoria. |
| nDistrPercentual | decimal | não | Percentual da distribuição. |
| nDistrValor | decimal | não | Valor da distribuição. |
| nValorFixo | string(1) | não | Indica que o valor foi fixado na distribuição (S/N). |

### categoriasArray

Este parâmetro é um array do tipo categorias

Lista de categorias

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

### detalhes

Detalhes do movimento financeiro.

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
| cTipo | string(5) | não | Tipo de documento. Pode ser: ADI - Adiantamento BOL - Boleto CRT - Cartão CHQ - Cheque CON - Convênios CRE - Crediário DRF - DARF DAS - DAS DEB - Débito em conta DIN - Dinheiro DOC - DOC GUIA - Guia de Recolhimento PROT - Protesto REC - Recibo RPA - RPA TED - TED TRA - Transferência 99999 - Outros Utilize a tag "codigo" do método "PesquisarTipoDocumento" da API: https://app.omie.com.br/api/v1/geral/tiposdoc/ para obter essa informação. |
| cOperacao | string(2) | não | Operação do título. Pode ser: 01 - Venda de Serviço 11 - Venda de Produto 12 - Venda de Produto pelo PDV 13 - Devolução de Venda 14 - Remessa de Produto 16 - Transferência 21 - Compra de Produto 23 - Devolução ao Fornecedor 24 - Retorno de Remessa 26 - Nota Complementar de Entrada 22 - Compra de Produto (Importação) 28 - Ordem de Produção |
| cNumDocFiscal | string(20) | não | Número do documento fiscal (NF-e, NFC-e, NFS-e, etc) (Informado pelo usuário / visualizado na tela) |
| cCodCateg | string(20) | não | Código da categoria. |
| cNumParcela | string(7) | não | Número da parcela "Formatada" como 999/999 |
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
| cCodProjeto | integer | não | Código do projeto. (Gerado internamente, não é visualizado na tela) |
| observacao | text | não | Observações do título. |
| cCodVendedor | integer | não | Código do vendedor. (Gerado internamente, não é visualizado na tela) |
| nCodComprador | integer | não | Código do comprador. (Gerado internamente, não é visualizado na tela) |
| cCodigoBarras | string(70) | não | Código de Barras do título. |
| cNSU | string(100) | não | Número Sequencial Único - Comprovante de pagamento. |
| nCodNF | integer | não | Código da Nota Fiscal. |
| dDtRegistro | string(10) | não | Data de registro da NF. |
| cNumBoleto | string(30) | não | Número do Boleto. |
| cChaveNFe | string(44) | não | Chave da NF-e de origem. |
| cOrigem | string(4) | não | Origem do lançamento. Pode ser: APBP Integração de Pagamento de Conta APBR Integração de Recebimento de Conta APEP Integração de Lançamento de Despesa APER Integração de Lançamento de Receita APIP Integração de Conta a Pagar APIR Integração de Conta a Receber BARP Conta a Pagar Importada por Código de Barras BARR Conta a Receber Importada por Código de Barras BAXP Pagamento de Conta a Pagar BAXR Recebimento de Conta a Receber COMP Parcela a Pagar de Compras DEVP Conta a Pagar da Devolução de Venda DEVR Conta a Receber da Devolução ao Fornecedor EXTP Lançamento Manual de Despesa EXTR Lançamento Manual de Receita IMPP Parcela a Pagar de uma Nota de Importação MANP Lançamento Manual de Conta a Pagar MANR Lançamento Manual de Conta a Receber NFEP Conta a Pagar Importada de uma NF-e NFER Conta a Receber Importada de uma NF-e OFXP Pagamento Importado de um arquivo OFX OFXR Recebimento Importado de um arquivo OFX RPTP Repetição de Contas a Pagar RPTR Repetição de Contas a Receber TRAP Débito de Transf. entre Contas Correntes TRAR Crédito de Transf. entre Contas Correntes VENR Parcela a Receber de Vendas XMLP Conta a Pagar Importada de um arquivo XML XMLR Conta a Receber Importada de um arquivo XML |
| nCodTitRepet | integer | não | Código do título original que gerou a repetição dos lançamentos. |
| cGrupo | string(20) | não | Grupo do lançamento. |
| nCodMovCC | integer | não | Código do movimento de Conta Corrente. |
| nValorMovCC | decimal | não | Valor do movimento de Conta Corrente. |
| nCodMovCCRepet | integer | não | Código do movimento de repetição, |
| nDesconto | decimal | não | Valor do Desconto. |
| nJuros | decimal | não | Valor do Juros. |
| nMulta | decimal | não | Valor da Multa. |
| nCodBaixa | integer | não | Código da baixa. |
| dDtCredito | string(10) | não | Data de credito. |
| dDtConcilia | string(10) | não | Data da conciliação. |
| cHrConcilia | string(8) | não | Hora de conciliação. |
| cUsConcilia | string dDtInc string 10(10) | não | Data de Inclusão. |
| cHrInc | string(8) | não | Hora de Inclusão. |
| cUsInc | string(10) | não | Usuário da Inclusão. |
| dDtAlt | string(10) | não | Data de Alteração. |
| cHrAlt | string(8) | não | Hora de Alteração. |
| cUsAlt | string(10) | não | Usuário de alteração. |

### mfListarRequest

ListarMovimentos Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer nRegPorPagina integer | não | Número de registros por página. (máximo 50). |
| cOrdenarPor | string(100) | não | Ordem de exibição do dados. Pode ser: CODIGO CODIGO_INTEGRACAO |
| cOrdemDecrescente | string(1) | não | DEPRECATED |
| lDadosCad | boolean | não | Exibir dados cadastrais como Data de Inclusão, Alteração do Título e Observações (S/N)? |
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
| cTipo | string(5) | não | Tipo de documento. Pode ser: ADI - Adiantamento BOL - Boleto CRT - Cartão CHQ - Cheque CON - Convênios CRE - Crediário DRF - DARF DAS - DAS DEB - Débito em conta DIN - Dinheiro DOC - DOC GUIA - Guia de Recolhimento PROT - Protesto REC - Recibo RPA - RPA TED - TED TRA - Transferência 99999 - Outros Utilize a tag "codigo" do método "PesquisarTipoDocumento" da API: https://app.omie.com.br/api/v1/geral/tiposdoc/ para obter essa informação. |
| cOperacao | string(2) | não | Operação do título. Pode ser: 01 - Venda de Serviço 11 - Venda de Produto 12 - Venda de Produto pelo PDV 13 - Devolução de Venda 14 - Remessa de Produto 16 - Transferência 21 - Compra de Produto 23 - Devolução ao Fornecedor 24 - Retorno de Remessa 26 - Nota Complementar de Entrada 22 - Compra de Produto (Importação) 28 - Ordem de Produção |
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
| cTpLancamento | string(10) | não | Tipo de registro que será exibido. Pode ser: CP - Lançamentos de Contas a Pagar. CR - Lançamentos de Contas a Receber. CPCR - Lançamentos de Contas a Pagar e Receber. BX - Baixas de lançamentos de Contas a Pagar e Receber. BXCP - Baixas de lançamentos de Contas a Pagar. BXCR - Baixas de lançamentos de Contas a Receber. CC - Lançamentos (todos) no Conta Corrente. CCE - Lançamentos de entrada no Conta Corrente. CCS - Lançamentos de saída no Conta Corrente. CCT - Lançamentos de transferência no Conta Corrente. PV - Previsão de Contratos de Serviço. POS - Previsão de Ordens de Serviço. PPV - Previsão de Pedidos de Venda. |
| cExibirDepartamentos | string(1) | não | Exibir distribuição por departamentos (S/N). |
| nCodMovCC | integer | não | Código do movimento de Conta Corrente. |

### mfListarResponse

ListarMovimentos Response

### movimentos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| detalhes | detalhes | não | Detalhes do movimento financeiro. |
| resumo | resumo | não | Situação do movimento financeiro. |
| departamentos | departamentosArray | não | Distribuição por departamentos. |
| categorias | categoriasArray | não | Distribuição por Categorias. |

### movimentosArray

Este parâmetro é um array do tipo movimentos

Lista de movimentos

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
| nDesconto | decimal | não | Valor do Desconto. |
| nJuros | decimal | não | Valor do Juros. |
| nMulta | decimal | não | Valor da Multa. |
| nValLiquido | decimal | não | Valor líquido (nValPago - nDesconto + Juros + nMulta) |
