# Tabela de Preços — `TabelaPrecos`

> Fonte: https://app.omie.com.br/api/v1/produtos/tabelaprecos/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › Cadastros Auxiliares
- **Descrição:** Cria/edita/consulta tabelas de preço usadas no pedido de venda
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/tabelaprecos/`
- **Versão:** v1
- **Métodos:** `AlterarPrecoItem`, `AlterarTabelaPreco`, `AtivarTabelaPreco`, `AtualizarProdutos`, `ConsultarTabelaPreco`, `ExcluirTabelaPreco`, `IncluirTabelaPreco`, `ListarTabelaItens`, `ListarTabelasPreco`, `SuspenderTabelaPreco`

## Métodos

### AlterarPrecoItem

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tprAltPrecoItemRequest | [tprAltPrecoItemRequest](#tpraltprecoitemrequest) | AlterarPrecoItem Request |

**Retorno:** tprAltPrecoItemResponse — AlterarPrecoItem Response

Exemplo de `param`:

```json
{
"nCodTabPreco": 0,
"nCodProd": 0,
"nValorTabela": 0
}
```

### AlterarTabelaPreco

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tprAlterarRequest | [tprAlterarRequest](#tpralterarrequest) | AlterarTabelaPreco Request |

**Retorno:** tprAlterarResponse — AlterarTabelaPreco Response

Exemplo de `param`:

```json
{
"nCodTabPreco" : 0,
"cCodIntTabPreco": "TP1790776581",
"cNome": "",
"cCodigo": "",
"cOrigem": "",
"produtos": {
"cTodosProdutos": "S",
"nCodFamilia": 0,
"cNCM": "",
"nCodCaract": 0,
"cConteudo": "",
"nCodFornec": 0
},
"clientes": {
"cTodosClientes": "S",
"nCodTag": 0,
"cTag": "",
"cUF": ""
},
"outrasInfo": {
"nCodOrigTab": 0,
"nPercAcrescimo": 0,
"nPercDesconto": 0
},
"caracteristicas": {
"cTemValidade": "S",
"dDtInicial": "30/09/2026",
"dDtFinal": "30/09/2026",
"cTemDesconto": "",
"nDescSugerido": 0,
"nPercDescMax": 0,
"cArredPreco": "N"
}
}
```

### AtivarTabelaPreco

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tprAtivarRequest | [tprAtivarRequest](#tprativarrequest) | AtivarTabelaPreco Request |

**Retorno:** tprAtivarResponse — AtivarTabelaPreco Response

Exemplo de `param`:

```json
{
"nCodTabPreco": 0,
"cCodIntTabPreco": ""
}
```

### AtualizarProdutos

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tprAtualizarRequest | [tprAtualizarRequest](#tpratualizarrequest) | AtualizarProdutos Request |

**Retorno:** tprAtualizarResponse — AtualizarProdutos Response

Exemplo de `param`:

```json
{
"nCodTabPreco": 0,
"cCodIntTabPreco": ""
}
```

### ConsultarTabelaPreco

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tprConsultarRequest | [tprConsultarRequest](#tprconsultarrequest) | ConsultarTabelaPreco Request |

**Retorno:** tprConsultarResponse — ConsultarTabelaPreco Response

Exemplo de `param`:

```json
{
"nCodTabPreco": 0,
"cCodIntTabPreco": ""
}
```

### ExcluirTabelaPreco

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tprExcluirRequest | [tprExcluirRequest](#tprexcluirrequest) | ExcluirTabelaPreco Request |

**Retorno:** tprExcluirResponse — ExcluirTabelaPreco Response

Exemplo de `param`:

```json
{
"nCodTabPreco": 0,
"cCodIntTabPreco": ""
}
```

### IncluirTabelaPreco

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tprIncluirRequest | [tprIncluirRequest](#tprincluirrequest) | IncluirTabelaPreco Request |

**Retorno:** tprIncluirResponse — IncluirTabelaPreco Response

Exemplo de `param`:

```json
{
"cCodIntTabPreco": "TP1790776581",
"cNome": "Tabela Atacado",
"cCodigo": "",
"cOrigem": "PRD",
"produtos": {
"cTodosProdutos": "S",
"nCodFamilia": 0,
"cNCM": "",
"nCodCaract": 0,
"cConteudo": "",
"nCodFornec": 0
},
"clientes": {
"cTodosClientes": "S",
"nCodTag": 0,
"cTag": "",
"cUF": ""
},
"outrasInfo": {
"nCodOrigTab": 0,
"nPercAcrescimo": 0,
"nPercDesconto": 0
},
"caracteristicas": {
"cTemValidade": "S",
"dDtInicial": "30/09/2026",
"dDtFinal": "30/09/2026",
"cTemDesconto": "N",
"nDescSugerido": 0,
"nPercDescMax": 0,
"cArredPreco": "N"
}
}
```

### ListarTabelaItens

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tprItensListarRequest | [tprItensListarRequest](#tpritenslistarrequest) | ListarTabelaItens Request |

**Retorno:** tprItensListarResponse — ListarTabelaItens Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 20,
"nCodTabPreco": 0,
"cCodIntTabPreco": ""
}
```

### ListarTabelasPreco

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tprListarRequest | [tprListarRequest](#tprlistarrequest) | ListarTabelasPreco Request |

**Retorno:** tprListarResponse — ListarTabelasPreco Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 20
}
```

### SuspenderTabelaPreco

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tprSuspenderRequest | [tprSuspenderRequest](#tprsuspenderrequest) | SuspenderTabelaPreco Request |

**Retorno:** tprSuspenderResponse — SuspenderTabelaPreco Response

Exemplo de `param`:

```json
{
"nCodTabPreco": 0,
"cCodIntTabPreco": ""
}
```

## Tipos

### caracteristicas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cTemValidade | string(1) | não | Indica se a Tabela de Preço possui Validade (S/N). Obrigatório na IncluirTabelaPreco. Com "S", informe dDtInicial e dDtFinal; com "N", deixe as duas datas vazias. |
| dDtInicial | string(10) | não | Data Inicial da Validade da Tabela de Preço. No formato dd/mm/aaaa. Não pode ser maior que dDtFinal. |
| dDtFinal | string(10) | não | Data Final de Validade Tabela de Preço. No formato dd/mm/aaaa. |
| cTemDesconto | string(1) | não | Indica se a Tabela de Preço possui Desconto Sugerido ou Máximo (S/N). |
| nDescSugerido | decimal | não | Percentual de Desconto Sugerido. |
| nPercDescMax | decimal | não | Percentual de Desconto Máximo Permitido. |
| cArredPreco | string(1) | não | Indica se deve Arredondar o preço do produto (S/N). |

### clientes

Dados dos filtros do cliente.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cTodosClientes | string(1) | não | Considerar todos os clientes nesta tabela de preços? (S/N) O padrão é "S". Quando informar "S", todos os demais campos deste grupo serão desconsiderados. Caso informe "N", pelo menos 1 dos campos deste grupo deverá ser informado. Obrigatório na IncluirTabelaPreco. Com "S", envie nCodTag 0 e cUF vazio. |
| nCodTag | integer | não | Considerar apenas os clientes de uma determinada Tag. Será ignorado caso o campo "cTodosClientes" estiver preenhido com "S". Corresponde ao nCodTag de ListarTags (/api/v1/geral/clientetag/). Preencha só com cTodosClientes "N". |
| cTag | text | não | Descrição da tag do cliente informada no campo nCodTag. O conteúdo deste campo é apenas informativo e não tem efeito na inclusão. Na inclusão utilize a tag "nCodTag". Nas consultas, vem com o nome da tag de nCodTag. |
| cUF | string(2) | não | Considerar apenas os clientes do Estado. Será ignorado caso o campo "cTodosClientes" estiver preenhido com "S". Sigla da UF (ex.: SP). Preencha só com cTodosClientes "N". |

### info

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dInc | string(10) | não | Data da Inclusão. No formato dd/mm/aaaa. |
| hInc | string(8) | não | Hora da Inclusão. No formato hh:mm:ss. |
| uInc | string(10) | não | Usuário da Inclusão. |
| dAlt | string(10) | não | Data da Alteração. No formato dd/mm/aaaa. |
| hAlt | string(8) | não | Hora da Alteração. No formato hh:mm:ss. |
| uAlt | string(10) | não | Usuário da Alteração. |
| cImpAPI | string(1) | não | Importado pela API (S/N). |

### itemInfo

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dIncItem | text | não | Data da Inclusão. No formato dd/mm/aaaa. |
| hIncItem | string(8) | não | Hora da Inclusão. No formato hh:mm:ss. |
| uIncItem | string(10) | não | Usuário da Inclusão. |
| dAltItem | text | não | Data da Alteração. No formato dd/mm/aaaa. |
| hAltItem | string(8) | não | Hora da Alteração. No formato hh:mm:ss. |
| uAltItem | string(10) | não | Usuário da Alteração. |
| cImpAPIItem | string(1) | não | Importado pela API (S/N). |

### itensTabela

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do produto gerado pelo Omie. Use este código em AlterarPrecoItem. |
| cCodIntProd | string(20) | não | Código de integração do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código utilizado no seu aplicativo quando incluir um produto no Omie. Assim, poderá utilizá-lo para resgatar as informações do produto desejado. Caso informe esse campo, não informe a tag nCodProd. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cCodigoProduto | string(60) | não | Código do produto. (Exibido na tela do aplicativo). |
| cDescricaoProduto | string(120) | não | Descrição do produto. |
| cNCM | string(13) | não | Código do NCM. No formato 9999.99.99. |
| cEAN | string(14) | não | EAN do produto. |
| nCodFamilia | integer | não | Código da Familia do Produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da família gerado pelo Omie. |
| cArredPreco | string(1) | não | Indica se deve Arredondar o preço do produto (S/N). |
| cTemDesconto | string(1) | não | Indica se a Tabela de Preço possui Desconto Sugerido ou Máximo (S/N). |
| nDescMaximo | decimal | não | Percentual de Desconto Máximo Permitido. |
| nDescSugerido | decimal | não | Percentual de Desconto Sugerido. |
| cManual | string(1) | não | Indica se o item foi modificado Manualmente (S/N). "S" quando o preço foi fixado (por exemplo pelo AlterarPrecoItem). Esses itens não são recalculados pelo AtualizarProdutos. |
| nPercDesconto | decimal | não | Percentual de Desconto da tabela de preços. |
| nPercAcrescimo | decimal | não | Percentual de Acréscimo da tabela de preços. |
| nValorCalculado | decimal | não | Valor Calculado. nValorOriginal com nPercAcrescimo e nPercDesconto do item aplicados. |
| nValorOriginal | decimal | não | Valor Original. É sobre ele que o AtualizarProdutos aplica os percentuais. |
| nValorTabela | decimal | não | Valor da Tabela de Preços. Preço praticado: nValorCalculado com o arredondamento de cArredPreco, ou o valor fixado pelo AlterarPrecoItem. |
| itemInfo | itemInfo | não | Informações do cadastro do item. |

### itensTabelaArray

Este parâmetro é um array do tipo itensTabela

Lista de itensTabela

### listaTabelaPreco

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTabPreco | integer | não | Código da Tabela de Preços. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da Tabela de Preços gerado pelo Omie. |
| cCodIntTabPreco | string(20) | não | Código de integração da Tabela de Preços. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da Tabela de Preços utilizado no seu aplicativo quando incluir uma Tabela de Preços no Omie. Assim, poderá utilizar esse campo para resgatar as informações da Tabela de Preços desejada. Caso informe esse campo, não informe a tag nCodTabPreco. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cNome | string(50) | não | Nome da Tabela de Preço. |
| cCodigo | string(20) | não | Código da Tabela de Preço. (Exibido na tela do aplicativo). |
| cAtiva | string(1) | não | Indica se a tabela de preços está ativa (S/N). |
| cOrigem | string(3) | não | Origem da Tabela de Preços. Pode ser: PRD - Lê o preço do cadastro de produtos. CMC - Lê o preço do CMC do produto. TBL - Lê o preço de uma tabela específica informada na tag "nCodOrigTab". |
| itensTabela | itensTabelaArray | não | Itens da Tabela de Preços. |

### listaTabelasPreco

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTabPreco | integer | não | Código da Tabela de Preços. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da Tabela de Preços gerado pelo Omie. |
| cCodIntTabPreco | string(20) | não | Código de integração da Tabela de Preços. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da Tabela de Preços utilizado no seu aplicativo quando incluir uma Tabela de Preços no Omie. Assim, poderá utilizar esse campo para resgatar as informações da Tabela de Preços desejada. Caso informe esse campo, não informe a tag nCodTabPreco. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cNome | string(50) | não | Nome da Tabela de Preço. |
| cCodigo | string(20) | não | Código da Tabela de Preço. (Exibido na tela do aplicativo). |
| cAtiva | string(1) | não | Indica se a tabela de preços está ativa (S/N). |
| cOrigem | string(3) | não | Origem da Tabela de Preços. Pode ser: PRD - Lê o preço do cadastro de produtos. CMC - Lê o preço do CMC do produto. TBL - Lê o preço de uma tabela específica informada na tag "nCodOrigTab". |
| produtos | produtos | não | Dados dos filtros por produto. |
| clientes | clientes | não | Dados dos filtros do cliente. |
| outrasInfo | outrasInfo | não | Outros filtros da tabela de preços. Contém só nCodOrigTab, nPercAcrescimo e nPercDesconto; cOrigem fica fora deste grupo, no nível principal da tabela. |
| caracteristicas | caracteristicas | não | Características da tabela de preço. |
| info | info | não | Informações do cadastro da tabela de preços. |

### listaTabelasPrecoArray

Este parâmetro é um array do tipo listaTabelasPreco

Lista de listaTabelasPreco

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### outrasInfo

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodOrigTab | integer | não | Código da Tabela de Preço Original. Usado quando cOrigem, no nível principal da tabela, é TBL. Obrigatório com cOrigem "TBL" e precisa ser o nCodTabPreco de outra tabela existente. Com PRD ou CMC, envie 0; nas consultas, vem -1 (CMC) ou -2 (PRD). Na AlterarTabelaPreco, envie junto cOrigem "TBL". |
| nPercAcrescimo | decimal | não | Percentual de Acréscimo da tabela de preços. |
| nPercDesconto | decimal | não | Percentual de Desconto da tabela de preços. |

### produtos

Dados dos filtros por produto.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cTodosProdutos | string(1) | não | Considerar todos os produtos nesta tabela de preços? (S/N) O padrão é "S". Quando informar "S", todos os demais campos deste grupo serão desconsiderados. Caso informe "N", pelo menos 1 dos campos deste grupo deverá ser informado. Obrigatório na IncluirTabelaPreco. Com "S", envie nCodFamilia, cNCM, nCodCaract e nCodFornec zerados ou vazios. |
| nCodFamilia | integer | não | Código da Familia do Produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da família gerado pelo Omie. |
| cNCM | string(13) | não | Código do NCM. No formato 9999.99.99. |
| nCodCaract | integer | não | Código da característica de produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da característica do produto gerado pelo Omie. Será ignorado caso o campo "cTodosProdutos" estiver preenhido com "S". Corresponde ao nCodCaract de ListarCaracteristicas (/api/v1/geral/caracteristicas/). Exige cConteudo. Preencha só com cTodosProdutos "N". |
| cConteudo | string(60) | não | Conteúdo da característica. Será ignorado caso o campo "cTodosProdutos" estiver preenhido com "S". Obrigatório quando nCodCaract é informado. |
| nCodFornec | integer | não | Código do fornecedor. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do fornecedor gerado pelo Omie. Será ignorado caso o campo "cTodosProdutos" estiver preenhido com "S". Corresponde ao codigo_cliente_omie do cadastro de clientes (/api/v1/geral/clientes/). Preencha só com cTodosProdutos "N". |

### tprAltPrecoItemRequest

AlterarPrecoItem Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTabPreco | integer | não | Código da Tabela de Preços. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da Tabela de Preços gerado pelo Omie. |
| nCodProd | integer | não | Código do produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do produto gerado pelo Omie. Use este código em AlterarPrecoItem. |
| nValorTabela | decimal | não | Valor da Tabela de Preços. Preço praticado: nValorCalculado com o arredondamento de cArredPreco, ou o valor fixado pelo AlterarPrecoItem. |

### tprAltPrecoItemResponse

AlterarPrecoItem Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTabPreco | integer | não | Código da Tabela de Preços. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da Tabela de Preços gerado pelo Omie. |
| nCodProd | integer | não | Código do produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do produto gerado pelo Omie. Use este código em AlterarPrecoItem. |
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro duranteo o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. Vem "1" quando a tabela foi gravada, mas a carga dos itens falhou; confira com ListarTabelaItens. A tabela incluída começa suspensa (cAtiva "N"); use AtivarTabelaPreco para colocá-la em uso. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodigoStatus". |

### tprAlterarRequest

AlterarTabelaPreco Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTabPreco | integer | não | Código da Tabela de Preços. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da Tabela de Preços gerado pelo Omie. |
| cCodIntTabPreco | string(20) | não | Código de integração da Tabela de Preços. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da Tabela de Preços utilizado no seu aplicativo quando incluir uma Tabela de Preços no Omie. Assim, poderá utilizar esse campo para resgatar as informações da Tabela de Preços desejada. Caso informe esse campo, não informe a tag nCodTabPreco. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cNome | string(50) | não | Nome da Tabela de Preço. |
| cCodigo | string(20) | não | Código da Tabela de Preço. (Exibido na tela do aplicativo). |
| produtos | produtos | não | Dados dos filtros por produto. |
| clientes | clientes | não | Dados dos filtros do cliente. |
| outrasInfo | outrasInfo | não | Outros filtros da tabela de preços. Contém só nCodOrigTab, nPercAcrescimo e nPercDesconto; cOrigem fica fora deste grupo, no nível principal da tabela. |
| caracteristicas | caracteristicas | não | Características da tabela de preço. |
| cOrigem | string(3) | não | Origem da Tabela de Preços. Pode ser: PRD - Lê o preço do cadastro de produtos. CMC - Lê o preço do CMC do produto. TBL - Lê o preço de uma tabela específica informada na tag "nCodOrigTab". |

### tprAlterarResponse

AlterarTabelaPreco Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTabPreco | integer | não | Código da Tabela de Preços. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da Tabela de Preços gerado pelo Omie. |
| cCodIntTabPreco | string(20) | não | Código de integração da Tabela de Preços. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da Tabela de Preços utilizado no seu aplicativo quando incluir uma Tabela de Preços no Omie. Assim, poderá utilizar esse campo para resgatar as informações da Tabela de Preços desejada. Caso informe esse campo, não informe a tag nCodTabPreco. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro duranteo o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. Vem "1" quando a tabela foi gravada, mas a carga dos itens falhou; confira com ListarTabelaItens. A tabela incluída começa suspensa (cAtiva "N"); use AtivarTabelaPreco para colocá-la em uso. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodigoStatus". |

### tprAtivarRequest

AtivarTabelaPreco Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTabPreco | integer | não | Código da Tabela de Preços. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da Tabela de Preços gerado pelo Omie. |
| cCodIntTabPreco | string(20) | não | Código de integração da Tabela de Preços. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da Tabela de Preços utilizado no seu aplicativo quando incluir uma Tabela de Preços no Omie. Assim, poderá utilizar esse campo para resgatar as informações da Tabela de Preços desejada. Caso informe esse campo, não informe a tag nCodTabPreco. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |

### tprAtivarResponse

AtivarTabelaPreco Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTabPreco | integer | não | Código da Tabela de Preços. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da Tabela de Preços gerado pelo Omie. |
| cCodIntTabPreco | string(20) | não | Código de integração da Tabela de Preços. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da Tabela de Preços utilizado no seu aplicativo quando incluir uma Tabela de Preços no Omie. Assim, poderá utilizar esse campo para resgatar as informações da Tabela de Preços desejada. Caso informe esse campo, não informe a tag nCodTabPreco. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro duranteo o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. Vem "1" quando a tabela foi gravada, mas a carga dos itens falhou; confira com ListarTabelaItens. A tabela incluída começa suspensa (cAtiva "N"); use AtivarTabelaPreco para colocá-la em uso. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodigoStatus". |

### tprAtualizarRequest

AtualizarProdutos Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTabPreco | integer | não | Código da Tabela de Preços. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da Tabela de Preços gerado pelo Omie. |
| cCodIntTabPreco | string(20) | não | Código de integração da Tabela de Preços. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da Tabela de Preços utilizado no seu aplicativo quando incluir uma Tabela de Preços no Omie. Assim, poderá utilizar esse campo para resgatar as informações da Tabela de Preços desejada. Caso informe esse campo, não informe a tag nCodTabPreco. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| nPercAcrescimo | decimal | não | Percentual de Acréscimo da tabela de preços. |
| nPercDesconto | decimal | não | Percentual de Desconto da tabela de preços. |
| cArredPreco | string(1) | não | Indica se deve Arredondar o preço do produto (S/N). |

### tprAtualizarResponse

AtualizarProdutos Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTabPreco | integer | não | Código da Tabela de Preços. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da Tabela de Preços gerado pelo Omie. |
| cCodIntTabPreco | string(20) | não | Código de integração da Tabela de Preços. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da Tabela de Preços utilizado no seu aplicativo quando incluir uma Tabela de Preços no Omie. Assim, poderá utilizar esse campo para resgatar as informações da Tabela de Preços desejada. Caso informe esse campo, não informe a tag nCodTabPreco. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro duranteo o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. Vem "1" quando a tabela foi gravada, mas a carga dos itens falhou; confira com ListarTabelaItens. A tabela incluída começa suspensa (cAtiva "N"); use AtivarTabelaPreco para colocá-la em uso. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodigoStatus". |

### tprConsultarRequest

ConsultarTabelaPreco Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTabPreco | integer | não | Código da Tabela de Preços. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da Tabela de Preços gerado pelo Omie. |
| cCodIntTabPreco | string(20) | não | Código de integração da Tabela de Preços. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da Tabela de Preços utilizado no seu aplicativo quando incluir uma Tabela de Preços no Omie. Assim, poderá utilizar esse campo para resgatar as informações da Tabela de Preços desejada. Caso informe esse campo, não informe a tag nCodTabPreco. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |

### tprConsultarResponse

ConsultarTabelaPreco Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTabPreco | integer | não | Código da Tabela de Preços. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da Tabela de Preços gerado pelo Omie. |
| cCodIntTabPreco | string(20) | não | Código de integração da Tabela de Preços. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da Tabela de Preços utilizado no seu aplicativo quando incluir uma Tabela de Preços no Omie. Assim, poderá utilizar esse campo para resgatar as informações da Tabela de Preços desejada. Caso informe esse campo, não informe a tag nCodTabPreco. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cNome | string(50) | não | Nome da Tabela de Preço. |
| cCodigo | string(20) | não | Código da Tabela de Preço. (Exibido na tela do aplicativo). |
| cAtiva | string(1) | não | Indica se a tabela de preços está ativa (S/N). |
| cOrigem | string(3) | não | Origem da Tabela de Preços. Pode ser: PRD - Lê o preço do cadastro de produtos. CMC - Lê o preço do CMC do produto. TBL - Lê o preço de uma tabela específica informada na tag "nCodOrigTab". |
| produtos | produtos | não | Dados dos filtros por produto. |
| clientes | clientes | não | Dados dos filtros do cliente. |
| outrasInfo | outrasInfo | não | Outros filtros da tabela de preços. Contém só nCodOrigTab, nPercAcrescimo e nPercDesconto; cOrigem fica fora deste grupo, no nível principal da tabela. |
| caracteristicas | caracteristicas | não | Características da tabela de preço. |
| info | info | não | Informações do cadastro da tabela de preços. |

### tprExcluirRequest

ExcluirTabelaPreco Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTabPreco | integer | não | Código da Tabela de Preços. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da Tabela de Preços gerado pelo Omie. |
| cCodIntTabPreco | string(20) | não | Código de integração da Tabela de Preços. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da Tabela de Preços utilizado no seu aplicativo quando incluir uma Tabela de Preços no Omie. Assim, poderá utilizar esse campo para resgatar as informações da Tabela de Preços desejada. Caso informe esse campo, não informe a tag nCodTabPreco. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |

### tprExcluirResponse

ExcluirTabelaPreco Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTabPreco | integer | não | Código da Tabela de Preços. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da Tabela de Preços gerado pelo Omie. |
| cCodIntTabPreco | string(20) | não | Código de integração da Tabela de Preços. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da Tabela de Preços utilizado no seu aplicativo quando incluir uma Tabela de Preços no Omie. Assim, poderá utilizar esse campo para resgatar as informações da Tabela de Preços desejada. Caso informe esse campo, não informe a tag nCodTabPreco. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro duranteo o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. Vem "1" quando a tabela foi gravada, mas a carga dos itens falhou; confira com ListarTabelaItens. A tabela incluída começa suspensa (cAtiva "N"); use AtivarTabelaPreco para colocá-la em uso. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodigoStatus". |

### tprIncluirRequest

IncluirTabelaPreco Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntTabPreco | string(20) | não | Código de integração da Tabela de Preços. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da Tabela de Preços utilizado no seu aplicativo quando incluir uma Tabela de Preços no Omie. Assim, poderá utilizar esse campo para resgatar as informações da Tabela de Preços desejada. Caso informe esse campo, não informe a tag nCodTabPreco. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cNome | string(50) | não | Nome da Tabela de Preço. |
| cCodigo | string(20) | não | Código da Tabela de Preço. (Exibido na tela do aplicativo). |
| produtos | produtos | não | Dados dos filtros por produto. |
| clientes | clientes | não | Dados dos filtros do cliente. |
| outrasInfo | outrasInfo | não | Outros filtros da tabela de preços. Contém só nCodOrigTab, nPercAcrescimo e nPercDesconto; cOrigem fica fora deste grupo, no nível principal da tabela. |
| caracteristicas | caracteristicas | não | Características da tabela de preço. |
| cOrigem | string(3) | não | Origem da Tabela de Preços. Pode ser: PRD - Lê o preço do cadastro de produtos. CMC - Lê o preço do CMC do produto. TBL - Lê o preço de uma tabela específica informada na tag "nCodOrigTab". |

### tprIncluirResponse

IncluirTabelaPreco Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTabPreco | integer | não | Código da Tabela de Preços. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da Tabela de Preços gerado pelo Omie. |
| cCodIntTabPreco | string(20) | não | Código de integração da Tabela de Preços. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da Tabela de Preços utilizado no seu aplicativo quando incluir uma Tabela de Preços no Omie. Assim, poderá utilizar esse campo para resgatar as informações da Tabela de Preços desejada. Caso informe esse campo, não informe a tag nCodTabPreco. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro duranteo o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. Vem "1" quando a tabela foi gravada, mas a carga dos itens falhou; confira com ListarTabelaItens. A tabela incluída começa suspensa (cAtiva "N"); use AtivarTabelaPreco para colocá-la em uso. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodigoStatus". |

### tprItensListarRequest

ListarTabelaItens Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página resgatada. |
| nRegPorPagina | integer | não | Número de registros retornados por página. O padrão e o máximo são 100; valor acima de 100 é tratado como 100. Conta itens da tabela. |
| cOrdenarPor | string(100) | não | Ordem os resultados da página por: CODIGO - Código da Tabela de Preço. CODINT - Código de Integração da Tabela de Preço. NOME - Nome da Tabela de Preço. Para ordenar pelo código de integração, use "INTEGRACAO". Dentro da tabela, os itens seguem a ordem de nCodProd. |
| cOrdemDecrescente | string(1) | não | Indica se a ordem de exibição é Decrescente caso seja informado "S". |
| nCodTabPreco | integer | não | Código da Tabela de Preços. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da Tabela de Preços gerado pelo Omie. |
| cCodIntTabPreco | string(20) | não | Código de integração da Tabela de Preços. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da Tabela de Preços utilizado no seu aplicativo quando incluir uma Tabela de Preços no Omie. Assim, poderá utilizar esse campo para resgatar as informações da Tabela de Preços desejada. Caso informe esse campo, não informe a tag nCodTabPreco. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| dDtIncDe | string(10) | não | Data de inclusão inicial. No formato dd/mm/aaaa. A tabela entra quando ela, algum item dela ou o histórico de preço de algum item tem data no período. Informado só o "De", a data final passa a ser hoje. |
| dDtIncAte | string(10) | não | Data de inclusão final. No formato dd/mm/aaaa. Informado só o "Até", a pesquisa vai de hoje até essa data quando ela é futura; quando é passada, considera só esse dia. |
| dDtAltDe | string(10) | não | Data de alteração inicial. No formato dd/mm/aaaa. A tabela entra quando ela, algum item dela ou o histórico de preço de algum item tem data no período. Informado só o "De", a data final passa a ser hoje. |
| dDtAltAte | string(10) | não | Data de alteração final. No formato dd/mm/aaaa. Informado só o "Até", a pesquisa vai de hoje até essa data quando ela é futura; quando é passada, considera só esse dia. |
| lApenasItens | boolean | não | Filtrar apenas itens que tiveram alteração no período definido entre dDtAltDe e dDtAltAte. Ativando esse filtro, não serão consideradas alterações no cabeçalho da Tabela de Preços. Vale também para o período dDtIncDe/dDtIncAte. |
| cApenasFixado | string(1) | não | Indica se deve retornar apenas itens que foram modificados manualmente (S/N). Com "S", traz só os itens com cManual "S". |

### tprItensListarResponse

ListarTabelaItens Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página resgatada. |
| nTotPaginas | integer | não | Número total de páginas encontradas. |
| nRegistros | integer | não | Número de registros retornados na página. |
| nTotRegistros | integer | não | Número total de registros encontrados. |
| listaTabelaPreco | listaTabelaPreco | não | Tabela de preço com itens. Vem uma única tabela (objeto), com os itens em itensTabela. |

### tprListarRequest

ListarTabelasPreco Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página resgatada. |
| nRegPorPagina | integer | não | Número de registros retornados por página. O padrão e o máximo são 100; valor acima de 100 é tratado como 100. Conta itens da tabela. |
| cOrdenarPor | string(100) | não | Ordem os resultados da página por: CODIGO - Código da Tabela de Preço. CODINT - Código de Integração da Tabela de Preço. NOME - Nome da Tabela de Preço. Para ordenar pelo código de integração, use "INTEGRACAO". Dentro da tabela, os itens seguem a ordem de nCodProd. |
| cOrdemDecrescente | string(1) | não | Indica se a ordem de exibição é Decrescente caso seja informado "S". |
| dDtIncDe | string(10) | não | Data de inclusão inicial. No formato dd/mm/aaaa. A tabela entra quando ela, algum item dela ou o histórico de preço de algum item tem data no período. Informado só o "De", a data final passa a ser hoje. |
| dDtIncAte | string(10) | não | Data de inclusão final. No formato dd/mm/aaaa. Informado só o "Até", a pesquisa vai de hoje até essa data quando ela é futura; quando é passada, considera só esse dia. |
| dDtAltDe | string(10) | não | Data de alteração inicial. No formato dd/mm/aaaa. A tabela entra quando ela, algum item dela ou o histórico de preço de algum item tem data no período. Informado só o "De", a data final passa a ser hoje. |
| dDtAltAte | string(10) | não | Data de alteração final. No formato dd/mm/aaaa. Informado só o "Até", a pesquisa vai de hoje até essa data quando ela é futura; quando é passada, considera só esse dia. |
| nCodTag | integer | não | Considerar apenas os clientes de uma determinada Tag. Será ignorado caso o campo "cTodosClientes" estiver preenhido com "S". Corresponde ao nCodTag de ListarTags (/api/v1/geral/clientetag/). Preencha só com cTodosClientes "N". |
| filtro_nome_tabela | text | não | Filtro para consulta pelo Nome da Tabela de Preço Busca por parte do nome, sem diferenciar maiúsculas nem acentos. |
| filtro_codigo_tabela | text | não | Filtro para consulta pelo Código da Tabela de Preço Busca por parte do cCodigo, sem diferenciar maiúsculas nem acentos. |

### tprListarResponse

ListarTabelasPreco Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página resgatada. |
| nTotPaginas | integer | não | Número total de páginas encontradas. |
| nRegistros | integer | não | Número de registros retornados na página. |
| nTotRegistros | integer | não | Número total de registros encontrados. |
| listaTabelasPreco | listaTabelasPrecoArray | não | Lista das tabelas de preço. |

### tprSuspenderRequest

SuspenderTabelaPreco Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTabPreco | integer | não | Código da Tabela de Preços. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da Tabela de Preços gerado pelo Omie. |
| cCodIntTabPreco | string(20) | não | Código de integração da Tabela de Preços. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da Tabela de Preços utilizado no seu aplicativo quando incluir uma Tabela de Preços no Omie. Assim, poderá utilizar esse campo para resgatar as informações da Tabela de Preços desejada. Caso informe esse campo, não informe a tag nCodTabPreco. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |

### tprSuspenderResponse

SuspenderTabelaPreco Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTabPreco | integer | não | Código da Tabela de Preços. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da Tabela de Preços gerado pelo Omie. |
| cCodIntTabPreco | string(20) | não | Código de integração da Tabela de Preços. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da Tabela de Preços utilizado no seu aplicativo quando incluir uma Tabela de Preços no Omie. Assim, poderá utilizar esse campo para resgatar as informações da Tabela de Preços desejada. Caso informe esse campo, não informe a tag nCodTabPreco. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro duranteo o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. Vem "1" quando a tabela foi gravada, mas a carga dos itens falhou; confira com ListarTabelaItens. A tabela incluída começa suspensa (cAtiva "N"); use AtivarTabelaPreco para colocá-la em uso. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodigoStatus". |
