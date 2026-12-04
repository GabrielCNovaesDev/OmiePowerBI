# Nota de Entrada — `NotaEntrada`

> Fonte: https://app.omie.com.br/api/v1/produtos/notaentrada/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Compras, Estoque e Produção
- **Descrição:** Cria/EditaConsulta Notas de Entrada
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/notaentrada/`
- **Versão:** v1
- **Métodos:** `AlterarNotaEnt`, `ConsultarNotaEnt`, `ExcluirNotaEnt`, `IncluirNotaEnt`, `ListarNotaEnt`, `StatusNotaEnt`

## Métodos

### AlterarNotaEnt

Alterar nota de entrada.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| neAlterarRequest | [neAlterarRequest](#nealterarrequest) | AlterarNotaEnt Request |

**Retorno:** neAlterarResponse — AlterarNotaEnt Response

Exemplo de `param`:

```json
{
"cabec": {
"nCodNotaEnt": 112233,
"dPrevisao": "22/10/2026"
}
}
```

### ConsultarNotaEnt

Consultar nota de entrada.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| neConsultarRequest | [neConsultarRequest](#neconsultarrequest) | ConsultarNotaEnt Request |

**Retorno:** neConsultarResponse — ConsultarNotaEnt Response

Exemplo de `param`:

```json
{
"nCodNotaEnt": 112233
}
```

### ExcluirNotaEnt

Excluir nota de entrada.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| neExcluirRequest | [neExcluirRequest](#neexcluirrequest) | ExcluirNotaEnt Request |

**Retorno:** neExcluirResponse — ExcluirNotaEnt Response

Exemplo de `param`:

```json
{
"nCodNotaEnt": 112233
}
```

### IncluirNotaEnt

Incluir nota de entrada.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| neIncluirRequest | [neIncluirRequest](#neincluirrequest) | IncluirNotaEnt Request |

**Retorno:** neIncluirResponse — IncluirNotaEnt Response

Exemplo de `param`:

```json
{
"cabec": {
"nCodCli": 123456,
"dPrevisao": "20/10/2026",
"cCodParc": "999"
},
"produtos": {
"nCodProd": 654321,
"cCFOP": "1102",
"nQtde": 10,
"nValUnit": 25.5
}
}
```

### ListarNotaEnt

Listagem de nota de entrada.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| neListarRequest | [neListarRequest](#nelistarrequest) | ListarNotaEnt Request |

**Retorno:** neListarResponse — ListarNotaEnt Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegistrosPorPagina": 20
}
```

### StatusNotaEnt

Status de nota de entrada.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| neStatusRequest | [neStatusRequest](#nestatusrequest) | StatusNotaEnt Request |

**Retorno:** neStatusResponse — StatusNotaEnt Response

Exemplo de `param`:

```json
{
"nCodNotaEnt": 112233
}
```

## Tipos

### CBS

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nAliqCbs | decimal | não | Alíquota da CBS. |
| nPercDiferimentoCbs | decimal | não | Percentual do diferimento - CBS. |
| nPercReducaoCbs | decimal | não | Percentual da redução de alíquota - CBS. |
| nValDiferimentoCbs | decimal | não | Valor do diferimento - CBS. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será calculado automaticamente. |
| nValCbs | decimal | não | Valor da CBS. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será calculado automaticamente. |

### COFINS

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cSitTribCOFINS | string(2) | não | Situação Tributária do COFINS. |
| cTpCalcCOFINS | string(1) | não | Tipo de Cálculo para obter o COFINS. |
| nBCCOFINS | decimal | não | Base de Cálculo do COFINS. |
| nAliqCOFINS | decimal | não | Alíquota do COFINS (%). |
| nQtdUTCOFINS | decimal | não | Qtd Unidades Tributáveis. |
| nVaCOFINSSUT | decimal | não | Valor do COFINS Unid. Tributável. |
| nValCOFINS | decimal | não | Valor do COFINS. |
| nPercRedBCCOFINS | decimal | não | Percentual de Redução da Base de Cálculo do COFINS. |

### DeducaoCanaAc

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cDescrDed | text | não | Descrição da dedução na aquisição de cana-de-açúcar. |
| nValorDed | decimal | não | Valor da dedução. |

### DeducaoCanaAcArray

Este parâmetro é um array do tipo DeducaoCanaAc

Lista de DeducaoCanaAc

### IBS

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nAliqIbsUf | decimal | não | Alíquota do IBS de competência das UF. |
| nPercDiferimentoIbsUf | decimal | não | Percentual do Diferimento - IBS UF. |
| nPercReducaoIbsUf | decimal | não | Percentual da redução de alíquota - IBS UF. |
| nValDiferimentoIbsUf | decimal | não | Valor do Diferimento - IBS UF. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será calculado automaticamente. |
| nValIbsUf | decimal | não | Valor do IBS de competência da UF. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será calculado automaticamente. |
| nAliqIbsMun | decimal | não | Alíquota do IBS de competência do Município. |
| nPercDiferimentoIbsMun | decimal | não | Percentual do diferimento - UBS Município. |
| nPercReducaoIbsMun | decimal | não | Percentual da redução de alíquota - IBS Município. |
| nValDiferimentoIbsMun | decimal | não | Valor do Diferimento - IBS Município. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será calculado automaticamente. |
| nValIbsMun | decimal | não | Valor do IBS de competência do Município. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será calculado automaticamente. |
| nValIbs | decimal | não | Valor total do IBS. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será calculado automaticamente. |

### IBS_CBS

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCstIbsCbs | string(3) | não | Código de Situação Tributária do IBS e CBS. |
| cClassTrib | string(6) | não | Código de Classificação Tributária do IBS e CBS. |
| nBaseIbsCbs | decimal | não | Base de cálculo do IBS e CBS. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será calculado automaticamente. |

### ICMS

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cSitTrib | string(2) | não | Situação Tributária do ICMS. |
| cOrigem | string(1) | não | Origem. |
| cModBC | string(1) | não | Modalidade da BC do ICMS. |
| nRedBC | decimal | não | Redução da BC do ICMS (%). |
| nBC | decimal | não | Base de Calculo do ICMS. |
| nAliq | decimal | não | Alíquota de ICMS. |
| nValor | decimal | não | Valor do ICMS. |
| nBCRet | decimal | não | Base de Cálculo do ICMS Retido. |
| nAliqCN | decimal | não | Alíquota Suportada pelo Cons. Final. |
| nValorRetST | decimal | não | Valor do ICMS Retido por ST. |
| nValorDif | decimal | não | Valor do ICMS Diferido. |
| nValorICMD | decimal | não | Valor do ICMS Desonerado. |
| nValorICMOP | decimal | não | Valor do ICMS Oper. Própria. |
| cMotDeson | string(2) | não | Motivo da Desoneração do ICMS Pode ser: 01 - Táxi 03 - Produtor Agropecuário 04 - Frotista/Locadora 05 - Diplomático/Consular 06 - Utilitários e Motocicletas da Amazônia Ocidental e Áreas de Livre Comércio (Resolução 714/88 e 790/94 ? CONTRAN e suas alterações) 07 - SUFRAMA 08 - Venda a Órgão Público 09 - Outros. (NT 2011/004) 10 - Deficiente Condutor (Convênio ICMS 38/12) 11 - Deficiente Não Condutor (Convênio ICMS 38/12) 16 - Olimpíadas Rio 2016 90 - Solicitado pelo Fisco. |
| nPercDif | decimal | não | Percentual do Diferimento (%). |

### ICMS_INTER

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nBCUFDest | decimal | não | Base de Cálculo ICMS na UF de Destino. |
| nValorFCPUFDest | decimal | não | Valor do ICMS relativo ao Fundo de Combate à Pobreza (FCP) na UF de Destino. |
| nAliqICMSUFDest | decimal | não | Alíquota Interna da UF de Destino. |
| nICMSInter | decimal | não | Alíquota Interestadual das UFs Envolvidas. |
| nRedICMSUFDest | decimal | não | Alíquota Redução Base ICMS da UF Destino. |
| nPercFCPUFDest | decimal | não | Percentual do ICMS relativo ao Fundo de Combate à Pobreza (FCP) na UF de Destino. |
| nValorICMSUFDest | decimal | não | Valor do ICMS - UF Destino. |
| nICMSUFRemet | decimal | não | Valor do ICMS - UF Remetente. |

### ICMS_SN

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cSitTribSN | string(3) | não | Situação Tributária do ICMS. |
| cOrigem | string(1) | não | Origem. |
| nAliqCredSN | decimal | não | Alíq. de Cálculo de Crédito (%). |
| nCredSN | decimal | não | Crédito do ICMS Aproveitado. |
| nBCSNST | decimal | não | Base de Cálculo do ICMS Retido. |
| nValorSNST | decimal | não | Valor do ICMS Retido por ST. |
| cModBCSN | string(1) | não | Modalidade da BC do ICMS. |
| nAliqRedBCSN | decimal | não | Redução da BC do ICMS (%). |
| nBCSN | decimal | não | Base de Cálculo do ICMS. |
| nAliqSN | decimal | não | Alíquota do ICMS (%). |
| nValorSN | decimal | não | Valor do ICMS. |

### ICMS_ST

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cModBCST | string(1) | não | Modalidade da Base de Cálculo do ICMS Substituição Tributária. |
| nMargVrAd | decimal | não | Margem de Valor Adicionado (%). |
| nRedBCST | decimal | não | Redução da BC do ICMS ST (%). |
| nBCST | decimal | não | Base de Cálculo do ICMS ST. |
| nAliqST | decimal | não | Alíquota do ICMS ST (%). |
| nAliqOP | decimal | não | Alíq. do ICMS Oper. Própria (%). |
| nValorST | decimal | não | Valor do ICMS ST. |

### IPI

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cSitTribIPI | string(2) | não | Situação Tributária do IPI. |
| cTpCalcIPI | string(1) | não | Tipo de Cálculo para obter o IPI. |
| nBCIPI | decimal | não | Base de Cálculo do IPI. |
| cEnqIPI | text | não | Enquadramento do IPI. |
| nAliqIPI | decimal | não | Alíquota do IPI (%). |
| nQtdUTIPI | decimal | não | Qtd Unidades Tributáveis. |
| nValIPIUT | decimal | não | Valor do IPI por Unid. Tributável. |
| nValIPI | decimal | não | Valor do IPI. |

### ListaNfe

Lista de NF-es geradas.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nNumLote | integer | não | Número do lote da NF-e. |
| cStatusLote | string(3) | não | Status do Lote da NF-e. |
| nRecibo | integer | não | Recibo. |
| contingencia | string(1) | não | NF-e emitida em contingência. |
| cNumNFe | string(10) | não | Número da NF-e gerada. |
| cSerieNFe | string(5) | não | Série da NF-e. |
| cStatusNFe | string(44) | não | Status da NF-e. |
| cChaveNFe | string(44) | não | Chave de Acesso da NF-e. |
| nProtocolo | integer | não | Número do Protocolo. |
| cTipo | string(1) | não | Tipo de Emissão. Pode ser: E - Entrada S - Saída. |
| dtEmissao | string(10) | não | Data da Emissão da NF-e. |
| hrEmissao | string(8) | não | Hora da Emissão da NF-e. |
| dtFatura | string(10) | não | Data do faturamento. |
| hrFatura | string(8) | não | Hora de Faturamento. |
| dtSaida | string(10) | não | Data de Saída. |
| hrSaida | string(8) | não | Hora de Saída da NF-e. |
| mensagens | mensagensArray | não | Mensagens de Erros. |
| cXmlDistribuicao | text | não | XML de distribuição da NF-e. |
| cDanfe | text | não | Link para o DANFE da NF-e gerada. |

### ListaNfeArray

Este parâmetro é um array do tipo ListaNfe

Lista de ListaNfe

### PIS

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cSitTribPIS | string(2) | não | Situação Tributária doPIS. |
| cTpCalcPIS | string(1) | não | Tipo de Cálculo para obter o PIS. |
| nBCPIS | decimal | não | Base de Cálculo do PIS. |
| nAliqPIS | decimal | não | Alíquota do PIS (%). |
| nQtdUTPIS | decimal | não | Qtd Unidades Tributáveis. |
| nValPISUT | decimal | não | Valor do PIS por Unid. Tributável. |
| nValPIS | decimal | não | Valor do PIS. |
| nPercRedBCPIS | decimal | não | Percentual de Redução da Base de Cálculo do PIS. |

### QtdDiariaCanaAc

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nDia | integer | não | Dia do mês do fornecimento de cana-de-açúcar. |
| nQuantDia | decimal | não | Quantidade diária de fornecimento de cana-de-açúcar. |

### QtdDiariaCanaAcArray

Este parâmetro é um array do tipo QtdDiariaCanaAc

Lista de QtdDiariaCanaAc

### TRIB_REG

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCstIbsCbsReg | string(3) | não | Código da Situação Tributária do IBS e CBS (Tributação Regular). |
| cClassTribReg | string(6) | não | Código de Classificação Tributária do IBS e CBS (Tributação Regular). |
| nAliqIbsUfReg | decimal | não | Valor da alíquota do IBS da UF na tributação regular. |
| nAliqIbsMunReg | decimal | não | Valor da alíquota do IBS do Município na tributação regular. |
| nAliqCbsReg | decimal | não | Valor da alíquota da CBS na tributação regular. |
| nValIbsUfReg | decimal | não | Valor do Tributo do IBS da UF na tributação regular. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será calculado automaticamente. |
| nValIbsMunReg | decimal | não | Valor do Tributo do IBS do Município na tributação regular. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será calculado automaticamente. |
| nValCbsReg | decimal | não | Valor do Tributo da CBS na tributação regular. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será calculado automaticamente. |

### cabec

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodNotaEnt | integer | não | Código da Nota de Entrada no Omie Esse campo não é exibido na tela é uma informação interna, utilizada apenas nas APIs. |
| cCodIntNotaEnt | string(20) | não | Código de Integração da Nota de Entrada Preencha esse campo com o código da nota de entrada no aplicativo que você está integrando com o Omie. A função dele é servir como uma mapa de relacionamento entre as aplicações. Ao realizar uma consulta/listagem de notas de entrada você conseguirá ver a relação entre o id da nota de entrada gerado no Omie e o código de pedido existente em sua aplicação. |
| nCodCli | integer | não | Código do cliente. Preencher quando não for informado cCodIntCli. Não preencher quando informado cCodIntCli. Utilize a tag "codigo_cliente_omie" do método "ListarClientes" da API /api/v1/geral/clientes/ para obter essa informação. |
| cCodIntCli | string(60) | não | Código de Integração do Cliente Preencher quando não for informado nCodCli. Não preencher quando informado nCodCli. Esse campo deve ser informado apenas se você incluiu o cliente via API e informou um código de integração para o cliente. Do contrário, informe sempre a tag nCodCli. |
| dPrevisao | string(10) | não | Data de previsão de faturamento. Utilize o formato "dd/mm/aaaa". Esse campo indica a data da previsão do faturamento do pedido e deve ser informado com uma data igual ou superior a data corrente. Obrigatório na operação "IncluirNotaEnt"; opcional nas demais operações que reutilizam esta estrutura, como "AlterarNotaEnt". |
| nCodVend | integer | não | Código do vendedor Utilize a tag "codigo" do método "ListarVendedores" da API /api/v1/geral/vendedores para obter essa informação. |
| cNumeroNotaEnt | string(15) | não | Número da noata de entrada exibido na tela. Disponível apenas na consulta/listagem como retorno de informação. |
| cGeraFinanceiro | string(1) | não | Gerar movimentação financeira para a nota de entrada. Informar "S" ou "N". |
| cCodParc | string(3) | não | Código da Condição de Pagamento/Parcelamento. |
| nQtdeParc | integer | não | Quantidade de parcelas a serem geradas quando a condição de pagamento informada for "999". |

### combustivel

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodigoANP | string(9) | não | Combustíveis - Código de produto da ANP. |
| cDescrANP | string(95) | não | Combustíveis - Descrição do Produto conforme ANP. |
| cCODIF | string(21) | não | Combustíveis - Código de autorização / registro do CODIF. |
| nPercGLP | decimal | não | Combustíveis - Percentual de Gás Natural para o produto GLP. |
| nPercGasNacional | decimal | não | Combustíveis - Percentual de Gás Natural Nacional. |
| nPercGasImportado | decimal | não | Combustíveis - Percentual de Gás Natural Importado. |
| nValorPartida | decimal | não | Combustíveis - Valor de Partida. |
| nQtdeFatTempAmb | decimal | não | Combustíveis - Quantidade de combustível faturada à temperatura ambiente. |
| cUFConsumoComb | string(2) | não | Combustíveis - Sigla da UF de consumo. |
| nBC_CIDE | decimal | não | Combustíveis - Base de Cálculo (em quantidade) da CIDE. |
| nAliquota_CIDE | decimal | não | Combustíveis - Valor da Alíquota em Reais da CIDE. |
| nValor_CIDE | decimal | não | Combustíveis - Valor da CIDE. |

### custos

Custos de estoque do item da nota de entrada.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cICMSCusto | string(1) | não | ICMS é custo de estoque. Informar "S" ou "N". |
| cPISCusto | string(1) | não | PIS é custo de estoque. Informar "S" ou "N". |
| cICMSSTCusto | string(1) | não | ICMS ST é custo de estoque. Informar "S" ou "N". |
| cCOFINSCusto | string(1) | não | COFINS é custo de estoque. Informar "S" ou "N". |
| cIPICusto | string(1) | não | IPI é custo de estoque. Informar "S" ou "N". |
| cFreteCusto | string(1) | não | Frete é custo de estoque. Informar "S" ou "N". |
| cSeguroCusto | string(1) | não | Seguro é custo de estoque. Informar "S" ou "N". |
| cOutrosDespCusto | string(1) | não | Outras Desp. é custo de estoque. Informar "S" ou "N". |
| nValorICMSSTCusto | decimal | não | Valor do ICMS ST. |
| nAliqCredPISCusto | decimal | não | % Alíq. de Crédito do PIS |
| nAliqCredCOFINSCusto | decimal | não | % Alíq. de Crédito do COFINS |

### departamentos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodDepto | string(40) | não | Código do Departamento - Preenchimento obrigatório. Informação localizada na Aba "Departamentos" da Nota de Entrada. Utilize a tag "codigo" do método "ListarDepatartamentos" da API /api/v1/geral/departamentos/ para obter essa informação. |
| nValor | decimal | não | Valor do ICMS. |
| nPerc | decimal | não | Percentual do rateio - Preenchimento obrigatório. Informação localizada na Aba "Departamentos" da Nota de Entrada. |

### departamentosArray

Este parâmetro é um array do tipo departamentos

Lista de departamentos

### email

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cEmail | text | não | E-mail do cliente. |

### frete

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTransp | integer | não | Código da transportadora Esse campo não é exibido na tela do pedido. É uma informação interna, utilizada apenas nas APIs. Informação localizada na Aba "Frete e Outras Despesas" do Pedido. Utilize a tag "codigo_cliente_omie" do método "ListarClientes" da API /api/v1/geral/clientes/ para obter essa informação. OBS: O Omie uitliza o cadastro de clientes para registrar também fornecedores e transportadoras. |
| cTpFrete | string(1) | não | Tipo de frete. Informação localizada na Aba "Frete e Outras Despesas" do pedido. Valores disponíveis: "0" - Frete por conta do emitente. "1" - Frete por conta do destinatário. "2" - Frete por conta de terceiros. "9" - Sem frete. |
| cPlaca | string(7) | não | Placa do veículo. Informação localizada na Aba "Frete e Outras Despesas" do pedido. |
| cUF | string(2) | não | Estado da placa do veículo. Informação localizada na Aba "Frete e Outras Despesas" do Pedido. |
| nQtdVol | integer | não | Quantidade de volumes Informação localizada na Aba "Frete e Outras Despesas" do Pedido. |
| cEspVol | string(60) | não | Espécie de volume. Informação localizada na Aba "Frete e Outras Despesas" do Pedido. |
| cMarVol | string(60) | não | Marca dos volumes. Informação localizada na Aba "Frete e Outras Despesas" do Pedido. |
| cNumVol | string(60) | não | Numeração dos volumes. Informação localizada na Aba "Frete e Outras Despesas" do pedido. |
| nPesoLiq | decimal | não | Peso líquído (Kg) Informação localizada na Aba "Frete e Outras Despesas" do pedido. |
| nPesoBruto | decimal | não | Peso bruto (Kg) Informação localizada na Aba "Frete e Outras Despesas" do pedido. |
| nValFrete | decimal | não | Valor do frete Informação localizada na Aba "Frete e Outras Despesas" do pedido. |
| nValSeguro | decimal | não | Valor do seguro Informação localizada na Aba "Frete e Outras Despesas" do pedido. |
| nValOutras | decimal | não | Valor de outras despesas acessórias. Informação localizada na Aba "Frete e Outras Despesas" do pedido. |
| cNumeroLacre | string(60) | não | Número dos Lacres. |
| cRegistroTransp | string(20) | não | RNTRC (ANTT) - Registro de transporte. |
| cVeiculoProprio | string(1) | não | O transporte será realizado com veículo próprio. Informar "S" ou "N". Informação localizada na Aba "Frete e Outras Despesas". |

### infAdic

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodCateg | string(20) | não | Código da categoria. Informação localizada na Aba "Informações Adicionais" do pedido. Utilize a tag "codigo" do método "ListarCategorias" da API /api/v1/geral/categorias/ para obter essa informação. Obrigatório na operação "IncluirNotaEnt"; opcional nas demais operações que reutilizam esta estrutura, como "AlterarNotaEnt". |
| cContato | string(100) | não | Contato. Informação localizada na Aba "Informações Adicionais" do pedido. |
| nCodProj | integer | não | Código do projeto. Informação localizada na Aba "Informações Adicionais" do pedido. Utilize a tag "codigo" do método "ListarProjetos" da API /api/v1/geral/projetos/ para obter essa informação. |
| cPedido | string(30) | não | Número do pedido do cliente. Informação localizada na Aba "Informações Adicionais" do pedido. |
| outrosDet | outrosDet | não | Informações adicionais outros detalhes da nota de entrada. |
| cDadosAdic | text | não | Dados adicionais para a nota fiscal. Utilize o caracter pipe ( \| ) como separador de linha. Informação localizada na Aba "Informações Adicionais" do pedido. |
| cConsFinal | string(1) | não | Nota fiscal para consumo final. Informar "S" ou "N". Informação localizada na Aba "Informações Adicionais" do pedido. |
| nCodCC | integer | não | Código interno da conta corrente da nota fiscal (este é o código da conta corrente no Omie). |
| nfRelacionada | nfRelacionada | não | Detalhes da NF referenciada. |
| infAdicFisco | infAdicFisco | não | Informações adicionais de interesse do fisco. |

### infAdicFisco

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cRegimeEsp | string(1) | não | Possui regime especial S/N. |
| cObsSped | text | não | Observação para uso exclusivo do SPED (Registro C110). (Necessário preencher campo cRegimeEsp "S" para alterar esta informação). |
| cInfAdic | text | não | Informações Adicionais de interesse do Fisco para a Nota Fiscal. |

### infAdicItem

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPesoLiq | decimal | não | Peso líquído (Kg) Informação localizada na Aba "Frete e Outras Despesas" do pedido. |
| nPesoBruto | decimal | não | Peso bruto (Kg) Informação localizada na Aba "Frete e Outras Despesas" do pedido. |
| cPedCompra | string(15) | não | Número do pedido de compra. |
| nItemPedCompra | integer | não | Item do pedido de compra. |
| cInfItemNF | text | não | Informações para a nota fiscal. |
| cNaoMovEstoque | string(1) | não | Não gerar a saída de estoque deste item ao emitir NF-e. Informar "S" ou "N". (informe "S" para ativar essa opção). |
| cCodBenef | string(10) | não | Código de Beneficiário Fiscal na UF aplicado ao item. |
| numero_recopi | string(20) | não | Número do registro gerado pelo sistema RECOPI Nacional (Reconhecimento e Controle das Operações com Papel Imune). |

### infCanaAcucar

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cSafra | text | não | Safra. |
| cPerRef | string(7) | não | Mês e Ano de referência da Safra de Cana-de-acúçar. |
| nQuantMes | decimal | não | Quantidade total de fornecimento de cana-de-açúcar no período. |
| nQuantAnt | decimal | não | Quantidade do fornecimento de cana-de-açúcar no período anterior. |
| nQuantTot | decimal | não | Quantidade total atualizada do fornecimento de cana-de-açúcar. |
| nValForn | decimal | não | Valor do fornecimento de cana-de-açúcar. |
| nValDed | decimal | não | Valor total das deduções do período. |
| nValLiq | decimal | não | Valor líquido do fornecimento de cana-de-açúcar. |
| QtdDiariaCanaAc | QtdDiariaCanaAcArray | não | Registro do fornecimento diário de cana-de-açúcar. |
| DeducaoCanaAc | DeducaoCanaAcArray | não | Deduções na aquisição de cana-de-açúcar. |

### lote_validade

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdLote | integer | não | Id do Lote do produto. Obrigatório quando o produto possui controle de lote e o método do consumo do lote está definido como 'Manual' nas configurações.. |
| nQtdLote | decimal | não | Informe aqui a quantidade do lote para o produto. É obrigatório quando o produto possui controle de lote e o método do consumo do lote está definido como 'Manual' nas configurações. |
| cNumLote | string(20) | não | Número do lote do produto. Deve ser informado apenas quando a tag [nIdLote] não for informada, com isso, será criado um novo lote a partir do número informado. |
| cCodAgreg | string(20) | não | Código de agregação do lote do produto. Deve ser informado apenas quando a tag [nIdLote] não for informada. |
| dDataFab | string(10) | não | Data de fabricação do lote. Deve ser informado apenas quando a tag [nIdLote] não for informada. Como default é utilizado a data atual. |
| dDataVal | string(10) | não | Data de validade do lote. Deve ser informado apenas quando a tag [nIdLote] não for informada. |

### lote_validadeArray

Este parâmetro é um array do tipo lote_validade

Lista de lote_validade

### medicamentos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodigoAnvisa | string(13) | não | Código ANVISA. O "Código de Produto da ANVISA" deve possuir 13 caractéres. |
| nValMaxCons | decimal | não | Preço máximo consumidor. Preço máximo deve ser maior ou igual a zero. |

### mensagens

Mensagens de Erros.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodigo | text | não | Código da mensagem de erro/aviso. |
| cDescricao | text | não | Descrição da mensagem de erro/aviso. |
| cCorrecao | text | não | Correção da descrição de mensagem de erro/aviso. |

### mensagensArray

Este parâmetro é um array do tipo mensagens

Lista de mensagens

### neAlterarRequest

AlterarNotaEnt Request

### neAlterarResponse

AlterarNotaEnt Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodNotaEnt | integer | não | Código da Nota de Entrada no Omie Esse campo não é exibido na tela é uma informação interna, utilizada apenas nas APIs. |
| cCodIntNotaEnt | string(20) | não | Código de Integração da Nota de Entrada Preencha esse campo com o código da nota de entrada no aplicativo que você está integrando com o Omie. A função dele é servir como uma mapa de relacionamento entre as aplicações. Ao realizar uma consulta/listagem de notas de entrada você conseguirá ver a relação entre o id da nota de entrada gerado no Omie e o código de pedido existente em sua aplicação. |
| cCodStatus | string(4) | não | Código do status da nota de entrada. |
| cDesStatus | text | não | Descrição do status da nota de entrada. |
| cNumeroNotaEnt | string(15) | não | Número da noata de entrada exibido na tela. Disponível apenas na consulta/listagem como retorno de informação. |

### neConsultarRequest

ConsultarNotaEnt Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodNotaEnt | integer | não | Código da Nota de Entrada no Omie Esse campo não é exibido na tela é uma informação interna, utilizada apenas nas APIs. |
| cCodIntNotaEnt | string(20) | não | Código de Integração da Nota de Entrada Preencha esse campo com o código da nota de entrada no aplicativo que você está integrando com o Omie. A função dele é servir como uma mapa de relacionamento entre as aplicações. Ao realizar uma consulta/listagem de notas de entrada você conseguirá ver a relação entre o id da nota de entrada gerado no Omie e o código de pedido existente em sua aplicação. |

### neConsultarResponse

ConsultarNotaEnt Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cabec | cabec frete frete infAdic infAdic email email obs obs totais totais | não | Totais da nota de entrada. |

### neExcluirRequest

ExcluirNotaEnt Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodNotaEnt | integer | não | Código da Nota de Entrada no Omie Esse campo não é exibido na tela é uma informação interna, utilizada apenas nas APIs. |
| cCodIntNotaEnt | string(20) | não | Código de Integração da Nota de Entrada Preencha esse campo com o código da nota de entrada no aplicativo que você está integrando com o Omie. A função dele é servir como uma mapa de relacionamento entre as aplicações. Ao realizar uma consulta/listagem de notas de entrada você conseguirá ver a relação entre o id da nota de entrada gerado no Omie e o código de pedido existente em sua aplicação. |

### neExcluirResponse

ExcluirNotaEnt Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodNotaEnt | integer | não | Código da Nota de Entrada no Omie Esse campo não é exibido na tela é uma informação interna, utilizada apenas nas APIs. |
| cCodIntNotaEnt | string(20) | não | Código de Integração da Nota de Entrada Preencha esse campo com o código da nota de entrada no aplicativo que você está integrando com o Omie. A função dele é servir como uma mapa de relacionamento entre as aplicações. Ao realizar uma consulta/listagem de notas de entrada você conseguirá ver a relação entre o id da nota de entrada gerado no Omie e o código de pedido existente em sua aplicação. |
| cCodStatus | string(4) | não | Código do status da nota de entrada. |
| cDescStatus | text | não | Descrição do status. |

### neIncluirRequest

IncluirNotaEnt Request

### neIncluirResponse

IncluirNotaEnt Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodNotaEnt | integer | não | Código da Nota de Entrada no Omie Esse campo não é exibido na tela é uma informação interna, utilizada apenas nas APIs. |
| cCodIntNotaEnt | string(20) | não | Código de Integração da Nota de Entrada Preencha esse campo com o código da nota de entrada no aplicativo que você está integrando com o Omie. A função dele é servir como uma mapa de relacionamento entre as aplicações. Ao realizar uma consulta/listagem de notas de entrada você conseguirá ver a relação entre o id da nota de entrada gerado no Omie e o código de pedido existente em sua aplicação. |
| cCodStatus | string(4) | não | Código do status da nota de entrada. |
| cDesStatus | text | não | Descrição do status da nota de entrada. |
| cNumeroNotaEnt | string(15) | não | Número da noata de entrada exibido na tela. Disponível apenas na consulta/listagem como retorno de informação. |

### neListarRequest

ListarNotaEnt Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer nRegistrosPorPagina integer | não | Quantidade de registros por página. |
| cOrdenarPor | string(100) | não | Ordenar o resultado da página por: CODIGO - Código do lançamento do Omie; CODINT - Código do lançamento interno do seu sistema. |
| dtAltDe | string(10) | não | Filtra os registros a partir da data específicada. |
| dtAltAte | string(10) | não | Filtra os registros até a data específicada. |
| hrAltDe | string(8) | não | Filtra os registros a partir da hora específicada. |
| hrAltAte | string(8) | não | Filtra os registros até a hora específicada. |
| nIdCliente | integer | não | Filtra os registros do cliente específicado. |
| cExibirDetalhes | string(1) | não | Exibir os detalhes da nota de entrada. Preencher com "S" ou "N". |

### neListarResponse

ListarNotaEnt Response

### neStatusRequest

StatusNotaEnt Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodNotaEnt | integer | não | Código da Nota de Entrada no Omie Esse campo não é exibido na tela é uma informação interna, utilizada apenas nas APIs. |
| cCodIntNotaEnt | string(20) | não | Código de Integração da Nota de Entrada Preencha esse campo com o código da nota de entrada no aplicativo que você está integrando com o Omie. A função dele é servir como uma mapa de relacionamento entre as aplicações. Ao realizar uma consulta/listagem de notas de entrada você conseguirá ver a relação entre o id da nota de entrada gerado no Omie e o código de pedido existente em sua aplicação. |

### neStatusResponse

StatusNotaEnt Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodNotaEnt | integer | não | Código da Nota de Entrada no Omie Esse campo não é exibido na tela é uma informação interna, utilizada apenas nas APIs. |
| cCodIntNotaEnt | string(20) | não | Código de Integração da Nota de Entrada Preencha esse campo com o código da nota de entrada no aplicativo que você está integrando com o Omie. A função dele é servir como uma mapa de relacionamento entre as aplicações. Ao realizar uma consulta/listagem de notas de entrada você conseguirá ver a relação entre o id da nota de entrada gerado no Omie e o código de pedido existente em sua aplicação. |
| cNumeroNotaEnt | string(15) | não | Número da noata de entrada exibido na tela. Disponível apenas na consulta/listagem como retorno de informação. |
| cancelada | string(1) | não | NF-e Cancelada? |
| faturada | string cAmbiente string 1 nValorTotal decimal(1) | não | Valor total da nota de entrada. |
| ListaNfe | ListaNfeArray | não | Lista de NF-es geradas. |

### nfRelacionada

Detalhes da NF referenciada.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cChaveRef | string(44) | não | Chave da NF-e (ou NFC-e ou SAT) Relacionada. |
| nNFRef | string(9) | não | Número da Nota Fiscal Nota Fiscal Relacionada Modelo 1/1A. |
| cSerieRef | string(3) | não | Série da NF Referenciada. Nota Fiscal Relacionada Modelo 1/1A. |
| dtEmissaoRef | string(10) | não | Data de emissão da NF Referenciada. Nota Fiscal Relacionada Modelo 1/1A. |
| cnpjEmitRef | string(20) | não | CNPJ da Emitente da NF Referenciada. Nota Fiscal Relacionada Modelo 1/1A. |
| cUfRef | string(2) | não | Estado do Emitente da NF Referenciada. Nota Fiscal Relacionada Modelo 1/1A. |
| nNfPR | string(9) | não | Número da Nota Fiscal relacionada do Produtor Rural. Nota Fiscal Relacionada do Produtor Rural. |
| cSeriePR | string(3) | não | Série da NF do Produtor Rural. Nota Fiscal Relacionada do Produtor Rural. |
| dtEmissaoPR | string(10) | não | Data de emissão da NF do Produtor Rural. Nota Fiscal Relacionada do Produtor Rural. |
| cnpjPR | string(20) | não | CNPJ/CPF do Produtor Rural. Nota Fiscal Relacionada do Produtor Rural. |
| InscrEstPR | string(20) | não | Inscrição Estadual do Produtor Rural. Nota Fiscal Relacionada do Produtor Rural. |
| cUfPR | string(2) | não | Estado do Produtor Rural. Nota Fiscal Relacionada do Produtor Rural. |
| nCOORef | string(6) | não | Número do COO - Contador de Ordem de Operação. Cupom Fiscal Relacionado. |
| nECFRef | string(3) | não | Número de Ordem Sequencial do ECF. |
| nrProdutorRural | nrProdutorRuralArray | não | Outras notas de produtor rural relacionadas. |
| nrNF | nrNFArray | não | Outras NF-e, NFC-e ou SAT relacionadas. |
| nrCupomFiscal | nrCupomFiscalArray | não | Outros cupons fiscais relacionados. |
| nrModelo1_1A | nrModelo1_1AArray | não | Outras notas modelo 1/1A relacionadas. |
| cSigNFRef | string(1) | não | Manter o sigilo da NF-e referenciada. Preencher com "S" ou "N". Default "N". |

### notas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cabec | cabec frete frete infAdic infAdic email email obs obs totais totais | não | Totais da nota de entrada. |

### notasArray

Este parâmetro é um array do tipo notas

Lista de notas

### nrCupomFiscal

Outros cupons fiscais relacionados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAcaoItem | string(1) | não | Ação a ser realizada no item na alteração. Pode ser: "I" - Incluir o item. "E" - Excluir o item. |
| nrCOO | string(6) | não | Contador de Ordem de Operação (COO). |
| nrNumeroECF | string(3) | não | Número do ECF. |

### nrCupomFiscalArray

Este parâmetro é um array do tipo nrCupomFiscal

Lista de nrCupomFiscal

### nrModelo1_1A

Outras notas modelo 1/1A relacionadas.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAcaoItem | string(1) | não | Ação a ser realizada no item na alteração. Pode ser: "I" - Incluir o item. "E" - Excluir o item. |
| nrNumero | string(9) | não | Número da NF relacionada. |
| nrSerie | string(3) | não | Série da NF relacionada. |
| nrDtEmissao | string(10) | não | Data de emissão da NF relacionada. |
| nrCnpjCpf | string(20) | não | CNPJ/CPF do emitente da NF relacionada. |
| nrUF | string(2) | não | Unidade federativa do emitente da NF relacionada. |

### nrModelo1_1AArray

Este parâmetro é um array do tipo nrModelo1_1A

Lista de nrModelo1_1A

### nrNF

Outras NF-e, NFC-e ou SAT relacionadas.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAcaoItem | string(1) | não | Ação a ser realizada no item na alteração. Pode ser: "I" - Incluir o item. "E" - Excluir o item. |
| nrChave | string(44) | não | Chave da NF-e, NFC-e ou SAT relacionada. |

### nrNFArray

Este parâmetro é um array do tipo nrNF

Lista de nrNF

### nrProdutorRural

Outras notas de produtor rural relacionadas.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAcaoItem | string(1) | não | Ação a ser realizada no item na alteração. Pode ser: "I" - Incluir o item. "E" - Excluir o item. |
| nrNumero | string(9) | não | Número da NF relacionada. |
| nrSerie | string(3) | não | Série da NF relacionada. |
| nrDtEmissao | string(10) | não | Data de emissão da NF relacionada. |
| nrCnpjCpf | string(20) | não | CNPJ/CPF do emitente da NF relacionada. |
| nrIE | string(20) | não | Inscrição Estadual do emitente da NF relacionada. |
| nrUF | string(2) | não | Unidade federativa do emitente da NF relacionada. |

### nrProdutorRuralArray

Este parâmetro é um array do tipo nrProdutorRural

Lista de nrProdutorRural

### obs

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cObs | text | não | Observações da Remessa. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### outrasInfVeiculo

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodMarcaModVeiculo | string(6) | não | Veículos - Código Marca Modelo. |
| cSerialVeiculo | string(9) | não | Veículos - Serial (série). |
| cMaxTracaoVeiculo | string(9) | não | Veículos - Capacidade Máxima de Tração. |
| cDisEixosVeiculo | string(4) | não | Veículos - Distância entre Eixos. |
| cCondVeiVeiculo | string(1) | não | Veículos - Condição do Veículo Pode ser: 1 - Acabado 2 - Inacabado 3 - Semiacabado. |
| cMaxLotVeiculo | string(3) | não | Veículos - Capacidade máxima de lotação. |
| cRestVeiculo | string(1) | não | Veículos - Restrição Pode ser: 0 - Não há 1 - Alienação Fiduciária 2 - Arrendamento Mercantil 3 - Reserva de Domínio 4 - Penhor de Veículos 9 - Outras. |
| cPesoBrutoVeiculo | string(9) | não | Veículos - Peso Bruto (toneladas). |
| cPesoLiqVeiculo | string(9) | não | Veículos - Peso Líquido (toneladas). |

### outrosDet

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dDataSaida | string(10) | não | Data de entrada/saída. |
| cHoraSaida | string(8) | não | Hora de entrada/saída. |
| cNatOperacao | string(60) | não | Natureza de operação. |
| indIntermediario | string(1) | não | Indicador de Intermediador. Esta informação deverá ser enviada quando se tratar de uma operação não presencial. Opções disponíveis: 0=Operação sem intermediador(em site ou plataforma própria) 1=Operação em site ou plataforma de terceiros(intermediadores/marketplace) Se não informado, utilizaremos automaticamente a opção "0-Operação sem intermediador(em site ou plataforma própria)". Informação localizada na Aba "Informações Adicionais". |
| indPresenca | string(1) | não | Indicador de Presença da Operação. |
| identIntermediario | string(60) | não | Identificação no Intermediador. Este identificador pode ser o nome do usuário ou identificação do perfil do vendedor no site do intermediador. Informação localizada na Aba "Informações Adicionais". |
| cnpjIntermediario | string(20) | não | CNPJ do Intermediador. Preencimento obrigatório caso o Indicador de Intermediador seja igual a opção "1-Operação em site ou plataforma de terceiros(intermediadores/marketplace)". Este campo representa o CNPJ do Intermediador da Transação. Informação localizada na Aba "Informações Adicionais". |
| infCanaAcucar | infCanaAcucar | não | Informações da aquisição de Cana-de-açúcar. |

### pinturaCor

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cTipoPinVeiculo | string(1) | não | Veículos - Tipo de Pintura. |
| cCodCorDENATRANVeiculo | string(2) | não | Veículos - Código da Cor (DENATRAN) Pode ser: 01 - AMARELO 02 - AZUL 03 - BEGE 04 - BRANCA 05 - CINZA 06 - DOURADA 07 - GRENÁ 08 - LARANJA 09 - MARROM 10 - PRATA 11 - PRETA 12 - ROSA 13 - ROXA 14 - VERDE 15 - VERMELHA 16 - FANTASIA. |
| cCodCorMontVeiculo | string(4) | não | Veículos - Código da Cor da Montadora. |
| cDescMontVeiculo | string(40) | não | Veículos - Descrição da Cor da Montadora. |

### potenciaMotor

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cPotenciaVeiculo | string(4) | não | Veículos - Potência Motor (CV). |
| cCilindradasVeiculo | string(4) | não | Veículos - Cilindradas. |
| cTipoCombVeiculo | string(2) | não | Veículos - Tipo de Combustível Pode ser: 01 - Álcool 02 - Gasolina 03 - Diesel 16 - Álcool/Gasolina 17 - Gasolina/Álcool/GNV 18 - Gasolina/Elétrico 04 - Gasogênio 05 - Gás Metano 06 - Elétrico/Fonte Interna 07 - Elétrico/Fonte Externa 08 - Gasolina/Gás Natural Combustív 09 - Álcool/Gás Natural Combustível 10 - Diesel/Gas Natural Combustível 11 - Vide/Campo/Observação 12 - Álcool/Gás Natural Veicular 13 - Gasolina/Gás Natural Veicular 14 - Diesel/Gás Natural Veicular 15 - Gás Natural Veicular 19 - Gasolina/Álcool/Elétrico 20 - Gás Natural Liquefeito 21 - Diesel/Elétrico 22 - Híbrido 23 - Híbrido Plug-in 24 - Elétrico 25 - Célula Combustível 26 - Híbrido/Gás Natural Veicular 27 - Etanol/Elétrico. |
| cNumMotorVeiculo | string(21) | não | Veículos - Número de Motor. |

### produtos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodIt | integer | não | Código do item da nota de entrada Não informar na inclusão preenchimento automático. Informe esse campo na alteração somente quando cCodItInt não for informado. Esse campo não é exibido na tela é uma informação interna, utilizada apenas nas APIs. |
| cCodItInt | string(20) | não | Código de integração do item da nota de entrada Preencha esse campo com o código do item do pedido no aplicativo que você está integrando com o Omie. A função dele é servir como uma mapa de relacionamento entre as aplicações. Ao realizar uma consulta/listagem de itens de pedidos você conseguirá ver a relação entre o id do item do pedido gerado no Omie e o código de item de pedido existente em sua aplicação. |
| nCodProd | integer | não | ID do Produto. Informe esse campo somente quando cCodProdInt não for informado. Esse campo não é exibido na tela do pedido. É uma informação interna, utilizada apenas nas APIs. Utilize a tag "codigo_produto" do método "ListarProdutos" da API /api/v1/geral/produtos/ para obter essa informação. |
| cCodProdInt | string(60) | não | Código de integração do produto. Informe esse campo somente quando nCodProd não for informado. Esse campo deve ser informado apenas se você incluiu o produto via API e informou um código de integração para o produto. Do contrário, informe sempre a tag "nCodProd". |
| cCFOP | string(10) | não | CFOP - Código Fiscal de Operações e Prestações. Utilize a tag "nCodigo" do método "ListarCFOP" da API /api/v1/produtos/cfop/ para obter essa informação. Obrigatório na operação "IncluirNotaEnt"; obrigatório também em "AlterarNotaEnt" apenas quando o item for novo (`cAcaoItem = "I"`) ? opcional ao alterar ou excluir um item já existente. |
| nQtde | decimal | não | Quantidade. |
| nValUnit | decimal | não | Valor unitário. |
| cNCM | string(13) | não | NCM - Nomenclatura Comum do Mercosul Utilize a tag "cCodigo" do método "ListarNCM" da API /api/v1/produtos/ncm/ para obter essa informação. |
| cEAN | string(14) | não | EAN - European Article Number. |
| nDesconto | decimal | não | Valor do desconto. |
| ICMS | ICMS ICMS_ST ICMS_ST ICMS_SN ICMS_SN ICMS_INTER ICMS_INTER | não | Informações do ICMS Interestadual. |
| IPI | IPI PIS PIS COFINS COFINS infAdicItem infAdicItem cCest text | não | CEST. |
| rastreabilidade | rastreabilidade | não | Rastreabilidade do produto. |
| codigo_local_estoque | integer | não | Código do local do estoque. Caso não preenchido assumirá o local de estoque padrão. |
| codigo_local_estoque_saida | integer | não | Código do local do estoque saída. Este é o local de estoque de saída do cliente ou fornecedor (terceiro). Ao concluir a nota de entrada, o sistema poderá criar automaticamente a saída de estoque neste local. |
| medicamentos | medicamentos | não | Detalhamento específico para medicamentos. |
| veiculos | veiculos | não | Dados específico para veículos novos. |
| combustivel | combustivel | não | Detalhamento específico de combustíveis. |
| custos | custos | não | Custos de estoque do item da nota de entrada. |
| cAcaoItem | string(1) | não | Ação a ser realizada no item na alteração. Pode ser: "I" - Incluir o item. "E" - Excluir o item. |
| lote_validade | lote_validadeArray | não | Informações referentes ao lote e validade do produto. A tag só deve ser informada se o produto possuir controle de lote e se a intenção é informar os lotes "manualmente" por API. |

### produtosArray

Este parâmetro é um array do tipo produtos

Lista de produtos

### rastreabilidade

Rastreabilidade do produto.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| numeroLote | string(20) | não | Número do Lote. |
| qtdeProdutoLote | decimal | não | Quantidade de Produto. |
| dataFabricacaoLote | string(10) | não | Data de Fabricação/Produção. |
| dataValidadeLote | string(10) | não | Data de Validade. |
| codigoAgregacaoLote | string(20) | não | Código de Agregação. |

### totais

Totais da nota de entrada.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nMercadorias | decimal | não | Total de mercadorias. |
| nDescontos | decimal | não | Total de descontos. |
| nIPI | decimal | não | Total de IPI. |
| nICMSST | decimal | não | Total de ICMS ST. |
| nTotalNotaEnt | decimal | não | Valor total da nota de entrada. |

### veiculos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cTipoOpVeiculo | string(1) | não | Veículos - Tipo da Operação Pode ser: 1 - Venda concessionária 2 - Faturamento direto para consumidor final 3 - Venda direta para grandes consumidores (frotista, governo, ...) 0 - Outros. |
| cChassiVeiculo | string(17) | não | Veículos - Chassi do Veículo. |
| cCondVinVeiculo | string(1) | não | Veículos - Condição do VIN Pode ser: R - Remarcado N - Normal. |
| cModAnoFabrVeiculo | string(4) | não | Veículos - Ano Modelo de Fabricação. |
| cAnoFabrVeiculo | string(4) | não | Veículos - Ano de Fabricação. |
| cEspecieVeiculo | string(1) | não | Veículos - Espécie de Veículo Pode ser: 1 - PASSAGEIRO 2 - CARGA 3 - MISTO 4 - CORRIDA 5 - TRAÇÃO 6 - ESPECIAL. |
| cTipoVeiculo | string(2) | não | Veículos - Tipo de Veículo Pode ser: 02 - CICLOMOTO 03 - MOTONETA 04 - MOTOCICLO 05 - TRICICLO 06 - AUTOMÓVEL 07 - MICROÔNIBUS 08 - ÔNIBUS 10 - REBOQUE 11 - SEMIRREBOQUE 13 - CAMINHONETA 14 - CAMINHÃO 17 - C. TRATOR 22 - ESP/ÔNIBUS 23 - MISTO/CAM 24 - CARGA/CAM. |
| potenciaMotor | potenciaMotor | não | Dados específico para veículos novos - Potência, Combustível e Motor. |
| pinturaCor | pinturaCor | não | Dados específico para veículos novos - Pintura e Cor. |
| outrasInfVeiculo | outrasInfVeiculo | não | Dados específico para veículos novos - Outras informações. |
