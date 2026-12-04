# Consultar — `CupomFiscalConsultar`

> Fonte: https://app.omie.com.br/api/v1/produtos/cupomfiscalconsultar/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › Cupom Fiscal
- **Descrição:** Consultas de Cupom Fiscal
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/cupomfiscalconsultar/`
- **Versão:** v1
- **Métodos:** `CuponsFiscais`, `CuponsItens`, `CuponsPagamentos`

## Métodos

### CuponsFiscais

Listagem dos cupons fiscais.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cfcListarRequest | [cfcListarRequest](#cfclistarrequest) | CuponsFiscais Request |

**Retorno:** cfcListarResponse — CuponsFiscais Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 50
}
```

### CuponsItens

Listagem dos itens dos cupons fiscais.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cfcItensRequest | [cfcItensRequest](#cfcitensrequest) | CuponsItens Request |

**Retorno:** cfcItensResponse — CuponsItens Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 50
}
```

### CuponsPagamentos

Listagem dos pagamentos dos cupons fiscais.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cfcPagamentosRequest | [cfcPagamentosRequest](#cfcpagamentosrequest) | CuponsPagamentos Request |

**Retorno:** cfcPagamentosResponse — CuponsPagamentos Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 50
}
```

## Tipos

### cabecalhoCupom

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdCupom | integer | não | ID do Cupom Fiscal. |
| cModeloCupom | string(2) | não | Modelo de Cupom Fiscal. Pode ser: 00 - ECF 59 - CFe-SAT 65 - NFC-e. |
| nNumCupom | integer | não | Número do Cupom Fiscal. |
| nSerieCupom | string(4) | não | Série do Cupom Fiscal. |
| seqCaixa | integer | não | Número sequencial do Caixa. |
| cChaveCupom | string(44) | não | Chave do Cupom Fiscal. |
| seqCupom | integer | não | Numero sequencial do cupom. |
| nValorCupom | decimal | não | Valor do Cupom Fiscal. |
| dDtEmissaoCupom | string(10) | não | Data de emissão do Cupom Fiscal. |
| cHrEmisaoCupom | string(10) | não | Hora de emissão de Cupom Fiscal. |
| idCliente | integer | não | Código do cliente. |
| cContingencia | string(1) | não | Indica se o Cupom Fiscal foi Emitido em ambiente de Contingencia. (S/N). |
| nValorTaxa | decimal | não | Valor da Taxa. |
| nValorPIS | decimal | não | Valor do PIS. |
| nValorCOFINS | decimal | não | Valor do COFINS. |
| nValorICMS | decimal | não | Valor do ICMS. |
| idVendedor | integer | não | Código do Vendedor. |
| info | info | não | Informações adicionais do Cupom Fiscal. |

### cfcItensRequest

CuponsItens Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página a ser recuperada. |
| nRegPorPagina | integer | não | Número de registros por página. (máximo 50). |
| dDtEmisDe | string(10) | não | Filtrar os títulos pela data de emissão - a partir de. |
| dDtEmisAte | string(10) | não | Filtrar os títulos pela data de emissão - até. |
| dDtIncDe | string(10) | não | Data de inclusão. |
| dDtIncAte | string(10) | não | Data de inclusão. |
| dDtAltDe | string(10) | não | Data de alteração. |
| dDtAltAte | string(10) | não | Data de alteração. |
| nIdCupom | integer | não | ID do Cupom Fiscal. |

### cfcItensResponse

CuponsItens Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página a ser recuperada. |

### cfcListarRequest

CuponsFiscais Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página a ser recuperada. |
| nRegPorPagina | integer | não | Número de registros por página. (máximo 50). |
| dDtEmissaoDe | string(10) | não | Data de emissão do Cupom Fiscal - De. No formato dd/mm/aaaa. |
| dDtEmissaoAte | string(10) | não | Data de emissão do Cupom Fiscal - Até. No formato dd/mm/aaaa. |
| dDtInclusaoDe | string(10) | não | Data de Inclusão do Cupom Fiscal - De. No formato dd/mm/aaaa. |
| dDtInclusaoAte | string(10) | não | Data de Inclusão do Cupom Fiscal - Até. No formato dd/mm/aaaa. |
| dDtAlteracaoDe | string(10) | não | Data da Alteração do Cupom Fiscal - De. No formato dd/mm/aaaa. |
| dDtAlteracaoAte | string(10) | não | Data da Alteração do Cupom Fiscal - Até. No formato dd/mm/aaaa. |

### cfcListarResponse

CuponsFiscais Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página a ser recuperada. |
| nTotPaginas | integer nRegistros integer nTotRegistros integer cupons cuponsArray | não | Lista de Cupons Fiscais. |

### cfcPagamentosRequest

CuponsPagamentos Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página a ser recuperada. |
| nRegPorPagina | integer | não | Número de registros por página. (máximo 50). |
| dDtEmisDe | string(10) | não | Filtrar os títulos pela data de emissão - a partir de. |
| dDtEmisAte | string(10) | não | Filtrar os títulos pela data de emissão - até. |
| dDtVencDe | string(10) | não | Filtrar os títulos pela data de vencimento - a partir de. |
| dDtVencAte | string(10) | não | Filtrar os títulos pela data de vencimento - até. |
| dDtPagtoDe | string(10) | não | Filtrar os títulos pela data de pagamento - a partir de. |
| dDtPagtoAte | string(10) | não | Filtrar os títulos pela data de pagamento - até. |
| dDtPrevDe | string(10) | não | Data de previsão. |
| dDtPrevAte | string(10) | não | Data de previsão. |
| dDtIncDe | string(10) | não | Data de inclusão. |
| dDtIncAte | string(10) | não | Data de inclusão. |
| dDtAltDe | string(10) | não | Data de alteração. |
| dDtAltAte | string(10) | não | Data de alteração. |

### cfcPagamentosResponse

CuponsPagamentos Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página a ser recuperada. |
| nTotPaginas | integer nRegistros integer nTotRegistros integer empresa empresa | não | Informações do estabelecimento. |

### cupons

Lista de Cupons Fiscais.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cabecalhoCupom | cabecalhoCupom | não | Informações do cabeçalho do Cupom Fiscal. |
| itensCupom | itensCupomArray | não | Informações dos Itens do Cupom Fiscal. |
| pagamentosCupom | pagamentosCupomArray | não | Informações dos Pagamentos do Cupom Fiscal. |

### cuponsArray

Este parâmetro é um array do tipo cupons

Lista de cupons

### empresa

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCNPJ | string(20) | não | CNPJ do estabelecimento. |
| cRazaoSocial | string(60) | não | Razão social do estabelecimento. |
| cNomeFantasia | string(60) | não | Nome Fantasia do estabelecimento. |
| cIE | string(20) | não | Inscrição Estadual do estabelecimento. |

### info

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dDtInclusao | string(10) | não | Data de Inclusão do Documento. |
| cHrInclusao | string(10) | não | Hora da Inclusão do Cupom Fiscal. No formato hh:mm:ss. |
| uInc | string(10) | não | Usuário da Inclusão do Cupom Fiscal. |
| dDtAlteracao | string(10) | não | Data de Alteração do Documento. |
| cHrAlteracao | string(10) | não | Hora da Alteração do Cupom Fiscal. No formato hh:mm:ss. |
| uAlt | string(10) | não | Usuário da Alteração do Cupom Fiscal. |
| cCupomCancelado | string(1) | não | Cupom Fiscal Cancelado (S/N)? |
| cCupomDevolvido | string(1) | não | Cupom Fiscal Devolvido (S/N)? |

### itens

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdCupom | integer | não | ID do Cupom Fiscal. |
| cModeloCupom | string(2) | não | Modelo de Cupom Fiscal. Pode ser: 00 - ECF 59 - CFe-SAT 65 - NFC-e. |
| seqCaixa | integer | não | Número sequencial do Caixa. |
| seqCupom | integer | não | Numero sequencial do cupom. |
| nNumCupom | integer | não | Número do Cupom Fiscal. |
| nValorCupom | decimal | não | Valor do Cupom Fiscal. |
| dDtEmissaoCupom | string(10) | não | Data de emissão do Cupom Fiscal. |
| cHrEmisaoCupom | string(10) | não | Hora de emissão de Cupom Fiscal. |
| cChaveCupom | string(44) | não | Chave do Cupom Fiscal. |
| nSerieCupom | string(4) | não | Série do Cupom Fiscal. |
| cCupomCancelado | string(1) | não | Cupom Fiscal Cancelado (S/N)? |
| cCupomDevolvido | string(1) | não | Cupom Fiscal Devolvido (S/N)? |
| seqItem | integer | não | Sequência do item do cupom fiscal. |
| dDtInclusao | string(10) | não | Data de Inclusão do Documento. |
| dDtAlteracao | string(10) | não | Data de Alteração do Documento. |
| idCliente | integer | não | Código do cliente. |
| cCpfCnpjCliente | string(20) | não | CPF/CNPJ do Cliente. |
| cRazaoSocialCliente | string(60) | não | Razão Social do Cliente. |
| cItemCancelado | string(1) | não | Item do Cupom Fiscal Cancelado (S/N)? |
| cItemDevolvido | string(1) | não | Item do Cupom Fiscal Devolvido (S/N)? |
| idItem | integer | não | ID do item do cupom fiscal. |
| idProduto | integer | não | ID do produto do item do cupom fiscal. |
| idMovEstoque | integer | não | Id da movimentação de estoque do item do cupom. |
| idAjusteEstoque | integer | não | Id da movimentação de ajuste do estoque do item do cupom fiscal. |
| idLocalEstoque | integer | não | Id do local de estoque do item do cupom fiscal. |
| idAjusteCanc | integer | não | Id da movimentação de cancelamento de ajuste do estoque do item do cupom fiscal. |
| idMovCanc | integer | não | ID do Movimento de Estoque do cancelamento do item do cupom fiscal. |
| cNaoMovEstoque | string(1) | não | Indica se o item do cupom fiscal não movimenta estoque. |
| nQuant | decimal | não | Quantidade do item do cupom fiscal. |
| vUnit | decimal | não | Valor unitário do item do cupom fiscal. |
| vDesc | decimal | não | Valor desconto do item do cupom fiscal. |
| vAcresc | decimal | não | Valor acréscimo do item do cupom fiscal. |
| vItem | decimal | não | Valor líquido do item do cupom fiscal. |
| nQuantDev | decimal | não | Quantidade devolvida do item do cupom fiscal. |
| emiProduto | string(20) | não | Código do PDV do item do cupom fiscal. |
| xProd | string(120) | não | Descrição do item do cupom fiscal. |
| cUn | string(6) | não | Unidade do item do cupom fiscal. |

### itensArray

Este parâmetro é um array do tipo itens

Lista de itens

### itensCupom

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idItem | integer | não | ID do item do cupom fiscal. |
| idProduto | integer | não | ID do produto do item do cupom fiscal. |
| nQuant | decimal | não | Quantidade do item do cupom fiscal. |
| vUnit | decimal | não | Valor unitário do item do cupom fiscal. |
| vDesc | decimal | não | Valor desconto do item do cupom fiscal. |
| vAcresc | decimal | não | Valor acréscimo do item do cupom fiscal. |
| vItem | decimal | não | Valor líquido do item do cupom fiscal. |
| nAliqPIS | decimal | não | Alíquota do PIS. |
| nValorPIS | decimal | não | Valor do PIS. |
| nAliqCOFINS | decimal | não | Alíquota do COFINS. |
| nValorCOFINS | decimal | não | Valor do COFINS. |
| nAliqICMS | decimal | não | Alíquota do ICMS. |
| nValorICMS | decimal | não | Valor do ICMS. |
| cCFOP | string(10) | não | CFOP do Item. |
| cNCM | string(13) | não | NCM do Item. |
| xProd | string(120) | não | Descrição do item do cupom fiscal. |
| cUn | string(6) | não | Unidade do item do cupom fiscal. |
| cCodigo | string(60) | não | Código do Produto no Cupom Fiscal. |
| emiProduto | string(20) | não | Código do PDV do item do cupom fiscal. |
| nValorOutros | decimal | não | Outros valores. |
| cItemCancelado | string(1) | não | Item do Cupom Fiscal Cancelado (S/N)? |
| cItemDevolvido | string(1) | não | Item do Cupom Fiscal Devolvido (S/N)? |
| nSequencia | integer | não | Sequência do item no Cupom Fiscal. |

### itensCupomArray

Este parâmetro é um array do tipo itensCupom

Lista de itensCupom

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### pagamentos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdCupom | integer | não | ID do Cupom Fiscal. |
| cModeloCupom | string(2) | não | Modelo de Cupom Fiscal. Pode ser: 00 - ECF 59 - CFe-SAT 65 - NFC-e. |
| seqCaixa | integer | não | Número sequencial do Caixa. |
| seqCupom | integer | não | Numero sequencial do cupom. |
| nNumCupom | integer | não | Número do Cupom Fiscal. |
| nValorCupom | decimal | não | Valor do Cupom Fiscal. |
| dDtEmissaoCupom | string(10) | não | Data de emissão do Cupom Fiscal. |
| cHrEmisaoCupom | string(10) | não | Hora de emissão de Cupom Fiscal. |
| cChaveCupom | string(44) | não | Chave do Cupom Fiscal. |
| nSerieCupom | string(4) | não | Série do Cupom Fiscal. |
| cCupomCancelado | string(1) | não | Cupom Fiscal Cancelado (S/N)? |
| cCupomDevolvido | string(1) | não | Cupom Fiscal Devolvido (S/N)? |
| seqItem | integer | não | Sequência do item do cupom fiscal. |
| cItemAgrupado | string(1) | não | Indica se o título foi gerado de forma agrupada ou individual. |
| nValorItem | decimal | não | Valor do Pagamento no item. |
| dTransacao | string(10) | não | Data da transação da operação do cartão. |
| hTransacao | string(10) | não | Hora da transação da operação do cartão. |
| cTpIntegra | string(1) | não | Tipo de Integração do processo de pagamento. Pode ser: 1 = Pagamento integrado com o sistema de automação (TEF). 2= Pagamento não integrado com o sistema de automação (POS). |
| cIndPag | string(1) | não | Código da Forma de Pagamento. Pode ser: 0 = Pagamento à Vista 1 = Pagamento à Prazo. |
| cMeioPag | string(2) | não | Código do Meio de pagamento utilizado. Pode ser: 01=Dinheiro 02=Cheque 03=Cartão de Crédito 04=Cartão de Débito 05=Crédito Loja 10=Vale Alimentação 11=Vale Refeição 12=Vale Presente 13=Vale Combustível 15=Boleto Bancário 16=Depósito Bancário 17=Pagamento Instantâneo (PIX) 18=Transferência bancária, Carteira Digital 19=Programa de fidelidade, Cashback, Crédito Virtual 90= Sem pagamento 99=Outros. |
| cTpBandeira | string(2) | não | Código da Bandeira da operadora de cartão de crédito/débito. Pode ser: 01=Visa 02=Mastercard 03=American Express 04=Sorocred 05=Diners Club 06=Elo 07=Hipercard 08=Aura 09=Cabal 99=Outros. |
| NSU | string(100) | não | Número do NSU (TEF/POS). |
| NSUHost | string(200) | não | NSU (Número Sequencial Único) Identifica uma operação de venda no host. |
| TID | string(200) | não | TID (Transaction ID) identifica uma transação realizada via e-commerce pelo adquirente / subadquirente. |
| nNumAutorizacaoTEF | string(40) | não | Número de autorização do TEF. |
| nParcelaTEF | integer | não | Número de parcelas. |
| cRedeTEF | string(30) | não | Nome da rede. |
| nValorTEF | decimal | não | Valor autorizado. |
| cTipoCartaoTEF | string(30) | não | Tipo de Cartão utilizado (TEF). |
| nParcelaPOS | integer | não | Número de parcelas. |
| cRedePOS | string(30) | não | Nome da rede. |
| nValorPOS | decimal | não | Valor autorizado. |
| cCnpjAdquirente | string(20) | não | CNPJ da instituição de pagamente ou adquirente. |
| cEstabelecimento | string(70) | não | Código do estabelecimento. |
| nCodTitulo | integer | não | Código do título. |
| cBandeira | string(70) | não | Código da Bandeira. |
| cCategoria | string(20) | não | Código da Categoria. |
| xCategoria | string(70) | não | Descrição da Categoria. |
| idContaCorrente | integer | não | Código da Conta Corrente. |
| xContaCorrente | string(40) | não | Descrição da Conta Corrente. |
| cTipoDoc | string(5) | não | Tipo de Documento. Pode ser: 99999 - Outros BOL - Boleto CHQ - Cheque CHT - Cheque de Terceiros CRC - Cartão de Crédito CRD - Cartão de Débito CRE - Creadiário CRT - Cartão DIN - Dinheiro PIX - Pix. |
| cNumParcela | string(7) | não | Número da parcela. |
| nValorDocumento | decimal | não | Valor do Documento. |
| cNumeroDocumento | string(20) | não | Número do documento. |
| cNumeroDocFiscal | string(20) | não | Número do Documento Fiscal. |
| dDtEmissao | string(10) | não | Data de Emissão do Documento. |
| dDtRegistro | string(10) | não | Data de Registro do Documento. |
| dDtVencimento | string(10) | não | Data de Vencimento do Documento. |
| dDtPrevisao | string(10) | não | Data de Previsão do Documento. |
| dDtPagamento | string(10) | não | Data de Pagamento do Documento. |
| dDtInclusao | string(10) | não | Data de Inclusão do Documento. |
| dDtAlteracao | string(10) | não | Data de Alteração do Documento. |
| cDRE | string(10) | não | Código no DRE. |
| cBanco | string(3) | não | Código do Banco. |
| idCliente | integer | não | Código do cliente. |
| cCpfCnpjCliente | string(20) | não | CPF/CNPJ do Cliente. |
| cRazaoSocialCliente | string(60) | não | Razão Social do Cliente. |
| cLiquidado | string(1) | não | Indica se o Título está Liquidado (S/N)? |
| nValPago | decimal | não | Valor pago do Título. |
| nValAberto | decimal | não | Valor em aberto do Título. |
| cNossoNumero | string(30) | não | Identificação do pagamento no Cupom Fiscal. |

### pagamentosArray

Este parâmetro é um array do tipo pagamentos

Lista de pagamentos

### pagamentosCupom

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTitulo | integer | não | Código do título. |
| nValorDocumento | decimal | não | Valor do Documento. |
| idContaCorrente | integer | não | Código da Conta Corrente. |
| cTipoDoc | string(5) | não | Tipo de Documento. Pode ser: 99999 - Outros BOL - Boleto CHQ - Cheque CHT - Cheque de Terceiros CRC - Cartão de Crédito CRD - Cartão de Débito CRE - Creadiário CRT - Cartão DIN - Dinheiro PIX - Pix. |
| dDtVencimento | string(10) | não | Data de Vencimento do Documento. |
| cNumParcela | string(7) | não | Número da parcela. |
| nValorTaxa | decimal | não | Valor da Taxa. |
| cCategoria | string(20) | não | Código da Categoria. |
| nSequencia | integer | não | Sequência do item no Cupom Fiscal. |

### pagamentosCupomArray

Este parâmetro é um array do tipo pagamentosCupom

Lista de pagamentosCupom
