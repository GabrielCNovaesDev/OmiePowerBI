# Adicionar — `CupomFiscalIncluir`

> Fonte: https://app.omie.com.br/api/v1/produtos/cupomfiscalincluir/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › Cupom Fiscal
- **Descrição:** Adicionar cupom fiscal/NFC-e/CF-e SAT
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/cupomfiscalincluir/`
- **Versão:** v1
- **Métodos:** `FecharCaixa`, `IncluirCfeSat`, `IncluirCupom`, `IncluirNfce`, `IncluirRps`, `InutilizarNfce`

## Métodos

### FecharCaixa

Efetua o fechamento de um determinado caixa.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cfFecharCaixaRequest | [cfFecharCaixaRequest](#cffecharcaixarequest) | FecharCaixa Request |

**Retorno:** cfFecharCaixaResponse — FecharCaixa Response

Exemplo de `param`:

```json
{
"emissor":{
"emiNome":"OmiePDV",
"emiVersao":"1.0",
"emiSerial":"ASDadsADSasdADS",
"emiId":"01"
},
"seqCaixa":0
}
```

### IncluirCfeSat

Incluir Cupom Fiscal para SAT.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cfIncluirSatRequest | [cfIncluirSatRequest](#cfincluirsatrequest) | IncluirCfeSat Request |

**Retorno:** cfIncluirSatResponse — IncluirCfeSat Response

Exemplo de `param`:

```json
{
"caixa": {
"lCxAberto": true,
"seqCaixa": 3428,
"seqCupom": 384559
},
"cfeSat": {
"chCFe": "99999999999999999999999999999999999999999999",
"dEmi": "07/02/2022",
"det": [
{
"imposto": {
"ICMS": {
"CST": "60"
},
"vTotTrib": 5.98
},
"lCanc": false,
"prod": {
"cUn": "UN",
"vAcresc": 0,
"vDesc": 0,
"vItem": 21.47,
"vProd": 19.0,
"vUnit": 19.0
},
"prodIdent": {
"emiProduto": "30218001",
"idLocalEstoque": 393938380,
"idProduto": 453975843
},
"seqItem": 1
}
],
"hEmi": "16:53:23",
"lCanc": false,
"nCFe": "034799",
"total": {
"vAcresc": 0,
"vCF": 28.82,
"vDesc": 0,
"vItem": 25.5,
"vTotTrib": 8.33
},
"tpAmb": "P"
},
"cupomIdent": {
"idCliente": 423856753
},
"emissor": {
"emiId": "001",
"emiNome": "SeuPDV",
"emiSerial": "X128992",
"emiVersao": "04.08"
},
"formasPag": [
{
"lCanc": false,
"pag": {
"pTaxa": 2.65,
"vLiq": 28.82,
"vPag": 28.82,
"vTaxa": 0.76,
"vTroco": 0
},
"pagIdent": {
"cCategoria": "1.01.95",
"cTipoPag": "CRC",
"idConta": 372946272
},
"parcelas": [
{
"dVenc": "10/02/2022",
"nParc": 1,
"vParc": 28.82
}
],
"seqPag": 1
}
],
"sat": {
"satMd5": "f13df5c85a499d7cekei3f7dacd31c6b5",
"satModelo": "DIMEP",
"satProt": "12345678",
"satSerie": "000756735",
"satSessao": "68670",
"satXml": "SEU_XML"
}
}
```

### IncluirCupom

Incluir Cupom Fiscal (ECF).

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cfIncluirEcfRequest | [cfIncluirEcfRequest](#cfincluirecfrequest) | IncluirCupom Request |

**Retorno:** cfIncluirEcfResponse — IncluirCupom Response

Exemplo de `param`:

```json
{
"emissor": {
"emiNome": "EmissorPDV",
"emiVersao": "1.0",
"emiSerial": "781818814968638",
"emiId": "001"
},
"ecf": {
"ecfSerie": "BE051475610000201537",
"ecfModelo": "MP-2100 TH FI"
},
"caixa": {
"seqCaixa": "75716",
"seqCupom": "1790776571"
},
"cupom": {
"nCOO" : "1790776571",
"nCCF" : "1790776571",
"dEmi" : "30/09/2026",
"hEmi" : "13:14:30",
"lCanc" : false,
"det": [
{
"seqItem": 1,
"lCanc": false,
"prod":{
"cProd": "700309",
"xProd": "Misiones de Rengo Carmenere 2016",
"CFOP": "5.101",
"NCM": "2204.21.00",
"cEAN": "",
"cUn": "GF",
"nQuant": 10,
"vUnit": 5.5,
"vProd": 55,
"vDesc": 0,
"vAcresc": 0,
"vItem": 55
},
"prodIdent":{
"idProduto": 369356862,
"emiProduto": "3229"
},
"imposto":{
"vTotTrib": 5,
"ICMS":{
"CST": "00",
"vBC": 55,
"pICMS": 18,
"vICMS": 9.9
}
}
},
{
"seqItem": 2,
"lCanc": false,
"prod":{
"cProd": "700307",
"xProd": "Periquita Reserva 2014",
"CFOP": "5.101",
"NCM": "2204.21.00",
"cEAN": "",
"cUn": "GF",
"nQuant": 10,
"vUnit": 4,
"vProd": 40,
"vDesc": 0,
"vAcresc": 0,
"vItem": 40
},
"prodIdent":{
"idProduto": 369356851,
"emiProduto": "3224"
},
"imposto":{
"vTotTrib": 5,
"ICMS":{
"CST": "00",
"vBC": 40,
"pICMS": 18,
"vICMS": 7.2
}
}
}
],
"outrasInf": {
"nMesa": 0,
"nPessoas": 0
},
"total": {
"vItem": 95,
"vICMS": 17.1,
"vDesc": 0,
"vAcresc": 0,
"vTaxa": 3,
"vCF": 95,
"vTotTrib": 10
}
},
"cupomIdent": {
"idCliente": 0,
"idVendedor": 0,
"idProjeto": 0,
"cUsuario": ""
},
"formasPag": [
{
"seqPag": 1,
"lCanc": false,
"pag": {
"vPag": 40,
"vTroco": 0,
"vTaxa": 0,
"pTaxa": 0,
"vLiq": 40
},
"pagIdent": {
"cCategoria": "1.01.03",
"cTipoPag": "CRT",
"idConta": 1610386
},
"TEF": {
"NSU": "1029333",
"nNumeroAut": "2222",
"nValorAut": 100,
"cTipoCartao": "D",
"cRedeTef": "VISANET",
"cBandeiraTef": "VISA",
"nParcTef": 2
},
"parcelas": [
{
"nParc": 1,
"dVenc": "01/10/2026",
"vParc": 25
},
{
"nParc": 2,
"dVenc": "27/12/2026",
"vParc": 15
}
]
},
{
"seqPag": 2,
"lCanc": false,
"pag": {
"vPag": 55,
"vTroco": 0,
"vTaxa": 0,
"pTaxa": 0,
"vLiq": 55
},
"pagIdent": {
"cCategoria": "1.01.03",
"cTipoPag": "CHQ",
"idConta": 1208238
},
"Cheque":{
"chBanco": "001",
"chAgencia": "4321",
"chConta": "003004",
"chSerie": "01",
"chNumero": "01234"
}
}
]
}
```

### IncluirNfce

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cfIncluirNfceRequest | [cfIncluirNfceRequest](#cfincluirnfcerequest) | IncluirNfce Request |

**Retorno:** cfIncluirNfceResponse — IncluirNfce Response

Exemplo de `param`:

```json
{
"NFe": {
"chNFe": "99999999999999999999999999999999999999999999",
"dEmi": "dd/mm/aaaa",
"det": [
{
"lCanc": false,
"lNaoMovEstoque": false,
"prod": {
"CFOP": "5405",
"NCM": "04061090",
"cEAN": "SEM GTIN",
"cProd": "325",
"cUn": "UN",
"nQuant": 1,
"vAcresc": 0,
"vDesc": 0,
"vItem": 15,
"vProd": 15,
"vUnit": 15,
"xProd": "REQUEIJAO CREMOSO 400GR MINAS MILK"
},
"prodIdent": {
"emiProduto": "325",
"idLocalEstoque": "1205784081",
"idProduto": 1208514897
},
"seqItem": 1
}
],
"hEmi": "08:24:01",
"lCanc": false,
"nNF": "000016064",
"serie": "002",
"total": {
"vAcresc": "0.00",
"vCF": "25.00",
"vDesc": "0.00",
"vICMS": "0.00",
"vItem": "25.00",
"vTaxa": 0,
"vTotTrib": 0
},
"tpAmb": "P",
"tpEmis": "1"
},
"caixa": {
"lCxAberto": false,
"seqCaixa": 710,
"seqCupom": 1012303
},
"cupomIdent": {
"idCliente": 120834285,
"idProjeto": 0,
"idVendedor": 0
},
"emissor": {
"emiId": "0001",
"emiNome": "SEU_PDV",
"emiSerial": "WD-WXS1A499REDFTB58F00D65",
"emiVersao": "1.9.00"
},
"formasPag": [
{
"Parcelas": [
{
"dVenc": "dd/mm/aaaa",
"nParc": "001/001",
"vParc": 25
}
],
"TEF": {
"NSU": "",
"cBandeiraTef": "",
"cRedeTef": "Outros",
"cTipoCartao": "",
"nNumeroAut": "",
"nParcTef": 0,
"nValorAut": 25
},
"lCanc": false,
"lNaoGerarTitulo": false,
"pag": {
"pTaxa": 0,
"vLiq": 25,
"vPag": 25,
"vTaxa": 0,
"vTroco": 0
},
"pagIdent": {
"cCategoria": "1.01.03",
"cTipoPag": "CRT",
"idConta": 1298842804
},
"seqPag": 1
}
],
"nfce": {
"nfceMd5": "754d4c0594e4ebcbcf7fdd75547f9d7d",
"nfceProt": "999999999999999",
"nfceXml": "SEU_XML"
}
}
```

### IncluirRps

Incluir Cupom RPS.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cfIncluirRpsRequest | [cfIncluirRpsRequest](#cfincluirrpsrequest) | IncluirRps Request |

**Retorno:** cfIncluirRpsResponse — IncluirRps Response

Exemplo de `param`:

```json
{
"emissor": {
"emiNome": "SEU_PDV",
"emiVersao": "1.3.0",
"emiSerial": "1.0",
"emiId": "02"
},
"caixa": {
"seqCaixa": 1206,
"seqCupom": 2508
},
"cupomIdent": {
"idCliente": "",
"idVendedor": 0,
"idProjeto": 0,
"cUsuario": ""
},
"servicos": [
{
"nCodServ": 200000027377888,
"nItem": 1,
"nQtde": 3,
"nValorUni": 2,
"nValorTot": 6,
"cMunFG": "3550308",
"vDesc": 0
},
{
"nCodServ": 200000027377888,
"nItem": 2,
"nQtde": 1,
"nValorUni": 2,
"nValorTot": 2,
"cMunFG": "3550308",
"vDesc": 0
},
{
"nCodServ": 200000027377888,
"nItem": 3,
"nQtde": 1,
"nValorUni": 2,
"nValorTot": 2,
"cMunFG": "3550308",
"vDesc": 0
}
],
"rps": {
"numero": 2508,
"serie": "4",
"dEmi": "27/03/2025",
"hEmi": "16:52:56",
"totalRps": {
"vItem": 10.0,
"vDesc": 0,
"vRPS": 10.0
}
},
"formasPag": [
{
"seqPag": 1,
"lCanc": false,
"pag": {
"vPag": 10.0,
"vLiq": 10.0
},
"pagIdent": {
"cCategoria": "1.01.03",
"idConta": 200000005530780,
"cTipoPag": "CRT"
},
"parcelas": [
{
"nParc": "001/001",
"dVenc": "08/05/2025",
"vParc": 10.0
}
]
}
]
}
```

### InutilizarNfce

Inutiliza um lote de NFC-e.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cfInutilizarNfceRequest | [cfInutilizarNfceRequest](#cfinutilizarnfcerequest) | InutilizarNfce Request |

**Retorno:** cfInutilizarNfceResponse — InutilizarNfce Response

Exemplo de `param`:

```json
{
"emissor":{
"emiNome":"OmiePDV",
"emiVersao":"1.0",
"emiSerial":"ASDadsADSasdADS",
"emiId":"01"
},
"nfceInut":{
"nfceProtInut": 0,
"nfceXmlInut": "",
"nfceMd5Inut": ""
}
}
```

## Tipos

### Cheque

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| chBanco | string(5) | não | Número do Banco. |
| chAgencia | string(4) | não | Número da Agência. |
| chConta | string(15) | não | Número da Conta. |
| chSerie | string(10) | não | Série do Cheque. |
| chNumero | string(15) | não | Número do Cheque. |
| chVencimento | string(10) | não | Data de vencimento do cheque. |

### ICMS

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| CST | string(2) | não | Código da Situação Tributária. |
| vBC | decimal | não | Valor da Base de Cálculo. |
| pICMS | decimal | não | Alíquota do ICMS. |
| vICMS | decimal | não | Valor do ICMS. |

### NFe

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nNF | string(20) | sim | Número da Nota Fiscal Consumidor Eletrônico. |
| serie | string(4) | não | Série da Nota Fiscal Consumidor Eletrônico. |
| chNFe | string(44) | sim | Chave de Acesso da Nota Fiscal Consumidor Eletrônico. |
| tpAmb | string(1) | sim | Ambiente. Pode ser: H-Homologação. P-Produção. |
| tpEmis | string(1) | sim | Tipo de emissão da Nota Fiscal Consumidor Eletrônico. Pode ser: 1 - Emissão normal. 9 - Emissão em contingência. |
| cTipoAcao | string(100) | não | Ação para o faturamento de serviços. Essa tag é deve ser apenas na inclusão de cupons fiscais com itens de serviço quando a tag 'servicos' estiver preenchida. Indica se as ordens de serviço faturadas para o cupom ou rps serão geradas de forma agrupada ou individual. 'AGRUPADO' (Default). 'AGRUPADO-SALAO-PARCEIRO' 'INDIVIDUAL' |
| dEmi | string(10) | sim | Data da emissão do cupom fiscal. |
| hEmi | string(10) | sim | Hora da emissão do cupom fiscal. |
| lCanc | boolean | não | Status de cancelamento. true - Cancelado. false - Ativo. |
| det | detArray | não | Itens do cupom fiscal. |
| outrasInf | outrasInf | não | Outras informações do cupom fiscal. |
| total | total | não | Totais do cupom fiscal. |

### PIX

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdPix | integer | não | ID do lançamento PIX. O conteúdo desse campo é o código interno gerado pelo Omie ao gerar o PIX. É obrigatório o preenchimento das tags "nIdPix" ou "cCodInt". Utilize a tag "nIdPix" do método "ListarPix" da API /api/v1/financas/pix/ para obter essa informação. |
| cCodIntPix | string(60) | não | Código do lançamento gerado pelo integrador. É obrigatório o preenchimento das tags "nIdPix" ou "cCodInt". Utilize a tag "cCodInt" do método "ListarPix" da API /api/v1/financas/pix/ para obter essa informação. |

### POS

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dTransacao | string(10) | não | Data da transação. |
| hTransacao | string(10) | não | Hora da transação. |
| NSU | string(100) | não | NSU (Número Sequencial Único) identifica uma operação de venda. Permite que o processo de conciliação de cartões seja realizado de forma mais assertiva, pois identifica os movimentos registrados pelos adquirentes / subadquirentes possibilitando o cruzamento dos dados com os cupons fiscais. Para vendas realizadas pelo sistema TEF, o NSU é armazenado automaticamente pelo seu PDV. Para vendas realizadas pelo sistema POS, o NSU pode ser informado manualmente. Verifique com o seu PDV se esse recurso está disponível. |
| nParcPos | integer | não | Número de parcelas. |
| cRedePos | string(30) | não | Descrição da rede de pagamento ou adquirente. Exemplos: REDECARD STONE VISANET BCARD CIELO |
| nValorAut | decimal | não | Valor autorizado. |

### TEF

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dTransacao | string(10) | não | Data da transação. |
| hTransacao | string(10) | não | Hora da transação. |
| cBandeiraTef | string(30) | não | Descrição da bandeira do cartão. Exemplos: VISA CREDITO VISA ELECTRO ELO DEBITO ELO CREDITO ALIMENTACAO MAESTRO MASTERCARD POLICARD |
| NSU | string(100) | não | NSU (Número Sequencial Único) identifica uma operação de venda. Permite que o processo de conciliação de cartões seja realizado de forma mais assertiva, pois identifica os movimentos registrados pelos adquirentes / subadquirentes possibilitando o cruzamento dos dados com os cupons fiscais. Para vendas realizadas pelo sistema TEF, o NSU é armazenado automaticamente pelo seu PDV. Para vendas realizadas pelo sistema POS, o NSU pode ser informado manualmente. Verifique com o seu PDV se esse recurso está disponível. |
| NSUHost | string(200) | não | NSU (Número Sequencial Único) Identifica uma operação de venda no host. |
| TID | string(200) | não | TID (Transaction ID) identifica uma transação realizada via e-commerce pelo adquirente / subadquirente. Essa informação será obtida automaticamente pelo seu PDV, quando se tratar de uma venda via e-commerce. |
| nNumeroAut | string(40) | não | Número da autorização. |
| nParcTef | integer | não | Número de parcelas. |
| cRedeTef | string(30) | não | Descrição da rede de pagamento ou adquirente. Exemplos: REDECARD STONE VISANET BCARD CIELO |
| nValorAut | decimal | não | Valor autorizado. |
| cTipoCartao | string(1) | não | Tipo de cartão (Débito ou Crédito) Pode ser: "D" - para Débito. "C" - para Crédito. |

### caixa

Caixa

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| seqCaixa | integer | sim | Número sequencial do movimento do caixa. Caso não tenha controle de caixa, enviar um sequencial para cada dia para que seja possível acompanhar os movimentos de caixas por dia. |
| seqCupom | integer | sim | Número sequencial do cupom fiscal enviado. Não é o número do cupom fiscal, mas sim o número sequencial de venda. |
| lCxAberto | boolean | não | Indica se o Caixa está aberto. O padrão é false. Quando esse campo foi preenchido como true não haverá movimentação de estoque e não será gerado título de contas a receber até que o processo de fechamento do caixa seja executado. |

### categorias

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idCategoria | string(20) | não | Código da Categoria. (Gerado internamente, não é visualizado na tela) |
| vCategoria | decimal | não | Valor da categoria |
| pCategoria | decimal | não | Percentual da categoria |

### categoriasArray

Este parâmetro é um array do tipo categorias

Lista de categorias

### cfFecharCaixaRequest

FecharCaixa Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| emissor | emissor seqCaixa integer | não | Número sequencial do movimento do caixa. Caso não tenha controle de caixa, enviar um sequencial para cada dia para que seja possível acompanhar os movimentos de caixas por dia. |
| fechamento | fechamento | não | Dados do fechamento do caixa. |

### cfFecharCaixaResponse

FecharCaixa Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdProc | integer | não | Número de identificação do processamento da solicitação. |
| cCodStatus | string(4) | não | Código do status de processamento do cupom fiscal. Se retornar 0 indica que o cupom foi processado com sucesso. Se retornar um valor maior que zero indica o código do erro gerado. |
| cDesStatus | text | não | Descrição do status de processamento. Caso ocorra erro, retorna a descrição do erro gerado. |
| listaProcessados | listaProcessadosArray | não | Lista de cupons processados. |

### cfIncluirEcfRequest

IncluirCupom Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| emissor | emissor ecf ecf caixa caixa | não | Caixa |
| cupom | cupom cupomIdent cupomIdent formasPag formasPagArray departamentos departamentosArray | não | Distribuição por Departamentos. |
| categorias | categoriasArray | não | Distribuição por Categorias. |

### cfIncluirEcfResponse

IncluirCupom Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idCupom | integer | não | Identificação do cupom fiscal. |
| idLote | integer | não | Identificação do lote do cupom fiscal. |
| cCodStatus | string(4) | não | Código do status de processamento do cupom fiscal. Se retornar 0 indica que o cupom foi processado com sucesso. Se retornar um valor maior que zero indica o código do erro gerado. |
| cDesStatus | text | não | Descrição do status de processamento. Caso ocorra erro, retorna a descrição do erro gerado. |

### cfIncluirNfceRequest

IncluirNfce Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| emissor | emissor nfce nfce nfceCanc nfceCanc | não | Dados do cancelamento da NFC-e. |
| caixa | caixa | não | Caixa |
| NFe | NFe cupomIdent cupomIdent formasPag formasPagArray departamentos departamentosArray | não | Distribuição por Departamentos. |
| categorias | categoriasArray | não | Distribuição por Categorias. |
| servicos | servicosArray | não | Informações dos Itens de serviço. |

### cfIncluirNfceResponse

IncluirNfce Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idCupom | integer | não | Identificação do cupom fiscal. |
| idLote | integer | não | Identificação do lote do cupom fiscal. |
| cCodStatus | string(4) | não | Código do status de processamento do cupom fiscal. Se retornar 0 indica que o cupom foi processado com sucesso. Se retornar um valor maior que zero indica o código do erro gerado. |
| cDesStatus | text | não | Descrição do status de processamento. Caso ocorra erro, retorna a descrição do erro gerado. |

### cfIncluirRpsRequest

IncluirRps Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| emissor | emissor caixa caixa | não | Caixa |
| cupomIdent | cupomIdent formasPag formasPagArray departamentos departamentosArray | não | Distribuição por Departamentos. |
| categorias | categoriasArray | não | Distribuição por Categorias. |
| servicos | servicosArray | não | Informações dos Itens de serviço. |
| rps | rps | não | Informe os detalhes do Cupom/RPS |

### cfIncluirRpsResponse

IncluirRps Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idCupom | integer | não | Identificação do cupom fiscal. |
| cCodStatus | string(4) | não | Código do status de processamento do cupom fiscal. Se retornar 0 indica que o cupom foi processado com sucesso. Se retornar um valor maior que zero indica o código do erro gerado. |
| cDesStatus | text | não | Descrição do status de processamento. Caso ocorra erro, retorna a descrição do erro gerado. |

### cfIncluirSatRequest

IncluirCfeSat Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| emissor | emissor sat sat satCanc satCanc | não | Dados do Cancelamento do SAT. |
| caixa | caixa | não | Caixa |
| cfeSat | cfeSat cupomIdent cupomIdent formasPag formasPagArray departamentos departamentosArray | não | Distribuição por Departamentos. |
| categorias | categoriasArray | não | Distribuição por Categorias. |

### cfIncluirSatResponse

IncluirCfeSat Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idCupom | integer | não | Identificação do cupom fiscal. |
| idLote | integer | não | Identificação do lote do cupom fiscal. |
| cCodStatus | string(4) | não | Código do status de processamento do cupom fiscal. Se retornar 0 indica que o cupom foi processado com sucesso. Se retornar um valor maior que zero indica o código do erro gerado. |
| cDesStatus | text | não | Descrição do status de processamento. Caso ocorra erro, retorna a descrição do erro gerado. |

### cfInutilizarNfceRequest

InutilizarNfce Request

### cfInutilizarNfceResponse

InutilizarNfce Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdProc | integer | não | Número de identificação do processamento da solicitação. |
| cCodStatus | string(4) | não | Código do status de processamento do cupom fiscal. Se retornar 0 indica que o cupom foi processado com sucesso. Se retornar um valor maior que zero indica o código do erro gerado. |
| cDesStatus | text | não | Descrição do status de processamento. Caso ocorra erro, retorna a descrição do erro gerado. |

### cfeSat

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCFe | string(20) | sim | Número do cupom fiscal ou Número do Extrato do SAT. |
| chCFe | string(44) | sim | Chave de Acesso do CF-e-SAT. |
| tpAmb | string(1) | sim | Ambiente. Pode ser: H-Homologação. P-Produção. |
| dEmi | string(10) | sim | Data da emissão do cupom fiscal. |
| hEmi | string(10) | sim | Hora da emissão do cupom fiscal. |
| lCanc | boolean | não | Status de cancelamento. true - Cancelado. false - Ativo. |
| det | detArray | não | Itens do cupom fiscal. |
| outrasInf | outrasInf | não | Outras informações do cupom fiscal. |
| total | total | não | Totais do cupom fiscal. |

### cupom

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCOO | integer | sim | Número do cupom fiscal ou número do Contador de Ordem de Operação (COO). |
| nCCF | integer | sim | Número do Contador de Cupom Fiscal (CCF). |
| tpAmb | string(1) | sim | Ambiente. Pode ser: H-Homologação. P-Produção. |
| dEmi | string(10) | sim | Data da emissão do cupom fiscal. |
| hEmi | string(10) | sim | Hora da emissão do cupom fiscal. |
| lCanc | boolean | não | Status de cancelamento. true - Cancelado. false - Ativo. |
| det | detArray | não | Itens do cupom fiscal. |
| outrasInf | outrasInf | não | Outras informações do cupom fiscal. |
| total | total | não | Totais do cupom fiscal. |

### cupomIdent

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idCliente | integer | não | Código do cliente. Quando não informado, assumirá que a venda foi realizada para um cliente consumidor padrão. Caso não exista um cliente consumidor cadastrado, o mesmo será criado automaticamente. |
| idVendedor | integer | não | Código do vendedor. Quando não informado, será criado um vendedor padrão para o emissor de cupom fiscal. |
| idProjeto | integer | não | Código do projeto. Quando não informado, será criado um projeto padrão para o emissor de cupom fiscal. |
| cUsuario | string(10) | não | Código do Usuário. Quando não informado, assumirá o usuário "Integração" como o usuário responsáivel pela emissão do cupom fiscal. |
| cPedidoCliente | string(30) | não | Número do pedido do cliente. Utilizado somente na Inclusão do Cupom Fiscal. |
| cNumeroContrato | string(30) | não | Número do contrato do cliente. Utilizado somente na Inclusão do Cupom Fiscal. |

### departamentos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idDepartamento | string(40) | não | Código do departamento. (Gerado internamente, não é visualizado na tela) |
| vDepartamento | decimal | não | Valor do departamento. Preenchimento obrigatório |
| pDepartamento | decimal | não | Percentual do departamento. Preenchimento obrigatório |

### departamentosArray

Este parâmetro é um array do tipo departamentos

Lista de departamentos

### det

Itens do cupom fiscal.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| seqItem | integer | sim | Número sequencial do item. |
| lCanc | boolean | não | Status de cancelamento. true - Cancelado. false - Ativo. |
| prod | prod prodIdent prodIdent imposto imposto | não | Dados dos impostos. Obrigatórios apenas para Cupom Fiscal SAT. |
| lNaoMovEstoque | string(5) | não | Indica que o item do Cupom Fiscal não deve movimentar o estoque. |
| lote_validade | lote_validade | não | Informações referentes ao lote e validade do produto. A tag só deve ser informada se o produto possuir controle de lote e se a intenção é informar os lotes "manualmente" por API. |

### detArray

Este parâmetro é um array do tipo det

Lista de det

### ecf

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| ecfSerie | string(20) | sim | Número de série da impressora fiscal. Exemplos: "BE051475610000207422" "EP121710000000018789" "SW040900000000009860" "DR0815BR000000462568" |
| ecfModelo | string(20) | sim | Modelo da Impressora Fiscal. Exemplo: "MP-2100 TH FI" |

### emissor

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| emiNome | string(20) | sim | Nome do aplicativo emissor do cupom fiscal. O aplicativo deve ser previamente cadastrado. Para isso entre em contato com a nosso suporte. |
| emiVersao | string(20) | sim | Versão do aplicativo emissor do cupom fiscal. |
| emiSerial | string(100) | não | Serial do HD em que o aplicativo emissor do cupom fiscal está instalado. |
| emiId | string(20) | sim | Identificação do computador onde o aplicativo emissor do cupom fiscal está instalado. É o código do PDV. Exemplos: "01", "20", "55". |

### fechamento

Dados do fechamento do caixa.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dAbertura | string(10) | sim | Data de abertura do caixa. |
| hAbertura | string(8) | sim | Hora de abertura do caixa. |
| vAbertura | decimal | não | Valor de abertura do caixa (Caixa Inicial). |
| dFechamento | string(10) | sim | Data de fechamento do caixa. |
| hFechamento | string(8) | sim | Hora de fechamento do caixa. |
| vFechamento | decimal | não | Valor do fechamento do caixa (Caixa Final). |

### formasPag

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| seqPag | integer | sim | Sequência do pagamento. |
| lCanc | boolean | não | Status de cancelamento. true - Cancelado. false - Ativo. |
| pag | pag pagIdent pagIdent TEF TEF POS POS Cheque Cheque | não | Informações do Cheque. |
| parcelas | parcelasArray PIX PIX lNaoGerarTitulo string(5) | não | Indica que a parcela não deve gerar um título no financeiro. |

### formasPagArray

Este parâmetro é um array do tipo formasPag

Lista de formasPag

### imposto

Dados dos impostos.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| vTotTrib | decimal | não | Valor aproximado dos tributos (IBPT). |

### listaProcessados

Lista de cupons processados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idCupom | integer | não | Identificação do cupom fiscal. |
| idLote | integer | não | Identificação do lote do cupom fiscal. |
| dEmi | string(10) | sim | Data da emissão do cupom fiscal. |
| vCF | decimal | sim | Valor do Cupom Fiscal. |

### listaProcessadosArray

Este parâmetro é um array do tipo listaProcessados

Lista de listaProcessados

### lote_validade

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdLote | integer | não | Id do Lote do produto. Obrigatório quando o produto possui controle de lote e o método do consumo do lote está definido como 'Manual' nas configurações.. |
| nQtdLote | decimal | não | Informe aqui a quantidade do Lote para o produto. É obrigatório quando o produto possui controle de lote e o método do consumo do lote está definido como 'Manual' nas configurações. |

### nfce

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nfceProt | string(30) | sim | Protocolo de envio da NFC-e. |
| nfceXml | text | sim | XML da NFC-e enviada. Preechimento obrigatório. Antes de enviar, converta os seus seguintes caracteres: & para & > para > |
| nfceMd5 | string(32) | sim | MD5 do arquivo XML enviado em "nfceXml". |

### nfceCanc

Dados do cancelamento da NFC-e.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nfceProtCan | string(30) | não | Protocolo de cancelamento da NFC-e. |
| nfceXmlCan | text | não | XML da NFC-e cancelada. Preechimento obrigatório para indicar o cancelamento da NFC-e. Antes de enviar, converta os seus seguintes caracteres: & para & > para > |
| nfceMd5Can | string(32) | não | MD5 do arquivo XML enviado em "nfceXmlCan". |

### nfceInut

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nfceProtInut | string(30) | sim | Protocolo de inutilização da NFC-e. |
| nfceXmlInut | text | sim | XML da inutização de NFC-e. Preechimento obrigatório. Antes de enviar, converta os seus seguintes caracteres: & para & > para > |
| nfceMd5Inut | string(32) | sim | MD5 do arquivo XML enviado em "nfceXmlInut". |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### outrasInf

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nMesa | string(10) | não | Número / identificação da mesa. |
| nPessoas | integer | não | Número/quantidade de pessoas atendidas. |

### pag

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| vPag | decimal | sim | Valor do pagamento. |
| vTroco | decimal | não | Valor do troco. |
| vTaxa | decimal | não | Valor da taxa. |
| pTaxa | decimal | não | Percentual da taxa da administradora de cartões. |
| vLiq | decimal | sim | Valor líquido do pagamento. |

### pagIdent

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCategoria | string(20) | não | Código da categoria. Utilize a tag "codigo" do método "ListarCategorias" da API /api/v1/geral/categorias/ para obter essa informação. |
| cTipoPag | string(5) | sim | Tipo de pagamento. Se não preenchido assumirá o código "99999" indicando que a forma de pagamento é desconhecida e as parcelas serão ignoradas, gerando um único lançamento no financeiro. Opções disponíveis: "BOL" - Boleto "DIN" - Dinheiro "CRE" - Crediário "CRT" - Cartão "CRC" - Cartão de Crédito "CRD" - Cartão de Débito "CHQ" - Cheque "CHT" - Cheque de Terceiros "PIX" - Pix "99999" - Outros Valor é validado de acordo com o tipo de conta corrente. Veja abaixo por tipo de conta corrente quais valores serão aceitos: Caixinha => "DIN", "CHQ", "CHT", "99999" e "PIX" Administradora de Cartões => "CRT", "CRC" e "CRD" Carteira Virtual => "CRT", "CRC" e "CRD" Conta Corrente => "DIN", "CRT", "CRC", "CRD", "BOL" e "PIX" Crediário / Carnê => "CRE" e "BOL" |
| idConta | integer | sim | Código da Conta Corrente. |

### parcelas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nParc | string(7) | não | Número da parcela. Formato: 999/999. Exemplos: 001/001 001/003 002/003 003/003 |
| dVenc | string(10) | não | Data de vencimento da parcela. Formato: dd/mm/aaaa. |
| vParc | decimal | não | Valor da parcela. |

### parcelasArray

Este parâmetro é um array do tipo parcelas

Lista de parcelas

### prod

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cProd | string(60) | não | Código do produto conforme destacado no Cupom Fiscal. |
| xProd | string(120) | não | Descrição do produto conforme destacado no Cupom Fiscal. |
| CFOP | string(10) | não | CFOP. |
| NCM | string(13) | não | NCM. |
| cEAN | string(14) | não | EAN do produto. |
| cUn | string(6) | não | Unidade de medida. |
| nQuant | decimal | não | Quantidade. |
| vUnit | decimal | não | Valor unitário. |
| vProd | decimal | não | Valor do produto. vProd = nQuant x vUnit |
| vDesc | decimal | não | Valor do desconto. |
| vAcresc | decimal | não | Valor do acréscimo. |
| vItem | decimal | não | Valor total do item. É o valor líquido dos produtos vendidos no cupom. vItem = vProd - vDesc + vAcresc |

### prodIdent

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idProduto | integer | não | Código do produto. |
| emiProduto | string(60) | não | Código do produto no emissor de cupom fiscal. |
| idLocalEstoque | integer | não | Codigo do Local do Estoque. Caso não informado assumirá o Local de Estoque padrão. |

### rps

Informe os detalhes do Cupom/RPS

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| numero | integer | sim | Número do cupom. |
| serie | string(4) | não | Série da Nota Fiscal Consumidor Eletrônico. |
| dEmi | string(10) | sim | Data da emissão do cupom fiscal. |
| hEmi | string(10) | sim | Hora da emissão do cupom fiscal. |
| totalRps | totalRps | não | Total do cupom RPS. |
| cTipoAcao | string(100) | não | Ação para o faturamento de serviços. Essa tag é deve ser apenas na inclusão de cupons fiscais com itens de serviço quando a tag 'servicos' estiver preenchida. Indica se as ordens de serviço faturadas para o cupom ou rps serão geradas de forma agrupada ou individual. 'AGRUPADO' (Default). 'AGRUPADO-SALAO-PARCEIRO' 'INDIVIDUAL' |

### sat

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| satSerie | string(20) | sim | Número de série do SAT. Exemplos: "0001882143" |
| satModelo | string(20) | sim | Modelo do SAT. Exemplo: "DIMEP" |
| satSessao | integer | sim | Sessão do SAT. |
| satProt | string(20) | sim | Protocolo de envio do Cupom Fiscal. |
| satXml | text | sim | XML do Cupom Fiscal enviado. Preechimento obrigatório. Antes de enviar, converta os seus seguintes caracteres: & para & > para > |
| satMd5 | string(32) | sim | MD5 do arquivo XML enviado em "satXML". |

### satCanc

Dados do Cancelamento do SAT.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| satProtCan | string(20) | não | Protocolo de envio do cancelamento do Cupom Fiscal. |
| satXmlCan | text | não | XML do Cupom Fiscal enviado. Preechimento obrigatório. Antes de enviar, converta os seus seguintes caracteres: & para & > para > |
| satMd5Can | string(32) | não | MD5 do arquivo XML enviado em "satXmlCan". |

### servicos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodServ | integer | não | ID do serviço. (Gerado internamente, não é visualizado na tela). Pode ser obtido através da API 'api/v1/servicos/servico/#ListarCadastroServico'. Obrigatório em "IncluirRps"; opcional nas demais operações que reutilizam esta estrutura, como "IncluirNfce". |
| nItem | integer | não | Sequencia do item de serviço. Obrigatório em "IncluirRps"; opcional nas demais operações que reutilizam esta estrutura, como "IncluirNfce". |
| nQtde | decimal | não | Quantidade de serviços. Obrigatório em "IncluirRps"; opcional nas demais operações que reutilizam esta estrutura, como "IncluirNfce". |
| nValorUni | decimal | não | Valor Unitário do serviço. Obrigatório em "IncluirRps"; opcional nas demais operações que reutilizam esta estrutura, como "IncluirNfce". |
| nValorTot | decimal | não | Valor Total do serviço. Obrigatório em "IncluirRps"; opcional nas demais operações que reutilizam esta estrutura, como "IncluirNfce". |
| cMunFG | string(7) | não | Código IBGE do município de ocorrência do fato gerador do ISSQN. (Cidade de prestação do serviço). Obrigatório em "IncluirRps"; opcional nas demais operações que reutilizam esta estrutura, como "IncluirNfce". |
| vAcresc | decimal | não | Valor do acréscimo. |
| vDesc | decimal | não | Valor do desconto. |
| nValorDed | decimal | não | Valor dedução para redução da Base de Calculo. |
| nValorCom | decimal | não | Valor de comissão do vendedor - salão Parceiro. Essa tag só deve ser informada na modalidade 'salão parceiro'. (Obrigatória) se a Tag 'rps.cTipoAcao' for preenchida como 'AGRUPADO-SALAO-PARCEIRO.' Obs. É um recurso exclusivo para atender a lei do salão parceiro nas emissões de NFS-e. Não tem relação com o valor de comissão do ERP. |
| cCnpjVend | string(20) | não | CNPJ do vendedor - salão Parceiro. Essa tag só deve ser informada na modalidade 'salão parceiro'. (Obrigatória) se a Tag 'rps.cTipoAcao' for preenchida como 'AGRUPADO-SALAO-PARCEIRO.' Obs. É um recurso exclusivo para atender a lei do salão parceiro nas emissões de NFS-e. Não tem relação com o cadastro de vendedores ou clientes do ERP. |
| cNomeVend | string(100) | não | Nome do vendedor - salão Parceiro. Essa tag só deve ser informada na modalidade 'salão parceiro'. (Obrigatória) se a Tag 'rps.cTipoAcao' for preenchida como 'AGRUPADO-SALAO-PARCEIRO.' Obs. É um recurso exclusivo para atender a lei do salão parceiro nas emissões de NFS-e. Não tem relação com o cadastro de vendedores ou clientes do ERP. |

### servicosArray

Este parâmetro é um array do tipo servicos

Lista de servicos

### total

Totais do cupom fiscal.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| vItem | decimal | não | Valor total do item. É o valor líquido dos produtos vendidos no cupom. vItem = vProd - vDesc + vAcresc |
| vICMS | decimal | não | Valor do ICMS. |
| vDesc | decimal | não | Valor do desconto. |
| vAcresc | decimal | não | Valor do acréscimo. |
| vTaxa | decimal | não | Valor da taxa. |
| vCF | decimal | sim | Valor do Cupom Fiscal. |
| vTotTrib | decimal | não | Valor aproximado dos tributos (IBPT). |

### totalRps

Total do cupom RPS.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| vItem | decimal | não | Valor total do item. É o valor líquido dos produtos vendidos no cupom. vItem = vProd - vDesc + vAcresc |
| vDesc | decimal | não | Valor do desconto. |
