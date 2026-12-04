# CT-e / CT-e OS — `ConhecimentoTransporte`

> Fonte: https://app.omie.com.br/api/v1/produtos/cte/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › Pedidos de Venda
- **Descrição:** Adiciona/Cancela Conhecimento de Transporte
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/cte/`
- **Versão:** v1
- **Métodos:** `AlterarCte`, `AverbacaoCTe`, `CancelarCTe`, `CartaCorrecaoCTe`, `ExcluirCTe`, `ExcluirFaturaCTe`, `FaturarCTe`, `FaturarLoteCTe`, `ImportarCTe`, `ListarNFeTransp`, `StatusFatura`

## Métodos

### AlterarCte

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cte_alterar_request | [cte_alterar_request](#cte_alterar_request) | AlterarCte Request |

**Retorno:** cte_alterar_response — AlterarCte Response

Exemplo de `param`:

```json
{
"nIdCte": 123456,
"cCategoria": "1.01.01",
"nVendedor": 0,
"nProjeto": 0
}
```

### AverbacaoCTe

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cteAverbacaoRequest | [cteAverbacaoRequest](#cteaverbacaorequest) | AverbacaoCTe Request |

**Retorno:** cteAverbacaoResponse — AverbacaoCTe Response

Exemplo de `param`:

```json
{
"cAppNome": "GeradorCTe",
"cAppVersao": "1.01.02",
"cAppId": "Cte01",
"cChaveCte": "",
"cXmlCteAverb": "",
"cMd5CteAverb": ""
}
```

### CancelarCTe

Cancela um CT-e.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cteCancelarRequest | [cteCancelarRequest](#ctecancelarrequest) | CancelarCTe Request |

**Retorno:** cteCancelarResponse — CancelarCTe Response

Exemplo de `param`:

```json
{
"cAppNome": "GeradorCTe",
"cAppVersao": "1.01.02",
"cAppId": "Cte01",
"cChaveCte": "",
"cXmlCteCanc": "",
"cMd5CteCanc": ""
}
```

### CartaCorrecaoCTe

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cteCCRequest | [cteCCRequest](#cteccrequest) | CartaCorrecaoCTe Request |

**Retorno:** cteCCResponse — CartaCorrecaoCTe Response

Exemplo de `param`:

```json
{
"cAppNome": "GeradorCTe",
"cAppVersao": "1.01.02",
"cAppId": "Cte01",
"cChaveCte": "",
"cXmlCteCC": "",
"cMd5CteCC": ""
}
```

### ExcluirCTe

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cteExcluirRequest | [cteExcluirRequest](#cteexcluirrequest) | ExcluirCTe Request |

**Retorno:** cteExcluirResponse — ExcluirCTe Response

Exemplo de `param`:

```json
{
"nIdCte": 0
}
```

### ExcluirFaturaCTe

Exclui uma fatura de um grupo de CT-es.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cteExcluirFatRequest | [cteExcluirFatRequest](#cteexcluirfatrequest) | ExcluirFaturaCTe Request |

**Retorno:** cteExcluirFatResponse — ExcluirFaturaCTe Response

Exemplo de `param`:

```json
{
"cAppNome": "GeradorCTe",
"cAppVersao": "1.01.02",
"cAppId": "Cte01",
"nIdFaturamento": 0
}
```

### FaturarCTe

Gera uma fatura para um grupo de CT-es.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cteFaturarRequest | [cteFaturarRequest](#ctefaturarrequest) | FaturarCTe Request |

**Retorno:** cteFaturarResponse — FaturarCTe Response

Exemplo de `param`:

```json
{
"cAppNome": "GeradorCTe",
"cAppVersao": "1.01.02",
"cAppId": "Cte01",
"CNPJCliente": "",
"cCategoria": "1.01.02",
"nContaCorrente": 0,
"dVencimento": "",
"nValorFatura": 100,
"itensFatura": [
{
"nSeq": 1,
"cChaveCte": "",
"nValorCte": 30
},
{
"nSeq": 2,
"cChaveCte": "",
"nValorCte": 70
}
]
}
```

### FaturarLoteCTe

Gera uma fatura por lote para um grupo de CT-es.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cteFaturarLoteRequest | [cteFaturarLoteRequest](#ctefaturarloterequest) | FaturarLoteCTe Request |

**Retorno:** cteFaturarLoteResponse — FaturarLoteCTe Response

Exemplo de `param`:

```json
{
"cAppNome": "GeradorCTe",
"cAppVersao": "1.01.02",
"cAppId": "Cte01",
"nIdFaturamento" : 0,
"CNPJCliente": "",
"cConcluirFatura" : "N",
"itensFatura": [
{
"nSeq": 1,
"cChaveCte": "",
"nValorCte": 30
},
{
"nSeq": 2,
"cChaveCte": "",
"nValorCte": 70
}
]
}
```

### ImportarCTe

Importar o XML de um CT-e.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cteImportarRequest | [cteImportarRequest](#cteimportarrequest) | ImportarCTe Request |

**Retorno:** cteImportarResponse — ImportarCTe Response

Exemplo de `param`:

```json
{
"cAppNome": "GeradorCTe",
"cAppVersao": "1.01.02",
"cAppId": "Cte01",
"cChaveCte": "",
"cXmlCte": "",
"cMd5Cte": "",
"cCategoria": "1.01.02",
"nContaCorrente": 0
}
```

### ListarNFeTransp

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cteListarNFeRequest | [cteListarNFeRequest](#ctelistarnferequest) | ListarNFeTransp Request |

**Retorno:** cteListarNFeResponse — ListarNFeTransp Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 20
}
```

### StatusFatura

Retorna o Status da Fatura inclusa.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cteStatusFaturaRequest | [cteStatusFaturaRequest](#ctestatusfaturarequest) | StatusFatura Request |

**Retorno:** cteStatusFaturaResponse — StatusFatura Response

Exemplo de `param`:

```json
{
"cAppNome": "GeradorCTe",
"cAppVersao": "1.01.02",
"cAppId": "Cte01",
"nIdFaturamento": 0
}
```

## Tipos

### cteAverbacaoRequest

AverbacaoCTe Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAppNome | string(20) | sim | Nome do Aplicativo que emitiu o CT-e. Exemplo: GeradorCT-e |
| cAppVersao | string(20) | sim | Versão do Aplicativo que emitiu o CT-e. Exemplo: 1.02.01 |
| cAppId | string(100) | sim | Identificação do aplicativo que emitiu o CT-e. Exemplo: Maquina01 PS: Informe o código que identifica a instalação do aplicativo. Caso o cliente tenha 2 Emissores de CT-e instalados, ele deve indicar: "01" e "02" ou "10" e "20" ou ainda informar o Serial do HD da máquina. |
| cChaveCte | string(44) | sim | Chave do CT-e a ser importado. Apenas números com 44 digitos. |
| cXmlCteAverb | text | sim | Xml da Averbação do CT-e. Preechimento obrigatório. Antes de enviar, converta os seus seguintes caracteres: & para & > para > |
| cMd5CteAverb | string(32) | sim | MD5 do arquivo XML importado. Aplique o MD5 sobre o XML antes de realizar o consumo. |

### cteAverbacaoResponse

AverbacaoCTe Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdImportacao | integer | não | ID da Importação do CT-e. |
| nIdCte | integer | não | ID do CT-e gerado no Omie. |
| cChaveCte | string(44) | sim | Chave do CT-e a ser importado. Apenas números com 44 digitos. |
| cCodStatus | string(4) | não | Código do Status do processamento. |
| cDesStatus | text | não | Descrição do status de processamento. |

### cteCCRequest

CartaCorrecaoCTe Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAppNome | string(20) | sim | Nome do Aplicativo que emitiu o CT-e. Exemplo: GeradorCT-e |
| cAppVersao | string(20) | sim | Versão do Aplicativo que emitiu o CT-e. Exemplo: 1.02.01 |
| cAppId | string(100) | sim | Identificação do aplicativo que emitiu o CT-e. Exemplo: Maquina01 PS: Informe o código que identifica a instalação do aplicativo. Caso o cliente tenha 2 Emissores de CT-e instalados, ele deve indicar: "01" e "02" ou "10" e "20" ou ainda informar o Serial do HD da máquina. |
| cChaveCte | string(44) | sim | Chave do CT-e a ser importado. Apenas números com 44 digitos. |
| cXmlCteCC | text | sim | Xml da Carta de Correção do CT-e. Preechimento obrigatório. Antes de enviar, converta os seus seguintes caracteres: & para & > para > |
| cMd5CteCC | string(32) | sim | MD5 do arquivo XML importado. Aplique o MD5 sobre o XML antes de realizar o consumo. |

### cteCCResponse

CartaCorrecaoCTe Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdImportacao | integer | não | ID da Importação do CT-e. |
| nIdCte | integer | não | ID do CT-e gerado no Omie. |
| cChaveCte | string(44) | sim | Chave do CT-e a ser importado. Apenas números com 44 digitos. |
| cCodStatus | string(4) | não | Código do Status do processamento. |
| cDesStatus | text | não | Descrição do status de processamento. |

### cteCancelarRequest

CancelarCTe Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAppNome | string(20) | sim | Nome do Aplicativo que emitiu o CT-e. Exemplo: GeradorCT-e |
| cAppVersao | string(20) | sim | Versão do Aplicativo que emitiu o CT-e. Exemplo: 1.02.01 |
| cAppId | string(100) | sim | Identificação do aplicativo que emitiu o CT-e. Exemplo: Maquina01 PS: Informe o código que identifica a instalação do aplicativo. Caso o cliente tenha 2 Emissores de CT-e instalados, ele deve indicar: "01" e "02" ou "10" e "20" ou ainda informar o Serial do HD da máquina. |
| cChaveCte | string(44) | sim | Chave do CT-e a ser importado. Apenas números com 44 digitos. |
| cXmlCteCanc | text | sim | Xml de Cancelamento do CT-e. Preechimento obrigatório. Antes de enviar, converta os seus seguintes caracteres: & para & > para > |
| cMd5CteCanc | string(32) | sim | MD5 do arquivo XML importado. Aplique o MD5 sobre o XML antes de realizar o consumo. |

### cteCancelarResponse

CancelarCTe Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdImportacao | integer | não | ID da Importação do CT-e. |
| nIdCte | integer | não | ID do CT-e gerado no Omie. |
| cChaveCte | string(44) | sim | Chave do CT-e a ser importado. Apenas números com 44 digitos. |
| cCodStatus | string(4) | não | Código do Status do processamento. |
| cDesStatus | text | não | Descrição do status de processamento. |

### cteExcluirFatRequest

ExcluirFaturaCTe Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAppNome | string(20) | sim | Nome do Aplicativo que emitiu o CT-e. Exemplo: GeradorCT-e |
| cAppVersao | string(20) | sim | Versão do Aplicativo que emitiu o CT-e. Exemplo: 1.02.01 |
| cAppId | string(100) | sim | Identificação do aplicativo que emitiu o CT-e. Exemplo: Maquina01 PS: Informe o código que identifica a instalação do aplicativo. Caso o cliente tenha 2 Emissores de CT-e instalados, ele deve indicar: "01" e "02" ou "10" e "20" ou ainda informar o Serial do HD da máquina. |
| nIdFaturamento | integer | não | ID do faturamento do grupo de CT-es. |

### cteExcluirFatResponse

ExcluirFaturaCTe Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdFaturamento | integer | não | ID do faturamento do grupo de CT-es. |
| cCodStatus | string(4) | não | Código do Status do processamento. |
| cDesStatus | text | não | Descrição do status de processamento. |

### cteExcluirRequest

ExcluirCTe Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdCte | integer | não | ID do CT-e gerado no Omie. |

### cteExcluirResponse

ExcluirCTe Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cChaveCte | string(44) | sim | Chave do CT-e a ser importado. Apenas números com 44 digitos. |
| cCodStatus | string(4) | não | Código do Status do processamento. |
| cDesStatus | text | não | Descrição do status de processamento. |

### cteFaturarLoteRequest

FaturarLoteCTe Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAppNome | string(20) | sim | Nome do Aplicativo que emitiu o CT-e. Exemplo: GeradorCT-e |
| cAppVersao | string(20) | sim | Versão do Aplicativo que emitiu o CT-e. Exemplo: 1.02.01 |
| cAppId | string(100) | sim | Identificação do aplicativo que emitiu o CT-e. Exemplo: Maquina01 PS: Informe o código que identifica a instalação do aplicativo. Caso o cliente tenha 2 Emissores de CT-e instalados, ele deve indicar: "01" e "02" ou "10" e "20" ou ainda informar o Serial do HD da máquina. |
| nIdFaturamentoLote | integer | não | Id do faturamento. Para indicar o início de um novo lote envie 0 (zero) nesse campo. Como resposta você receberá o nIdFaturamento gerado pelo Omie automaticamente. Nos próximos envios informe o nIdFaturamento recebido para adicionar novos CTes ao lote. Para concluir o envio de CTes e gerar a fatura do lote informe "S" na tag cConcluirFatura. Na última chamada desse método você pode enviar apenas a tag cConcluirFatura. Opcionalmente, você pode enviar os CTes restantes. |
| cConcluirFatura | string CNPJCliente string 20(1) | não | CNPJ do Cliente. |
| cCategoria | string(20) | não | Código da Categoria para geração do título no financeiro. |
| nContaCorrente | integer | não | Id da Conta Corrente no Omie para a geração do título no financeiro. |
| dVencimento | string(10) | sim | Data de vencimento da fatura. Formato: dd/mm/aaaa. |
| nValorFatura | decimal | sim | Valor da Fatura. |
| cNumeroFatura | string(20) | não | Número da Fatura. |
| cListaChavesCTes | text itensFaturaLote itensFaturaLoteArray | não | Itens da Fatura. |
| departamentos | departamentosArray | não | Distribuição por Departamentos. |
| nCliente | integer | não | Código do Cliente para geração do título no financeiro. |

### cteFaturarLoteResponse

FaturarLoteCTe Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdFaturamentoLote | integer | não | Id do faturamento. Para indicar o início de um novo lote envie 0 (zero) nesse campo. Como resposta você receberá o nIdFaturamento gerado pelo Omie automaticamente. Nos próximos envios informe o nIdFaturamento recebido para adicionar novos CTes ao lote. Para concluir o envio de CTes e gerar a fatura do lote informe "S" na tag cConcluirFatura. Na última chamada desse método você pode enviar apenas a tag cConcluirFatura. Opcionalmente, você pode enviar os CTes restantes. |
| cCodStatus | string(4) | não | Código do Status do processamento. |
| cDesStatus | text | não | Descrição do status de processamento. |

### cteFaturarRequest

FaturarCTe Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAppNome | string(20) | sim | Nome do Aplicativo que emitiu o CT-e. Exemplo: GeradorCT-e |
| cAppVersao | string(20) | sim | Versão do Aplicativo que emitiu o CT-e. Exemplo: 1.02.01 |
| cAppId | string(100) | sim | Identificação do aplicativo que emitiu o CT-e. Exemplo: Maquina01 PS: Informe o código que identifica a instalação do aplicativo. Caso o cliente tenha 2 Emissores de CT-e instalados, ele deve indicar: "01" e "02" ou "10" e "20" ou ainda informar o Serial do HD da máquina. |
| CNPJCliente | string(20) | não | CNPJ do Cliente. |
| cCategoria | string(20) | não | Código da Categoria para geração do título no financeiro. |
| nContaCorrente | integer | não | Id da Conta Corrente no Omie para a geração do título no financeiro. |
| dVencimento | string(10) | sim | Data de vencimento da fatura. Formato: dd/mm/aaaa. |
| nValorFatura | decimal | sim | Valor da Fatura. |
| cNumeroFatura | string(20) | não | Número da Fatura. |
| itensFatura | itensFaturaArray | não | Itens da Fatura. |
| departamentos | departamentosArray | não | Distribuição por Departamentos. |
| nCliente | integer | não | Código do Cliente para geração do título no financeiro. |

### cteFaturarResponse

FaturarCTe Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdFaturamento | integer | não | ID do faturamento do grupo de CT-es. |
| cCodStatus | string(4) | não | Código do Status do processamento. |
| cDesStatus | text | não | Descrição do status de processamento. |

### cteImportarRequest

ImportarCTe Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAppNome | string(20) | sim | Nome do Aplicativo que emitiu o CT-e. Exemplo: GeradorCT-e |
| cAppVersao | string(20) | sim | Versão do Aplicativo que emitiu o CT-e. Exemplo: 1.02.01 |
| cAppId | string(100) | sim | Identificação do aplicativo que emitiu o CT-e. Exemplo: Maquina01 PS: Informe o código que identifica a instalação do aplicativo. Caso o cliente tenha 2 Emissores de CT-e instalados, ele deve indicar: "01" e "02" ou "10" e "20" ou ainda informar o Serial do HD da máquina. |
| cChaveCte | string(44) | sim | Chave do CT-e a ser importado. Apenas números com 44 digitos. |
| cXmlCte | text | sim | Xml do CT-e a ser importado. Antes de enviar, converta os seus seguintes caracteres: & para & > para > |
| cMd5Cte | string(32) | sim | MD5 do arquivo XML importado. Aplique o MD5 sobre o XML antes de realizar o consumo. |
| cCategoria | string(20) | não | Código da Categoria para geração do título no financeiro. |
| nContaCorrente | integer | não | Id da Conta Corrente no Omie para a geração do título no financeiro. |
| lNaoGerarCR | boolean | não | Não gerar título de contas a receber para o CT-e. Pode ser: true - inibe a geração do título de Contas a Receber no financeiro. false - Gera o ítulo de Contas a Receber no financeiro. O padrão é false. |
| nVendedor | integer | não | Código do Vendedor para geração do título no financeiro. |
| nProjeto | integer | não | Código do Projeto para geração do título no financeiro. |
| nCliente | integer | não | Código do Cliente para geração do título no financeiro. |
| cObs | text | não | Observações do CT-e para geração do título no financeiro. |
| pis_cst | string(2) | não | Código da Situação Tributária do PIS. |
| pis_aliquota | decimal | não | Alíquota do PIS. |
| cofins_cst | string(2) | não | Código da Situação Tributária do COFINS. |
| cofins_aliquota | decimal | não | Alíquota do COFINS. |
| departamentos | departamentosArray | não | Distribuição por Departamentos. |

### cteImportarResponse

ImportarCTe Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdImportacao | integer | não | ID da Importação do CT-e. |
| nIdCte | integer | não | ID do CT-e gerado no Omie. |
| cChaveCte | string(44) | sim | Chave do CT-e a ser importado. Apenas números com 44 digitos. |
| cCodStatus | string(4) | não | Código do Status do processamento. |
| cDesStatus | text | não | Descrição do status de processamento. |

### cteListarNFeRequest

ListarNFeTransp Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer nRegPorPagina integer dEmiInicial string(10) | não | Data de emissão inicial. |
| hEmiInicial | string(8) | não | Hora de emissão inicial. |
| dEmiFinal | string(10) | não | Data de emissão final. |
| hEmiFinal | string(8) | não | Hora de emissão final. |
| chNFe | string(44) | não | Chave da NF-e. |
| tpNF | string(1) | não | Tipo de nota fiscal. Pode ser: 0 - Entrada. 1 - Saída. |

### cteListarNFeResponse

ListarNFeTransp Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer nTotPaginas integer nRegistros integer nTotRegistros integer nfeEncontradas nfeEncontradasArray | não | Lista de NF-es encontradas. |

### cteStatusFaturaRequest

StatusFatura Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAppNome | string(20) | sim | Nome do Aplicativo que emitiu o CT-e. Exemplo: GeradorCT-e |
| cAppVersao | string(20) | sim | Versão do Aplicativo que emitiu o CT-e. Exemplo: 1.02.01 |
| cAppId | string(100) | sim | Identificação do aplicativo que emitiu o CT-e. Exemplo: Maquina01 PS: Informe o código que identifica a instalação do aplicativo. Caso o cliente tenha 2 Emissores de CT-e instalados, ele deve indicar: "01" e "02" ou "10" e "20" ou ainda informar o Serial do HD da máquina. |
| nIdFaturamento | integer | não | ID do faturamento do grupo de CT-es. |

### cteStatusFaturaResponse

StatusFatura Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAppNome | string(20) | sim | Nome do Aplicativo que emitiu o CT-e. Exemplo: GeradorCT-e |
| cAppVersao | string(20) | sim | Versão do Aplicativo que emitiu o CT-e. Exemplo: 1.02.01 |
| cAppId | string(100) | sim | Identificação do aplicativo que emitiu o CT-e. Exemplo: Maquina01 PS: Informe o código que identifica a instalação do aplicativo. Caso o cliente tenha 2 Emissores de CT-e instalados, ele deve indicar: "01" e "02" ou "10" e "20" ou ainda informar o Serial do HD da máquina. |
| cChaveCte | string(44) | sim | Chave do CT-e a ser importado. Apenas números com 44 digitos. |
| nCliente | integer | não | Código do Cliente para geração do título no financeiro. |
| cCategoria | string(20) | não | Código da Categoria para geração do título no financeiro. |
| nContaCorrente | integer | não | Id da Conta Corrente no Omie para a geração do título no financeiro. |
| nVendedor | integer | não | Código do Vendedor para geração do título no financeiro. |
| nValorCte | decimal | não | Valor do CT-e. Preechimento obrigatório. |
| nIdFaturamento | integer | não | ID do faturamento do grupo de CT-es. |
| dVencimento | string(10) | sim | Data de vencimento da fatura. Formato: dd/mm/aaaa. |
| dEmi | string(10) | não | Data de emissão da NF-e. |
| hEmi | string(8) | não | Hora de emissão da NF-e. |
| nQtdeCte | integer | não | Quantidade de CTe importadas |
| cExcluido | text | não | Indica se está excluido. |
| dExclusao | string(10) | não | Data de Exclusão. |
| cStatus | text | não | Status da Fatura. |

### cte_alterar_request

AlterarCte Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdCte | integer | não | ID do CT-e gerado no Omie. |
| cCategoria | string(20) | não | Código da Categoria para geração do título no financeiro. |
| nVendedor | integer | não | Código do Vendedor para geração do título no financeiro. |
| nProjeto | integer | não | Código do Projeto para geração do título no financeiro. |

### cte_alterar_response

AlterarCte Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdCte | integer | não | ID do CT-e gerado no Omie. |
| cCodStatus | string(4) | não | Código do Status do processamento. |
| cDesStatus | text | não | Descrição do status de processamento. |

### departamentos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idDepartamento | string(40) | sim | Código do departamento. (Gerado internamente, não é visualizado na tela) |
| vDepartamento | decimal | sim | Valor do departamento. Preenchimento obrigatório |
| pDepartamento | decimal | sim | Percentual do departamento. Preenchimento obrigatório |

### departamentosArray

Este parâmetro é um array do tipo departamentos

Lista de departamentos

### itensFatura

Itens da Fatura.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nSeq | integer | não | Sequencia do Item da Fatura. |
| cChaveCte | string(44) | sim | Chave do CT-e a ser importado. Apenas números com 44 digitos. |
| nValorCte | decimal | não | Valor do CT-e. Preechimento obrigatório. |

### itensFaturaArray

Este parâmetro é um array do tipo itensFatura

Lista de itensFatura

### itensFaturaLote

Itens da Fatura.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cChaveCte | string(44) | sim | Chave do CT-e a ser importado. Apenas números com 44 digitos. |
| nValorCte | decimal | não | Valor do CT-e. Preechimento obrigatório. |

### itensFaturaLoteArray

Este parâmetro é um array do tipo itensFaturaLote

Lista de itensFaturaLote

### nfeEncontradas

Lista de NF-es encontradas.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| emitCNPJ | string(14) | não | CNPJ do emitente da NF-e. |
| destCNPJ | string(11) | não | CNPJ do destinário da NF-e. |
| chNFe | string(44) | não | Chave da NF-e. |
| nProt | integer | não | Número do protocolo da NF-e. |
| dEmi | string(10) | não | Data de emissão da NF-e. |
| hEmi | string(8) | não | Hora de emissão da NF-e. |
| versao | string(5) | não | Versão do XML da NF-e. |
| tpNF | string(1) | não | Tipo de nota fiscal. Pode ser: 0 - Entrada. 1 - Saída. |
| vNF | decimal | não | Valor da nota fiscal. |
| cXmlNFe | text | não | XML da nota fiscal. |

### nfeEncontradasArray

Este parâmetro é um array do tipo nfeEncontradas

Lista de nfeEncontradas

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
