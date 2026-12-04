# Recebimento de Nota Fiscal — `RecebimentoNFe`

> Fonte: https://app.omie.com.br/api/v1/produtos/recebimentonfe/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Compras, Estoque e Produção
- **Descrição:** Edita os dados do Recebimento de uma NF-e
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/recebimentonfe/`
- **Versão:** v1
- **Métodos:** `AlterarEtapaRecebimento`, `AlterarRecebimento`, `AlterarRecebimentoConcluido`, `ConcluirRecebimento`, `ConsultarRecebimento`, `ExcluirRecebimento`, `ListarRecebimentos`, `ManifestarRecebimento`, `ReverterRecebimento`

## Métodos

### AlterarEtapaRecebimento

Alterar etapa recebimento NFe.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| rcbtoAlterarEtapaRequest | [rcbtoAlterarEtapaRequest](#rcbtoalteraretaparequest) | AlterarEtapaRecebimento Request |

**Retorno:** rcbtoAlterarEtapaResponse — AlterarEtapaRecebimento Response

Exemplo de `param`:

```json
{
"nIdReceb" : 0,
"cChaveNfe" : "",
"cEtapa": ""
}
```

### AlterarRecebimento

Alterar recebimento de NFe.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| rcbtoAlterarRequest | [rcbtoAlterarRequest](#rcbtoalterarrequest) | AlterarRecebimento Request |

**Retorno:** rcbtoAlterarResponse — AlterarRecebimento Response

Exemplo de `param`:

```json
{
"ide": {
"nIdReceb": 0,
"cChaveNfe": ""
},
"itensRecebimentoEditar": {
"itensIde": {
"nSequencia": 0,
"cAcao": "IGNORAR"
}
}
}
```

### AlterarRecebimentoConcluido

| Parâmetro | Tipo | Descrição |
|---|---|---|
| rcbtoConcAlterarRequest | [rcbtoConcAlterarRequest](#rcbtoconcalterarrequest) | AlterarRecebimentoConcluido Request |

**Retorno:** rcbtoConcAlterarResponse — AlterarRecebimentoConcluido Response

Exemplo de `param`:

```json
{
"ide": {
"nIdReceb": 0,
"cChaveNfe": ""
},
"infoAdicionais": {
"cCategCompra": "",
"nIdConta": 0,
"dRegistro": "30/09/2026",
"nIdProjeto": 0,
"nIdComprador": 0
}
}
```

### ConcluirRecebimento

Concluir recebimento de NFe.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| rcbtoConcluirRequest | [rcbtoConcluirRequest](#rcbtoconcluirrequest) | ConcluirRecebimento Request |

**Retorno:** rcbtoConcluirResponse — ConcluirRecebimento Response

Exemplo de `param`:

```json
{
"nIdReceb" : 0,
"cChaveNfe" : "",
"cEtapa": ""
}
```

### ConsultarRecebimento

Consultar recebimento de NFe.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| rcbtoConsultarRequest | [rcbtoConsultarRequest](#rcbtoconsultarrequest) | ConsultarRecebimento Request |

**Retorno:** rcbtoConsultarResponse — ConsultarRecebimento Response

Exemplo de `param`:

```json
{
"nIdReceb" : 0,
"cChaveNfe" : ""
}
```

### ExcluirRecebimento

Excluir recebimento NFe.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| rcbtoExcluirRequest | [rcbtoExcluirRequest](#rcbtoexcluirrequest) | ExcluirRecebimento Request |

**Retorno:** rcbtoExcluirResponse — ExcluirRecebimento Response

Exemplo de `param`:

```json
{
"nIdReceb": 0
}
```

### ListarRecebimentos

Listar recebimento de NFe.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| rcbtoListarRequest | [rcbtoListarRequest](#rcbtolistarrequest) | ListarRecebimentos Request |

**Retorno:** rcbtoListarResponse — ListarRecebimentos Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegistrosPorPagina": 50
}
```

### ManifestarRecebimento

| Parâmetro | Tipo | Descrição |
|---|---|---|
| recebimentonfe_manifestarrecebimento_request | [recebimentonfe_manifestarrecebimento_request](#recebimentonfe_manifestarrecebimento_request) | ManifestarRecebimento Request |

**Retorno:** recebimentonfe_manifestarrecebimento_response — ManifestarRecebimento Response

Exemplo de `param`:

```json
{
"nIdReceb" : 0,
"cChaveNfe" : "",
"cTipoManif" : "CIENCIA",
"cJustif" : ""
}
```

### ReverterRecebimento

Reverter recebimento NFe.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| rcbtoReverterRequest | [rcbtoReverterRequest](#rcbtoreverterrequest) | ReverterRecebimento Request |

**Retorno:** rcbtoReverterResponse — ReverterRecebimento Response

Exemplo de `param`:

```json
{
"nIdReceb" : 0,
"cChaveNfe" : "",
"cEtapa": ""
}
```

## Tipos

### cabec

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdReceb | integer | não | ID do Recebimento Esse campo não é exibido na tela é uma informação interna, utilizada apenas nas APIs. |
| nIdFornecedor | integer | não | Id do fornecedor. Utilize a tag "codigo_cliente_omie" do método "ListarClientes" da API /api/v1/geral/clientes/ para obter essa informação. |
| cPessoaFisica | string(1) | não | Indica se o fornecedor é pessoa física. Pode ser: S = Sim N = Não. |
| cNome | string(100) | não | Nome do fornecedor. |
| cRazaoSocial | string(60) | não | Razão social do fornecedor. |
| cInscricao | string(20) | não | Inscrição estadual do fornecedor. |
| cCNPJ_CPF | string(20) | não | CNPJ ou CPF do fornecedor. |
| cChaveNfe | string(44) | não | Chave da NFe. No recebimento de CT-e (cModeloNFe "57" ou "67"), traz a chave do CT-e. |
| cEtapa | string(2) | não | Etapa da NFe Esse campo indica em que coluna o recebimento da NFe irá figurar no processo de recebimento do Omie. Valores "40", "50", "60", "70" ou "80". O nome de cada etapa é configurado no aplicativo. |
| cNumeroNFe | string(10) | não | Número da NFe. No recebimento de CT-e (57/67), traz o número do CT-e. |
| cSerieNFe | string(3) | não | Série da NFe. |
| cModeloNFe | string(2) | não | Modelo da NFe. "55" para NF-e; "57" ou "67" para CT-e. |
| dEmissaoNFe | string(10) | não | Data de emissão da NFe. |
| nValorNFe | decimal | não | Valor da NFe. No recebimento de CT-e (57/67), traz o valor total da prestação. |
| cAmbienteNFe | string(1) | não | Ambiente da NFe Pode ser: P = Produção H = Homologação. |
| cNaturezaOperacao | string(60) | não | Natureza da operação da NFe. No ListarRecebimentos, vem só com cExibirDetalhes "S". |

### categorias

Categorias da NFe de recebimento.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCategoria | string(20) | não | Código da categoria. Utilize a tag "codigo" do método "ListarCategorias" da API /api/v1/geral/categorias/ para obter essa informação. |
| vCategoria | decimal | não | Valor do Rateio. |
| pCategoria | decimal | não | Percentual de Rateio. |

### categoriasArray

Este parâmetro é um array do tipo categorias

Lista de categorias

### cteCfopEntrada

Dados da Aba "CFOP de Entrada e Mais Detalhes" do Recebimento de CT-e.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCFOPEntrada | string(10) | não | CFOP de entrada. Código Fiscal de Operações e Prestações. Utilize a tag "nCodigo" do método "ListarCFOP" da API /api/v1/produtos/cfop/ para obter essa informação. |

### departamentos

Departamentos da NFe de recebimento.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodDepartamento | string(40) | não | Código do departamento. Informação localizada na Aba "Departamentos" do recebimento de NFe. Utilize a tag "codigo" do método "ListarDepatartamentos" da API /api/v1/geral/departamentos/ para obter essa informação. Use o campo codigo do ListarDepartamentos (/api/v1/geral/departamentos/). Na alteração é obrigatório, e cada departamento entra uma vez só. |
| vDepartamento | decimal | não | Valor do rateio. Informação localizada na Aba "Departamentos" do recebimento de NFe. Na alteração é obrigatório e maior que zero; a soma dos valores precisa ser igual a cabec.nValorNFe. |
| pDepartamento | decimal | não | Percentual de rateio. Informação localizada na Aba "Departamentos" do recebimento de NFe. Na alteração é obrigatório e maior que zero; a soma dos percentuais precisa dar 100. |

### departamentosArray

Este parâmetro é um array do tipo departamentos

Lista de departamentos

### ide

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdReceb | integer | não | ID do Recebimento Esse campo não é exibido na tela é uma informação interna, utilizada apenas nas APIs. |
| cChaveNfe | string(44) | não | Chave da NFe. No recebimento de CT-e (cModeloNFe "57" ou "67"), traz a chave do CT-e. |

### infoAdicionais

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCategCompra | string(20) | não | Código da categoria da compra. Informação localizada na Aba "Informações Adicionais" do recebimento de NFe. Utilize a tag "codigo" do método "ListarCategorias" da API /api/v1/geral/categorias/ para obter essa informação. A categoria precisa ser de compra. No AlterarRecebimentoConcluido, a nova categoria também passa para os itens, para a nota fiscal e para as contas a pagar do recebimento. |
| nIdConta | integer | não | Id da conta corrente. Informação localizada na Aba "Informações Adicionais" do recebimento de NFe. Utilize a tag "codigo" do método "PesquisarContaCorrente" da API /api/v1/geral/contacorrente/ para obter essa informação. No AlterarRecebimentoConcluido, a conta também é trocada nas contas a pagar do recebimento, menos nas que estão em aprovação ou já aprovadas aguardando pagamento. Com conta Omie.CASH, também ficam de fora as que têm pagamento enviado ou valor pago. |
| dRegistro | string(10) | não | Data de registro. Data de entrada do recebimento, no formato dd/mm/aaaa. No AlterarRecebimentoConcluido, a nova data também vai para os movimentos de estoque, para a data de registro da nota fiscal e para a data de emissão das contas a pagar. |
| nIdComprador | integer | não | Id do comprador. Corresponde ao nCodigo do ListarCompradores (/api/v1/estoque/comprador/). No AlterarRecebimentoConcluido, também é aplicado às contas a pagar do recebimento. |
| nIdProjeto | integer | não | Id do projeto Informação localizada na Aba "Informações Adicionais" do Recebimento de NFe. Utilize a tag "codigo" do método "ListarProjetos" da API /api/v1/geral/projetos/ para obter essa informação. No AlterarRecebimentoConcluido, também é aplicado às contas a pagar do recebimento. |

### infoCadastro

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dInc | string(10) | não | Data da Inclusão. |
| hInc | string(8) | não | Hora da Inclusão. |
| cUsuarioInc | string(10) | não | Usuário da inclusão. |
| dAlt | string(10) | não | Data da Alteração. |
| hAlt | string(8) | não | Hora da Alteração. |
| cUsuarioAlt | string(10) | não | Usuário da alteração. |
| cFaturado | string(1) | não | Indica se a NFe foi faturada. Pode ser: S = Sim N = Não. |
| dFat | string(10) | não | Data do faturamento. |
| hFat | string(8) | não | Hora do faturamento. |
| cUsuarioFat | string(10) | não | Usuário do faturamento. |
| cDevolvido | string(1) | não | Indica se a NFe foi devolvida. Pode ser: S = Sim N = Não. |
| cDevolvidoParc | string(1) | não | Indica se a NFe foi devolvida parcialmente. Pode ser: S = Sim N = Não. |
| dDev | string(10) | não | Data da devolução da NFe. |
| hDev | string(8) | não | Hora da devolução da NFe. |
| cUsuarioDev | string(10) | não | Usuário da devolução da NFe. |
| cRecebido | string(1) | não | Indica se a NFe foi recebida. Pode ser: S = Sim N = Não. "S" indica recebimento concluído. |
| dRec | string(10) | não | Data do recebimento da NFe. |
| hRec | string(8) | não | Hora do recebimento da NFe. |
| cUsuarioRec | string(10) | não | Usuário do recebimento da NFe. |
| cAutorizado | string(1) | não | Indica se a NFe foi autorizada. Pode ser: S = Sim N = Não. |
| cBloqueado | string(1) | não | Indica se a NFe foi bloqueada. Pode ser: S = Sim N = Não. |
| cCancelada | string(1) | não | Indica se a NFe foi cancelada. Pode ser: S = Sim N = Não. |
| dCanc | string(10) | não | Data de cancelamento da NFe. |
| hCanc | string(8) | não | Hora de cancelamento da NFe. |
| cUsuarioCanc | string(10) | não | Usuário do cancelamento da NFe. |
| cDenegado | string(1) | não | Indica se a NFe foi denegada. Pode ser: S = Sim N = Não. |
| cOperacao | string(2) | não | Indica o tipo de operacao de compra. |

### itensAjustes

Ajustes do item da NFe de recebimento.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cNaoGerarFinanceiro | string(1) | não | Não deve gerar uma conta a pagar para o item da NFe de recebimento. Valores possíveis: S - Sim N - Não. Na alteração, quando este campo é enviado em algum item, o total de parcelasListaEditar não é comparado com o valor da nota. |
| cNaoGerarMovEstoque | string(1) | não | Não deve gerar movimento de estoque para o item da NFe de recebimento. Valores possíveis: S - Sim N - Não. |
| nQtdeRecebida | decimal | não | Quantidade recebida. Na alteração, é obrigatória quando lote_validade é enviado, e a soma de nQtdLote precisa ser igual a ela. |
| codigo_local_estoque | integer | não | ID do local de estoque. Caso não preenchido assumirá o local de estoque padrão. |
| cUnidade | string(6) | não | Unidade. Sigla da unidade (ex.: UN, KG, CX), conferida contra as unidades cadastradas no Omie. |
| cCFOPEntrada | string(10) | não | CFOP de entrada. Código Fiscal de Operações e Prestações. Utilize a tag "nCodigo" do método "ListarCFOP" da API /api/v1/produtos/cfop/ para obter essa informação. |
| itensSitTribEnt | itensSitTribEnt | não | Situações Tributárias de Entrada do item. |

### itensAtualPreco

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAtualizarAtuPre | string(1) | não | Quero atualizar automaticamente o preço de venda deste produto no recebimento da compra Informar "S" ou "N". Com "S", informe também cAtualizarMaiorAtuPre e nPercAtuPre; com "N", envie sem esses dois. Na consulta, os dois só vêm quando este campo é "S". |
| nPercAtuPre | decimal | não | Percentual utilizado para a atualização. Maior que zero e até 100. |
| cAtualizarMaiorAtuPre | string(1) | não | Atualizar apenas se o novo preço for maior que o preço de venda atual do produto. Informar "S" ou "N". |

### itensCBS

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nAliqCbsReg | decimal | não | Valor da alíquota da CBS. |
| nPercDiferimentoCbs | decimal | não | Percentual do diferimento - CBS. |
| nValDiferimentoCbs | decimal | não | Valor do diferimento - CBS. |
| nValCbs | decimal | não | Valor da CBS. |
| nPercReducaoCbs | decimal | não | Percentual da redução de alíquota do cClassTrib - CBS. |

### itensCOFINS

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cSitTribCOFINS | string(2) | não | Situação Tributária do COFINS. |
| cTpCalcCOFINS | string(1) | não | Tipo de Cálculo para obter o COFINS. |
| nBCCOFINS | decimal | não | Base de Cálculo do COFINS. |
| nAliqCOFINS | decimal | não | Alíquota do COFINS (%). |
| nQtdUTCOFINS | decimal | não | Quantidade Unidades Tributáveis. |
| nVaCOFINSSUT | decimal | não | Valor do COFINS Unidade Tributável. |
| nValCOFINS | decimal | não | Valor do COFINS. |

### itensCabec

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdItem | integer | não | Id do item da NFe de recebimento. |
| nIdPedido | integer | não | Id do pedido de compra associado ao item; corresponde ao nCodPed do ConsultarPedCompra. |
| nIdItPedido | integer | não | Id do item do pedido de compra associado; corresponde ao nCodItem do ConsultarPedCompra. |
| nIdProduto | integer | não | Id do produto. Esse campo não é exibido na tela de itens do recebimento da NFe. É uma informação interna, utilizada apenas nas APIs. Utilize a tag "codigo_produto" do método "ListarProdutos" da API /api/v1/geral/produtos/ para obter essa informação. |
| nSequencia | integer | não | Número sequencial do item da NFe de recebimento. É este número que vai em itensRecebimentoEditar.itensIde.nSequencia na alteração. |
| cCodigoProduto | string(60) | não | Código do Produto na NFe exibido na tela de recebimento. |
| cDescricaoProduto | string(120) | não | Descrição do produto. |
| cIgnorarItem | string(1) | não | Ignorar a importação do item da NFe de recebimento Pode ser: S = Sim N = Não. |
| cAdicionarNovo | string(1) | não | Cadastrar como novo produto o item da NFe de recebimento Pode ser: S = Sim N = Não. |
| cAssociarExistente | string(1) | não | Associar a um produto ou pedido existente o item da NFe de recebimento Pode ser: S = Sim N = Não. |
| cItemDevolvido | string(1) | não | Item da NFe de recebimento devolvido Pode ser: S = Sim N = Não. |
| cNCM | string(13) | não | NCM - Nomenclatura Comum do Mercosul Utilize a tag "cCodigo" do método "ListarNCM" da API /api/v1/produtos/ncm/ para obter essa informação. |
| cEAN | string(14) | não | Código EAN - European Article Number. |
| cCFOP | string(10) | não | CFOP - Código Fiscal de Operações e Prestações. Utilize a tag "nCodigo" do método "ListarCFOP" da API /api/v1/produtos/cfop/ para obter essa informação. |
| nQtdeNFe | decimal | não | Quantidade da Nota. |
| cUnidadeNfe | string(6) | não | Unidade da Nota. |
| nPrecoUnit | decimal | não | Preço unitário. |
| vDesconto | decimal | não | Valor do desconto. |
| vFrete | decimal | não | Valor do Frete. |
| vTotalItem | decimal | não | Valor total do item. |

### itensCbsIbs

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCstIbsCbs | string(3) | não | Código de Situação Tributária do IBS e CBS. |
| cClassTrib | string(6) | não | Código de Classificação Tributária do IBS e CBS. |
| nBaseIbsCbs | decimal | não | Base de cálculo do IBS e CBS. |

### itensCustoEstoque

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
| nValorICMSSTCusto | decimal | não | Valor do ICMS ST. Na alteração, quando enviado, precisa ser maior que zero. |
| nAliqCredPISCusto | decimal | não | % Alíquota de Crédito do PIS. Na alteração, quando enviado, precisa ser maior que zero e no máximo 100. |
| nAliqCredCOFINSCusto | decimal | não | % Alíquota de Crédito do COFINS. Na alteração, quando enviado, precisa ser maior que zero e no máximo 100. |

### itensIBS

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nAliqIbsUfReg | decimal | não | Valor da alíquota do IBS da UF. |
| nPercDiferimentoIbsUf | decimal | não | Percentual do Diferimento - IBS UF. |
| nValDiferimentoIbsUf | decimal | não | Valor do diferimento - IBS. |
| nPercReducaoIbsUf | decimal | não | Percentual da redução de alíquota do cClassTrib - IBS UF. |
| nValIbsUf | decimal | não | Valor do IBS de competência da UF. |
| nValDiferimentoIbsMun | decimal | não | Valor do Diferimento - IBS Município. |
| nPercReducaoIbsMun | decimal | não | Percentual da redução de alíquota do cClassTrib - IBS Município. |
| nAliqIbsMunReg | decimal | não | Valor da alíquota do IBS do Município. |
| nValIbs | decimal | não | Valor do IBS. |
| nValIbsMun | decimal | não | Valor do IBS de competência do Município. |

### itensICMS

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cSitTrib | string(2) | não | Situação Tributária do ICMS. |
| cOrigem | string(1) | não | Origem do ICMS. |
| cModBC | string(1) | não | Modalidade da Base de Cálculo do ICMS. |
| nRedBC | decimal | não | Redução da Base de Cálculo do ICMS (%). |
| nBC | decimal | não | Base de Cálculo do ICMS. |
| nAliq | decimal | não | Alíquota de ICMS. |
| nValor | decimal | não | Valor do ICMS. |
| nBCStRecAnt | decimal | não | Base do ICMS Substituição Tributária Recebido Anteriormente. |
| nAliqStRecAnt | decimal | não | Alíquota do ICMS Substituição Tributária Recebido Anteriormente. |
| nValorStRecAnt | decimal | não | Valor do ICMS Substituição Tributária Recebido Anteriormente. |
| nPercDif | decimal | não | Percentual do Diferimento (%). |
| nValorDif | decimal | não | Valor do ICMS Diferido. |
| nValorSubst | decimal | não | Valor do ICMS do Substituto. |
| nValorOpProp | decimal | não | Valor do ICMS Operação Própria. |

### itensICMSSN

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cSitTribSN | string(3) | não | Situação Tributária do ICMS. |
| cOrigem | string(1) | não | Origem do ICMS. |
| nBCSNST | decimal | não | Base de Cálculo do ICMS Retido. |
| nValorSNST | decimal | não | Valor do ICMS Retido por ST. |
| nAliqCredSN | decimal | não | Alíq. de Cálculo de Crédito (%). |
| nCredSN | decimal | não | Crédito do ICMS Aproveitado. |
| cModBCSN | string(1) | não | Modalidade da BC do ICMS. |
| nAliqRedBCSN | decimal | não | Redução da BC do ICMS (%). |
| nBCSN | decimal | não | Base de Cálculo do ICMS. |
| nAliqSN | decimal | não | Alíquota do ICMS (%). |
| nValorSN | decimal | não | Valor do ICMS. |

### itensICMSST

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cModBCST | string(1) | não | Modalidade da Base de Cálculo do ICMS Substituição Tributária. |
| nMargVrAd | decimal | não | Margem de Valor Adicionado (%). |
| nRedBCST | decimal | não | Redução da BC do ICMS ST (%). |
| nBCST | decimal | não | Base de Cálculo do ICMS ST. |
| nAliqST | decimal | não | Alíquota do ICMS ST (%). |
| nAliqOP | decimal | não | Alíquota do ICMS Operação Própria (%). |
| nValorST | decimal | não | Valor do ICMS ST. Na alteração, quando enviado, precisa ser maior que zero. |
| cCEST | string(9) | não | CEST (Código Especificador da Substituição Tributária). |

### itensIPI

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cSitTribIPI | string(2) | não | Situação Tributária do IPI. |
| cTpCalcIPI | string(1) | não | Tipo de Cálculo para obter o IPI. |
| nBCIPI | decimal | não | Base de Cálculo do IPI. |
| nAliqIPI | decimal | não | Alíquota do IPI (%). |
| nQtdUTIPI | decimal | não | Quantidade de Unidades Tributáveis. |
| nValIPIUT | decimal | não | Valor do IPI por UnididadeTributável. |
| cEnqIPI | string(3) | não | Enquadramento do IPI. |
| nValIPI | decimal | não | Valor do IPI. |
| nValIPIDev | decimal | não | Valor do IPI Devolvido. |

### itensIde

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nSequencia | integer | não | Número sequencial do item da NFe de recebimento. É este número que vai em itensRecebimentoEditar.itensIde.nSequencia na alteração. |
| cAcao | string(20) | sim | Ação a ser executada na alteração. Informação obrigatória. Pode ser: NOVO = Cadastrar como novo produto ASSOCIAR-PRODUTO = Associar a um produto existente ASSOCIAR-PEDIDO = Associar a um pedido/item existente IGNORAR = Ignorar a importação desse item na NFe EDITAR = Alterar as informações do item da NFe. Os itens com NOVO, ASSOCIAR-PRODUTO, ASSOCIAR-PEDIDO e IGNORAR são processados antes dos itens com EDITAR, e o mesmo nSequencia pode aparecer duas vezes quando uma delas é EDITAR. Com EDITAR, envie pelo menos um destes grupos: itensAjustes, itensAtualPreco, itensCustoEstoque ou itensInfoAdicEditar. NOVO exige permissão para cadastrar produto. |
| nIdProdutoExistente | integer | não | Id do produto a ser associado. Obrigatório com cAcao "ASSOCIAR-PRODUTO". Corresponde ao codigo_produto do ListarProdutos; quando o produto tem variações, informe o id da variação. |
| nIdPedidoExistente | integer | não | Id do pedido a ser associado. Obrigatório com cAcao "ASSOCIAR-PEDIDO". Corresponde ao nCodPed do ConsultarPedCompra; o pedido não pode estar recebido, cancelado nem encerrado. |
| nIdItPedidoExistente | integer | não | Id do item do pedido a ser associado. Obrigatório com cAcao "ASSOCIAR-PEDIDO". Corresponde ao nCodItem do item do pedido no ConsultarPedCompra. |

### itensInfoAdic

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPesoLiquidoIt | decimal | não | Peso Líquido (Kg). |
| nPesoBrutoIt | decimal | não | Peso Bruto (Kg). |
| cCategoriaItem | string(20) | não | Categoria do item. |
| nNumPedCompra | string(15) | não | Número do Pedido de Compra. |
| cNumItPedCompra | integer | não | Item do Pedido de Compra. |
| cNumFCI | string(36) | não | Número da FCI - informação relacionada com a Resolução 13/2012 do Senado Federal. |
| vAproxTributosIt | decimal | não | Valor Aprox. dos Tributos. |
| codigo_local_estoque_saida | integer | não | Id do local de estoque de saída. |

### itensInfoAdicEditar

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCategoriaItem | string(20) | não | Categoria do item. |
| codigo_local_estoque_saida | integer | não | Id do local de estoque de saída. |

### itensPIS

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cSitTribPIS | string(2) | não | Situação Tributária do PIS. |
| cTpCalcPIS | string(1) | não | Tipo de Cálculo para obter o PIS. |
| nBCPIS | decimal | não | Base de Cálculo do PIS. |
| nAliqPIS | decimal | não | Alíquota do PIS (%). |
| nQtdUTPIS | decimal | não | Quantidade Unidades Tributáveis. |
| nValPISUT | decimal | não | Valor do PIS por Unididade Tributável. |
| nValPIS | decimal | não | Valor do PIS. |

### itensRecebimento

Itens da NFe de recebimento.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| itensCabec | itensCabec | não | Cabeçalho do item da NFe de recebimento. |
| itensAjustes | itensAjustes | não | Ajustes do item da NFe de recebimento. |
| itensInfoAdic | itensInfoAdic | não | Informações adicionais do item da NFe de recebimento. Na alteração, cCategoriaItem e codigo_local_estoque_saida vão em itensInfoAdicEditar. |
| itensICMS | itensICMS | não | Informações do ICMS. |
| itensICMSST | itensICMSST | não | Informações do ICMS Substituição Tributária. |
| itensICMSSN | itensICMSSN | não | Informações do ICMS Simples Nacional. |
| itensIPI | itensIPI | não | Informações do IPI. |
| itensPIS | itensPIS | não | Informações do PIS. |
| itensCOFINS | itensCOFINS | não | Informações do COFINS. |
| itensAtualPreco | itensAtualPreco | não | Informações de atualização do preço de venda. |
| itensCustoEstoque | itensCustoEstoque | não | Informações do custo. |
| itensCBS | itensCBS | não | Informações doda CBS |
| itensIBS | itensIBS | não | Informações do IBS. |
| itensCbsIbs | itensCbsIbs | não | Informações unificadas sobre o IBS e CBS. |

### itensRecebimentoArray

Este parâmetro é um array do tipo itensRecebimento

Lista de itensRecebimento

### itensRecebimentoEditar

Itens da NFe de recebimento.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| itensIde | itensIde | não | Identificação do item. |
| itensAjustes | itensAjustes | não | Ajustes do item da NFe de recebimento. |
| itensInfoAdicEditar | itensInfoAdicEditar | não | Informações adicionais do item da NFe de recebimento. Na consulta, estas informações vêm em itensInfoAdic; na alteração, o grupo se chama itensInfoAdicEditar e aceita só cCategoriaItem e codigo_local_estoque_saida. É considerado quando itensIde.cAcao é EDITAR. |
| itensAtualPreco | itensAtualPreco | não | Informações de atualização do preço de venda. |
| itensCustoEstoque | itensCustoEstoque | não | Informações do custo. |
| lote_validade | lote_validadeArray | não | Informações referentes ao lote e validade do produto. A tag só deve ser informada se o produto possuir controle de lote e se a intenção é informar os lotes "manualmente" por API. Só com cAcao "EDITAR" e com o controle de lote habilitado no produto; exige itensAjustes.nQtdeRecebida. |

### itensRecebimentoEditarArray

Este parâmetro é um array do tipo itensRecebimentoEditar

Lista de itensRecebimentoEditar

### itensSitTribEnt

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cSitTribICMSE | string(2) | não | Situação Tributária do ICMS. |
| cSitTribIPIE | string(2) | não | Situação Tributária do IPI. |
| cSitTribPISE | string(2) | não | Situação Tributária do PIS. |
| cSitTribCOFINSE | string(2) | não | Situação Tributária do COFINS. |
| nBCPISE | decimal | não | Base de Cálculo do PIS. |
| nAliqPISE | decimal | não | Alíquota do PIS (%). Entre 0 e 100. |
| nValPISE | decimal | não | Valor do PIS. |
| nBCCOFINSE | decimal | não | Base de Cálculo do COFINS. |
| nAliqCOFINSE | decimal | não | Alíquota do COFINS (%). Entre 0 e 100. |
| nValCOFINSE | decimal | não | Valor do COFINS. |
| cNaoCredICMSE | string(1) | não | Não deve se creditar do ICMS na entrada desse item. Informar: S - Sim N - Não. |
| itensSitTribICMSSTEnt | itensSitTribICMSSTEnt | não | ICMS ST (Substituição Tributária) Opcional. Trata-se do ICMS-ST a ser recolhido por antecipação, quando o fornecedor não calculou o ICMS-ST na NF-e. |

### itensSitTribICMSSTEnt

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nMargVrAdE | decimal | não | Margem de Valor Adicional. Na alteração, quando enviado, precisa ser maior que zero e no máximo 100. |
| nRedBCSTE | decimal | não | Redução da BC do ICMS ST (%). Na alteração, quando enviado, precisa ser maior que zero e no máximo 100. |
| nBCSTE | decimal | não | Base de Cálculo do ICMS ST. Na alteração, quando enviado, precisa ser maior que zero. |
| nAliqSTE | decimal | não | Alíquota do ICMS ST (%). Na alteração, quando enviado, precisa ser maior que zero e no máximo 100. |
| nValorST | decimal | não | Valor do ICMS ST. Na alteração, quando enviado, precisa ser maior que zero. |
| nBCFCPE | decimal | não | Base de Cálculo do Fundo de Combate a Pobreza. Na alteração, quando enviado, precisa ser maior que zero. |
| nAliqFCPE | decimal | não | % do Fundo de Combate a Pobreza (ICMS ST). Na alteração, quando enviado, precisa ser maior que zero e no máximo 100. |
| nValorFCPE | decimal | não | Valor do Fundo de Combate a Pobreza. Na alteração, quando enviado, precisa ser maior que zero. |

### lote_validade

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdLote | integer | não | Id do lote do produto. (Opcional) Se não informado iremos cadastrar um novo lote. Sem nIdLote, cNumLote é obrigatório. Com nIdLote, o número, a agregação e as datas vêm do lote já cadastrado, que precisa ser do produto e do local de estoque do item. |
| nQtdLote | decimal | sim | Informe aqui a quantidade do lote para o produto. Maior que zero; a soma dos lotes do item precisa ser igual a itensAjustes.nQtdeRecebida. |
| cNumLote | string(60) | não | Número do lote do produto. Deve ser informado apenas quando a tag [nIdLote] não for informada, com isso, será criado um novo lote a partir do número informado. |
| cCodAgreg | string(20) | não | Código de agregação do lote do produto. (Opcional). |
| dDataFab | text | não | Data de fabricação do lote. Deve ser informado apenas quando a tag [nIdLote] não for informada. Como default é utilizado a data atual. Formato dd/mm/aaaa; não pode ser posterior a hoje. |
| dDataVal | text | não | Data de validade do lote. Deve ser informado apenas quando a tag [nIdLote] não for informada. Formato dd/mm/aaaa. Sem dDataVal, é calculada pela validade cadastrada no produto; precisa ser igual ou posterior a dDataFab. |

### lote_validadeArray

Este parâmetro é um array do tipo lote_validade

Lista de lote_validade

### observacoes

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cObs | text | não | Observações do recebimento (não serão exibidas na Nota Fiscal). Informação localizada na Aba "Observações" do Recebimento de NFe. Na alteração, enviar cObs vazio apaga a observação atual. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### parcelas

Parcelas da NFe de recebimento.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodParcela | string(3) | não | Código do número de parcelas Utilize a tag "nCodigo" do método "ListarFormasPagVendas" da API /api/v1/produtos/formaspagvendas/ para obter essa informação. O código "999" é o único que permite uma definição de forma de pagamento customizada. Caso você escolha essa opção, deve também informar a tag "qtde_parcelas" e a estrutura "lista_parcelas". Alguns dos valores disponíveis são: "000" - A Vista "A03" - Para 3 dias "A05" - Para 5 dias "A07" - Para 7 dias "A08" - Para 8 dias "A09" - Para 9 dias "A10" - Para 10 dias "A13" - Para 13 dias "A14" - Para 14 dias "A15" - Para 15 dias "A17" - Para 17 dias "A20" - Para 20 dias "A21" - Para 21 dias "A25" - Para 25 dias "A26" - Para 26 dias "A28" - Para 28 dias "A35" - Para 35 dias "A36" - Para 36 dias "A40" - Para 40 dias "A42" - Para 42 dias "A45" - Para 45 dias "A50" - Para 50 dias "A56" - Para 56 dias "A60" - Para 60 dias "A70" - Para 70 dias "A75" - Para 75 dias "A90" - Para 90 dias "A98" - Para 98 dias "B20" - Para 120 dias "001" - 1 Parcela (para 30 dias) "002" - 2 Parcelas "003" - 3 Parcelas "004" - 4 Parcelas "005" - 5 Parcelas "006" - 6 Parcelas "007" - 7 Parcelas "010" - 10 Parcelas "012" - 12 Parcelas "024" - 24 Parcelas "036" - 36 Parcelas "048" - 48 Parcelas "S01" - 30/60 "S02" - 45/60 "S03" - 21/28/35 "S04" - 21/28/35/42 "S05" - 28/35/42 "S06" - 28/35/42/49 "S07" - 30/45/60/75/90 "S08" - 25/56 "S09" - 30/45 "S10" - 28/56 "S11" - 10/30/60 "S12" - 15/30/60 "S13" - 28/35 "S14" - 7/14/21 "S15" - 10/30/60/90 "S16" - 60/90/120 "S17" - 45/60/90 "S18" - 30/60/90 "S19" - 14/21 "S20" - 7/14 "S21" - 14/21/28 "S22" - 45/75 "S23" - 30/45/60 "S24" - 3/20/40 "S25" - 30/60/90/120 "S26" - 21/28 "S27" - a Vista/15 "S28" - a Vista/30 "S29" - a Vista/30/60 "S30" - a Vista/30/60/90 "S31" - a Vista/30/60/90/120/150 "S41" - 28/42/56 "S32" - 15/45/75 "S33" - 14/28/42 "S34" - 14/21/28/35/42 "S35" - 30/42/54/66/78/90 "S36" - 14/21/28/35 "S37" - 28/42 "S38" - 30/45/60 "S39" - 35/42/49/56 "S40" - 28/42/56/70 "S42" - 30/40/50/60 "S43" - 30/50/70/90 "S44" - 14/28 "S45" - 45/60/75/90 "S46" - a Vista/30/60/90/120 "S47" - a vista/20/40/60 "S48" - 21/42 "S49" - 15/30/45 "S50" - 14/42 "S51" - 21/35 "S52" - 28/56/84 "S53" - 28/42/56/70/84 "S54" - a Vista/30/45 "S55" - 21/45 "S56" - a Vista/28 "S57" - a Vista/60/90 "S58" - 35/45/55 "S59" - 28/35/42/56 "S60" - 30/45/60/75 "S61" - 28/35/42/49/56 "S62" - 40/70/100 "S63" - 42/56 "S64" - a Vista/28/35 "S65" - 35/42 "S66" - 20/40 "S67" - a Vista/28/35/42 "S68" - a vista/20/40/60/80 "S69" - a vista/20/40/60/80/100 "S70" - a vista/20/40/60/80/100/120 "S71" - a vista/30/60/90/120/150/180/210/240/270/300/330/360 "S72" - a vista/30/60/90/120/150/180/210/240/270/300 "S73" - 28/56/84/112 "S74" - 14/28/42/56 "S75" - 28/42/56/70/84/98 "S76" - 15/30/45/60/75 "S77" - a Vista/15/30 "S78" - a Vista/20/40 "S79" - 35/42/56 "S80" - 10/30/60/90/120 "S81" - 15/30/45/75/90/105/120 "S82" - 30/45/75/90/105/120 "S83" - 42/49/56 "S84" - 35/42/49 "S85" - a Vista/60/90/120/150 "S86" - a Vista/30/45/60 "S87" - 20/40/60/80/100 "S89" - 15/30 "S90" - 10/30/50 "S91" - 45/52/60 "S92" - 10/30 "S93" - 20/30/40/50/60/70 "S94" - 45/52/59/66 "S95" - 15/30/45/60 "S96" - 40/50 "S97" - 21/42/56 "S98" - a vista/60/90/120/150/180/240/300/330 "S99" - a vista/180 "T01" - 30/40/50 "T02" - 21/28/35/42/49 "T03" - 30/37/45/60 "T04" - a vista/30/60/90/120/150/180/210/240/270 "T05" - a vista/30/60/90/120/150/180/210 "T06" - 30/60/90/120/150/180/210/240 "T07" - 56/84/112 "T08" - 15/30/45/60/75/90/105 "T09" - 21/35/42 "T10" - 35/49 "T11" - 30/45/60/75/90/105/120 "T12" - 45/75/105/135 "T13" - 35/60/75 "T14" - 10/40/70/100/130 "T15" - 45/60/75 "T16" - 40/55/70 "T17" - 40/70 "T18" - 20/40/60 "T19" - 60/90 "T20" - 25/35/45/55 "T21" - 15/45 "T22" - 7/30/45 "T23" - 7/30/60 "T24" - 64/71 "T25" - 20/30/40 "999" - Informar o número de parcelas. Para recebimento, os códigos vêm do campo cCodigo do ListarFormasPagCompras (/api/v1/produtos/formaspagcompras/). Nesta resposta, a quantidade vem em nQtdParcela e as parcelas em parcelasLista. |
| nQtdParcela | integer | não | Número de Parcelas. |
| parcelasLista | parcelasListaArray | não | Dados das parcelas. No ListarRecebimentos, vem só com cExibirDetalhes "S". |

### parcelasEditar

Parcelas da NFe de recebimento.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodParcela | string(3) | não | Código do número de parcelas Utilize a tag "nCodigo" do método "ListarFormasPagVendas" da API /api/v1/produtos/formaspagvendas/ para obter essa informação. O código "999" é o único que permite uma definição de forma de pagamento customizada. Caso você escolha essa opção, deve também informar a tag "qtde_parcelas" e a estrutura "lista_parcelas". Alguns dos valores disponíveis são: "000" - A Vista "A03" - Para 3 dias "A05" - Para 5 dias "A07" - Para 7 dias "A08" - Para 8 dias "A09" - Para 9 dias "A10" - Para 10 dias "A13" - Para 13 dias "A14" - Para 14 dias "A15" - Para 15 dias "A17" - Para 17 dias "A20" - Para 20 dias "A21" - Para 21 dias "A25" - Para 25 dias "A26" - Para 26 dias "A28" - Para 28 dias "A35" - Para 35 dias "A36" - Para 36 dias "A40" - Para 40 dias "A42" - Para 42 dias "A45" - Para 45 dias "A50" - Para 50 dias "A56" - Para 56 dias "A60" - Para 60 dias "A70" - Para 70 dias "A75" - Para 75 dias "A90" - Para 90 dias "A98" - Para 98 dias "B20" - Para 120 dias "001" - 1 Parcela (para 30 dias) "002" - 2 Parcelas "003" - 3 Parcelas "004" - 4 Parcelas "005" - 5 Parcelas "006" - 6 Parcelas "007" - 7 Parcelas "010" - 10 Parcelas "012" - 12 Parcelas "024" - 24 Parcelas "036" - 36 Parcelas "048" - 48 Parcelas "S01" - 30/60 "S02" - 45/60 "S03" - 21/28/35 "S04" - 21/28/35/42 "S05" - 28/35/42 "S06" - 28/35/42/49 "S07" - 30/45/60/75/90 "S08" - 25/56 "S09" - 30/45 "S10" - 28/56 "S11" - 10/30/60 "S12" - 15/30/60 "S13" - 28/35 "S14" - 7/14/21 "S15" - 10/30/60/90 "S16" - 60/90/120 "S17" - 45/60/90 "S18" - 30/60/90 "S19" - 14/21 "S20" - 7/14 "S21" - 14/21/28 "S22" - 45/75 "S23" - 30/45/60 "S24" - 3/20/40 "S25" - 30/60/90/120 "S26" - 21/28 "S27" - a Vista/15 "S28" - a Vista/30 "S29" - a Vista/30/60 "S30" - a Vista/30/60/90 "S31" - a Vista/30/60/90/120/150 "S41" - 28/42/56 "S32" - 15/45/75 "S33" - 14/28/42 "S34" - 14/21/28/35/42 "S35" - 30/42/54/66/78/90 "S36" - 14/21/28/35 "S37" - 28/42 "S38" - 30/45/60 "S39" - 35/42/49/56 "S40" - 28/42/56/70 "S42" - 30/40/50/60 "S43" - 30/50/70/90 "S44" - 14/28 "S45" - 45/60/75/90 "S46" - a Vista/30/60/90/120 "S47" - a vista/20/40/60 "S48" - 21/42 "S49" - 15/30/45 "S50" - 14/42 "S51" - 21/35 "S52" - 28/56/84 "S53" - 28/42/56/70/84 "S54" - a Vista/30/45 "S55" - 21/45 "S56" - a Vista/28 "S57" - a Vista/60/90 "S58" - 35/45/55 "S59" - 28/35/42/56 "S60" - 30/45/60/75 "S61" - 28/35/42/49/56 "S62" - 40/70/100 "S63" - 42/56 "S64" - a Vista/28/35 "S65" - 35/42 "S66" - 20/40 "S67" - a Vista/28/35/42 "S68" - a vista/20/40/60/80 "S69" - a vista/20/40/60/80/100 "S70" - a vista/20/40/60/80/100/120 "S71" - a vista/30/60/90/120/150/180/210/240/270/300/330/360 "S72" - a vista/30/60/90/120/150/180/210/240/270/300 "S73" - 28/56/84/112 "S74" - 14/28/42/56 "S75" - 28/42/56/70/84/98 "S76" - 15/30/45/60/75 "S77" - a Vista/15/30 "S78" - a Vista/20/40 "S79" - 35/42/56 "S80" - 10/30/60/90/120 "S81" - 15/30/45/75/90/105/120 "S82" - 30/45/75/90/105/120 "S83" - 42/49/56 "S84" - 35/42/49 "S85" - a Vista/60/90/120/150 "S86" - a Vista/30/45/60 "S87" - 20/40/60/80/100 "S89" - 15/30 "S90" - 10/30/50 "S91" - 45/52/60 "S92" - 10/30 "S93" - 20/30/40/50/60/70 "S94" - 45/52/59/66 "S95" - 15/30/45/60 "S96" - 40/50 "S97" - 21/42/56 "S98" - a vista/60/90/120/150/180/240/300/330 "S99" - a vista/180 "T01" - 30/40/50 "T02" - 21/28/35/42/49 "T03" - 30/37/45/60 "T04" - a vista/30/60/90/120/150/180/210/240/270 "T05" - a vista/30/60/90/120/150/180/210 "T06" - 30/60/90/120/150/180/210/240 "T07" - 56/84/112 "T08" - 15/30/45/60/75/90/105 "T09" - 21/35/42 "T10" - 35/49 "T11" - 30/45/60/75/90/105/120 "T12" - 45/75/105/135 "T13" - 35/60/75 "T14" - 10/40/70/100/130 "T15" - 45/60/75 "T16" - 40/55/70 "T17" - 40/70 "T18" - 20/40/60 "T19" - 60/90 "T20" - 25/35/45/55 "T21" - 15/45 "T22" - 7/30/45 "T23" - 7/30/60 "T24" - 64/71 "T25" - 20/30/40 "999" - Informar o número de parcelas. Para recebimento, os códigos vêm do campo cCodigo do ListarFormasPagCompras (/api/v1/produtos/formaspagcompras/). Nesta resposta, a quantidade vem em nQtdParcela e as parcelas em parcelasLista. |
| nQtdParcela | integer | não | Número de Parcelas. |
| parcelasListaEditar | parcelasListaEditarArray | não | Dados das parcelas. A lista enviada substitui todas as parcelas atuais. A soma de pParcela precisa dar 100, e a soma de vParcela precisa ser igual a cabec.nValorNFe (a não ser que algum item envie itensAjustes.cNaoGerarFinanceiro). |

### parcelasLista

Dados das parcelas.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dVencimento | string(10) | não | Data de vencimento da parcela. |
| nIdTitulo | integer | não | ID da Conta a Receber ou a Pagar. Id da conta a pagar gerada para esta parcela. |
| nSequencia | integer | não | Número da Parcela. |
| vParcela | decimal | não | Valor da parcela. |
| pParcela | decimal | não | Percentual da parcela. |
| cTipoDocumento | string(5) | não | Código para o Tipo de Documento. Valores possíveis: 13S - 13o. Salário 99999 - Outros ACO - Acordo ACOB - Acordo - Boleto ACOT - Acordo - Transferência ADI - Adiantamento ANT - Antecipação APL - Aplicação APO - Apólice BIL - Bilhete BOL - Boleto BOLV - Boleto à Vista BONUS - Bonus CAP - Capitalização CF - Cupom Fiscal CHD - Cheque Devolvido CHP - Cheque Pré CHQ - Cheque CHT - Cheque de Terceiros CNT - Crédito em Conta COB - Cobrança COM - Comissão CON - Convênios CONC - Cobrança de Concessionária COND - Condicional CONS - Consignado CONSO - Consórcio CRC - Cartão de Crédito CRD - Cartão de Débito CRE - Crediário CRT - Cartão CTE - CT-e CTR - Contrato CUSJ - Custos Judiciais DACTE - DACTE DAE - DAE DAJE - DAJE DAM - DAM DANFE - DANFE DAR - DAR DARE - DARE DARJ - DARJ DARM - DARM DAS - DAS DDA - DDA DEB - Débito em Conta DEBA - Débito Automático DEP - Depósito DEV - Devolução DFE - Documento Fiscal Equivalente DIN - Dinheiro DLC - Distribuição de Lucros DNF - Documento não fiscal DNFSE - DANFSE DOC - DOC DPVAT - DPVAT DRF - DARF DUA - DUA DUAM - DUAM DUP - Duplicata EMP - Empréstimo ENC - Encargos FAT - Fatura FER - Férias FIA - Fiado FIN - Financiamento FPGT - Folha de Pagamento GARE - GARE GNRE - GNRE GPS - GPS GRCS - GRCS GRCSU - GRCSU GRF - Guia de Recolhimento do FGTS GRU - GRU GUIA - Guia de Recolhimento HOL - Holerite IMP - Imposto INV - Invoice IPTU - IPTU IPVA - IPVA JUROS - Juros Limite MED - Medição MULTA - Multas MUTUO - Mútuo NC - Nota de Crédito ND - Nota de Débito NF - Nota Fiscal NFA - Nota Fiscal de Abastecimento NFC - Nota Fiscal de Consumidor NFCE - Nota Fiscal de Consumidor Eletrônica NFD - Nota Fiscal de Devolução NFE - Nota Fiscal Eletrônica NFS - Nota Fiscal de Serviço NFST - Nota Fiscal de Telecomunicações PED - Pedido PEN - Pensão Alimentícia PER - Permuta PIX - Pix PROL - Pro-Labore PROT - Protesto PROV - Provisão REC - Recibo REE - Reembolso REND - Rendimentos RES - Resgate RET - Rescisão Trabalhista RPA - RPA SAQ - Saque TAR - Tarifa TED - TED TFE - Taxa de Fiscalização de Estabelecimentos TIC - Ticket TID - Título Descontado TRA - Transferência TRAV - Transferência à Vista TRLAV - Licenciamento TX - Taxa VIST - A Vista VOU - Voucher WSITE - Website Listagem completa disponível na API: /api/v1/geral/tiposdoc/. |
| cFormaPagamento | string(2) | não | Código da Forma de Pagamento. Valores possíveis: 01 - Dinheiro 02 - Cheque 03 - Cartão de Crédito 04 - Cartão de Débito 05 - Crédito Loja 10 - Vale Alimentação 11 - Vale Refeição 12 - Vale Presente 13 - Vale Combustível 14 - Duplicata Mercantil 15 - Boleto Bancário 16 - Depósito Bancário 17 - Pagamento Instantâneo (PIX) 18 - Transferência bancária, Carteira Digital 19 - Programa de fidelidade, Cashback, Crédito Virtual. 90 - Sem Pagamento 99 - Outros Listagem completa disponível na API: /api/v1/geral/meiospagamento/. |

### parcelasListaArray

Este parâmetro é um array do tipo parcelasLista

Lista de parcelasLista

### parcelasListaEditar

Dados das parcelas.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dVencimento | string(10) | não | Data de vencimento da parcela. |
| nSequencia | integer | não | Número da Parcela. |
| vParcela | decimal | não | Valor da parcela. |
| pParcela | decimal | não | Percentual da parcela. |

### parcelasListaEditarArray

Este parâmetro é um array do tipo parcelasListaEditar

Lista de parcelasListaEditar

### rcbtoAlterarEtapaRequest

AlterarEtapaRecebimento Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdReceb | integer | não | ID do Recebimento Esse campo não é exibido na tela é uma informação interna, utilizada apenas nas APIs. |
| cChaveNfe | string(44) | não | Chave da NFe. No recebimento de CT-e (cModeloNFe "57" ou "67"), traz a chave do CT-e. |
| cEtapa | string(2) | não | Etapa da NFe Esse campo indica em que coluna o recebimento da NFe irá figurar no processo de recebimento do Omie. Valores "40", "50", "60", "70" ou "80". O nome de cada etapa é configurado no aplicativo. |

### rcbtoAlterarEtapaResponse

AlterarEtapaRecebimento Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdReceb | integer | não | ID do Recebimento Esse campo não é exibido na tela é uma informação interna, utilizada apenas nas APIs. |
| cCodStatus | string(4) | não | Código do status. "0" indica sucesso; nos outros casos, o motivo vem em cDescStatus. |
| cDescStatus | text | não | Descrição do status. |

### rcbtoAlterarRequest

AlterarRecebimento Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| ide | ide | não | Identificação da NFe de recebimento. |
| parcelasEditar | parcelasEditar | não | Parcelas da NFe de recebimento. Na consulta, as parcelas vêm em parcelas; na alteração, o grupo se chama parcelasEditar, com a lista em parcelasListaEditar. |
| departamentos | departamentosArray | não | Departamentos da NFe de recebimento. Na alteração, a lista enviada substitui todo o rateio atual e só é gravada quando o recebimento tem categoria de compra (infoAdicionais.cCategCompra). No ListarRecebimentos, vem só com cExibirDetalhes "S". |
| infoAdicionais | infoAdicionais | não | Informações adicionais da NFe de recebimento. Na alteração, campo vazio ou não enviado mantém o valor atual. |
| itensRecebimentoEditar | itensRecebimentoEditarArray | não | Itens da NFe de recebimento. Na consulta, estes itens vêm em itensRecebimento; na alteração, o grupo se chama itensRecebimentoEditar. Cada item é localizado por itensIde.nSequencia. |
| observacoes | observacoes | não | Dados da Aba "Observações" do Recebimento de NFe. Na alteração, envie junto com pelo menos um dos grupos parcelasEditar, departamentos, infoAdicionais, itensRecebimentoEditar ou cteCfopEntrada. |
| cteCfopEntrada | cteCfopEntrada | não | Dados da Aba "CFOP de Entrada e Mais Detalhes" do Recebimento de CT-e. É preenchido no recebimento de CT-e. Na NF-e, o CFOP de entrada de cada item fica em itensAjustes.cCFOPEntrada. |

### rcbtoAlterarResponse

AlterarRecebimento Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdReceb | integer | não | ID do Recebimento Esse campo não é exibido na tela é uma informação interna, utilizada apenas nas APIs. |
| cCodStatus | string(4) | não | Código do status. "0" indica sucesso; nos outros casos, o motivo vem em cDescStatus. |
| cDescStatus | text | não | Descrição do status. |

### rcbtoConcAlterarRequest

AlterarRecebimentoConcluido Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| ide | ide | não | Identificação da NFe de recebimento. |
| infoAdicionais | infoAdicionais | não | Informações adicionais da NFe de recebimento. Na alteração, campo vazio ou não enviado mantém o valor atual. |

### rcbtoConcAlterarResponse

AlterarRecebimentoConcluido Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdReceb | integer | não | ID do Recebimento Esse campo não é exibido na tela é uma informação interna, utilizada apenas nas APIs. |
| cCodStatus | string(4) | não | Código do status. "0" indica sucesso; nos outros casos, o motivo vem em cDescStatus. |
| cDescStatus | text | não | Descrição do status. |

### rcbtoConcluirRequest

ConcluirRecebimento Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdReceb | integer | não | ID do Recebimento Esse campo não é exibido na tela é uma informação interna, utilizada apenas nas APIs. |
| cChaveNfe | string(44) | não | Chave da NFe. No recebimento de CT-e (cModeloNFe "57" ou "67"), traz a chave do CT-e. |
| cEtapa | string(2) | não | Etapa da NFe Esse campo indica em que coluna o recebimento da NFe irá figurar no processo de recebimento do Omie. Valores "40", "50", "60", "70" ou "80". O nome de cada etapa é configurado no aplicativo. |

### rcbtoConcluirResponse

ConcluirRecebimento Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdReceb | integer | não | ID do Recebimento Esse campo não é exibido na tela é uma informação interna, utilizada apenas nas APIs. |
| cCodStatus | string(4) | não | Código do status. "0" indica sucesso; nos outros casos, o motivo vem em cDescStatus. |
| cDescStatus | text | não | Descrição do status. |

### rcbtoConsultarRequest

ConsultarRecebimento Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdReceb | integer | não | ID do Recebimento Esse campo não é exibido na tela é uma informação interna, utilizada apenas nas APIs. |
| cChaveNfe | string(44) | não | Chave da NFe. No recebimento de CT-e (cModeloNFe "57" ou "67"), traz a chave do CT-e. |

### rcbtoConsultarResponse

ConsultarRecebimento Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cabec | cabec | não | Cabeçalho da NFe de recebimento. |
| itensRecebimento | itensRecebimentoArray | não | Itens da NFe de recebimento. Na alteração, os itens vão em itensRecebimentoEditar, localizados por itensCabec.nSequencia. |
| infoAdicionais | infoAdicionais | não | Informações adicionais da NFe de recebimento. Na alteração, campo vazio ou não enviado mantém o valor atual. |
| transporte | transporte | não | Transporte da NFe de recebimento. |
| totais | totais | não | Totais da NFe de recebimento. |
| parcelas | parcelas | não | Parcelas da NFe de recebimento. Na alteração, use parcelasEditar, com a lista em parcelasListaEditar. |
| departamentos | departamentosArray | não | Departamentos da NFe de recebimento. Na alteração, a lista enviada substitui todo o rateio atual e só é gravada quando o recebimento tem categoria de compra (infoAdicionais.cCategCompra). No ListarRecebimentos, vem só com cExibirDetalhes "S". |
| categorias | categoriasArray | não | Categorias da NFe de recebimento. |
| infoCadastro | infoCadastro | não | Informações do cadastro da NFe. No ListarRecebimentos, vem só com cExibirDetalhes "S". |
| observacoes | observacoes | não | Dados da Aba "Observações" do Recebimento de NFe. Na alteração, envie junto com pelo menos um dos grupos parcelasEditar, departamentos, infoAdicionais, itensRecebimentoEditar ou cteCfopEntrada. |
| cteCfopEntrada | cteCfopEntrada | não | Dados da Aba "CFOP de Entrada e Mais Detalhes" do Recebimento de CT-e. É preenchido no recebimento de CT-e. Na NF-e, o CFOP de entrada de cada item fica em itensAjustes.cCFOPEntrada. |

### rcbtoExcluirRequest

ExcluirRecebimento Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdReceb | integer | não | ID do Recebimento Esse campo não é exibido na tela é uma informação interna, utilizada apenas nas APIs. |

### rcbtoExcluirResponse

ExcluirRecebimento Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdReceb | integer | não | ID do Recebimento Esse campo não é exibido na tela é uma informação interna, utilizada apenas nas APIs. |
| cCodStatus | string(4) | não | Código do status. "0" indica sucesso; nos outros casos, o motivo vem em cDescStatus. |
| cDescStatus | text | não | Descrição do status. |

### rcbtoListarRequest

ListarRecebimentos Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página retornada. |
| nRegistrosPorPagina | integer | não | Quantidade de registros por página. Até 100; padrão 100. Um valor acima de 100 passa a 100. |
| cOrdenarPor | string(100) | não | Ordenar o resultado da página por: CODIGO - Id do recebimento; CHAVE - Chave de acesso da NF-e. Apenas ordena a lista; para buscar um recebimento pela chave, use o ConsultarRecebimento. Padrão CODIGO. |
| dtAltDe | string(10) | não | Filtra os registros a partir da data específicada. Formato dd/mm/aaaa. Considera a data de inclusão ou de alteração do recebimento. Sem dtAltAte, o período vai até hoje. |
| dtAltAte | string(10) | não | Filtra os registros até a data específicada. Formato dd/mm/aaaa. Sem dtAltDe, a busca começa na própria dtAltAte (ou hoje, se dtAltAte for futura). |
| hrAltDe | string(8) | não | Filtra os registros a partir da hora específicada. Formato hh:mm:ss; só vale junto com dtAltDe/dtAltAte. |
| hrAltAte | string(8) | não | Filtra os registros até a hora específicada. Formato hh:mm:ss; só vale junto com dtAltDe/dtAltAte. |
| dtEmissaoDe | string(10) | não | Filtra os registros a partir da data de emissão específicada. Formato dd/mm/aaaa. Sem dtEmissaoAte, o período vai até hoje. |
| dtEmissaoAte | string(10) | não | Filtra os registros até a data de emissão específicada. Formato dd/mm/aaaa. |
| nIdFornecedor | integer | não | Id do fornecedor. Utilize a tag "codigo_cliente_omie" do método "ListarClientes" da API /api/v1/geral/clientes/ para obter essa informação. |
| cEtapa | string(2) | não | Etapa da NFe Esse campo indica em que coluna o recebimento da NFe irá figurar no processo de recebimento do Omie. Valores "40", "50", "60", "70" ou "80". O nome de cada etapa é configurado no aplicativo. |
| cExibirDetalhes | string(1) | não | Exibir os detalhes da nota de recebimento. Preencher com "S" ou "N". Padrão "N". Com "S", cada recebimento traz também itensRecebimento, parcelas.parcelasLista, departamentos, categorias, infoCadastro e cabec.cNaturezaOperacao. |

### rcbtoListarResponse

ListarRecebimentos Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página retornada. |
| nTotalPaginas | integer | não | Total de páginas para os filtros informados. |
| nRegistros | integer | não | Quantidade de recebimentos nesta página. |
| nTotalRegistros | integer | não | Total de recebimentos para os filtros informados. |
| recebimentos | recebimentosArray | não | Recebimentos da página, com a mesma estrutura do ConsultarRecebimento; sem cExibirDetalhes "S", vêm sem itensRecebimento, parcelasLista, departamentos, categorias e infoCadastro. |

### rcbtoReverterRequest

ReverterRecebimento Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdReceb | integer | não | ID do Recebimento Esse campo não é exibido na tela é uma informação interna, utilizada apenas nas APIs. |
| cChaveNfe | string(44) | não | Chave da NFe. No recebimento de CT-e (cModeloNFe "57" ou "67"), traz a chave do CT-e. |
| cEtapa | string(2) | não | Etapa da NFe Esse campo indica em que coluna o recebimento da NFe irá figurar no processo de recebimento do Omie. Valores "40", "50", "60", "70" ou "80". O nome de cada etapa é configurado no aplicativo. |

### rcbtoReverterResponse

ReverterRecebimento Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdReceb | integer | não | ID do Recebimento Esse campo não é exibido na tela é uma informação interna, utilizada apenas nas APIs. |
| cCodStatus | string(4) | não | Código do status. "0" indica sucesso; nos outros casos, o motivo vem em cDescStatus. |
| cDescStatus | text | não | Descrição do status. |

### recebimentonfe_manifestarrecebimento_request

ManifestarRecebimento Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdReceb | integer | não | ID do Recebimento Esse campo não é exibido na tela é uma informação interna, utilizada apenas nas APIs. |
| cChaveNfe | string(44) | não | Chave da NFe. No recebimento de CT-e (cModeloNFe "57" ou "67"), traz a chave do CT-e. |
| cTipoManif | string(20) | sim | Tipo da manifestação do destinatário. Valores aceitos: "CIENCIA" = Ciência da Operação "CONFIRMADA" = Confirmação da Operação "DESCONHECIDA" = Desconhecimento da Operação "NAO_REALIZADA" = Operação não Realizada (recomenda-se informar a tag "cJustif") |
| cJustif | string(500) | não | Justificativa da manifestação. Só é utilizada quando a tag "cTipoManif" for "NAO_REALIZADA". Até 500 caracteres. Com "NAO_REALIZADA" e cJustif vazio, é enviada a justificativa "A operação não foi realizada." |

### recebimentonfe_manifestarrecebimento_response

ManifestarRecebimento Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdReceb | integer | não | ID do Recebimento Esse campo não é exibido na tela é uma informação interna, utilizada apenas nas APIs. |
| cCodStatus | string(4) | não | Código do status. "0" indica sucesso; nos outros casos, o motivo vem em cDescStatus. |
| cDescStatus | text | não | Descrição do status. |

### recebimentos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cabec | cabec | não | Cabeçalho da NFe de recebimento. |
| itensRecebimento | itensRecebimentoArray | não | Itens da NFe de recebimento. Na alteração, os itens vão em itensRecebimentoEditar, localizados por itensCabec.nSequencia. |
| infoAdicionais | infoAdicionais | não | Informações adicionais da NFe de recebimento. Na alteração, campo vazio ou não enviado mantém o valor atual. |
| transporte | transporte | não | Transporte da NFe de recebimento. |
| totais | totais | não | Totais da NFe de recebimento. |
| parcelas | parcelas | não | Parcelas da NFe de recebimento. Na alteração, use parcelasEditar, com a lista em parcelasListaEditar. |
| departamentos | departamentosArray | não | Departamentos da NFe de recebimento. Na alteração, a lista enviada substitui todo o rateio atual e só é gravada quando o recebimento tem categoria de compra (infoAdicionais.cCategCompra). No ListarRecebimentos, vem só com cExibirDetalhes "S". |
| categorias | categoriasArray | não | Categorias da NFe de recebimento. |
| infoCadastro | infoCadastro | não | Informações do cadastro da NFe. No ListarRecebimentos, vem só com cExibirDetalhes "S". |
| observacoes | observacoes | não | Dados da Aba "Observações" do Recebimento de NFe. Na alteração, envie junto com pelo menos um dos grupos parcelasEditar, departamentos, infoAdicionais, itensRecebimentoEditar ou cteCfopEntrada. |

### recebimentosArray

Este parâmetro é um array do tipo recebimentos

Lista de recebimentos

### totais

Totais da NFe de recebimento.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| bcICMS | decimal | não | Báse de Cálculo do ICMS. |
| vICMS | decimal | não | Valor do ICMS. |
| vICMSDesonerado | decimal | não | Valor do ICMS Desonerado. |
| bcICMSST | decimal | não | Base de Cálculo ICMS ST. |
| vICMSSubstituicao | decimal | não | Valor ICMS Substituição. |
| vTotalProdutos | decimal | não | Valor Total dos Produtos. |
| vFrete | decimal | não | Valor do Frete. |
| vSeguro | decimal | não | Valor do Seguro. |
| vOutrasDespesas | decimal | não | Valor Total de Outras Despesas Acessórias. |
| vTotalIPI | decimal | não | Valor Total do IPI. |
| vTotalNFe | decimal | não | Valot Total da Nota Fiscal. |
| vTotalDescontos | decimal | não | Valor Total do Desconto. |
| vTotalPIS | decimal | não | Valor Total do PIS. |
| vTotalCOFINS | decimal | não | Valor Total do COFINS. |
| vAproxTributos | decimal | não | Valor Aproximado dos Tributos. |
| nBaseIbsCbs | decimal | não | Base de cálculo do IBS e CBS. |
| nValIBS | decimal | não | Valor do IBS. |
| nValCbs | decimal | não | Valor da CBS. |
| nValIbsMun | decimal | não | Valor do IBS de competência do Município. |
| nValIbsUf | decimal | não | Valor do IBS de competência da UF. |
| nValDiferimentoIbsUf | decimal | não | Valor do diferimento - IBS. |
| nValDiferimentoIbsMun | decimal | não | Valor do Diferimento - IBS Município. |

### transporte

Transporte da NFe de recebimento.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cTipoFrete | string(1) | não | Frete - Código do tipo. |
| nIdTransportador | integer | não | Frete - Id do transportador. |
| nQtdeVolume | integer | não | Frete/Volumes - Quantidade. |
| cEspecieVolume | string(60) | não | Frete/Volumes - Espécie. |
| cMarcaVolume | string(60) | não | Frete/Volumes - Marca. |
| cNumeroVolume | string(60) | não | Frete/Volumes - Numeração. |
| nPesoLiquido | decimal | não | Frete/Volumes - Peso Líquido (Kg). |
| nPesoBruto | decimal | não | Frete/Volumes - Peso Bruto (Kg). |
| cNumeroLacre | string(60) | não | Frete - Número do lacre. |
| cPlacaVeiculo | string(7) | não | Frete/Veículo - Placa. |
| cUFVeiculo | string(2) | não | Frete/Veículo - Unidade federativa. |
| cRNTRC | string(20) | não | Frete/Veículo - RNTRC (ANTT) - Registro Nacional de Transportador de Cargas. |
| cNomeTransp | string(50) | não | Nome da Transportadora. |
| cRazaoTransp | string(60) | não | Razao Social da Transportadora. |
| cCnpjCpfTransp | string(20) | não | CNPJ ou CPF da Transportadora. |
