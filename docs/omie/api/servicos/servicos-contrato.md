# Contratos de Serviço — `Contrato`

> Fonte: https://app.omie.com.br/api/v1/servicos/contrato/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Serviços e NFS-e
- **Descrição:** Cria/edita/consulta contratos de serviço (recorrência)
- **Endpoint:** `POST https://app.omie.com.br/api/v1/servicos/contrato/`
- **Versão:** v1
- **Métodos:** `AlterarContrato`, `ConsultarContrato`, `ExcluirItem`, `IncluirContrato`, `ListarContratos`, `UpsertContrato`

## Métodos

### AlterarContrato

Alterar um Contrato

| Parâmetro | Tipo | Descrição |
|---|---|---|
| contratoCadastro | [contratoCadastro](#contratocadastro) | Cadastro de Contrato de Serviço |

**Retorno:** csStatus — UpsertContrato Response

Exemplo de `param`:

```json
{
"cabecalho": {
"cCodIntCtr": "019289Tb2",
"cCodSit": "10",
"cNumCtr": "2020/01001",
"cTipoFat": "01",
"dVigFinal": "30/03/2022",
"dVigInicial": "29/03/2020",
"nCodCli": 2370765,
"nDiaFat": 30,
"nValTotMes": 3302
},
"departamentos": [],
"emailCliente": {
"cEnviarBoleto": "",
"cEnviarLinkNfse": "",
"cEnviarRecibo": "",
"cUtilizarEmails": ""
},
"infAdic": {
"cCidPrestServ": "PETROPOLIS (RJ)",
"cCodART": "",
"cCodCateg": "1.01.02",
"cCodObra": "",
"cContato": "",
"cDadosAdicNF": "",
"nCodCC": 1208238,
"nCodProj": 0,
"nCodVend": 0
},
"itensContrato": [
{
"itemCabecalho": {
"codIntItem": "1",
"cCodCategItem": "",
"cNaoGerarFinanceiro": "N",
"codLC116": "3.05",
"codNBS": "",
"codServMunic": "01292",
"codServico": 0,
"natOperacao": "01",
"quant": 1,
"seq": 1,
"valorDed": 0,
"valorTotal": 3002,
"valorUnit": 3002
},
"itemDescrServ": {
"descrCompleta": "Serviços prestados"
},
"itemImpostos": {
"aliqCOFINS": 0,
"aliqCSLL": 0,
"aliqINSS": 0,
"aliqIR": 0,
"aliqISS": 5,
"aliqPIS": 0,
"redBaseINSS": 0,
"retCOFINS": "",
"retCSLL": "",
"retINSS": "",
"retIR": "",
"retISS": "N",
"retPIS": "",
"valorCOFINS": 0,
"valorCSLL": 0,
"valorINSS": 0,
"valorIR": 0,
"valorISS": 150.1,
"valorPIS": 0
},
"itemLeiTranspImp": {
"aliMunicipal": 0,
"aliqEstadual": 0,
"aliqFederal": 0,
"chave": "",
"fonte": ""
}
},
{
"itemCabecalho": {
"codIntItem": "2",
"cCodCategItem": "",
"cNaoGerarFinanceiro": "N",
"codLC116": "17.01",
"codNBS": "",
"codServMunic": "0162-8/99",
"codServico": 3412648,
"natOperacao": "01",
"quant": 1,
"seq": 2,
"valorDed": 0,
"valorTotal": 300,
"valorUnit": 300
},
"itemDescrServ": {
"descrCompleta": "Homologação de processo contábil"
},
"itemImpostos": {
"aliqCOFINS": 0,
"aliqCSLL": 0,
"aliqINSS": 0,
"aliqIR": 0,
"aliqISS": 3,
"aliqPIS": 0,
"redBaseINSS": 0,
"retCOFINS": "",
"retCSLL": "",
"retINSS": "",
"retIR": "",
"retISS": "N",
"retPIS": "",
"valorCOFINS": 0,
"valorCSLL": 0,
"valorINSS": 0,
"valorIR": 0,
"valorISS": 9,
"valorPIS": 0
},
"itemLeiTranspImp": {
"aliMunicipal": 0,
"aliqEstadual": 0,
"aliqFederal": 0,
"chave": "",
"fonte": ""
}
}
],
"observacoes": {
"cObsContrato": ""
},
"vencTextos": {
"cAdContrato": "N",
"cAdPeriodo": "N",
"cAdVenc": " ",
"cAntecipar": "",
"cCodPerRef": "001",
"cDiaFim": 0,
"cDiaIni": 0,
"cPostergar": "",
"cProxMes": "",
"cTpVenc": "001",
"nDiaFixo": 0,
"nDias": 5
}
}
```

### ConsultarContrato

| Parâmetro | Tipo | Descrição |
|---|---|---|
| csConsultarRequest | [csConsultarRequest](#csconsultarrequest) | ConsultarContrato Request |

**Retorno:** csConsultarResponse — ConsultarContrato Response

Exemplo de `param`:

```json
{
"contratoChave": {
"nCodCtr": 2203958
}
}
```

### ExcluirItem

| Parâmetro | Tipo | Descrição |
|---|---|---|
| csExcluirItemRequest | [csExcluirItemRequest](#csexcluiritemrequest) | ExcluirItem Request |

**Retorno:** csExcluirItemResponse — ExcluirItem Response

Exemplo de `param`:

```json
{
"contratoChave": {
"nCodCtr": 0,
"cCodIntCtr": ""
},
"ItensExclusao": [
{
"codItem": 0,
"codIntItem": ""
}
]
}
```

### IncluirContrato

| Parâmetro | Tipo | Descrição |
|---|---|---|
| contratoCadastro | [contratoCadastro](#contratocadastro) | Cadastro de Contrato de Serviço |

**Retorno:** csStatus — UpsertContrato Response

Exemplo de `param`:

```json
{
"cabecalho": {
"cCodIntCtr": "019289Tb2",
"cCodSit": "10",
"cNumCtr": "2020/01001",
"cTipoFat": "01",
"dVigFinal": "30/03/2022",
"dVigInicial": "29/03/2020",
"nCodCli": 2370765,
"nDiaFat": 30,
"nValTotMes": 3302
},
"departamentos": [],
"emailCliente": {
"cEnviarBoleto": "",
"cEnviarLinkNfse": "",
"cEnviarRecibo": "",
"cUtilizarEmails": ""
},
"infAdic": {
"cCidPrestServ": "PETROPOLIS (RJ)",
"cCodART": "",
"cCodCateg": "1.01.02",
"cCodObra": "",
"cContato": "",
"cDadosAdicNF": "",
"nCodCC": 1208238,
"nCodProj": 0,
"nCodVend": 0
},
"itensContrato": [
{
"itemCabecalho": {
"codIntItem": "1",
"cCodCategItem": "",
"cNaoGerarFinanceiro": "N",
"codLC116": "3.05",
"codNBS": "",
"codServMunic": "01292",
"codServico": 0,
"natOperacao": "01",
"quant": 1,
"seq": 1,
"valorDed": 0,
"valorTotal": 3002,
"valorUnit": 3002
},
"itemDescrServ": {
"descrCompleta": "Serviços prestados"
},
"itemImpostos": {
"aliqCOFINS": 0,
"aliqCSLL": 0,
"aliqINSS": 0,
"aliqIR": 0,
"aliqISS": 5,
"aliqPIS": 0,
"redBaseINSS": 0,
"retCOFINS": "",
"retCSLL": "",
"retINSS": "",
"retIR": "",
"retISS": "N",
"retPIS": "",
"valorCOFINS": 0,
"valorCSLL": 0,
"valorINSS": 0,
"valorIR": 0,
"valorISS": 150.1,
"valorPIS": 0
},
"itemLeiTranspImp": {
"aliMunicipal": 0,
"aliqEstadual": 0,
"aliqFederal": 0,
"chave": "",
"fonte": ""
}
},
{
"itemCabecalho": {
"codIntItem": "2",
"cCodCategItem": "",
"cNaoGerarFinanceiro": "N",
"codLC116": "17.01",
"codNBS": "",
"codServMunic": "0162-8/99",
"codServico": 3412648,
"natOperacao": "01",
"quant": 1,
"seq": 2,
"valorDed": 0,
"valorTotal": 300,
"valorUnit": 300
},
"itemDescrServ": {
"descrCompleta": "Homologação de processo contábil"
},
"itemImpostos": {
"aliqCOFINS": 0,
"aliqCSLL": 0,
"aliqINSS": 0,
"aliqIR": 0,
"aliqISS": 3,
"aliqPIS": 0,
"redBaseINSS": 0,
"retCOFINS": "",
"retCSLL": "",
"retINSS": "",
"retIR": "",
"retISS": "N",
"retPIS": "",
"valorCOFINS": 0,
"valorCSLL": 0,
"valorINSS": 0,
"valorIR": 0,
"valorISS": 9,
"valorPIS": 0
},
"itemLeiTranspImp": {
"aliMunicipal": 0,
"aliqEstadual": 0,
"aliqFederal": 0,
"chave": "",
"fonte": ""
}
}
],
"observacoes": {
"cObsContrato": ""
},
"vencTextos": {
"cAdContrato": "N",
"cAdPeriodo": "N",
"cAdVenc": " ",
"cAntecipar": "",
"cCodPerRef": "001",
"cDiaFim": 0,
"cDiaIni": 0,
"cPostergar": "",
"cProxMes": "",
"cTpVenc": "001",
"nDiaFixo": 0,
"nDias": 5
}
}
```

### ListarContratos

Lista os contratos cadastrados.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| csListarRequest | [csListarRequest](#cslistarrequest) | ListarContratos Request |

**Retorno:** csListarResponse — ListarContratos Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 50,
"apenas_importado_api": "N"
}
```

### UpsertContrato

Inclui / Altera um contrato

| Parâmetro | Tipo | Descrição |
|---|---|---|
| contratoCadastro | [contratoCadastro](#contratocadastro) | Cadastro de Contrato de Serviço |

**Retorno:** csStatus — UpsertContrato Response

Exemplo de `param`:

```json
{
"cabecalho": {
"cCodIntCtr": "019289Tb2",
"cCodSit": "10",
"cNumCtr": "2020/01001",
"cTipoFat": "01",
"dVigFinal": "30/03/2022",
"dVigInicial": "29/03/2020",
"nCodCli": 2370765,
"nDiaFat": 30,
"nValTotMes": 3302
},
"departamentos": [],
"emailCliente": {
"cEnviarBoleto": "",
"cEnviarLinkNfse": "",
"cEnviarRecibo": "",
"cUtilizarEmails": ""
},
"infAdic": {
"cCidPrestServ": "PETROPOLIS (RJ)",
"cCodART": "",
"cCodCateg": "1.01.02",
"cCodObra": "",
"cContato": "",
"cDadosAdicNF": "",
"nCodCC": 1208238,
"nCodProj": 0,
"nCodVend": 0
},
"itensContrato": [
{
"itemCabecalho": {
"codIntItem": "1",
"cCodCategItem": "",
"cNaoGerarFinanceiro": "N",
"codLC116": "3.05",
"codNBS": "",
"codServMunic": "01292",
"codServico": 0,
"natOperacao": "01",
"quant": 1,
"seq": 1,
"valorDed": 0,
"valorTotal": 3002,
"valorUnit": 3002
},
"itemDescrServ": {
"descrCompleta": "Serviços prestados"
},
"itemImpostos": {
"aliqCOFINS": 0,
"aliqCSLL": 0,
"aliqINSS": 0,
"aliqIR": 0,
"aliqISS": 5,
"aliqPIS": 0,
"redBaseINSS": 0,
"retCOFINS": "",
"retCSLL": "",
"retINSS": "",
"retIR": "",
"retISS": "N",
"retPIS": "",
"valorCOFINS": 0,
"valorCSLL": 0,
"valorINSS": 0,
"valorIR": 0,
"valorISS": 150.1,
"valorPIS": 0
},
"itemLeiTranspImp": {
"aliMunicipal": 0,
"aliqEstadual": 0,
"aliqFederal": 0,
"chave": "",
"fonte": ""
}
},
{
"itemCabecalho": {
"codIntItem": "2",
"cCodCategItem": "",
"cNaoGerarFinanceiro": "N",
"codLC116": "17.01",
"codNBS": "",
"codServMunic": "0162-8/99",
"codServico": 3412648,
"natOperacao": "01",
"quant": 1,
"seq": 2,
"valorDed": 0,
"valorTotal": 300,
"valorUnit": 300
},
"itemDescrServ": {
"descrCompleta": "Homologação de processo contábil"
},
"itemImpostos": {
"aliqCOFINS": 0,
"aliqCSLL": 0,
"aliqINSS": 0,
"aliqIR": 0,
"aliqISS": 3,
"aliqPIS": 0,
"redBaseINSS": 0,
"retCOFINS": "",
"retCSLL": "",
"retINSS": "",
"retIR": "",
"retISS": "N",
"retPIS": "",
"valorCOFINS": 0,
"valorCSLL": 0,
"valorINSS": 0,
"valorIR": 0,
"valorISS": 9,
"valorPIS": 0
},
"itemLeiTranspImp": {
"aliMunicipal": 0,
"aliqEstadual": 0,
"aliqFederal": 0,
"chave": "",
"fonte": ""
}
}
],
"observacoes": {
"cObsContrato": ""
},
"vencTextos": {
"cAdContrato": "N",
"cAdPeriodo": "N",
"cAdVenc": " ",
"cAntecipar": "",
"cCodPerRef": "001",
"cDiaFim": 0,
"cDiaIni": 0,
"cPostergar": "",
"cProxMes": "",
"cTpVenc": "001",
"nDiaFixo": 0,
"nDias": 5
}
}
```

## Tipos

### ItensExclusao

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codItem | integer | não | Identificação do Item do Contrato. (Gerado automaticamente na Inclusão do item do contrato) |
| codIntItem | string(30) | não | Código de integração do item do contrato. |

### ItensExclusaoArray

Este parâmetro é um array do tipo ItensExclusao

Lista de ItensExclusao

### cabecalho

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCtr | integer | não | Código do contrato de serviços. (Gerado internamente, não é visualizado na tela) |
| cCodIntCtr | string(20) | não | Código de integração do contrato de serviços. (Utilizado em contratos criados via API, não é visualizado na tela) |
| nCodCli | integer | não | Código do cliente a que se refere o contrato de serviços. (Gerado internamente, não é visualizado na tela) |
| cNumCtr | string(60) | não | Número do contrato de serviços. (Informado pelo usuário / visualizado na tela) |
| cCodSit | string(2) | não | Código da situação do contrato de serviços. Pode ser: 00 - Em Elaboração 10 - Ativo 90 - Suspenso 99 - Cancelado |
| dVigInicial | string(10) | não | Data da vigência inicial do contrato de serviços. |
| dVigFinal | string(10) | não | Data de vigência final do contrato de serviços. |
| nDiaFat | integer | não | Dia de faturamento. |
| nValTotMes | decimal | não | Valor total mensal do contrato de serviços. (Calculado automaticamente) |
| cTipoFat | string(2) | não | Tipo de Faturamento do Contrato. Pode ser: 01 - Todo Mês (mensal) 02 - A cada 2 meses (bimestral) 03 - A cada 3 meses (trimestral) 06 - A cada 6 meses (semestral) 12 - A cada 12 meses (anual) |

### caracteristicas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cConteudo | string(7000) | não | Conteúdo da Característica. |
| cNome | string(70) | não | Nome da característica. |
| nIdCampo | integer | não | Id do campo característica. |
| nIdCaracteristica | integer | não | ID da Característica. |

### caracteristicasArray

Este parâmetro é um array do tipo caracteristicas

Lista de caracteristicas

### contratoCadastro

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cabecalho | cabecalho departamentos departamentosArray | não | Distribuição por departamento |
| infAdic | infAdic vencTextos vencTextos itensContrato itensContratoArray emailCliente emailCliente | não | Dados do envio de e-mail do cliente |
| observacoes | observacoes | não | Observações do contrato |
| despesasReembolsaveis | despesasReembolsaveis | não | Despesas reembolsáveis |
| produtosUtilizados | produtosUtilizados | não | Produtos Utilizados no contrato. |
| infoCadastro | infoCadastro | não | Informações complementares do contrato. |
| caracteristicas | caracteristicasArray | não | Características do Contrato de Serviço. |

### contratoCadastroArray

Este parâmetro é um array do tipo contratoCadastro

Lista de contratoCadastro

### contratoChave

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCtr | integer | não | Código do contrato de serviços. (Gerado internamente, não é visualizado na tela) |
| cCodIntCtr | string(20) | não | Código de integração do contrato de serviços. (Utilizado em contratos criados via API, não é visualizado na tela) |
| cExibirCaracteristicas | string(1) | não | Exibir as características (Sim/Não). Preencher com "S" caso o usuário confirme a exibição ou "N" quando o usuário não desejar. |

### csConsultarRequest

ConsultarContrato Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| contratoChave | contratoChave | não | Chave de Pesquisa do Contrato de Serviço. |

### csConsultarResponse

ConsultarContrato Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| contratoCadastro | contratoCadastro | não | Cadastro de Contrato de Serviço |

### csExcluirItemRequest

ExcluirItem Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| contratoChave | contratoChave | não | Chave de Pesquisa do Contrato de Serviço. |
| ItensExclusao | ItensExclusaoArray | não | Itens a serem excluídos do contrato. |

### csExcluirItemResponse

ExcluirItem Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntCtr | string(20) | não | Código de integração do contrato de serviços. (Utilizado em contratos criados via API, não é visualizado na tela) |
| nCodCtr | integer | não | Código do contrato de serviços. (Gerado internamente, não é visualizado na tela) |
| cCodStatus | string(4) | não | Código do Status |
| cDescStatus | text | não | Descrição do Status |

### csListarRequest

ListarContratos Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer registros_por_pagina integer apenas_importado_api string ordenar_por string 100(1) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_descrescente | string filtrar_por_data_de string 10 filtrar_por_data_ate string 10 filtrar_apenas_inclusao string 1 filtrar_apenas_alteracao string 1 filtrar_cnpj_cpf string 20(1) | não | Filtrar os contratos por CNPJ/CPF. |
| filtrar_cliente | integer cExibeObs string(1) | não | (S/N) Indica se a "Observação / Dados Adicionais" serão retornados na listagem. |
| cExibirProdutos | string(1) | não | Exibir os produtos utilizados (S/N). Preencher com "S" ou "N". |
| cExibirInfoCadastro | string(1) | não | Exibir as informações complementares do contrato (S/N). Preencher com "S" ou "N". |
| cExibirCaracteristicas | string(1) | não | Exibir as características (Sim/Não). Preencher com "S" caso o usuário confirme a exibição ou "N" quando o usuário não desejar. |

### csListarResponse

ListarContratos Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer total_de_paginas integer registros integer total_de_registros integer contratoCadastro contratoCadastroArray | não | Cadastro de Contrato de Serviço |

### csStatus

UpsertContrato Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntCtr | string(20) | não | Código de integração do contrato de serviços. (Utilizado em contratos criados via API, não é visualizado na tela) |
| nCodCtr | integer | não | Código do contrato de serviços. (Gerado internamente, não é visualizado na tela) |
| cCodStatus | string(4) | não | Código do Status |
| cDescStatus | text | não | Descrição do Status |

### departamentos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodDep | string(40) | não | Código do Departamento |
| cDesDep | string(50) | não | Descrição do Departamento |
| nValDep | decimal | não | Valor do rateio |
| nPerDep | decimal | não | Percentual do rateio |

### departamentosArray

Este parâmetro é um array do tipo departamentos

Lista de departamentos

### despesaReembolsavel

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAcaoReemb | string(1) | não | Ação para o reembolso, pode ser: I - Inclusão A - Alteração E - Exclusão |
| nCodReemb | integer | não | ID do Reembolso |
| dDataReemb | string(10) | não | Data do reembolso |
| nValorReemb | decimal | não | Valor do Reembolso |
| cDescReemb | string(200) | não | Descrição do reembolso |
| cRecorrenteReemb | string(1) | não | Indica se o reembolso é recorrente. [S/N] |

### despesaReembolsavelArray

Este parâmetro é um array do tipo despesaReembolsavel

Lista de despesaReembolsavel

### despesasReembolsaveis

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodCategReemb | string(20) | não | Código da categoria para reembolso |
| despesaReembolsavel | despesaReembolsavelArray | não | Despesa reembolsável |

### emailCliente

Dados do envio de e-mail do cliente

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cEnviarRecibo | string(1) | não | Enviar um recibo de prestação de serviço (ao invés de NFS-e) |
| cEnviarLinkNfse | string(1) | não | Enviar o link da NFS-e gerada na Prefeitura |
| cEnviarBoleto | string(1) | não | Enviar também o(s) boleto(s) de cobrança |
| cEnviarPix | string(1) | não | Enviar também o(s) PIX(s) de cobrança |
| cUtilizarEmails | text | não | Utilizar os seguintes endereços de e-mail |
| cEnvViaUnica | string(1) | não | Enviar ao cliente Via Única (Nota Fiscais Modelos 21 e 22). Pode ser: S - Sim N - Não |

### infAdic

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodCateg | string(20) | não | Código da Categoria |
| nCodVend | integer | não | Código do Vendedor |
| nCodProj | integer | não | Código do Projeto |
| nCodCC | integer | não | Código da Conta Corrente |
| cContato | string(100) | não | Nome do Contato |
| cCidPrestServ | string(40) | não | Cidade da Prestação do Serviço e Estado |
| cCodObra | string(15) | não | Código da Obra |
| cCodART | string(20) | não | Código ART |
| cNumEncap | string(15) | não | Código de Encapsulamento de notas dedutoras |
| cDadosAdicNF | text | não | Dados Adicionais para a Nota Fiscal |
| cUsoConsumo | string(1) | não | Uso e consumo pessoal. (0=Não, 1=Sim). |
| nIdDestinatario | integer | não | ID Cliente para o Destinatário. |

### infoCadastro

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dInc | string(10) | não | Data da Inclusão. No formato dd/mm/aaaa. Não deve ser informado na Inclusão/Alteração. |
| hInc | string(8) | não | Hora da Inclusão. No formato hh:mm:ss. Não deve ser informado na Inclusão/Alteração. |
| uInc | string(10) | não | Usuário da Inclusão. Não deve ser informado na Inclusão/Alteração. |
| dAlt | string(10) | não | Data da Alteração. No formato dd/mm/aaaa. Não deve ser informado na Inclusão/Alteração. |
| hAlt | string(8) | não | Hora da Alteração. No formato hh:mm:ss. Não deve ser informado na Inclusão/Alteração. |
| uAlt | string(10) | não | Usuário da Alteração. Não deve ser informado na Inclusão/Alteração. |
| cImpAPI | string(1) | não | Importado pela API (S/N). Não deve ser informado na Inclusão/Alteração. |
| cOrigem | string(3) | não | Origem do Contrato de Serviço. Informado na Inclusão. |

### itemCabecalho

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codItem | integer | não | Identificação do Item do Contrato. (Gerado automaticamente na Inclusão do item do contrato) |
| codIntItem | string(30) | não | Código de integração do item do contrato. |
| seq | integer | não | Sequência do Item do Contrato. |
| codServico | integer | não | Código Interno do Serviço conforme cadastrado na tabela de serviços. Caso preenchido, irá assumir as informações do cadastro de serviço. Se não for preenchido, assumirá os valores informados na API. |
| natOperacao | string(2) | não | Natureza da Operação ou Tipo de Tributação dos Serviços. Caso tenha informado a tag "codServico" o preenchimento passa a ser opcional e irá assumir o valor informado no cadastro do respectivo serviço. Valores pode variar de acordo com o município. Verifique a legislação da sua cidade para obter os tipos de tributação disponíveis. |
| codServMunic | string(20) | não | Código do Serviço Municipal ou CNAE. Caso tenha informado a tag "codServico" o preenchimento passa a ser opcional e irá assumir o valor informado no cadastro do respectivo serviço. Valores pode variar de acordo com o município. Verifique a legislação da sua cidade para obter os códigos de serviço disponíveis. |
| codLC116 | string(10) | não | Código do Serviço conforme Lei Complementar (LC 116). Caso tenha informado a tag "codServico" o preenchimento passa a ser opcional e irá assumir o valor informado no cadastro do respectivo serviço. Tabela única para todos os municípios. |
| quant | decimal | não | Quantidade de serviços. Caso tenha informado a tag "codServico" o preenchimento passa a ser opcional e irá assumir o valor padrão 1. |
| valorUnit | decimal | não | Valor Unitário do serviço. Caso tenha informado a tag "codServico" o preenchimento passa a ser opcional e irá assumir o valor informado no cadastro do respectivo serviço. |
| cTpDesconto | string(1) | não | Tipo de Desconto. Pode ser: P - Percentual V - Valor |
| valorDesconto | decimal | não | Valor do Desconto. |
| aliqDesconto | decimal | não | Aliquota do Desconto. |
| valorOutrasRetencoes | decimal | não | Valor de Outras Retenções. (Disponível apenas para cidades que oferecem esse recurso.) |
| valorAcrescimo | decimal | não | Valor de Acréscimos e taxas. (Disponível apenas para cidades que oferecem esse recurso.) |
| codNBS | string(9) | não | Código da Nomenclatura Brasileira de Serviços (NBS). Caso tenha informado a tag "codServico" irá assumir o valor informado no cadastro do respectivo serviço. |
| cNaoGerarFinanceiro | string(1) | não | Não gerar conta a receber para este item. Informar "S" para não gerar movimento financeiro. Informar "N" para gerar movimento financeiro. |
| cCodCategItem | string(20) | não | Código da Categoria. |
| valorDed | decimal | não | Valor de Deduções. Esse campo é calculado automaticamente pelo Omie e não deve ser informado na inclusão/alteração. |
| valorTotal | decimal | não | Valor total do item. Esse campo é calculado automaticamente pelo Omie e não deve ser informado na inclusão/alteração. |

### itemDescrServ

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| descrCompleta | text | não | Informe a descrição completa do serviço prestado |

### itemImpostos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| aliqISS | decimal | não | Alíquota de ISS. |
| valorISS | decimal | não | Valor do ISS. Esse campo é calculado automaticamente pelo Omie e não deve ser informado na inclusão/alteração. |
| retISS | string(1) | não | Retém ISS (S/N). Indica se o imposto deve ser retido ou não. |
| cUtilizaValorImposto | string(1) | não | Indica se o valor informado para os Impostos Federais deverá ser mantido ao invés de ser recalculado a partir da alíquota. Assim: Caso seja informado "N", indica que valor do imposto deve ser calculado a partir da alíquota e base de cálculo. Caso seja informado "S", indica que o valor do imposto será mantido e a alíquota será recalculada a partir do valor do imposto e base de cálculo. |
| aliqIR | decimal | não | Alíquota de IR. Para o cálculo do imposto o preenchimento é obrigatório caso a tag [cUtilizaValorImposto] seja diferente de "S". Lembre-se também de indicar se o imposto deve ser retido ou não na tag correspondente. |
| valorIR | decimal | não | Valor do IR. Esse campo é calculado automaticamente pelo Omie e não deve ser informado na inclusão/alteração caso a tag [cUtilizarValorImposto] seja diferente de "S". Caso a tag [cUtilizarValorImposto] seja preenchida com "S", indicará que o valor informado deve ser preservado e que a respectiva alíquota deve ser calculada ao invés do valor do imposto. Nesse caso, o alíquota informada na tag correspondente será desprezada. |
| retIR | string(1) | não | Retém IR (S/N). Indica se o imposto deve ser retido ou não. |
| aliqPIS | decimal | não | Alíquota de PIS. Para o cálculo do imposto o preenchimento é obrigatório caso a tag [cUtilizaValorImposto] seja diferente de "S". Lembre-se também de indicar se o imposto deve ser retido ou não na tag correspondente. |
| valorPIS | decimal | não | Valor do PIS. Esse campo é calculado automaticamente pelo Omie e não deve ser informado na inclusão/alteração caso a tag [cUtilizarValorImposto] seja diferente de "S". Caso a tag [cUtilizarValorImposto] seja preenchida com "S", indicará que o valor informado deve ser preservado e que a respectiva alíquota deve ser calculada ao invés do valor do imposto. Nesse caso, o alíquota informada na tag correspondente será desprezada. |
| retPIS | string(1) | não | Retém PIS (S/N). Indica se o imposto deve ser retido ou não. |
| aliqCOFINS | decimal | não | Indica se o imposto foi alterado pelo usuário ou informado via importação de planilha ou API. Esse campo é preenchido automaticamente pelo Omie e não deve ser informado na inclusão/alteração. |
| valorCOFINS | decimal | não | Alíquota de COFINS. Para o cálculo do imposto o preenchimento é obrigatório caso a tag [cUtilizaValorImposto] seja diferente de "S". Lembre-se também de indicar se o imposto deve ser retido ou não na tag correspondente. |
| retCOFINS | string(1) | não | Retém COFINS (S/N). Indica se o imposto deve ser retido ou não. |
| aliqCSLL | decimal | não | Alíquota de CSLL. Para o cálculo do imposto o preenchimento é obrigatório caso a tag [cUtilizaValorImposto] seja diferente de "S". Lembre-se também de indicar se o imposto deve ser retido ou não na tag correspondente. |
| valorCSLL | decimal | não | Valor de CSLL. Esse campo é calculado automaticamente pelo Omie e não deve ser informado na inclusão/alteração caso a tag [cUtilizarValorImposto] seja diferente de "S". Caso a tag [cUtilizarValorImposto] seja preenchida com "S", indicará que o valor informado deve ser preservado e que a respectiva alíquota deve ser calculada ao invés do valor do imposto. Nesse caso, o alíquota informada na tag correspondente será desprezada. |
| retCSLL | string(1) | não | Retém CSLL (S/N). Indica se o imposto deve ser retido ou não. |
| aliqINSS | decimal | não | Alíquota de INSS. Para o cálculo do imposto o preenchimento é obrigatório caso a tag [cUtilizaValorImposto] seja diferente de "S". Lembre-se também de indicar se o imposto deve ser retido ou não na tag correspondente. |
| valorINSS | decimal | não | Valor de INSS. Esse campo é calculado automaticamente pelo Omie e não deve ser informado na inclusão/alteração caso a tag [cUtilizarValorImposto] seja diferente de "S". Caso a tag [cUtilizarValorImposto] seja preenchida com "S", indicará que o valor informado deve ser preservado e que a respectiva alíquota deve ser calculada ao invés do valor do imposto. Nesse caso, o alíquota informada na tag correspondente será desprezada. |
| retINSS | string(1) | não | Retém INSS (S/N). Indica se o imposto deve ser retido ou não. |
| redBaseINSS | decimal | não | Percentual de Redução da Base de Cálculo do INSS. |
| redBasePIS | decimal | não | Percentual de Redução da Base de Cálculo do PIS. |
| redBaseCOFINS | decimal | não | Percentual de Redução da Base de Cálculo do COFINS. |
| lDeduzISS | boolean | não | Deduz o ISS da Base de Cálculo de PIS e COFINS |
| cstIbsCbs | string(3) | não | Código da Situação Tributária IBS/CBS. Caso não preenchido para um novo item nos métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço ou configuração padrão da reforma tributária no Omie. |
| aliqCbs | decimal | não | Alíquota da CBS Caso não preenchido para um novo item nos métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço ou configuração padrão da reforma tributária no Omie. |
| aliqIbsUf | decimal | não | Alíquota do IBS Estadual. Caso não preenchido para um novo item nos métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço ou configuração padrão da reforma tributária no Omie. |
| aliqIbsMun | decimal | não | Alíquota do Alíquota do IBS Municipal. Caso não preenchido para um novo item nos métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço ou configuração padrão da reforma tributária no Omie. |
| percReducaoIbsUf | decimal | não | Percentual redução IBS municipal. Caso não preenchido para um novo item nos métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço ou configuração padrão da reforma tributária no Omie. |
| percReducaoIbsMun | decimal | não | Percentual redução IBS estadual. Caso não preenchido para um novo item nos métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço ou configuração padrão da reforma tributária no Omie. |
| percReducaoCbs | decimal | não | Percentual redução CBS. Caso não preenchido para um novo item nos métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço ou configuração padrão da reforma tributária no Omie. |
| classTrib | string(6) | não | Código de Classificação Tributária. Caso não preenchido para um novo item nos métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço ou configuração padrão da reforma tributária no Omie. |
| indOper | string(6) | não | Código Indicador de Operação. Caso não preenchido para um novo item nos métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço ou configuração padrão da reforma tributária no Omie. |
| manIbsMun | string(1) | não | Indica que houve alteração manual da alíquota de IBS Municipal. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço no Omie. |
| manIbsUf | string(1) | não | Indica que houve alteração manual da alíquota de IBS Estadual. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço no Omie. |
| manCbs | string(1) | não | Indica que houve alteração manual da alíquota de CBS. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço no Omie. |
| valorCbs | decimal | não | Valor da CBS. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço no Omie. |
| valorIbsUf | decimal | não | Valor do IBS Estadual. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço no Omie. |
| valorIbsMun | decimal | não | Valor do IBS Municipal. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço no Omie. |

### itemLeiTranspImp

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| aliqFederal | decimal | não | Alíquota da Carga Tributária Aprox. Federal |
| aliqEstadual | decimal | não | Alíquota Carga Trib. Aprox. Estadual |
| aliMunicipal | decimal | não | Alíquota Carga Trib. Aprox. Municipal |
| chave | string(6) | não | Chave do IBPT |
| fonte | string(34) | não | Fonte do IBPT |

### itemOutrasInf

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dItVigInicial | string(10) | não | Data da vigência inicial do item do contrato de serviços |
| dItVigFinal | string(10) | não | Data da vigência final do item do contrato de serviços |
| nTipoItVigFinal | integer | não | Tipo da vigência final do item do contrato de serviços. Valores possiveis: 1 - Data especifica 2 - Segue a vigência final do contrato 3 - Apenas para o proximo faturamento |

### itemViaUnica

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cModeloNF | string(2) | não | Indica qual modelo de NF será emitida para o serviço. Obrigatório quando a tag cEnvViaUnica for igual a "S". Pode ser: 21 - Nota Fiscal de Serviço de Comunicação 22 - Nota Fiscal de Serviço de Telecomunicação |
| cCFOP | string(10) | não | Código CFOP para NF Via Única (Modelos 21 e 22). Obrigatório quando a tag cEnvViaUnica for igual a "S". Utilize a tag "nCodigo" do método "ListarCFOP" da API /api/v1/produtos/cfop/ para obter essa informação. |
| cClassifServico | string(4) | não | Código da Classificação para NF Via Única (Modelos 21 e 22). Obrigatório quando a tag cEnvViaUnica for igual a "S". Utilize a tag "cCodigo" do método "ListarClassificacaoServico" da API /api/v1/servicos/classificacaoservico/ para obter essa informação. |
| cTipoReceita | string(1) | não | Indicador do Tipo de Receita para NF Via Única (Modelos 21 e 22). Obrigatório quando a tag cEnvViaUnica for igual a "S". Pode ser: 0 - Receita própria - serviços prestados 1 - Receita própria - cobrança de débitos 2 - Receita própria - venda de mercadorias 3 - Receita própria - venda de serviço pré-pago 4 - Outras receitas próprias 5 - Receitas de terceiros (co-faturamento) 9 - Outras receitas de terceiros |
| cTipoUtilizacao | string(1) | não | Código do tipo de utilização para NF Via Única (Modelos 21 e 22). Obrigatório quando a tag cEnvViaUnica for igual a "S". Utilize a tag "cCodigo" do método "ListarTipoUtilizacao" da API /api/v1/servicos/tipoutilizacao/ para obter essa informação. |

### itensContrato

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| itemCabecalho | itemCabecalho itemDescrServ itemDescrServ itemImpostos itemImpostos itemLeiTranspImp itemLeiTranspImp itemOutrasInf itemOutrasInf | não | Outras informações do item do contrato de serviços |
| itemViaUnica | itemViaUnica | não | Informações referente ao serviço da NF modelo 21 ou 22. |

### itensContratoArray

Este parâmetro é um array do tipo itensContrato

Lista de itensContrato

### lote_validade

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdLote | integer | não | Id do lote do produto. Obrigatório quando o produto possui controle de lote e o método do consumo do lote está definido como 'Manual' nas configurações.. |
| nQtdLote | decimal | não | Informe aqui a quantidade do lote para o produto. É obrigatório quando o produto possui controle de lote e o método do consumo do lote está definido como 'Manual' nas configurações. |

### lote_validadeArray

Este parâmetro é um array do tipo lote_validade

Lista de lote_validade

### observacoes

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cObsContrato | text | não | Observações do Contrato. Essas informação não serão exibidas na Nota Fiscal). |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### produtoUtilizado

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdItemPU | integer | não | (Código interno utilizado apenas na API). Não informar na inclusão. Esse código não aparece na tela do Omie. |
| cAcaoItemPU | string(1) | não | Pode ser: "A" - Alterar o item. "E" - Excluir o item. "I" - Incluir o item na alteração. |
| nCodProdutoPU | integer | não | Código interno do produto. (utilizado apenas na API). Esse código não aparece na tela do Omie. |
| nQtdePU | decimal | não | Quantidade. |
| codigo_local_estoque | integer | não | Código do Local do Estoque. |
| lote_validade | lote_validadeArray | não | Informações referentes ao lote e validade do produto. A tag só deve ser informada se o produto possuir controle de lote e se a intenção é informar os lotes "manualmente" por API. |

### produtoUtilizadoArray

Este parâmetro é um array do tipo produtoUtilizado

Lista de produtoUtilizado

### produtosUtilizados

Produtos Utilizados no contrato.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAcaoProdUtilizados | string(3) | não | Pode ser: REM - Será gerado uma remessa dos produtos para o cliente. EST - Será gerado uma saída de estoque. PED - Será gerado um pedido de venda. Obrigatório na inclusão. |
| cCodCategRem | string(20) | não | Código da Categoria da Remessa ou Pedido de Venda. Obrigatório quando usar [cAcaoFaturamento] como 'REM' ou 'PED'. |
| produtoUtilizado | produtoUtilizadoArray | não | Produtos utilizados no serviço. |

### vencTextos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cTpVenc | string(3) | não | Tipo de Vencimento. Pode ser: 001-Número de dias após faturar. 002-Fixar dia do mês (1 a 31). |
| nDias | integer | não | Número de Dias para a gerar o contas a receber |
| nDiaFixo | integer | não | Dia de vencimento fixo para a gerar o contas a receber |
| cProxMes | string(1) | não | Define se o vencimento ocorrerá somente no mês seguinte. |
| cAntecipar | string(1) | não | Define se deve antecipar o vencimento ao considerar apenas dias úteis |
| cPostergar | string(1) | não | Postergar Sábados, Domingos e Feriados Nacionais |
| cAdPeriodo | string(1) | não | Adicionar o período de referência associado ao faturamento |
| cAdContrato | string(1) | não | Adicionar o "Nº do Contrato" à descrição dos serviços na NFS-e |
| cAdVenc | string(1) | não | Adicionar o vencimento da parcela à descrição dos serviços na NFS-e |
| cCodPerRef | string(3) | não | Período de Referência - Código do período de referência para o faturamento. Pode ser: 001 Mês do faturamento 002 Mês Anterior ao faturamento 003 Mês Posterior ao faturamento 004 Período Anterior ao faturamento 005 Período Posterior ao faturamento 006 Período Anterior específico 007 Número da Parcela 008 Período Posterior específico 009 Período Atual específico |
| cDiaIni | integer | não | Dia Inicial - Dia para a data inicial do período de referência associado ao faturamentDia Inicial |
| cDiaFim | integer | não | Dia Final - Dia para a data final do período de referência associado ao faturamento |
