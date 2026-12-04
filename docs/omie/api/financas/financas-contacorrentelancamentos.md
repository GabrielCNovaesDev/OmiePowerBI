# Contas Correntes - Lançamentos — `ContaCorrenteLancamentos`

> Fonte: https://app.omie.com.br/api/v1/financas/contacorrentelancamentos/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Finanças
- **Descrição:** Cria/edita/consulta lançamentos na conta corrente
- **Endpoint:** `POST https://app.omie.com.br/api/v1/financas/contacorrentelancamentos/`
- **Versão:** v1
- **Métodos:** `AlterarLancCC`, `ConsultaLancCC`, `ExcluirLancCC`, `IncluirLancCC`, `ListarLancCC`

## Métodos

### AlterarLancCC

| Parâmetro | Tipo | Descrição |
|---|---|---|
| lanccAlterarRequest | [lanccAlterarRequest](#lanccalterarrequest) | AlterarLancCC Request |

**Retorno:** lanccAlterarResponse — AlterarLancCC Response

Exemplo de `param`:

```json
{
"cCodIntLanc": "1790776553",
"cabecalho":
{
"nCodCC": 427619317,
"dDtLanc": "30/09/2026",
"nValorLanc": 123.46
},
"detalhes":
{
"cCodCateg": "1.01.02",
"cTipo": "DIN",
"nCodCliente": 2485994,
"cObs": "Referente a jardinagem executada na matriz"
}
}
```

### ConsultaLancCC

| Parâmetro | Tipo | Descrição |
|---|---|---|
| lanccConsultarRequest | [lanccConsultarRequest](#lanccconsultarrequest) | ConsultaLancCC Request |

**Retorno:** lanccConsultarResponse — ConsultaLancCC Response

Exemplo de `param`:

```json
{
"nCodLanc": 0,
"cCodIntLanc": ""
}
```

### ExcluirLancCC

| Parâmetro | Tipo | Descrição |
|---|---|---|
| lanccExcluirRequest | [lanccExcluirRequest](#lanccexcluirrequest) | ExcluirLancCC Request |

**Retorno:** lanccExcluirResponse — ExcluirLancCC Response

Exemplo de `param`:

```json
{
"nCodLanc": 0,
"cCodIntLanc": ""
}
```

### IncluirLancCC

| Parâmetro | Tipo | Descrição |
|---|---|---|
| lanccIncluirRequest | [lanccIncluirRequest](#lanccincluirrequest) | IncluirLancCC Request |

**Retorno:** lanccIncluirResponse — IncluirLancCC Response

Exemplo de `param`:

```json
{
"cCodIntLanc": "1790776553",
"cabecalho":
{
"nCodCC": 427619317,
"dDtLanc": "30/09/2026",
"nValorLanc": 123.46
},
"detalhes":
{
"cCodCateg": "1.01.02",
"cTipo": "DIN",
"nCodCliente": 2485994,
"cObs": "Referente a jardinagem executada na matriz"
}
}
```

### ListarLancCC

| Parâmetro | Tipo | Descrição |
|---|---|---|
| lanccListarRequest | [lanccListarRequest](#lancclistarrequest) | ListarLancCC Request |

**Retorno:** lanccListarResponse — ListarLancCC Response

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
| cCodCateg | string(20) | não | Código da categoria. (Interno, utilizado apenas na integração via API, não é exibido na tela). Corresponde ao codigo do ListarCategorias (geral/categorias). Obrigatório na inclusão. Use categoria ativa e não totalizadora: código 1.x é receita (entrada), 2.x é despesa (saída) e 0.x é transferência. Em ConsultaLancCC e ListarLancCC, quando há rateio em mais de uma categoria, elas vêm em aCodCateg e este campo vem vazio. |
| nValor | decimal | não | Valor da categoria Informe nPerc ou nValor em cada item. Com nPerc preenchido, o nValor é calculado a partir dele. |
| nPerc | decimal | não | Percentual da categoria Informe nPerc ou nValor em cada item. Com nPerc preenchido, o nValor é calculado a partir dele. De 0 a 100. |

### aCodCategArray

Este parâmetro é um array do tipo aCodCateg

Lista de aCodCateg

### cabecalho

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCC | integer | não | Código da conta corrente. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da conta corrente cadastrada no Omie. Corresponde ao nCodCC do ListarContasCorrentes (geral/contacorrente). Obrigatório na inclusão; conta inativa é recusada. |
| dDtLanc | string(10) | não | Data do lançamento na conta corrente. No formato dd/mm/aaaa. Obrigatório na inclusão. |
| nValorLanc | decimal | não | Valor do lançamento Obrigatório na inclusão e maior que zero. Quem define se é entrada ou saída é a categoria (detalhes.cCodCateg). |

### departamentos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodDep | string(40) | não | Código do departamento. (Gerado internamente, não é visualizado na tela) Corresponde ao codigo do ListarDepartamentos (geral/departamentos), que é numérico. Obrigatório em cada item. |
| nValDep | decimal | não | Valor do departamento Na inclusão, informe em cada item só nPerDep ou só nValDep, e use o mesmo campo em todos os itens; o outro é calculado. Na alteração, cada item precisa de cCodDep, nPerDep e nValDep preenchidos para ser gravado. |
| nPerDep | decimal | não | Percentual do departamento Na inclusão, informe em cada item só nPerDep ou só nValDep, e use o mesmo campo em todos os itens; o outro é calculado. Na alteração, cada item precisa de cCodDep, nPerDep e nValDep preenchidos para ser gravado. De 0 a 100. |

### departamentosArray

Este parâmetro é um array do tipo departamentos

Lista de departamentos

### detalhes

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodCateg | string(20) | não | Código da categoria. (Interno, utilizado apenas na integração via API, não é exibido na tela). Corresponde ao codigo do ListarCategorias (geral/categorias). Obrigatório na inclusão. Use categoria ativa e não totalizadora: código 1.x é receita (entrada), 2.x é despesa (saída) e 0.x é transferência. Em ConsultaLancCC e ListarLancCC, quando há rateio em mais de uma categoria, elas vêm em aCodCateg e este campo vem vazio. |
| aCodCateg | aCodCategArray | não | Rateio do lançamento entre categorias, informado na inclusão (IncluirLancCC). As categorias precisam ser do mesmo grupo de detalhes.cCodCateg (todas 1.x ou todas 2.x, sem 0.x) e não podem repetir. A soma deve fechar 100% e o valor de cabecalho.nValorLanc. |
| cTipo | string(5) | não | Tipo de documento. Pode ser: ADI - Adiantamento BOL - Boleto CRT - Cartão CHQ - Cheque CON - Convênios CRE - Crediário DRF - DARF DAS - DAS DEB - Débito em conta DIN - Dinheiro DOC - DOC GUIA - Guia de Recolhimento PROT - Protesto REC - Recibo RPA - RPA TED - TED TRA - Transferência 99999 - Outros Obrigatório na inclusão. Além dos códigos listados, aceita qualquer código do cadastro de tipos de documento, como PIX (Pix), TAR (Tarifa), SAQ (Saque), APL (Aplicação), REND (Rendimentos) e APOR (Aporte); a lista completa sai do PesquisarTipoDocumento (geral/tiposdoc). |
| cNumDoc | string(20) | não | Número do Documento. Na alteração, o valor enviado substitui o gravado, inclusive vazio ou 0. |
| nCodCliente | integer | não | Código de Cliente / Favorecido. (Gerado internamente, não é visualizado na tela) Corresponde ao codigo_cliente_omie do ListarClientes (geral/clientes). Use só em lançamento que não é transferência. Na alteração, o valor enviado substitui o gravado, inclusive vazio ou 0. |
| nCodProjeto | integer | não | Código do projeto. (Gerado internamente, não é visualizado na tela) Corresponde ao codigo do ListarProjetos (geral/projetos); projeto inativo é recusado. Use só em lançamento que não é transferência. Na alteração, o valor enviado substitui o gravado, inclusive vazio ou 0. |
| cObs | text | não | Observações. Na alteração, o valor enviado substitui o gravado, inclusive vazio ou 0. |

### diversos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cOrigem | string(4) | não | Origem do lançamento Pode ser: DEVP - Conta a pagar da devolução de venda DEVR - Conta a receber da devolução ao fornecedor EXTP - Lançamento manual de despesa EXTR - Lançamento manual de receita IMPP - Parcela a pagar de uma nota de importação MANP - Lançamento manual de conta a pagar MANR - Lançamento manual de conta a receber NFEP - Conta a pagar importada de uma NF-e NFER - Conta a receber importada de uma NF-e OFXP- Pagamento importado de um arquivo OFX OFXR - Recebimento importado de um arquivo OFX RPTP - Repetição de contas a pagar RPTR - Repetição de contas a receber TRAP - Débito de transferência entre contas correntes TRAR - Crédito de transferência entre contas correntes VENR - Parcela a receber de vendas XMLP - Conta a pagar importada de um arquivo XML XMLR - Conta a receber importada de um arquivo XML Lançamento incluído pela API vem com APEP (saída) ou APER (entrada); transferência incluída pela API vem com TRAP ou TRAR. |
| dDtConc | string(10) | não | Data da conciliação do lançamento na conta corrente No formato dd/mm/aaaa. |
| cHrConc | string(8) | não | Hora da conciliação do lançamento na conta corrente |
| cUsConc | string(10) | não | Código do usuário responsável pela conciliação |
| nCodVendedor | integer | não | Código do vendedor. (Gerado internamente, não é visualizado na tela) |
| nCodComprador | integer | não | Código do comprador. (Gerado internamente, não é visualizado na tela) |
| cNatureza | string(1) | não | Natureza do lançamento. Pode ser: P - Contas a pagar R - Contas a receber P é saída e R é entrada na conta corrente, conforme a categoria do lançamento (despesa = P, receita = R). |
| cIdentLanc | string(40) | não | Identificação do lançamento do extrato importado |
| nCodLancCP | integer | não | Código do lançamento de contas a pagar que gerou o lançamento de conta corrente Preenchido só quando este lançamento é a baixa de uma conta a pagar. |
| nCodLancCR | integer | não | Código do lançamento de contas a receber que gerou o lançamento de conta corrente Preenchido só quando este lançamento é a baixa de uma conta a receber. |

### info

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dInc | string(10) | não | Data da Inclusão. No formato dd/mm/aaaa. |
| hInc | string(8) | não | Hora da Inclusão. No formato hh:mm:ss. |
| uInc | string(10) | não | Usuário da Inclusão. Login do usuário que incluiu o lançamento. |
| dAlt | string(10) | não | Data da Alteração. No formato dd/mm/aaaa. |
| hAlt | string(8) | não | Hora da Alteração. No formato hh:mm:ss. |
| uAlt | string(10) | não | Usuário da Alteração. Login do usuário que alterou o lançamento. |
| cImpAPI | string(1) | não | Importado pela API (S/N). |

### lanccAlterarRequest

AlterarLancCC Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodLanc | integer | não | Código do lançamento da conta corrente. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do lançamento da conta corrente gerado pelo Omie. |
| cCodIntLanc | string(20) | não | Código do lançamento da conta corrente. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o lançamento da conta corrente utilizado no seu aplicativo quando incluir um Lançamento no Omie. |
| cabecalho | cabecalho | não | Cabeçalho do lançamento do conta corrente |
| detalhes | detalhes | não | Detalhes do lançamento do conta corrente. |
| transferencia | transferencia | não | Dados da transferência do lançamento do conta corrente |
| departamentos | departamentosArray | não | Distribuição por departamento do lançamento do conta corrente A soma precisa fechar 100% e o valor de cabecalho.nValorLanc. Na alteração, enviar o bloco substitui toda a distribuição gravada. |

### lanccAlterarResponse

AlterarLancCC Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodLanc | integer | não | Código do lançamento da conta corrente. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do lançamento da conta corrente gerado pelo Omie. |
| cCodIntLanc | string(20) | não | Código do lançamento da conta corrente. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o lançamento da conta corrente utilizado no seu aplicativo quando incluir um Lançamento no Omie. |
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro durante o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodigoStatus". Explica o resultado de cCodStatus. |

### lanccConsultarRequest

ConsultaLancCC Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodLanc | integer | não | Código do lançamento da conta corrente. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do lançamento da conta corrente gerado pelo Omie. |
| cCodIntLanc | string(20) | não | Código do lançamento da conta corrente. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o lançamento da conta corrente utilizado no seu aplicativo quando incluir um Lançamento no Omie. |

### lanccConsultarResponse

ConsultaLancCC Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodLanc | integer | não | Código do lançamento da conta corrente. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do lançamento da conta corrente gerado pelo Omie. |
| cCodIntLanc | string(20) | não | Código do lançamento da conta corrente. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o lançamento da conta corrente utilizado no seu aplicativo quando incluir um Lançamento no Omie. |
| nCodAgrup | integer | não | Código do agrupamento do lançamento de conta corrente. Agrupa os dois lados de uma transferência entre contas: a saída e a entrada gerada na conta de destino têm o mesmo nCodAgrup. Nos demais lançamentos, é igual ao nCodLanc. |
| cabecalho | cabecalho | não | Cabeçalho do lançamento do conta corrente |
| detalhes | detalhes | não | Detalhes do lançamento do conta corrente. |
| transferencia | transferencia | não | Dados da transferência do lançamento do conta corrente |
| departamentos | departamentosArray | não | Distribuição por departamento do lançamento do conta corrente A soma precisa fechar 100% e o valor de cabecalho.nValorLanc. Na alteração, enviar o bloco substitui toda a distribuição gravada. |
| diversos | diversos | não | Outras informações. |
| info | info | não | Informações do cadastro. |

### lanccExcluirRequest

ExcluirLancCC Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodLanc | integer | não | Código do lançamento da conta corrente. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do lançamento da conta corrente gerado pelo Omie. |
| cCodIntLanc | string(20) | não | Código do lançamento da conta corrente. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o lançamento da conta corrente utilizado no seu aplicativo quando incluir um Lançamento no Omie. |

### lanccExcluirResponse

ExcluirLancCC Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodLanc | integer | não | Código do lançamento da conta corrente. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do lançamento da conta corrente gerado pelo Omie. |
| cCodIntLanc | string(20) | não | Código do lançamento da conta corrente. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o lançamento da conta corrente utilizado no seu aplicativo quando incluir um Lançamento no Omie. |
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro durante o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodigoStatus". Explica o resultado de cCodStatus. |

### lanccIncluirRequest

IncluirLancCC Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntLanc | string(20) | não | Código do lançamento da conta corrente. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o lançamento da conta corrente utilizado no seu aplicativo quando incluir um Lançamento no Omie. |
| cabecalho | cabecalho | não | Cabeçalho do lançamento do conta corrente |
| detalhes | detalhes | não | Detalhes do lançamento do conta corrente. |
| transferencia | transferencia | não | Dados da transferência do lançamento do conta corrente |
| departamentos | departamentosArray | não | Distribuição por departamento do lançamento do conta corrente A soma precisa fechar 100% e o valor de cabecalho.nValorLanc. Na alteração, enviar o bloco substitui toda a distribuição gravada. |

### lanccIncluirResponse

IncluirLancCC Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodLanc | integer | não | Código do lançamento da conta corrente. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do lançamento da conta corrente gerado pelo Omie. |
| cCodIntLanc | string(20) | não | Código do lançamento da conta corrente. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o lançamento da conta corrente utilizado no seu aplicativo quando incluir um Lançamento no Omie. |
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro durante o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodigoStatus". Explica o resultado de cCodStatus. |

### lanccListarRequest

ListarLancCC Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página resgatada. |
| nRegPorPagina | integer | não | Número de registros retornados por página. O limite é de 100 registros por página; valor acima de 100 ou não informado é considerado como 100. |
| cOrdenarPor | string(100) | não | Ordem de exibição dos dados. Padrão: Código. Informe "CODIGO": a lista vem ordenada pelo código do lançamento (nCodLanc). |
| cOrdemDecrescente | string(1) | não | Indica se a ordem de exibição é decrescente caso seja informado "S". Inverte a ordem pelo código do lançamento (nCodLanc). S ou N; o padrão é N. |
| cOrigem | string(4) | não | Origem do lançamento Pode ser: DEVP - Conta a pagar da devolução de venda DEVR - Conta a receber da devolução ao fornecedor EXTP - Lançamento manual de despesa EXTR - Lançamento manual de receita IMPP - Parcela a pagar de uma nota de importação MANP - Lançamento manual de conta a pagar MANR - Lançamento manual de conta a receber NFEP - Conta a pagar importada de uma NF-e NFER - Conta a receber importada de uma NF-e OFXP- Pagamento importado de um arquivo OFX OFXR - Recebimento importado de um arquivo OFX RPTP - Repetição de contas a pagar RPTR - Repetição de contas a receber TRAP - Débito de transferência entre contas correntes TRAR - Crédito de transferência entre contas correntes VENR - Parcela a receber de vendas XMLP - Conta a pagar importada de um arquivo XML XMLR - Conta a receber importada de um arquivo XML Lançamento incluído pela API vem com APEP (saída) ou APER (entrada); transferência incluída pela API vem com TRAP ou TRAR. |
| dDtIncDe | string(10) | não | Data de inclusão inicial. No formato dd/mm/aaaa. Filtra por info.dInc. Sem a data final, o período vai até hoje. |
| dDtIncAte | string(10) | não | Data de inclusão final. No formato dd/mm/aaaa. Filtra por info.dInc. Sem a data inicial, filtra só a data informada (se for futura, de hoje até ela). |
| dDtAltDe | string(10) | não | Data de alteração inicial. No formato dd/mm/aaaa. Filtra por info.dAlt. Sem a data final, o período vai até hoje. |
| dDtAltAte | string(10) | não | Data de alteração final. No formato dd/mm/aaaa. Filtra por info.dAlt. Sem a data inicial, filtra só a data informada (se for futura, de hoje até ela). |
| dtPagInicial | string(10) | não | Filtra os registros a partir da data Data do lançamento (cabecalho.dDtLanc), no formato dd/mm/aaaa. A listagem traz os lançamentos de todas as contas correntes; a conta de cada um vem em cabecalho.nCodCC. |
| dtPagFinal | string(10) | não | Filtra os registros até a data especificada Data do lançamento (cabecalho.dDtLanc), no formato dd/mm/aaaa. |

### lanccListarResponse

ListarLancCC Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página resgatada. |
| nTotPaginas | integer | não | Número total de páginas encontradas. |
| nRegistros | integer | não | Número de registros retornados na página. |
| nTotRegistros | integer | não | Número total de registros encontrados. |
| listaLancamentos | listaLancamentosArray | não | Lista de lançamentos de conta corrente. |

### listaLancamentos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodLanc | integer | não | Código do lançamento da conta corrente. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do lançamento da conta corrente gerado pelo Omie. |
| cCodIntLanc | string(20) | não | Código do lançamento da conta corrente. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o lançamento da conta corrente utilizado no seu aplicativo quando incluir um Lançamento no Omie. |
| nCodAgrup | integer | não | Código do agrupamento do lançamento de conta corrente. Agrupa os dois lados de uma transferência entre contas: a saída e a entrada gerada na conta de destino têm o mesmo nCodAgrup. Nos demais lançamentos, é igual ao nCodLanc. |
| cabecalho | cabecalho | não | Cabeçalho do lançamento do conta corrente |
| detalhes | detalhes | não | Detalhes do lançamento do conta corrente. |
| transferencia | transferencia | não | Dados da transferência do lançamento do conta corrente |
| departamentos | departamentosArray | não | Distribuição por departamento do lançamento do conta corrente A soma precisa fechar 100% e o valor de cabecalho.nValorLanc. Na alteração, enviar o bloco substitui toda a distribuição gravada. |
| diversos | diversos | não | Outras informações. |
| info | info | não | Informações do cadastro. |

### listaLancamentosArray

Este parâmetro é um array do tipo listaLancamentos

Lista de listaLancamentos

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### transferencia

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCCDestino | integer | não | Código da conta corrente de destino. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da conta corrente cadastrada no Omie. Obrigatório quando detalhes.cCodCateg é de transferência (0.x), e aceito só nesse caso; corresponde ao nCodCC do ListarContasCorrentes. Na alteração, envie junto detalhes.cCodCateg com a categoria de transferência. A entrada na conta de destino é gerada automaticamente, com o mesmo nCodAgrup. |
