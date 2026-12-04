# Produtos - Estrutura — `ProdutosEstrutura`

> Fonte: https://app.omie.com.br/api/v1/geral/malha/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Compras, Estoque e Produção
- **Descrição:** Consulta estrutura de um determinado produto
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/malha/`
- **Versão:** v1
- **Métodos:** `AlterarDadosProducao`, `AlterarEstrutura`, `ConsultarDadosProducao`, `ConsultarEstrutura`, `ExcluirEstrutura`, `IncluirEstrutura`, `ListarEstruturas`, `ValidarConfiguracaoProducao`

## Métodos

### AlterarDadosProducao

| Parâmetro | Tipo | Descrição |
|---|---|---|
| produtosestrutura_alterardadosproducao_request | [produtosestrutura_alterardadosproducao_request](#produtosestrutura_alterardadosproducao_request) | AlterarDadosProducao Request |

**Retorno:** produtosestrutura_alterardadosproducao_response — AlterarDadosProducao Response

Exemplo de `param`:

```json
{
"idProduto": 3456789012,
"codigo_local_estoque": 4567890123,
"nValorMOD": 2.5,
"nValorGGF": 1.2
}
```

### AlterarEstrutura

Alterar a estrutura de um produto.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| malhaAlterarRequest | [malhaAlterarRequest](#malhaalterarrequest) | AlterarEstrutura Request |

**Retorno:** malhaAlterarResponse — AlterarEstrutura Response

Exemplo de `param`:

```json
{
"idProduto": 0,
"intProduto": "",
"itemMalhaAlterar" : [
{
"idMalha": 0,
"intMalha": "",
"idProdMalha": 0,
"intProdMalha": "",
"quantProdMalha": 0,
"percPerdaProdMalha": 0,
"obsProdMalha": ""
}
]
}
```

### ConsultarDadosProducao

| Parâmetro | Tipo | Descrição |
|---|---|---|
| produtosestrutura_consultardadosproducao_request | [produtosestrutura_consultardadosproducao_request](#produtosestrutura_consultardadosproducao_request) | ConsultarDadosProducao Request |

**Retorno:** produtosestrutura_consultardadosproducao_response — ConsultarDadosProducao Response

Exemplo de `param`:

```json
{
"idProduto": 3456789012
}
```

### ConsultarEstrutura

Consulta a estrutura do produto.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| malhaConsultarRequest | [malhaConsultarRequest](#malhaconsultarrequest) | ConsultarEstrutura Request |

**Retorno:** malhaConsultarResponse — ConsultarEstrutura Response

Exemplo de `param`:

```json
{
"idProduto": 0,
"intProduto": "",
"codProduto": ""
}
```

### ExcluirEstrutura

Excluir item da estrutura de um produto.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| malhaExcluirRequest | [malhaExcluirRequest](#malhaexcluirrequest) | ExcluirEstrutura Request |

**Retorno:** malhaExcluirResponse — ExcluirEstrutura Response

Exemplo de `param`:

```json
{
"idProduto": 0,
"intProduto": "",
"idMalha": 0,
"intMalha": ""
}
```

### IncluirEstrutura

| Parâmetro | Tipo | Descrição |
|---|---|---|
| malhaIncluirRequest | [malhaIncluirRequest](#malhaincluirrequest) | IncluirEstrutura Request |

**Retorno:** malhaIncluirResponse — IncluirEstrutura Response

Exemplo de `param`:

```json
{
"idProduto": 0,
"intProduto": "",
"itemMalhaIncluir" : [
{
"intMalha": "",
"idProdMalha": 0,
"intProdMalha": "",
"quantProdMalha": 0,
"percPerdaProdMalha": 0,
"obsProdMalha": ""
}
]
}
```

### ListarEstruturas

Lista as estruturas de produtos.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| malhaPesquisarRequest | [malhaPesquisarRequest](#malhapesquisarrequest) | ListarEstruturas Request |

**Retorno:** malhaPesquisarResponse — ListarEstruturas Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 100
}
```

### ValidarConfiguracaoProducao

| Parâmetro | Tipo | Descrição |
|---|---|---|
| produtosestrutura_validarconfiguracaoproducao_request | [produtosestrutura_validarconfiguracaoproducao_request](#produtosestrutura_validarconfiguracaoproducao_request) | ValidarConfiguracaoProducao Request |

**Retorno:** produtosestrutura_validarconfiguracaoproducao_response — ValidarConfiguracaoProducao Response

Exemplo de `param`:

```json
{
"idProduto": 3456789012
}
```

## Tipos

### custoProducao

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| vMOD | decimal | não | Valor da Mão de Obra Direta (MOD). |
| vGGF | decimal | não | Valor dos Gastos Gerais de Fabricação (GGF). |

### ident

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idProduto | integer | não | Código interno de identificação do produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do produto gerado pelo Omie. |
| intProduto | string(60) | não | Código de integração do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código utilizado no seu aplicativo quando incluir um produto no Omie. Assim, poderá utilizá-lo para resgatar as informações do produto desejado. Caso informe esse campo, não informe a tag nCodProd. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| codProduto | string(60) | não | Código do produto. Conforme é exibido na tela do cadastro do produto. |
| descrProduto | string(120) | não | Descrição do produto. |
| tipoProduto | string(2) | não | Tipo do Produto. |
| idFamilia | integer | não | Id da Familia. |
| codFamilia | string(50) | não | Código da Familia. |
| descrFamilia | string(50) | não | Descrição da Familia. |
| unidProduto | string(6) | não | Unidade do produto. |
| pesoLiqProduto | decimal | não | Peso Líquido do produto em Kg. |
| pesoBrutoProduto | decimal | não | Peso Bruto do Produto em Kg. |

### itemMalhaAlterar

Item da estrutura do produto.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idMalha | integer | não | Id da Malha. |
| intMalha | string(20) | não | Código de Integração da Malha. |
| idProdMalha | integer | não | Código interno de identificação do produto filho da estrutura. |
| intProdMalha | string(20) | não | Código de integração do produto filho da estrutura. |
| quantProdMalha | decimal | não | Quantidade do item da estrutura do produto. |
| percPerdaProdMalha | decimal | não | Percentual de perda. |
| obsProdMalha | text | não | Observações do item da estrutura do produto. |
| codigo_local_estoque | integer | não | Código do Local do Estoque. |

### itemMalhaAlterarArray

Este parâmetro é um array do tipo itemMalhaAlterar

Lista de itemMalhaAlterar

### itemMalhaIncluir

Item da estrutura do produto.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| intMalha | string(20) | não | Código de Integração da Malha. |
| idProdMalha | integer | não | Código interno de identificação do produto filho da estrutura. |
| intProdMalha | string(20) | não | Código de integração do produto filho da estrutura. |
| quantProdMalha | decimal | não | Quantidade do item da estrutura do produto. |
| percPerdaProdMalha | decimal | não | Percentual de perda. |
| obsProdMalha | text | não | Observações do item da estrutura do produto. |
| codigo_local_estoque | integer | não | Código do Local do Estoque. |

### itemMalhaIncluirArray

Este parâmetro é um array do tipo itemMalhaIncluir

Lista de itemMalhaIncluir

### itemMalhaStatus

Status do item da estrutura do produto.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idProdMalha | integer | não | Código interno de identificação do produto filho da estrutura. |
| intProdMalha | string(20) | não | Código de integração do produto filho da estrutura. |
| idMalha | integer | não | Id da Malha. |
| intMalha | string(20) | não | Código de Integração da Malha. |
| codStatus | string(4) | não | Código do status. |
| descrStatus | text | não | Descrição do Status. |

### itemMalhaStatusArray

Este parâmetro é um array do tipo itemMalhaStatus

Lista de itemMalhaStatus

### itens

Itens da estrutura de produto.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idMalha | integer | não | Id da Malha. |
| intMalha | string(20) | não | Código de Integração da Malha. |
| idProdMalha | integer | não | Código interno de identificação do produto filho da estrutura. |
| intProdMalha | string(20) | não | Código de integração do produto filho da estrutura. |
| codProdMalha | string(60) | não | Código do produto. Conforme é exibido na tela do cadastro do produto. |
| descrProdMalha | string(120) | não | Descrição do produto. |
| quantProdMalha | decimal | não | Quantidade do item da estrutura do produto. |
| unidProdMalha | string(6) | não | Unidade do produto. |
| tipoProdMalha | string(2) | não | Tipo do Produto. |
| idFamMalha | integer | não | Id da Familia. |
| codFamMalha | string(50) | não | Código da Familia. |
| descrFamMalha | string(50) | não | Descrição da Familia. |
| pesoLiqProdMalha | decimal | não | Peso Líquido do produto em Kg. |
| pesoBrutoProdMalha | decimal | não | Peso Bruto do Produto em Kg. |
| percPerdaProdMalha | decimal | não | Percentual de perda. |
| obsProdMalha | text | não | Observações do item da estrutura do produto. |
| dIncProdMalha | string(10) | não | Data de Inclusão do item da estrutura do produto. |
| hIncProdMalha | string(8) | não | Hora de Inclusão do item da estrutura do produto. |
| uIncProdMalha | string(10) | não | Usuário da Inclusão do item da estrutura do produto. |
| dAltProdMalha | string(10) | não | Data de Alteração do item da estrutura do produto. |
| hAltProdMalha | string(8) | não | Hora de Alteração do item da estrutura do produto. |
| uAltProdMalha | string(10) | não | Usuário da Alteração do item da estrutura do produto. |

### itensArray

Este parâmetro é um array do tipo itens

Lista de itens

### malhaAlterarRequest

AlterarEstrutura Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idProduto | integer | não | Código interno de identificação do produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do produto gerado pelo Omie. |
| intProduto | string(60) | não | Código de integração do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código utilizado no seu aplicativo quando incluir um produto no Omie. Assim, poderá utilizá-lo para resgatar as informações do produto desejado. Caso informe esse campo, não informe a tag nCodProd. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| itemMalhaAlterar | itemMalhaAlterarArray | não | Item da estrutura do produto. |

### malhaAlterarResponse

AlterarEstrutura Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idProduto | integer | não | Código interno de identificação do produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do produto gerado pelo Omie. |
| intProduto | string(60) | não | Código de integração do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código utilizado no seu aplicativo quando incluir um produto no Omie. Assim, poderá utilizá-lo para resgatar as informações do produto desejado. Caso informe esse campo, não informe a tag nCodProd. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| codStatus | string(4) | não | Código do status. |
| descrStatus | text | não | Descrição do Status. |
| itemMalhaStatus | itemMalhaStatusArray | não | Status do item da estrutura do produto. |

### malhaConsultarRequest

ConsultarEstrutura Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idProduto | integer | não | Código interno de identificação do produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do produto gerado pelo Omie. |
| intProduto | string(60) | não | Código de integração do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código utilizado no seu aplicativo quando incluir um produto no Omie. Assim, poderá utilizá-lo para resgatar as informações do produto desejado. Caso informe esse campo, não informe a tag nCodProd. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| codProduto | string(60) | não | Código do produto. Conforme é exibido na tela do cadastro do produto. |

### malhaConsultarResponse

ConsultarEstrutura Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| ident | ident | não | Identificação do produto. |
| observacoes | observacoes | não | Observações. |
| custoProducao | custoProducao | não | Custo de Produção. |
| itens | itensArray | não | Itens da estrutura de produto. |

### malhaExcluirRequest

ExcluirEstrutura Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idProduto | integer | não | Código interno de identificação do produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do produto gerado pelo Omie. |
| intProduto | string(60) | não | Código de integração do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código utilizado no seu aplicativo quando incluir um produto no Omie. Assim, poderá utilizá-lo para resgatar as informações do produto desejado. Caso informe esse campo, não informe a tag nCodProd. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| idMalha | integer | não | Id da Malha. |
| intMalha | string(20) | não | Código de Integração da Malha. |

### malhaExcluirResponse

ExcluirEstrutura Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idProduto | integer | não | Código interno de identificação do produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do produto gerado pelo Omie. |
| intProduto | string(60) | não | Código de integração do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código utilizado no seu aplicativo quando incluir um produto no Omie. Assim, poderá utilizá-lo para resgatar as informações do produto desejado. Caso informe esse campo, não informe a tag nCodProd. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| idMalha | integer | não | Id da Malha. |
| intMalha | string(20) | não | Código de Integração da Malha. |
| codStatus | string(4) | não | Código do status. |
| descrStatus | text | não | Descrição do Status. |

### malhaIncluirRequest

IncluirEstrutura Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idProduto | integer | não | Código interno de identificação do produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do produto gerado pelo Omie. |
| intProduto | string(60) | não | Código de integração do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código utilizado no seu aplicativo quando incluir um produto no Omie. Assim, poderá utilizá-lo para resgatar as informações do produto desejado. Caso informe esse campo, não informe a tag nCodProd. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| itemMalhaIncluir | itemMalhaIncluirArray | não | Item da estrutura do produto. |

### malhaIncluirResponse

IncluirEstrutura Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idProduto | integer | não | Código interno de identificação do produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do produto gerado pelo Omie. |
| intProduto | string(60) | não | Código de integração do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código utilizado no seu aplicativo quando incluir um produto no Omie. Assim, poderá utilizá-lo para resgatar as informações do produto desejado. Caso informe esse campo, não informe a tag nCodProd. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| codStatus | string(4) | não | Código do status. |
| descrStatus | text | não | Descrição do Status. |
| itemMalhaStatus | itemMalhaStatusArray | não | Status do item da estrutura do produto. |

### malhaPesquisarRequest

ListarEstruturas Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer nRegPorPagina integer | não | Número de registros por página. (máximo 50). |
| cOrdenarPor | string(100) | não | Ordem de exibição do dados. Pode ser: CODIGO CODIGO_INTEGRACAO. |
| dIncProdMalhaIni | string(10) | não | Data de Inclusão do item da estrutura do produto. |
| dIncProdMalhaFim | string(10) | não | Data de Inclusão do item da estrutura do produto. |
| hIncProdMalhaIni | string(8) | não | Hora de Inclusão do item da estrutura do produto. |
| hIncProdMalhaFim | string(8) | não | Hora de Inclusão do item da estrutura do produto. |
| dAltProdMalhaIni | string(10) | não | Data de Alteração do item da estrutura do produto. |
| dAltProdMalhaFim | string(10) | não | Data de Alteração do item da estrutura do produto. |
| hAltProdMalhaIni | string(8) | não | Hora de Alteração do item da estrutura do produto. |
| hAltProdMalhaFim | string(8) | não | Hora de Alteração do item da estrutura do produto. |

### malhaPesquisarResponse

ListarEstruturas Response

### observacoes

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| obsRelevantes | text | não | Observações (recomendações ou instruções) relevantes para a produção desse produto. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### produtosEncontrados

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| ident | ident | não | Identificação do produto. |
| observacoes | observacoes | não | Observações. |
| custoProducao | custoProducao | não | Custo de Produção. |
| itens | itensArray | não | Itens da estrutura de produto. |

### produtosEncontradosArray

Este parâmetro é um array do tipo produtosEncontrados

Lista de produtosEncontrados

### produtosestrutura_alterardadosproducao_request

AlterarDadosProducao Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idProduto | integer | não | Código interno de identificação do produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do produto gerado pelo Omie. |
| intProduto | string(60) | não | Código de integração do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código utilizado no seu aplicativo quando incluir um produto no Omie. Assim, poderá utilizá-lo para resgatar as informações do produto desejado. Caso informe esse campo, não informe a tag nCodProd. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| codigo_local_estoque | integer | não | Código do Local do Estoque. |
| nValorMOD | decimal | não | Custo de mão de obra direta por unidade produzida. |
| nValorGGF | decimal | não | Gastos gerais de fabricação por unidade produzida. |
| cMaoObraNoPedido | string(1) | não | S quando a mão de obra vai como item próprio no pedido de venda. |
| idProdutoMaoObra | integer | não | Código interno do produto que representa a mão de obra no pedido de venda. |
| nPercMaoObra | decimal | não | Percentual do valor do produto que vira o valor da mão de obra no pedido de venda. |
| cObsEstrutura | string(2000) | não | Observação da estrutura do produto. |

### produtosestrutura_alterardadosproducao_response

AlterarDadosProducao Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idProduto | integer | não | Código interno de identificação do produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do produto gerado pelo Omie. |
| intProduto | string(60) | não | Código de integração do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código utilizado no seu aplicativo quando incluir um produto no Omie. Assim, poderá utilizá-lo para resgatar as informações do produto desejado. Caso informe esse campo, não informe a tag nCodProd. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cCodigo | string(60) | não | Código do produto na tela. |
| cDescricao | string(120) | não | Descrição do produto. |
| cTipoItem | string(2) | não | Tipo do item: 03 (Produto em Processo) ou 04 (Produto Acabado). |
| codigo_local_estoque | integer | não | Código do Local do Estoque. |
| cLocalEstoque | string(60) | não | Descrição do local de entrada. |
| nValorMOD | decimal | não | Custo de mão de obra direta por unidade produzida. |
| nValorGGF | decimal | não | Gastos gerais de fabricação por unidade produzida. |
| cMaoObraNoPedido | string(1) | não | S quando a mão de obra vai como item próprio no pedido de venda. |
| idProdutoMaoObra | integer | não | Código interno do produto que representa a mão de obra no pedido de venda. |
| nPercMaoObra | decimal | não | Percentual do valor do produto que vira o valor da mão de obra no pedido de venda. |
| cObsEstrutura | string(2000) | não | Observação da estrutura do produto. |
| nItensEstrutura | integer | não | Quantos componentes a estrutura do produto tem. |
| cDescStatus | text | não | Resumo do que mudou. |

### produtosestrutura_consultardadosproducao_request

ConsultarDadosProducao Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idProduto | integer | não | Código interno de identificação do produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do produto gerado pelo Omie. |
| intProduto | string(60) | não | Código de integração do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código utilizado no seu aplicativo quando incluir um produto no Omie. Assim, poderá utilizá-lo para resgatar as informações do produto desejado. Caso informe esse campo, não informe a tag nCodProd. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |

### produtosestrutura_consultardadosproducao_response

ConsultarDadosProducao Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idProduto | integer | não | Código interno de identificação do produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do produto gerado pelo Omie. |
| intProduto | string(60) | não | Código de integração do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código utilizado no seu aplicativo quando incluir um produto no Omie. Assim, poderá utilizá-lo para resgatar as informações do produto desejado. Caso informe esse campo, não informe a tag nCodProd. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cCodigo | string(60) | não | Código do produto na tela. |
| cDescricao | string(120) | não | Descrição do produto. |
| cTipoItem | string(2) | não | Tipo do item: 03 (Produto em Processo) ou 04 (Produto Acabado). |
| codigo_local_estoque | integer | não | Código do Local do Estoque. |
| cLocalEstoque | string(60) | não | Descrição do local de entrada. |
| nValorMOD | decimal | não | Custo de mão de obra direta por unidade produzida. |
| nValorGGF | decimal | não | Gastos gerais de fabricação por unidade produzida. |
| cMaoObraNoPedido | string(1) | não | S quando a mão de obra vai como item próprio no pedido de venda. |
| idProdutoMaoObra | integer | não | Código interno do produto que representa a mão de obra no pedido de venda. |
| nPercMaoObra | decimal | não | Percentual do valor do produto que vira o valor da mão de obra no pedido de venda. |
| cObsEstrutura | string(2000) | não | Observação da estrutura do produto. |
| nItensEstrutura | integer | não | Quantos componentes a estrutura do produto tem. |

### produtosestrutura_validarconfiguracaoproducao_request

ValidarConfiguracaoProducao Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idProduto | integer | não | Código interno de identificação do produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do produto gerado pelo Omie. |
| intProduto | string(60) | não | Código de integração do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código utilizado no seu aplicativo quando incluir um produto no Omie. Assim, poderá utilizá-lo para resgatar as informações do produto desejado. Caso informe esse campo, não informe a tag nCodProd. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |

### produtosestrutura_validarconfiguracaoproducao_response

ValidarConfiguracaoProducao Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cPronto | string(1) | não | S quando nenhum item está pendente. |
| idProduto | integer | não | Código interno de identificação do produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do produto gerado pelo Omie. |
| cCodigo | string(60) | não | Código do produto na tela. |
| itens | itensArray | não | Itens conferidos. |
