# Cancelar ou excluir — `CupomFiscal`

> Fonte: https://app.omie.com.br/api/v1/produtos/cupomfiscal/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › Cupom Fiscal
- **Descrição:** Cancelar/excluir/inutilizar cupons fiscais
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/cupomfiscal/`
- **Versão:** v1
- **Métodos:** `CancelarCupom`, `CancelarNFCE`, `CancelarSAT`, `DevolverCupom`, `ExcluirCupom`, `ExcluirCuponsPorNumero`, `ExcluirLote`, `ListarCupons`, `ObterProximoLote`

## Métodos

### CancelarCupom

Cancela um cupom fiscal.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cfCancelarRequest | [cfCancelarRequest](#cfcancelarrequest) | CancelarCupom Request |

**Retorno:** cfCancelarResponse — CancelarCupom Response

Exemplo de `param`:

```json
{
"nIdCupom": 0
}
```

### CancelarNFCE

Cancelar NFC-e.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cfCancelarNfceRequest | [cfCancelarNfceRequest](#cfcancelarnfcerequest) | CancelarNFCE Request |

**Retorno:** cfCancelarNfceResponse — CancelarNFCE Response

Exemplo de `param`:

```json
{
"nCodigoPDV": 0,
"nNumeroCaixa": 0,
"cDataEmissao": "",
"IdenticacaoNFCE": {
"nNumeroNFCE": 0,
"nSerieNFCE": 0,
"nChaveNFCE": ""
},
"DadosCancNFCE": {
"nProtCancNFCE": 0,
"nChaveCancNFCE": "",
"cXmlCancNFCE": "",
"cDataCancelamento": "",
"cHoraCancelamento": ""
}
}
```

### CancelarSAT

Cancelar CF-e-SAT.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cfCancelarSatRequest | [cfCancelarSatRequest](#cfcancelarsatrequest) | CancelarSAT Request |

**Retorno:** cfCancelarSatResponse — CancelarSAT Response

Exemplo de `param`:

```json
{
"nCodigoPDV": 0,
"nNumeroCaixa": 0,
"cDataEmissao": "",
"IdenticacaoSAT": {
"nNumeroSAT": 0,
"nChaveSAT": "",
"cNumeroSerieSAT": ""
},
"DadosCancSAT": {
"nProtCancSAT": 0,
"nChaveCancSAT": "",
"cXmlCancSAT": "",
"cDataCancelamento": "",
"cHoraCancelamento": ""
}
}
```

### DevolverCupom

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cfDevolverCupomRequest | [cfDevolverCupomRequest](#cfdevolvercupomrequest) | DevolverCupom Request |

**Retorno:** cfDevolverCupomResponse — DevolverCupom Response

Exemplo de `param`:

```json
{
"nIdCupom": 0,
"nIdMotivDevol": 0,
"itens": [
{
"nIdItem": 0,
"nQuant": 0
}
]
}
```

### ExcluirCupom

Exclui um Cupom Fiscal.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cfExcluirRequest | [cfExcluirRequest](#cfexcluirrequest) | ExcluirCupom Request |

**Retorno:** cfExcluirResponse — ExcluirCupom Response

Exemplo de `param`:

```json
{
"nIdCupom": 0
}
```

### ExcluirCuponsPorNumero

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cfExcluirPorNumRequest | [cfExcluirPorNumRequest](#cfexcluirpornumrequest) | ExcluirCuponsPorNumero Request |

**Retorno:** cfExcluirPorNumResponse — ExcluirCuponsPorNumero Response

Exemplo de `param`:

```json
{
"nCodigoPDV": 0,
"nNumeroCaixa": 0,
"cDataEmissao": "",
"nNumCupom": 0
}
```

### ExcluirLote

Excluir o lote.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cfExcluirLoteRequest | [cfExcluirLoteRequest](#cfexcluirloterequest) | ExcluirLote Request |

**Retorno:** cfExcluirLoteResponse — ExcluirLote Response

Exemplo de `param`:

```json
{
"nNumLote": 0
}
```

### ListarCupons

Lista os Cupons Fiscais.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cfListarRequest | [cfListarRequest](#cflistarrequest) | ListarCupons Request |

**Retorno:** cfListarResponse — ListarCupons Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 50,
"dDtEmisInicial": "",
"dDtEmisFinal": ""
}
```

### ObterProximoLote

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cfObterProxLoteRequest | [cfObterProxLoteRequest](#cfobterproxloterequest) | ObterProximoLote Request |

**Retorno:** cfObterProxLoteResponse — ObterProximoLote Response

Exemplo de `param`:

```json
{
"nCodigoPDV": ""
}
```

## Tipos

### DadosCancNFCE

Dados do Cancelamento da NFC-e.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nProtCancNFCE | string(30) | sim | Número do Protocolo de Cancelamento da NFC-e. |
| nChaveCancNFCE | string(44) | sim | Chave de Cancelamento da NFC-e. |
| cXmlCancNFCE | text | sim | XML de Cancelamento da NFC-e. |
| cDataCancelamento | string(10) | sim | Data de Cancelamento. No formato "dd/mm/aaaa". |
| cHoraCancelamento | string(10) | sim | Hora de Cancelamento. No formato "hh:mm:ss". |

### DadosCancSAT

Dados do Cancelamento do CF-e-SAT.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nProtCancSAT | integer | sim | Número do Protocolo de Cancelamento do CF-e-SAT. |
| nChaveCancSAT | string(44) | sim | Número do Protocolo de Cancelamento do CF-e-SAT. |
| cXmlCancSAT | text | sim | XML de Cancelamento do CF-e-SAT. |
| cDataCancelamento | string(10) | sim | Data de Cancelamento. No formato "dd/mm/aaaa". |
| cHoraCancelamento | string(10) | sim | Hora de Cancelamento. No formato "hh:mm:ss". |

### IdenticacaoNFCE

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nNumeroNFCE | string(20) | não | Número do NFC-e. |
| nSerieNFCE | string(4) | não | Número de Série da NFC-e. |
| nChaveNFCE | string(44) | não | Chave da NFC-e. |

### IdenticacaoSAT

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nNumeroSAT | integer | não | Número do CF-e-SAT. |
| nChaveSAT | string(44) | não | Chave da CF-e-SAT. |
| cNumeroSerieSAT | string(20) | sim | Número de Série do Equipamento SAT. |

### cfCancelarNfceRequest

CancelarNFCE Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigoPDV | string(20) | não | Código do PDV. |
| nNumeroCaixa | integer | sim | Número do Caixa. |
| cDataEmissao | string(10) | sim | Data de Emissão do Cupom Fiscal. No formato "dd/mm/aaaa". |
| IdenticacaoNFCE | IdenticacaoNFCE | não | Indicação da NFC-e. |
| DadosCancNFCE | DadosCancNFCE | não | Dados do Cancelamento da NFC-e. |

### cfCancelarNfceResponse

CancelarNFCE Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdCupom | integer | não | ID do Cupom Fiscal. |
| cCodStatus | string(4) | não | Código do Status do processamento. |
| cDesStatus | text | não | Descrição do status de processamento. |

### cfCancelarRequest

CancelarCupom Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdCupom | integer | não | ID do Cupom Fiscal. |

### cfCancelarResponse

CancelarCupom Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdCupom | integer | não | ID do Cupom Fiscal. |
| cCodStatus | string(4) | não | Código do Status do processamento. |
| cDesStatus | text | não | Descrição do status de processamento. |

### cfCancelarSatRequest

CancelarSAT Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigoPDV | string(20) | não | Código do PDV. |
| nNumeroCaixa | integer | sim | Número do Caixa. |
| cDataEmissao | string(10) | sim | Data de Emissão do Cupom Fiscal. No formato "dd/mm/aaaa". |
| IdenticacaoSAT | IdenticacaoSAT | não | Indicação do CF-e-SAT. |
| DadosCancSAT | DadosCancSAT | não | Dados do Cancelamento do CF-e-SAT. |

### cfCancelarSatResponse

CancelarSAT Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdCupom | integer | não | ID do Cupom Fiscal. |
| cCodStatus | string(4) | não | Código do Status do processamento. |
| cDesStatus | text | não | Descrição do status de processamento. |

### cfDevolverCupomRequest

DevolverCupom Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdCupom | integer | não | ID do Cupom Fiscal. |
| nIdMotivDevol | integer | sim | ID do motivo da devolução. Lista de motivo de devolução em: /api/v1/geral/motivodevolucao/ |
| nIdCliente | integer | não | Código do cliente. Caso o cliente não seja informado, será assumido o cliente apontado no Cupom Fiscal Utilize a tag "codigo_cliente_omie" do método "ListarClientes" da API /api/v1/geral/clientes/ para obter essa informação. |
| itens | itensArray | não | Informações dos produtos que serão devolvidos. Caso essa tag não seja preenchida será realizado a devolução integral de todos os produtos do cupom fiscal. |

### cfDevolverCupomResponse

DevolverCupom Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdDevolucao | integer | não | ID da devolução. |
| cCodStatus | string(4) | não | Código do Status do processamento. |
| cDesStatus | text | não | Descrição do status de processamento. |

### cfExcluirLoteRequest

ExcluirLote Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nNumLote | integer | não | Número do Lote do Cupom Fiscal. |

### cfExcluirLoteResponse

ExcluirLote Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nNumLote | integer | não | Número do Lote do Cupom Fiscal. |
| cCodStatus | string(4) | não | Código do Status do processamento. |
| cDesStatus | text | não | Descrição do status de processamento. |

### cfExcluirPorNumRequest

ExcluirCuponsPorNumero Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigoPDV | string(20) | não | Código do PDV. |
| nNumeroCaixa | integer | sim | Número do Caixa. |
| cDataEmissao | string(10) | sim | Data de Emissão do Cupom Fiscal. No formato "dd/mm/aaaa". |
| nNumCupom | integer | não | Número do Cupom Fiscal. |

### cfExcluirPorNumResponse

ExcluirCuponsPorNumero Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdCupom | integer | não | ID do Cupom Fiscal. |
| cCodStatus | string(4) | não | Código do Status do processamento. |
| cDesStatus | text | não | Descrição do status de processamento. |

### cfExcluirRequest

ExcluirCupom Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdCupom | integer | não | ID do Cupom Fiscal. |

### cfExcluirResponse

ExcluirCupom Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdCupom | integer | não | ID do Cupom Fiscal. |
| cCodStatus | string(4) | não | Código do Status do processamento. |
| cDesStatus | text | não | Descrição do status de processamento. |

### cfListarRequest

ListarCupons Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página resgatada. |
| nRegPorPagina | integer | não | Número de registros retornados por página. O padrão é 20. O limite máximo é 50 por página. |
| cOrdenarPor | string(100) | não | Ordem os resultados da página por: NUMCUPOM - Número do Cupom Fiscal. NUMVENDA - Número da Venda. DATAEMISSAO - Data de Emissão. |
| cOrdemDecrescente | string(1) | não | Indica se a ordem de exibição é Decrescente caso seja informado "S". |
| dDtEmisInicial | string(10) | não | Data de emissão inicial. No formato dd/mm/aaaa. |
| dDtEmisFinal | string(10) | não | Data de emissão final. No formato dd/mm/aaaa. |
| nNumLote | integer | não | Número do Lote do Cupom Fiscal. |
| nNumMovimento | integer | não | Número do Movimento (Caixa). |
| cAcao | string(3) | não | Ação realizada. Pode ser: ADD - Adiciona um cupom. TMP - Adiciona um cupom de um caixa em aberto. CAN - Cupom Cancelado. CTG - Cupom em Contingência. INU - Cupom Inutilizado. EXC - Cupom Excluído. |
| cModelo | string(2) | não | Modelo de Cupom Fiscal. Pode ser: 00 - ECF 59 - CFe-SAT 65 - NFC-e |
| cProcessado | string(1) | não | Cupom Fiscal foi processado (S/N)? Também como retornar como 'E' indicando que o cupom foi excluído. |
| cCaixaFechado | string(1) | não | Caixa está fechado (S/N)? |
| cCancelado | string(1) | não | Cupom Fiscal Cancelado (S/N)? |
| cErro | string(1) | não | Cupom Fiscal com erro no processamento (S/N)? |
| nCOO | integer | não | Número do COO. |
| nCCF | integer | não | Número do CCF. |
| cNumeroSerieECF | string(20) | não | Número de Série da Impressora Fiscal. |
| nNumeroSAT | integer | não | Número do CF-e-SAT. |
| nChaveSAT | string(44) | não | Chave da CF-e-SAT. |
| nNumeroNFCE | string(20) | não | Número do NFC-e. |
| nSerieNFCE | string(4) | não | Número de Série da NFC-e. |
| nChaveNFCE | string(44) | não | Chave da NFC-e. |
| nCodigoPDV | string(20) | não | Código do PDV. |

### cfListarResponse

ListarCupons Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página resgatada. |
| nTotPaginas | integer | não | Número total de páginas encontradas. |
| nRegistros | integer | não | Número de registros retornados na página. |
| nTotRegistros | integer | não | Número total de registros encontrados. |
| listaCupons | listaCuponsArray | não | Lista de Cupons Fiscais. |

### cfObterProxLoteRequest

ObterProximoLote Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigoPDV | string(20) | não | Código do PDV. |

### cfObterProxLoteResponse

ObterProximoLote Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nNumLote | integer | não | Número do Lote do Cupom Fiscal. |

### itens

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdItem | integer | sim | ID do item do cupom fiscal. Essa informação não é exibida nas telas do Omie. Lista com os itens do cupom em: /api/v1/produtos/cupomfiscalconsultar/#CuponsFiscais |
| nQuant | string(1) | não | Quantidade do produto a ser devolvida. Caso não seja preenchida será feita a devolução integral do produto. |

### itensArray

Este parâmetro é um array do tipo itens

Lista de itens

### listaCupons

Lista de Cupons Fiscais.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nNumLote | integer | não | Número do Lote do Cupom Fiscal. |
| nNumMovimento | integer | não | Número do Movimento (Caixa). |
| dDtEmissao | string(10) | não | Data de emissão do Cupom Fiscal. |
| cHrEmisao | string(10) | não | Hora de emissão de Cupom Fiscal. |
| nNumVenda | integer | não | Numero da venda. |
| nNumCupom | integer | não | Número do Cupom Fiscal. |
| nValorNF | decimal | não | Valor do Cupom Fiscal. |
| cProcessado | string(1) | não | Cupom Fiscal foi processado (S/N)? Também como retornar como 'E' indicando que o cupom foi excluído. |
| cCaixaFechado | string(1) | não | Caixa está fechado (S/N)? |
| cCancelado | string(1) | não | Cupom Fiscal Cancelado (S/N)? |
| cErro | string(1) | não | Cupom Fiscal com erro no processamento (S/N)? |
| cAcao | string(3) | não | Ação realizada. Pode ser: ADD - Adiciona um cupom. TMP - Adiciona um cupom de um caixa em aberto. CAN - Cupom Cancelado. CTG - Cupom em Contingência. INU - Cupom Inutilizado. EXC - Cupom Excluído. |
| cModelo | string(2) | não | Modelo de Cupom Fiscal. Pode ser: 00 - ECF 59 - CFe-SAT 65 - NFC-e |
| cChave | string(44) | não | Chave do Cupom Fiscal. |
| nIdCupom | integer | não | ID do Cupom Fiscal. |

### listaCuponsArray

Este parâmetro é um array do tipo listaCupons

Lista de listaCupons

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
