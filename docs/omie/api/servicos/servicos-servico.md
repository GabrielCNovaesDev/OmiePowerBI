# Serviços — `Servicos`

> Fonte: https://app.omie.com.br/api/v1/servicos/servico/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Serviços e NFS-e
- **Descrição:** Cria/edita/consulta serviços prestados pela empresa
- **Endpoint:** `POST https://app.omie.com.br/api/v1/servicos/servico/`
- **Versão:** v1
- **Métodos:** `AlterarCadastroServico`, `AssociarCodIntServico`, `ConsultarCadastroServico`, `ExcluirCadastroServico`, `IncluirCadastroServico`, `ListarCadastroServico`, `UpsertCadastroServico`

## Métodos

### AlterarCadastroServico

| Parâmetro | Tipo | Descrição |
|---|---|---|
| srvEditarRequest | [srvEditarRequest](#srveditarrequest) | AlterarCadastroServico Request |

**Retorno:** srvEditarResponse — AlterarCadastroServico Response

Exemplo de `param`:

```json
{
"intEditar": {
"cCodIntServ": "",
"nCodServ"    :0
},
"descricao": {
"cDescrCompleta":"descricao" },
"cabecalho": {
"cDescricao":"Descricao",
"cCodigo":"",
"cIdTrib":"",
"cCodServMun":"",
"cCodLC116":"",
"nIdNBS":"",
"nPrecoUnit":10.99,
"cCodCateg":""
},
"impostos":{
"nAliqISS":0,
"cRetISS":"N",
"nAliqPIS":0,
"cRetPIS":"N",
"nAliqCOFINS":0,
"cRetCOFINS":"N",
"nAliqCSLL":0,
"cRetCSLL":"N",
"nAliqIR":0,
"cRetIR":"N",
"nAliqINSS":0,
"cRetINSS":"N",
"nRedBaseINSS":0,
"nRedBaseCOFINS": 0,
"nRedBasePIS": 0,
"lDeduzISS" : false
}
}
```

### AssociarCodIntServico

| Parâmetro | Tipo | Descrição |
|---|---|---|
| srvAssociarRequest | [srvAssociarRequest](#srvassociarrequest) | AssociarCodIntServico Request |

**Retorno:** srvAssociarResponse — AssociarCodIntServico Response

Exemplo de `param`:

```json
{
"nCodServ": 0,
"cCodIntServ": ""
}
```

### ConsultarCadastroServico

| Parâmetro | Tipo | Descrição |
|---|---|---|
| srvConsultarRequest | [srvConsultarRequest](#srvconsultarrequest) | ConsultarCadastroServico Request |

**Retorno:** srvConsultarResponse — ConsultarCadastroServico Response

Exemplo de `param`:

```json
{
"cCodIntServ": "",
"nCodServ": 0
}
```

### ExcluirCadastroServico

| Parâmetro | Tipo | Descrição |
|---|---|---|
| srvExcluirRequest | [srvExcluirRequest](#srvexcluirrequest) | ExcluirCadastroServico Request |

**Retorno:** srvExcluirResponse — ExcluirCadastroServico Response

Exemplo de `param`:

```json
{
"cCodIntServ": "",
"nCodServ": 0
}
```

### IncluirCadastroServico

| Parâmetro | Tipo | Descrição |
|---|---|---|
| srvIncluirRequest | [srvIncluirRequest](#srvincluirrequest) | IncluirCadastroServico Request |

**Retorno:** srvIncluirResponse — IncluirCadastroServico Response

Exemplo de `param`:

```json
{
"intIncluir": {
"cCodIntServ": "1234" },
"descricao": {
"cDescrCompleta":"descricao" },
"cabecalho": {
"cDescricao":"Descricao",
"cCodigo":"1234",
"cIdTrib":"",
"cCodServMun":"",
"cCodLC116":"",
"nIdNBS":"",
"nPrecoUnit":10.99,
"cCodCateg":""
},
"impostos":{
"nAliqISS":0,
"cRetISS":"N",
"nAliqPIS":0,
"cRetPIS":"N",
"nAliqCOFINS":0,
"cRetCOFINS":"N",
"nAliqCSLL":0,
"cRetCSLL":"N",
"nAliqIR":0,
"cRetIR":"N",
"nAliqINSS":0,
"cRetINSS":"N",
"nRedBaseINSS":0,
"nRedBaseCOFINS": 0,
"nRedBasePIS": 0,
"lDeduzISS" : false
}
}
```

### ListarCadastroServico

| Parâmetro | Tipo | Descrição |
|---|---|---|
| srvListarRequest | [srvListarRequest](#srvlistarrequest) | ListarCadastroServico Request |

**Retorno:** srvListarResponse — ListarCadastroServico Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 20
}
```

### UpsertCadastroServico

| Parâmetro | Tipo | Descrição |
|---|---|---|
| srvUpsertRequest | [srvUpsertRequest](#srvupsertrequest) | UpsertCadastroServico Request |

**Retorno:** srvUpsertResponse — UpsertCadastroServico Response

Exemplo de `param`:

```json
{
"intEditar": {
"cCodIntServ": "",
"nCodServ"    :0
},
"descricao": {
"cDescrCompleta":"descricao" },
"cabecalho": {
"cDescricao":"Descricao",
"cCodigo":"",
"cIdTrib":"",
"cCodServMun":"",
"cCodLC116":"",
"nIdNBS":"",
"nPrecoUnit":10.99,
"cCodCateg":""
},
"impostos":{
"nAliqISS":0,
"cRetISS":"N",
"nAliqPIS":0,
"cRetPIS":"N",
"nAliqCOFINS":0,
"cRetCOFINS":"N",
"nAliqCSLL":0,
"cRetCSLL":"N",
"nAliqIR":0,
"cRetIR":"N",
"nAliqINSS":0,
"cRetINSS":"N",
"nRedBaseINSS":0,
"nRedBaseCOFINS": 0,
"nRedBasePIS": 0,
"lDeduzISS" : false
}
}
```

## Tipos

### cabecalho

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cDescricao | string(100) | não | Descrição Resumida do serviço prestado. |
| cCodigo | string(20) | não | Código do Serviço. |
| cIdTrib | string(2) | não | ID da Tributação dos Serviços. |
| cCodServMun | string(20) | não | Código do Serviço Municipal. |
| cCodLC116 | string(10) | não | Código do Serviço LC 116. |
| nIdNBS | string(9) | não | Id do NBS. |
| nPrecoUnit | decimal | não | Preço Unitário do Serviço. |
| cCodCateg | string(20) | não | Código da Categoria. |
| cTipoDesc | string(1) | não | Tipo do desconto. Pode ser: P - Percentual V - Valor Utilizado apenas nos métodos de Consulta/Listagem. |
| nValorDesc | decimal | não | Valor do desconto. Utilizado apenas nos métodos de Consulta/Listagem. |
| nAliqDesc | decimal | não | Percentual do desconto. Utilizado apenas nos métodos de Consulta/Listagem. |

### cadastros

Lista os cadastros encontrados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| intListar | intListar cabecalho cabecalho descricao descricao impostos impostos info info produtosUtilizados produtosUtilizados | não | Produtos Utilizados no serviço. |
| viaUnica | viaUnica | não | NF Via Única (Modelo 21 e 22) |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### descricao

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cDescrCompleta | text | não | Descrição completa do serviço prestado. |

### impostos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nAliqISS | decimal | não | Alíquota de ISS. |
| cRetISS | string(1) | não | ISS Retido (S/N). |
| nAliqPIS | decimal | não | Alíquota do PIS. |
| cRetPIS | string(1) | não | PIS Retido (S/N). |
| nAliqCOFINS | decimal | não | Alíquota de COFINS. |
| cRetCOFINS | string(1) | não | COFINS Retido (S/N). |
| nAliqCSLL | decimal | não | Alíquota de CSLL. |
| cRetCSLL | string(1) | não | CSLL Retido (S/N). |
| nAliqIR | decimal | não | Alíquota do IR. |
| cRetIR | string(1) | não | IR Retido (S/N). |
| nAliqINSS | decimal | não | Alíquota de INSS. |
| cRetINSS | string(1) | não | INSS Retido (S/N). |
| nRedBaseINSS | decimal | não | Alíquota de Redução da Base de Cálculo de INSS. |
| nRedBasePIS | decimal | não | Alíquota de Redução da Base de Cálculo de PIS |
| nRedBaseCOFINS | decimal | não | Alíquota de Redução da Base de Cálculo de COFINS |
| lDeduzISS | boolean | não | Deduz o ISS da Base de Cálculo de PIS e COFINS. |
| nAliqCbs | decimal | não | Alíquota da CBS |
| cCstIbsCbs | string(3) | não | Código da Situação Tributária IBS/CBS. |
| nAliqIbsUf | decimal | não | Alíquota do IBS Estadual. |
| nAliqIbsMun | decimal | não | Alíquota do Alíquota do IBS Municipal. |
| nPercReducaoIbsUf | decimal | não | Percentual redução IBS municipal. |
| nPercReducaoIbsMun | decimal | não | Percentual redução IBS estadual. |
| nPercReducaoCbs | decimal | não | Percentual redução CBS. |
| cClassTrib | string(6) | não | Código de Classificação Tributária. |
| cIndOper | string(6) | não | Código Indicador de Operação. |
| cCstPIS | string(2) | não | Código da Situação Tributária (CST) do PIS. |
| nAliqApuPIS | decimal | não | Alíquota de apuração do PIS. |
| cCstCOFINS | string(2) | não | Código da Situação Tributária (CST) do COFINS. |
| nAliqApuCOFINS | decimal | não | Alíquota de apuração do COFINS. |

### info

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dInc | string(10) | não | Data da Inclusão. |
| hInc | string(8) | não | Hora da Inclusão. |
| uInc | string(10) | não | Usuário da Inclusão. |
| dAlt | string(10) | não | Data da Alteração. |
| hAlt | string(8) | não | Hora da Alteração. |
| uAlt | string(10) | não | Usuário da Alteração. |
| cImpAPI | string(1) | não | Importado pela API (S/N). |
| inativo | string(1) | não | Indica se o serviço está inativo (S/N). |

### intEditar

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntServ | string(60) | não | Código de Integração do Serviço. (Utilizado em serviços criados via API, não é visualizado na tela) |
| nCodServ | integer | não | Código do serviço. (Gerado internamente, não é visualizado na tela) |

### intIncluir

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntServ | string(60) | não | Código de Integração do Serviço. (Utilizado em serviços criados via API, não é visualizado na tela) |

### intListar

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntServ | string(60) | não | Código de Integração do Serviço. (Utilizado em serviços criados via API, não é visualizado na tela) |
| nCodServ | integer | não | Código do serviço. (Gerado internamente, não é visualizado na tela) |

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

### produtoUtilizadoArray

Este parâmetro é um array do tipo produtoUtilizado

Lista de produtoUtilizado

### produtosUtilizados

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAtualizarProdutos | string(1) | não | Atualiza automaticamente. (S/N). Atualiza as alterações dos produtos utilizados nas Ordens de Serviço e nos Contratos. |
| produtoUtilizado | produtoUtilizadoArray | não | rodutos utilizados no serviço. |

### srvAssociarRequest

AssociarCodIntServico Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntServ | string(60) | não | Código de Integração do Serviço. (Utilizado em serviços criados via API, não é visualizado na tela) |
| nCodServ | integer | não | Código do serviço. (Gerado internamente, não é visualizado na tela) |

### srvAssociarResponse

AssociarCodIntServico Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntServ | string(60) | não | Código de Integração do Serviço. (Utilizado em serviços criados via API, não é visualizado na tela) |
| nCodServ | integer | não | Código do serviço. (Gerado internamente, não é visualizado na tela) |
| cCodStatus | string(4) | não | Código do Status |
| cDescStatus | text | não | Descrição do Status |

### srvConsultarRequest

ConsultarCadastroServico Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntServ | string(60) | não | Código de Integração do Serviço. (Utilizado em serviços criados via API, não é visualizado na tela) |
| nCodServ | integer | não | Código do serviço. (Gerado internamente, não é visualizado na tela) |

### srvConsultarResponse

ConsultarCadastroServico Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| intListar | intListar cabecalho cabecalho descricao descricao impostos impostos info info produtosUtilizados produtosUtilizados | não | Produtos Utilizados no serviço. |
| viaUnica | viaUnica | não | NF Via Única (Modelo 21 e 22) |

### srvEditarRequest

AlterarCadastroServico Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| intEditar | intEditar cabecalho cabecalho descricao descricao impostos impostos produtosUtilizados produtosUtilizados | não | Produtos Utilizados no serviço. |
| viaUnica | viaUnica | não | NF Via Única (Modelo 21 e 22) |

### srvEditarResponse

AlterarCadastroServico Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntServ | string(60) | não | Código de Integração do Serviço. (Utilizado em serviços criados via API, não é visualizado na tela) |
| nCodServ | integer | não | Código do serviço. (Gerado internamente, não é visualizado na tela) |
| cCodStatus | string(4) | não | Código do Status |
| cDescStatus | text | não | Descrição do Status |

### srvExcluirRequest

ExcluirCadastroServico Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntServ | string(60) | não | Código de Integração do Serviço. (Utilizado em serviços criados via API, não é visualizado na tela) |
| nCodServ | integer | não | Código do serviço. (Gerado internamente, não é visualizado na tela) |

### srvExcluirResponse

ExcluirCadastroServico Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntServ | string(60) | não | Código de Integração do Serviço. (Utilizado em serviços criados via API, não é visualizado na tela) |
| nCodServ | integer | não | Código do serviço. (Gerado internamente, não é visualizado na tela) |
| cCodStatus | string(4) | não | Código do Status |
| cDescStatus | text | não | Descrição do Status |

### srvIncluirRequest

IncluirCadastroServico Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| intIncluir | intIncluir cabecalho cabecalho descricao descricao impostos impostos produtosUtilizados produtosUtilizados | não | Produtos Utilizados no serviço. |
| viaUnica | viaUnica | não | NF Via Única (Modelo 21 e 22) |

### srvIncluirResponse

IncluirCadastroServico Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntServ | string(60) | não | Código de Integração do Serviço. (Utilizado em serviços criados via API, não é visualizado na tela) |
| nCodServ | integer | não | Código do serviço. (Gerado internamente, não é visualizado na tela) |
| cCodStatus | string(4) | não | Código do Status |
| cDescStatus | text | não | Descrição do Status |

### srvListarRequest

ListarCadastroServico Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página retornada |
| nRegPorPagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| cOrdenarPor | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| cOrdemDecrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |
| dInclusaoInicial | string(10) | não | Data da Inclusão Inicial. |
| dInclusaoFinal | string(10) | não | Data da Inclusão final |
| dAlteracaoInicial | string(10) | não | Data da Alteração Inicial. |
| dAlteracaoFinal | string(10) | não | Data da Alteração final. |
| hInclusaoInicial | string(8) | não | Hora da Inclusão Inicial. |
| hInclusaoFinal | string(8) | não | Hora da Inclusão Final. |
| hAlteracaoInicial | string(8) | não | Hora da Alteração Inicial. |
| hAlteracaoFinal | string(8) | não | Hora da Alteração Final. |
| cDescricao | string(100) | não | Descrição Resumida do serviço prestado. |
| cCodigo | string(20) | não | Código do Serviço. |
| inativo | string(1) | não | Indica se o serviço está inativo (S/N). |
| cExibirProdutos | string(1) | não | Exibir os produtos utilizados (S/N). Preencher com "S" ou "N". |

### srvListarResponse

ListarCadastroServico Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página retornada |
| nTotPaginas | integer | não | Número total de páginas |
| nRegistros | integer | não | Número de registros retornados na página. |
| nTotRegistros | integer | não | total de registros encontrados |
| cadastros | cadastrosArray | não | Lista os cadastros encontrados. |

### srvUpsertRequest

UpsertCadastroServico Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| intEditar | intEditar cabecalho cabecalho descricao descricao impostos impostos viaUnica viaUnica | não | NF Via Única (Modelo 21 e 22) |

### srvUpsertResponse

UpsertCadastroServico Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntServ | string(60) | não | Código de Integração do Serviço. (Utilizado em serviços criados via API, não é visualizado na tela) |
| nCodServ | integer | não | Código do serviço. (Gerado internamente, não é visualizado na tela) |
| cCodStatus | string(4) | não | Código do Status |
| cDescStatus | text | não | Descrição do Status |

### viaUnica

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cUtilizaViaUnica | string(1) | não | Indica se o serviço utiliza Nota Fiscal Via Única (Modelos 21 e 22). Pode ser: S - Sim N - Não |
| cModeloNF | string(2) | não | Indica qual modelo de NF será emitida para o serviço. Obrigatório quando a tag cUtilizaViaUnica for igual a "S". Pode ser: 21 - Nota Fiscal de Serviço de Comunicação 22 - Nota Fiscal de Serviço de Telecomunicação |
| cCFOP | string(10) | não | Código CFOP para NF Via Única (Modelos 21 e 22). Obrigatório quando a tag cUtilizaViaUnica for igual a "S". Utilize a tag "nCodigo" do método "ListarCFOP" da API /api/v1/produtos/cfop/ para obter essa informação. |
| cClassifServico | string(4) | não | Código da Classificação para NF Via Única (Modelos 21 e 22). Obrigatório quando a tag cUtilizaViaUnica for igual a "S". Utilize a tag "cCodigo" do método "ListarClassificacaoServico" da API /api/v1/servicos/classificacaoservico/ para obter essa informação. |
| cTipoReceita | string(1) | não | Indicador do Tipo de Receita para NF Via Única (Modelos 21 e 22). Obrigatório quando a tag cUtilizaViaUnica for igual a "S". Pode ser: 0 - Receita própria - serviços prestados 1 - Receita própria - cobrança de débitos 2 - Receita própria - venda de mercadorias 3 - Receita própria - venda de serviço pré-pago 4 - Outras receitas próprias 5 - Receitas de terceiros (co-faturamento) 9 - Outras receitas de terceiros |
| cTipoUtilizacao | string(1) | não | Código do tipo de utilização para NF Via Única (Modelos 21 e 22). Obrigatório quando a tag cUtilizaViaUnica for igual a "S". Utilize a tag "cCodigo" do método "ListarTipoUtilizacao" da API /api/v1/servicos/tipoutilizacao/ para obter essa informação. |
