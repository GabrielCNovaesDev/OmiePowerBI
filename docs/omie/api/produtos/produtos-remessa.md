# Remessa de Produtos — `RemessaProduto`

> Fonte: https://app.omie.com.br/api/v1/produtos/remessa/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › Pedidos de Venda
- **Descrição:** Cria/edita uma NF de remessa de produto
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/remessa/`
- **Versão:** v1
- **Métodos:** `AlterarRemessa`, `ConsultarRemessa`, `DevolverRemessa`, `IncluirRemessa`, `ListarRemessas`, `StatusRemessa`

## Métodos

### AlterarRemessa

Altera uma remessa.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| remessas | [remessas](#remessas) | ConsultarRemessa Response |

**Retorno:** remessaStatus — AlterarRemessa Response

Exemplo de `param`:

```json
{
"cabec": {
"cCodIntRem": "",
"dPrevisao": "",
"nCodCli": 0,
"nCodRem": 0,
"nCodVend": ""
},
"email": {
"cEmail": ""
},
"frete": {
"cEspVol": "",
"cMarVol": "",
"cNumVol": "",
"cPlaca": "",
"cTpFrete": "",
"cUF": "",
"nCodTransp": 0,
"nPesoBruto": 0,
"nPesoLiq": 0,
"nQtdVol": 0,
"nValFrete": 0,
"nValOutras": 0,
"nValSeguro": 0
},
"agropecuario": {
"cNumReceita": "",
"cCpfResponsavel": "",
"nTipoGuia": 1,
"cUFGuia": "",
"cSerieGuia": "",
"nNumGuia": 1
},
"infAdic": {
"cCodCateg": "",
"cConsFinal": "",
"cContato": "",
"cDadosAdic": "",
"cNumCtr": "",
"cPedido": "",
"nCodProj": 0
},
"obs": {
"cObs": ""
},
"produtos": [
{
"cCodItInt": "",
"nCodIt": 0,
"nCodProd": 0,
"nQtde": 0,
"nValUnit": 0
}
]
}
```

### ConsultarRemessa

Consulta uma remessa.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| remessaChave | [remessaChave](#remessachave) | ConsultarRemessa Request |

**Retorno:** remessas — ConsultarRemessa Response

Exemplo de `param`:

```json
{
"nCodRem" : 0,
"cCodIntRem" : ""
}
```

### DevolverRemessa

| Parâmetro | Tipo | Descrição |
|---|---|---|
| remessaproduto_devolverremessa_request | [remessaproduto_devolverremessa_request](#remessaproduto_devolverremessa_request) | DevolverRemessa Request |

**Retorno:** remessaproduto_devolverremessa_response — DevolverRemessa Response

Exemplo de `param`:

```json
{
"nCodRem": 0,
"itens": [
{
"nIdProd": 0,
"nQuant": 0
}
]
}
```

### IncluirRemessa

Inclui uma nova remessa.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| remessas | [remessas](#remessas) | ConsultarRemessa Response |

**Retorno:** remessaStatus — AlterarRemessa Response

Exemplo de `param`:

```json
{
"cabec": {
"cCodIntRem": "",
"dPrevisao": "",
"nCodCli": 0,
"nCodRem": 0,
"nCodVend": ""
},
"email": {
"cEmail": ""
},
"frete": {
"cEspVol": "",
"cMarVol": "",
"cNumVol": "",
"cPlaca": "",
"cTpFrete": "",
"cUF": "",
"nCodTransp": 0,
"nPesoBruto": 0,
"nPesoLiq": 0,
"nQtdVol": 0,
"nValFrete": 0,
"nValOutras": 0,
"nValSeguro": 0
},
"agropecuario": {
"cNumReceita": "",
"cCpfResponsavel": "",
"nTipoGuia": 1,
"cUFGuia": "",
"cSerieGuia": "",
"nNumGuia": 1
},
"infAdic": {
"cCodCateg": "",
"cConsFinal": "",
"cContato": "",
"cDadosAdic": "",
"cNumCtr": "",
"cPedido": "",
"nCodProj": 0
},
"obs": {
"cObs": ""
},
"produtos": [
{
"cCodItInt": "",
"nCodIt": 0,
"nCodProd": 0,
"nQtde": 0,
"nValUnit": 0
}
]
}
```

### ListarRemessas

Lista as remessas cadastradas.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| remessaListarRequest | [remessaListarRequest](#remessalistarrequest) | ListarRemessas Request |

**Retorno:** remessaListarResponse — ListarRemessas Response

Exemplo de `param`:

```json
{
"nPagina": 1
}
```

### StatusRemessa

Retorna o status da remessa.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| remessaStatusRequest | [remessaStatusRequest](#remessastatusrequest) | StatusRemessa Request |

**Retorno:** remessaStatusResponse — StatusRemessa Response

Exemplo de `param`:

```json
{
"nCodRem": 0,
"cCodIntRem": ""
}
```

## Tipos

### CBS

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nAliqCbs | decimal | não | Alíquota da CBS. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal. |
| nPercDiferimentoCbs | decimal | não | Percentual do diferimento - CBS. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal. |
| nPercReducaoCbs | decimal | não | Percentual da redução de alíquota - CBS. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal . |
| nValDiferimentoCbs | decimal | não | Valor do diferimento - CBS. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal. |
| nValCbs | decimal | não | Valor da CBS. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal. |

### COFINS

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cSitTribCOFINS | string(2) | não | Situação Tributária do COFINS |
| cTpCalcCOFINS | string(1) | não | Tipo de Cálculo para obter o COFINS |
| nBCCOFINS | decimal | não | Base de Cálculo do COFINS |
| nAliqCOFINS | decimal | não | Alíquota do COFINS (%) |
| nQtdUTCOFINS | decimal | não | Qtd Unidades Tributáveis |
| nVaCOFINSSUT | decimal | não | Valor do COFINS Unid. Tributável |
| nValCOFINS | decimal | não | Valor do COFINS |

### IBS

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nAliqIbsUf | decimal | não | Alíquota do IBS de competência das UF. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal atribuído. |
| nPercDiferimentoIbsUf | decimal | não | Percentual do Diferimento - IBS UF. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal atribuído. |
| nPercReducaoIbsUf | decimal | não | Percentual da redução de alíquota - IBS UF. Não deve ser informado na Inclusão/Alteração. Campos disponíveis apenas para consulta. Para os métodos de inclusão e alteração, esses campos serão alimentados conforme cenário fiscal. |
| nValDiferimentoIbsUf | decimal | não | Valor do Diferimento - IBS UF. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal. |
| nValIbsUf | decimal | não | Valor do IBS de competência da UF. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal.. |
| nAliqIbsMun | decimal | não | Alíquota do IBS de competência do Município. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal. |
| nPercDiferimentoIbsMun | decimal | não | Percentual do diferimento - UBS Município. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal. |
| nPercReducaoIbsMun | decimal | não | Percentual da redução de alíquota - IBS Município. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal. |
| nValDiferimentoIbsMun | decimal | não | Valor do Diferimento - IBS Município. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal. |
| nValIbsMun | decimal | não | Valor do IBS de competência do Município. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal. |
| nValIbs | decimal | não | Valor total do IBS. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal. |

### IBS_CBS

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCstIbsCbs | string(3) | não | Código de Situação Tributária do IBS e CBS. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal. |
| cClassTrib | string(6) | não | Código de Classificação Tributária do IBS e CBS. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal. |
| nBaseIbsCbs | decimal | não | Base de cálculo do IBS e CBS. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal. |

### ICMS

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cSitTrib | string(2) | não | Situação Tributária do ICMS |
| cOrigem | string(1) | não | Origem |
| cModBC | string(1) | não | Modalidade da BC do ICMS |
| nRedBC | decimal | não | Redução da BC do ICMS (%) |
| nBC | decimal | não | Base de Calculo do ICMS |
| nAliq | decimal | não | Alíquota de ICMS |
| nValor | decimal | não | Valor do ICMS |

### ICMS_SN

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cSitTribSN | string(3) | não | Situação Tributária do ICMS |
| cOrigem | string(1) | não | Origem |
| nAliqSN | decimal | não | Alíq. de Cálculo de Crédito (%) |
| nCredSN | decimal | não | Crédito do ICMS Aproveitado |
| nBCSN | decimal | não | Base de Calculo do ICMS |
| nValorSN | decimal | não | Valor do ICMS |

### ICMS_ST

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cModBCST | string(1) | não | Modalidade da Base de Cálculo do ICMS Substituição Tributária |
| nMargVrAd | decimal | não | Margem de Valor Adicionado (%) |
| nRedBCST | decimal | não | Redução da BC do ICMS ST (%) |
| nBCST | decimal | não | Base de Cálculo do ICMS ST |
| nAliqST | decimal | não | Alíquota do ICMS ST (%) |
| nAliqOP | decimal | não | Alíq. do ICMS Oper. Própria (%) |
| nValorST | decimal | não | Valor do ICMS ST |

### IPI

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cSitTribIPI | string(2) | não | Situação Tributária do IPI |
| cTpCalcIPI | string(1) | não | Tipo de Cálculo para obter o IPI |
| nBCIPI | decimal | não | Base de Cálculo do IPI |
| cEnqIPI | text | não | Enquadramento do IPI |
| nAliqIPI | decimal | não | Alíquota do IPI (%) |
| nQtdUTIPI | decimal | não | Qtd Unidades Tributáveis |
| nValIPIUT | decimal | não | Valor do IPI por Unid. Tributável |
| nValIPI | decimal | não | Valor do IPI |

### ListaNfe

Lista de NF-es geradas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nNumLote | integer | não | Número do lote da NF-e |
| cStatusLote | string(3) | não | Status do Lote da NF-e. |
| nRecibo | integer | não | Recibo |
| contingencia | string(1) | não | NF-e emitida em contingência |
| cNumNFe | string(10) | não | Número da NF-e gerada |
| cSerieNFe | string(5) | não | Série da NF-e |
| cStatusNFe | string(44) | não | Status da NF-e |
| cChaveNFe | string(44) | não | Chave de Acesso da NF-e |
| nProtocolo | integer | não | Número do Protocolo |
| cTipo | string(1) | não | Tipo de Emissão. Pode ser: E - Entrada S - Saída |
| dtEmissao | string(10) | não | Data da Emissão da NF-e |
| hrEmissao | string(8) | não | Hora da Emissão da NF-e |
| dtFatura | string(10) | não | Data do faturamento |
| hrFatura | string(8) | não | Hora de Faturamento |
| dtSaida | string(10) | não | Data de Saída |
| hrSaida | string(8) | não | Hora de Saída da NF-e |
| mensagens | mensagensArray | não | Mensagens de Erros |
| cXmlDistribuicao | text | não | XML de distribuição da NF-e |
| cDanfe | text | não | Link para o DANFE da NF-e gerada. |

### ListaNfeArray

Este parâmetro é um array do tipo ListaNfe

Lista de ListaNfe

### PIS

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cSitTribPIS | string(2) | não | Situação Tributária doPIS |
| cTpCalcPIS | string(1) | não | Tipo de Cálculo para obter o PIS |
| nBCPIS | decimal | não | Base de Cálculo do PIS |
| nAliqPIS | decimal | não | Alíquota do PIS (%) |
| nQtdUTPIS | decimal | não | Qtd Unidades Tributáveis |
| nValPISUT | decimal | não | Valor do PIS por Unid. Tributável |
| nValPIS | decimal | não | Valor do PIS |

### TRIB_REG

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCstIbsCbsReg | string(3) | não | Código da Situação Tributária do IBS e CBS (Tributação Regular). Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal. |
| cClassTribReg | string(6) | não | Código de Classificação Tributária do IBS e CBS (Tributação Regular). Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal. |
| nAliqIbsUfReg | decimal | não | Valor da alíquota do IBS da UF na tributação regular. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal. |
| nAliqIbsMunReg | decimal | não | Valor da alíquota do IBS do Município na tributação regular. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal. |
| nAliqCbsReg | decimal | não | Valor da alíquota da CBS na tributação regular. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal. |
| nValIbsUfReg | decimal | não | Valor do Tributo do IBS da UF na tributação regular. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal. |
| nValIbsMunReg | decimal | não | Valor do Tributo do IBS do Município na tributação regular. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal. |
| nValCbsReg | decimal | não | Valor do Tributo da CBS na tributação regular. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal. |

### agropecuario

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cNumReceita | string(20) | não | Número da receita ou receituário do agrotóxico/defensivo agrícola |
| cCpfResponsavel | string(14) | não | CPF do responsá¡vel técnico legalmente habilitado |
| nTipoGuia | integer | não | Tipo da Guia 1 - Corresponde ao GTA 2 - Corresponde ao TTA 3 - Corresponde ao DTA 4 - Corresponde ao ATV 5 - Corresponde ao PTV 6 - Corresponde ao GTV 7 - Corresponde ao Guia Florestal (DOF, SisFlora - PA e MT, SIAM - MG) |
| cUFGuia | string(2) | não | UF de emissão da Guia |
| cSerieGuia | string(9) | não | Número de série da guia |
| nNumGuia | integer | não | Número da guia |

### cabec

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodRem | integer | não | Código da Remessa no Omie |
| cCodIntRem | string(60) | não | Código de Integração da Remessa |
| nCodCli | integer | não | Código do Cliente |
| cCodIntCli | string(60) | não | Código de Integração do Cliente |
| dPrevisao | string(10) | não | Data da Previsão |
| nCodVend | integer | não | Código do Vendedor |
| cNumeroRemessa | string(15) | não | Número da Remessa exibido na tela. |
| codigo_cenario_impostos | integer | não | Código do cenário de impostos. Se não informado, será assumido o cenário padrão. |
| cCancelado | string(1) | não | Indica se a remessa está cancelada (S/N). Utilizado apenas nos métodos de Consulta/Listagem. |

### email

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cEmail | text | não | E-Mail do cliente |

### frete

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTransp | integer | não | Código da Transportadora |
| cTpFrete | string(1) | não | Tipo de Frete Pode ser: 0 - Contratação do Frete por conta do Remetente (CIF) 1 - Contratação do Frete por conta do Destinatário (FOB) 2 - Contratação do Frete por conta de Terceiros 3 - Transporte Próprio por conta do Remetente 4 - Transporte Próprio por conta do Destinatário 9 - Sem Ocorrência de Transporte |
| cPlaca | string(7) | não | Placa do Veículo |
| cUF | string(2) | não | UF da Placa |
| nQtdVol | integer | não | Quantidade de Volumes |
| cEspVol | string(60) | não | Espécie de Volume. Campo livre, podendo ser o tipo de carga, como: caixa, fardo, palete, entre outros. |
| cMarVol | string(60) | não | Marca dos Volumes |
| cNumVol | string(60) | não | Numeração dos Volumes |
| nPesoLiq | decimal | não | Peso Liquído (Kg) |
| nPesoBruto | decimal | não | Peso Bruto (Kg) |
| nValFrete | decimal | não | Valor do Frete |
| nValSeguro | decimal | não | Valor do Seguro |
| nValOutras | decimal | não | Valor de Outras Despesas Acessórias |

### infAdic

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodCateg | string(20) | não | Código da Categoria |
| cContato | string(100) | não | Contato |
| nCodProj | integer | não | Código do Projeto |
| cPedido | string(30) | não | Número do Pedido do cliente |
| cNumCtr | string(20) | não | Número do Contrato de Venda |
| cDadosAdic | text | não | Dados Adicionais para a Nota Fiscal |
| cConsFinal | string(1) | não | Nota Fiscal para Consumidor Final (S/N) |
| outros_detalhes | outros_detalhes | não | Outros detalhes da NF-e. |
| nfRelacionada | nfRelacionada | não | Detalhes da NF referenciada. |

### infAdicItem

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPesoLiq | decimal | não | Peso Liquído (Kg) |
| nPesoBruto | decimal | não | Peso Bruto (Kg) |
| nAliqIBPT | decimal | não | Alíquota IBPT |
| cPedCompra | string(15) | não | Número do Pedido de Compra |
| nItemPedCompra | integer | não | Item do Pedido de Compra |
| cInfItemNF | text | não | Informações para a Nota Fiscal |
| cNaoMovEstoque | string(1) | não | Não gerar a saída de estoque deste item ao emitir a NF-e (S/N) |
| codigo_cenario_impostos_item | integer | não | Código do cenário fiscal de impostos. |
| codigo_local_estoque_entrada | integer | não | Código do Local do Estoque de Entrada. |
| numero_recopi | string(20) | não | Número do registro gerado pelo sistema RECOPI Nacional (Reconhecimento e Controle das Operações com Papel Imune). |
| codigo_benef | string(10) | não | Código de Beneficiário Fiscal na UF aplicado ao item. |

### itens

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdProd | integer | sim | Id do produto. |
| nQuant | integer | não | Quantidade do item a ser devolvida. Caso não seja preenchida será feita a devolução integral do produto. |

### itensArray

Este parâmetro é um array do tipo itens

Lista de itens

### lote_validade

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdLote | integer | não | Id do Lote do produto. Obrigatório quando o produto possui controle de lote e o método do consumo do lote está definido como 'Manual' nas configurações.. |
| nQtdLote | decimal | não | Informe aqui a quantidade do Lote para o produto. É obrigatório quando o produto possui controle de lote e o método do consumo do lote está definido como 'Manual' nas configurações. |

### lote_validadeArray

Este parâmetro é um array do tipo lote_validade

Lista de lote_validade

### mensagens

Mensagens de Erros

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodigo | text | não | Código da mensagem de erro/aviso |
| cDescricao | text | não | Descrição da mensagem de erro/aviso. |
| cCorrecao | text | não | Correção da descrição de mensagem de erro/aviso. |

### mensagensArray

Este parâmetro é um array do tipo mensagens

Lista de mensagens

### nfRelacionada

Detalhes da NF referenciada.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cChaveRef | string(44) | não | Chave da NF-e (ou NFC-e ou SAT) Relacionada. |
| nNFRef | string(9) | não | Número da Nota Fiscal Nota Fiscal Relacionada Modelo 1/1A |
| cSerieRef | string(3) | não | Série da NF Referenciada. Nota Fiscal Relacionada Modelo 1/1A |
| dtEmissaoRef | string(10) | não | Data de emissão da NF Referenciada. Nota Fiscal Relacionada Modelo 1/1A |
| cnpjEmitRef | string(20) | não | CNPJ da Emitente da NF Referenciada. Nota Fiscal Relacionada Modelo 1/1A |
| cUfRef | string(2) | não | Estado do Emitente da NF Referenciada. Nota Fiscal Relacionada Modelo 1/1A |
| nNfPR | string(9) | não | Número da Nota Fiscal relacionada do Produtor Rural. Nota Fiscal Relacionada do Produtor Rural |
| cSeriePR | string(3) | não | Série da NF do Produtor Rural. Nota Fiscal Relacionada do Produtor Rural |
| dtEmissaoPR | string(10) | não | Data de emissão da NF do Produtor Rural. Nota Fiscal Relacionada do Produtor Rural |
| cnpjPR | string(20) | não | CNPJ/CPF do Produtor Rural. Nota Fiscal Relacionada do Produtor Rural |
| InscrEstPR | string(20) | não | Inscrição Estadual do Produtor Rural. Nota Fiscal Relacionada do Produtor Rural |
| cUfPR | string(2) | não | Estado do Produtor Rural. Nota Fiscal Relacionada do Produtor Rural |
| nCOORef | string(6) | não | Número do COO - Contador de Ordem de Operação. Cupom Fiscal Relacionado |
| nECFRef | string(3) | não | Número de Ordem Sequencial do ECF. |
| indPresenca | string(1) | não | Indicador de Presença da Operação. 1 - Operação presencial. 2 - Operação não presencial, pela Internet. 3 - Operação não presencial, Teleatendimento. 4 - NFC-e em operação com entrega a domicílio. 5 - Operação presencial, fora do estabelecimento. 9 - Operação não presencial, outros. Se não informado, utilizaremos automaticamente o "9 - Outros". Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| indIntermediario | string(1) | não | Indicador de Intermediador. Esta informação deverá ser enviada quando se tratar de uma operação não presencial. Opções disponíveis: 0=Operação sem intermediador(em site ou plataforma própria) 1=Operação em site ou plataforma de terceiros(intermediadores/marketplace) Se não informado, utilizaremos automaticamente a opção "0-Operação sem intermediador(em site ou plataforma própria)". Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| cnpjIntermediario | string(20) | não | CNPJ do Intermediador. Preencimento obrigatório caso o Indicador de Intermediador seja igual a opção "1-Operação em site ou plataforma de terceiros(intermediadores/marketplace)". Este campo representa o CNPJ do Intermediador da Transação. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| identIntermediario | string(60) | não | Identificação no Intermediador. Este identificador pode ser o nome do usuário ou identificação do perfil do vendedor no site do intermediador. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| nrProdutorRural | nrProdutorRuralArray | não | Outras notas de produtor rural relacionadas |
| nrNF | nrNFArray | não | Outras NF-e, NFC-e ou SAT relacionadas |
| nrCupomFiscal | nrCupomFiscalArray | não | Outros cupons fiscais relacionados |
| nrModelo1_1A | nrModelo1_1AArray | não | Outras notas modelo 1/1A relacionadas |
| cSigNFRef | string(1) | não | Manter o sigilo da NF-e referenciada. Preencher com "S" ou "N". Default "N" |

### nrCupomFiscal

Outros cupons fiscais relacionados

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAcaoItem | string(1) | não | Ação a ser realizada no item na alteração. Pode ser: "I" - Incluir o item. "E" - Excluir o item. |
| nrCOO | string(6) | não | Contador de Ordem de Operação (COO) |
| nrNumeroECF | string(3) | não | Número do ECF |

### nrCupomFiscalArray

Este parâmetro é um array do tipo nrCupomFiscal

Lista de nrCupomFiscal

### nrModelo1_1A

Outras notas modelo 1/1A relacionadas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAcaoItem | string(1) | não | Ação a ser realizada no item na alteração. Pode ser: "I" - Incluir o item. "E" - Excluir o item. |
| nrNumero | string(9) | não | Número da NF relacionada |
| nrSerie | string(3) | não | Série da NF relacionada |
| nrDtEmissao | string(10) | não | Data de emissão da NF relacionada |
| nrCnpjCpf | string(20) | não | CNPJ/CPF do emitente da NF relacionada |
| nrUF | string(2) | não | Unidade federativa do emitente da NF relacionada |

### nrModelo1_1AArray

Este parâmetro é um array do tipo nrModelo1_1A

Lista de nrModelo1_1A

### nrNF

Outras NF-e, NFC-e ou SAT relacionadas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAcaoItem | string(1) | não | Ação a ser realizada no item na alteração. Pode ser: "I" - Incluir o item. "E" - Excluir o item. |
| nrChave | string(44) | não | Chave da NF-e, NFC-e ou SAT relacionada |

### nrNFArray

Este parâmetro é um array do tipo nrNF

Lista de nrNF

### nrProdutorRural

Outras notas de produtor rural relacionadas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAcaoItem | string(1) | não | Ação a ser realizada no item na alteração. Pode ser: "I" - Incluir o item. "E" - Excluir o item. |
| nrNumero | string(9) | não | Número da NF relacionada |
| nrSerie | string(3) | não | Série da NF relacionada |
| nrDtEmissao | string(10) | não | Data de emissão da NF relacionada |
| nrCnpjCpf | string(20) | não | CNPJ/CPF do emitente da NF relacionada |
| nrIE | string(20) | não | Inscrição Estadual do emitente da NF relacionada |
| nrUF | string(2) | não | Unidade federativa do emitente da NF relacionada |

### nrProdutorRuralArray

Este parâmetro é um array do tipo nrProdutorRural

Lista de nrProdutorRural

### obs

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cObs | text | não | Observações da Remessa |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### outros_detalhes

Outros detalhes da NF-e.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cNatOperacaoOd | string(60) | não | Natureza da Operação. Informação localizada na Aba "Informações Adicionais" da Remessa |
| cIndicadorOd | string(1) | não | Indicador de Presença da Operação. 1 - Operação presencial. 2 - Operação não presencial, pela Internet. 3 - Operação não presencial, Teleatendimento. 4 - NFC-e em operação com entrega a domicílio. 9 -Operação não presencial, outros. Se não informado, utilizaremos automaticamente o "9 - Outros". Informação localizada na Aba "Informações Adicionais" da Remessa |
| cIndicadorIntOd | string(1) | não | Indicador de Intermediador. Esta informação deverá ser enviada quando se tratar de uma operação não presencial. Opções disponíveis: 0=Operação sem intermediador(em site ou plataforma própria) 1=Operação em site ou plataforma de terceiros(intermediadores/marketplace) Se não informado, utilizaremos automaticamente a opção "0-Operação sem intermediador(em site ou plataforma própria)". Informação localizada na Aba "Informações Adicionais" da Remessa |
| cCnpjIntOd | string(20) | não | CNPJ do Intermediador. Preencimento obrigatório caso o Indicador de Intermediador seja igual a opção "1-Operação em site ou plataforma de terceiros(intermediadores/marketplace)". Este campo representa o CNPJ do Intermediador da Transação. Informação localizada na Aba "Informações Adicionais" da Remessa |
| cIdentificadorIntOd | string(60) | não | Identificação no Intermediador. Este identificador pode ser o nome do usuário ou identificação do perfil do vendedor no site do intermediador. Informação localizada na Aba "Informações Adicionais" da Remessa |
| dDataSaidaOd | string(10) | não | Data de Saída. Informação localizada na Aba "Informações Adicionais" da Remessa |
| cHoraSaidaOd | string(8) | não | Hora de Saída. Informação localizada na Aba "Informações Adicionais" da Remessa |
| cCnpjCpfOd | string(20) | não | CNPJ / CPF (do recebedor). Informação localizada na Aba "Informações Adicionais" da Remessa |
| cNomeOd | string(60) | não | Nome / Razão Social. Informação localizada na Aba "Informações Adicionais" da Remessa |
| cInscrEstadualOd | string(20) | não | Inscrição Estadual. Informação localizada na Aba "Informações Adicionais" da Remessa |
| cEnderecoOd | string(60) | não | Endereço. Informação localizada na Aba "Informações Adicionais" da Remessa |
| cNumeroOd | string(10) | não | Número do endereço. Informação localizada na Aba "Informações Adicionais" da Remessa |
| cComplementoOd | string(60) | não | Complemento do endereço. Informação localizada na Aba "Informações Adicionais" da Remessa |
| cBairroOd | string(60) | não | Bairro. Informação localizada na Aba "Informações Adicionais" da Remessa |
| cEstadoOd | string(2) | não | Estado. Informação localizada na Aba "Informações Adicionais" da Remessa |
| cCidadeOd | string(40) | não | Cidade. Utilize o padrão: CIDADE (UF), como no exemplo: "SAO PAULO (SP)" Informação localizada na Aba "Informações Adicionais" da Remessa. Utilize a tag "cCod" do método "PesquisarCidades" da API /api/v1/geral/cidades/ para obter essa informação. |
| cCEPOd | string(10) | não | CEP. Informação localizada na Aba "Informações Adicionais" da Remessa |
| cSepararEnderecoOd | string(1) | não | Separar endereço. Valores possível S ou N, sendo N o padrão. Quando igual S separa do endereço o número o e complemento, caso existirem. |
| cTelefoneOd | string(15) | não | Telefone. Informação localizada na Aba "Informações Adicionais" da Remessa |
| cCnpjCpfOdRet | string(20) | não | CPF/CNPJ (Local de Retirada). Preencimento opcional quando a mercadoria não está com o Emitente e deve ser retirada em outro local. Este campo representa o CPF/CNPJ do responsável pela retirada da mercadoria. Informação localizada na Aba "Informações Adicionais" da Remessa |
| cNomeOdRet | string(60) | não | Nome / Razão Social (Local de Retirada). Informação localizada na Aba "Informações Adicionais" da Remessa |
| cInscrEstadualOdRet | string(20) | não | Inscrição Estadual (Local de Retirada). Informação localizada na Aba "Informações Adicionais" da Remessa |
| cEnderecoOdRet | string(60) | não | Endereço (Local de Retirada). Informação localizada na Aba "Informações Adicionais" da Remessa |
| cNumeroOdRet | string(10) | não | Número do endereço (Local de Retirada). Informação localizada na Aba "Informações Adicionais" da Remessa |
| cComplementoOdRet | string(60) | não | Complemento do endereço (Local de Retirada). Informação localizada na Aba "Informações Adicionais" da Remessa |
| cBairroOdRet | string(60) | não | Bairro (Local de Retirada). Informação localizada na Aba "Informações Adicionais" da Remessa |
| cEstadoOdRet | string(2) | não | Estado (Local de Retirada). Informação localizada na Aba "Informações Adicionais" da Remessa |
| cCidadeOdRet | string(40) | não | Cidade (Local de Retirada). Utilize o padrão: CIDADE (UF), como no exemplo: "SAO PAULO (SP)" Informação localizada na Aba "Informações Adicionais" da Remessa. Utilize a tag "cCod" do método "PesquisarCidades" da API /api/v1/geral/cidades/ para obter essa informação. |
| cCEPOdRet | string(10) | não | CEP (Local de Retirada). Informação localizada na Aba "Informações Adicionais" da Remessa |
| cSepararEnderecoOdRet | string(1) | não | Separar endereço. Valores possível S ou N, sendo N o padrão. Quando igual S separa do endereço o número o e complemento, caso existirem. |
| cTelefoneOdRet | string(15) | não | Telefone (Local de Retirada). Informação localizada na Aba "Informações Adicionais" da Remessa |

### produtos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodIt | integer | não | Código do item da remessa |
| cCodItInt | string(30) | não | Código de Integração do Item |
| nCodProd | integer | não | Código do Produto |
| cCodProdInt | string(60) | não | Código de Integração do Produto |
| cCFOP | string(10) | não | Código da CFOP |
| nQtde | decimal | não | Quantidade |
| nValUnit | decimal | não | Valor do Item |
| cNCM | string(13) | não | Código NCM |
| cEAN | string(14) | não | Código EAN (GTIN) |
| nDesconto | decimal | não | Valor do Desconto |
| ICMS | ICMS ICMS_ST ICMS_ST ICMS_SN ICMS_SN IPI IPI PIS PIS COFINS COFINS infAdicItem infAdicItem | não | Informações Adicionais da Remessa |
| cCest | text | não | CEST |
| rastreabilidade | rastreabilidade | não | Rastreabilidade do produto |
| lote_validade | lote_validadeArray | não | Informações referentes ao lote e validade do produto. A tag só deve ser informada se o produto possuir controle de lote e se a intenção é informar os lotes "manualmente" por API. |
| codigo_local_estoque | integer | não | Código do Local do Estoque. Caso não preenchido assumirá o Local de Estoque padrão. |
| reservado | string(1) | não | Indica se o item está com o estoque reservado [S/N] |

### produtosArray

Este parâmetro é um array do tipo produtos

Lista de produtos

### rastreabilidade

Rastreabilidade do produto

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| numeroLote | string(20) | não | Número do Lote |
| qtdeProdutoLote | decimal | não | Quantidade de Produto |
| dataFabricacaoLote | string(10) | não | Data de Fabricação/Produção |
| dataValidadeLote | string(10) | não | Data de Validade |
| codigoAgregacaoLote | string(20) | não | Código de Agregação |

### remessaCabec

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodRem | integer | não | Código da Remessa no Omie |
| cCodIntRem | string(60) | não | Código de Integração da Remessa |
| nCodCli | integer | não | Código do Cliente |
| cCodIntCli | string(60) | não | Código de Integração do Cliente |
| dPrevisao | string(10) | não | Data da Previsão |
| nCodVend | integer | não | Código do Vendedor |
| cNumeroRemessa | string(15) | não | Número da Remessa exibido na tela. |
| codigo_cenario_impostos | integer | não | Código do cenário de impostos. Se não informado, será assumido o cenário padrão. |
| cCancelado | string(1) | não | Indica se a remessa está cancelada (S/N). Utilizado apenas nos métodos de Consulta/Listagem. |

### remessaCadastro

ConsultarRemessa Response

### remessaChave

ConsultarRemessa Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodRem | integer | não | Código da Remessa no Omie |
| cCodIntRem | string(60) | não | Código de Integração da Remessa |

### remessaListarRequest

ListarRemessas Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer nRegistrosPorPagina integer cOrdenarPor string dtAltDe string 10 dtAltAte string 10 hrAltDe string 8(100) | não | Filtra os registros a partir da hora específicada. |
| hrAltAte | string(8) | não | Filtra os registros até a hora específicada. |
| nIdCliente | integer | não | Filtra os registros do cliente específicado. |
| cExibirDetalhes | string(1) | não | Exibir os detalhes da remessa. Preencher com "S" ou "N". |
| faturada | string(1) | não | Nota Fiscal foi faturada. Preencher com "S" ou "N". |

### remessaListarResponse

ListarRemessas Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer nTotalPaginas integer nRegistros integer nTotalRegistros integer remessas remessasArray | não | ConsultarRemessa Response |

### remessaStatus

AlterarRemessa Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodRem | integer | não | Código da Remessa no Omie |
| cCodIntRem | string(60) | não | Código de Integração da Remessa |
| cCodStatus | string(4) | não | Código do Status |
| cDesStatus | text | não | Descrição do Status da Remessa |
| cNumeroRemessa | string(15) | não | Número da Remessa exibido na tela. |

### remessaStatusRequest

StatusRemessa Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodRem | integer | não | Código da Remessa no Omie |
| cCodIntRem | string(60) | não | Código de Integração da Remessa |

### remessaStatusResponse

StatusRemessa Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodRem | integer | não | Código da Remessa no Omie |
| cCodIntRem | string(60) | não | Código de Integração da Remessa |
| cNumeroRemessa | string(15) | não | Número da Remessa exibido na tela. |
| cancelada | string(1) | não | NF-e Cancelada? |
| faturada | string(1) | não | Nota Fiscal foi faturada. Preencher com "S" ou "N". |
| cAmbiente | string nValorTotal decimal(1) | não | Valor total da remessa |
| ListaNfe | ListaNfeArray | não | Lista de NF-es geradas |

### remessaproduto_devolverremessa_request

DevolverRemessa Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodRem | integer | não | Código da Remessa no Omie |
| itens | itensArray | não | Informações dos itens que serão devolvidos. Caso essa tag não seja preenchida será realizado a devolução integral de todos os itens da remessa. |

### remessaproduto_devolverremessa_response

DevolverRemessa Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdDevolucao | integer | não | ID da devolução. |
| cCodStatus | string(4) | não | Código do Status |
| cDesStatus | text | não | Descrição do Status da Remessa |

### remessas

ConsultarRemessa Response

### remessasArray

Este parâmetro é um array do tipo remessas

Lista de remessas
