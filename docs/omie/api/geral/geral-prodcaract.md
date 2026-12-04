# Produtos - Características — `ProdutosCaracteristicas`

> Fonte: https://app.omie.com.br/api/v1/geral/prodcaract/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › Produtos
- **Descrição:** Cria/edita/consulta características de um determinado produto
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/prodcaract/`
- **Versão:** v1
- **Métodos:** `AlterarCaractProduto`, `ConsultarCaractProduto`, `ExcluirCaractProduto`, `IncluirCaractProduto`, `ListarCaractProduto`

## Métodos

### AlterarCaractProduto

| Parâmetro | Tipo | Descrição |
|---|---|---|
| prcAlterarCaractRequest | [prcAlterarCaractRequest](#prcalterarcaractrequest) | AlterarCaractProduto Request |

**Retorno:** prcAlterarCaractResponse — AlterarCaractProduto Response

Exemplo de `param`:

```json
{
"nCodProd": 0,
"cCodIntProd": "",
"nCodCaract": 0,
"cCodIntCaract": "",
"cConteudo": "",
"cExibirItemNF": "S",
"cExibirItemPedido": "S",
"cExibirOrdemProd": "S"
}
```

### ConsultarCaractProduto

| Parâmetro | Tipo | Descrição |
|---|---|---|
| prcConsultarCaractRequest | [prcConsultarCaractRequest](#prcconsultarcaractrequest) | ConsultarCaractProduto Request |

**Retorno:** prcConsultarCaractResponse — ConsultarCaractProduto Response

Exemplo de `param`:

```json
{
"nCodProd": 0,
"cCodIntProd": "",
"nCodCaract": 0,
"cCodIntCaract": ""
}
```

### ExcluirCaractProduto

| Parâmetro | Tipo | Descrição |
|---|---|---|
| prcExcluirCaractRequest | [prcExcluirCaractRequest](#prcexcluircaractrequest) | ExcluirCaractProduto Request |

**Retorno:** prcExcluirCaractResponse — ExcluirCaractProduto Response

Exemplo de `param`:

```json
{
"nCodProd": 0,
"cCodIntProd": "",
"nCodCaract": 0,
"cCodIntCaract": ""
}
```

### IncluirCaractProduto

| Parâmetro | Tipo | Descrição |
|---|---|---|
| prcIncluirCaractRequest | [prcIncluirCaractRequest](#prcincluircaractrequest) | IncluirCaractProduto Request |

**Retorno:** prcIncluirCaractResponse — IncluirCaractProduto Response

Exemplo de `param`:

```json
{
"nCodProd": 0,
"cCodIntProd": "",
"nCodCaract": 0,
"cCodIntCaract": "",
"cConteudo": "",
"cExibirItemNF": "S",
"cExibirItemPedido": "S",
"cExibirOrdemProd": "S"
}
```

### ListarCaractProduto

| Parâmetro | Tipo | Descrição |
|---|---|---|
| prcListarCaractRequest | [prcListarCaractRequest](#prclistarcaractrequest) | ListarCaractProduto Request |

**Retorno:** prcListarCaractResponse — ListarCaractProduto Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 50,
"nCodProd": 0
}
```

## Tipos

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

### listaCaracteristicas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do produto gerado pelo Omie. |
| cCodIntProd | string(60) | não | Código de integração do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código utilizado no seu aplicativo quando incluir um produto no Omie. Assim, poderá utilizá-lo para resgatar as informações do produto desejado. Caso informe esse campo, não informe a tag nCodProd. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| nCodCaract | integer | não | Código da característica de produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da característica do produto gerado pelo Omie. |
| cCodIntCaract | string(60) | não | Código de integração da característica do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da característica utilizado no seu aplicativo quando incluir uma característica no Omie. Assim, poderá utilizar esse campo para resgatar as informações da característica desejada. Caso informe esse campo, não informe a tag nCodCaract. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cNomeCaract | string(30) | não | Nome da característica. |
| cConteudo | string(60) | não | Conteúdo da característica. |
| cExibirItemNF | string(1) | não | Exibir esta característica no item da NF-e emitida (S/N). |
| cExibirItemPedido | string(1) | não | Exibir esta característica no item do Pedido, Remessa ou Devolução (S/N). |
| cExibirOrdemProd | string(1) | não | Exibir esta característica na Ordem de Produção e Mapa de Custo (S/N). |
| info | info | não | Informações complemetares da característica. |

### listaCaracteristicasArray

Este parâmetro é um array do tipo listaCaracteristicas

Lista de listaCaracteristicas

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### prcAlterarCaractRequest

AlterarCaractProduto Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do produto gerado pelo Omie. |
| cCodIntProd | string(60) | não | Código de integração do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código utilizado no seu aplicativo quando incluir um produto no Omie. Assim, poderá utilizá-lo para resgatar as informações do produto desejado. Caso informe esse campo, não informe a tag nCodProd. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| nCodCaract | integer | não | Código da característica de produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da característica do produto gerado pelo Omie. |
| cCodIntCaract | string(60) | não | Código de integração da característica do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da característica utilizado no seu aplicativo quando incluir uma característica no Omie. Assim, poderá utilizar esse campo para resgatar as informações da característica desejada. Caso informe esse campo, não informe a tag nCodCaract. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cConteudo | string(60) | não | Conteúdo da característica. |
| cExibirItemNF | string(1) | não | Exibir esta característica no item da NF-e emitida (S/N). |
| cExibirItemPedido | string(1) | não | Exibir esta característica no item do Pedido, Remessa ou Devolução (S/N). |
| cExibirOrdemProd | string(1) | não | Exibir esta característica na Ordem de Produção e Mapa de Custo (S/N). |

### prcAlterarCaractResponse

AlterarCaractProduto Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do produto gerado pelo Omie. |
| cCodIntProd | string(60) | não | Código de integração do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código utilizado no seu aplicativo quando incluir um produto no Omie. Assim, poderá utilizá-lo para resgatar as informações do produto desejado. Caso informe esse campo, não informe a tag nCodProd. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| nCodCaract | integer | não | Código da característica de produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da característica do produto gerado pelo Omie. |
| cCodIntCaract | string(60) | não | Código de integração da característica do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da característica utilizado no seu aplicativo quando incluir uma característica no Omie. Assim, poderá utilizar esse campo para resgatar as informações da característica desejada. Caso informe esse campo, não informe a tag nCodCaract. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro duranteo o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodigoStatus". |

### prcConsultarCaractRequest

ConsultarCaractProduto Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do produto gerado pelo Omie. |
| cCodIntProd | string(60) | não | Código de integração do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código utilizado no seu aplicativo quando incluir um produto no Omie. Assim, poderá utilizá-lo para resgatar as informações do produto desejado. Caso informe esse campo, não informe a tag nCodProd. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| nCodCaract | integer | não | Código da característica de produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da característica do produto gerado pelo Omie. |
| cCodIntCaract | string(60) | não | Código de integração da característica do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da característica utilizado no seu aplicativo quando incluir uma característica no Omie. Assim, poderá utilizar esse campo para resgatar as informações da característica desejada. Caso informe esse campo, não informe a tag nCodCaract. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |

### prcConsultarCaractResponse

ConsultarCaractProduto Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do produto gerado pelo Omie. |
| cCodIntProd | string(60) | não | Código de integração do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código utilizado no seu aplicativo quando incluir um produto no Omie. Assim, poderá utilizá-lo para resgatar as informações do produto desejado. Caso informe esse campo, não informe a tag nCodProd. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| nCodCaract | integer | não | Código da característica de produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da característica do produto gerado pelo Omie. |
| cCodIntCaract | string(60) | não | Código de integração da característica do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da característica utilizado no seu aplicativo quando incluir uma característica no Omie. Assim, poderá utilizar esse campo para resgatar as informações da característica desejada. Caso informe esse campo, não informe a tag nCodCaract. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cNomeCaract | string(30) | não | Nome da característica. |
| cConteudo | string(60) | não | Conteúdo da característica. |
| cExibirItemNF | string(1) | não | Exibir esta característica no item da NF-e emitida (S/N). |
| cExibirItemPedido | string(1) | não | Exibir esta característica no item do Pedido, Remessa ou Devolução (S/N). |
| cExibirOrdemProd | string(1) | não | Exibir esta característica na Ordem de Produção e Mapa de Custo (S/N). |
| info | info | não | Informações complemetares da característica. |

### prcExcluirCaractRequest

ExcluirCaractProduto Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do produto gerado pelo Omie. |
| cCodIntProd | string(60) | não | Código de integração do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código utilizado no seu aplicativo quando incluir um produto no Omie. Assim, poderá utilizá-lo para resgatar as informações do produto desejado. Caso informe esse campo, não informe a tag nCodProd. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| nCodCaract | integer | não | Código da característica de produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da característica do produto gerado pelo Omie. |
| cCodIntCaract | string(60) | não | Código de integração da característica do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da característica utilizado no seu aplicativo quando incluir uma característica no Omie. Assim, poderá utilizar esse campo para resgatar as informações da característica desejada. Caso informe esse campo, não informe a tag nCodCaract. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |

### prcExcluirCaractResponse

ExcluirCaractProduto Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do produto gerado pelo Omie. |
| cCodIntProd | string(60) | não | Código de integração do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código utilizado no seu aplicativo quando incluir um produto no Omie. Assim, poderá utilizá-lo para resgatar as informações do produto desejado. Caso informe esse campo, não informe a tag nCodProd. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| nCodCaract | integer | não | Código da característica de produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da característica do produto gerado pelo Omie. |
| cCodIntCaract | string(60) | não | Código de integração da característica do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da característica utilizado no seu aplicativo quando incluir uma característica no Omie. Assim, poderá utilizar esse campo para resgatar as informações da característica desejada. Caso informe esse campo, não informe a tag nCodCaract. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro duranteo o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodigoStatus". |

### prcIncluirCaractRequest

IncluirCaractProduto Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do produto gerado pelo Omie. |
| cCodIntProd | string(60) | não | Código de integração do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código utilizado no seu aplicativo quando incluir um produto no Omie. Assim, poderá utilizá-lo para resgatar as informações do produto desejado. Caso informe esse campo, não informe a tag nCodProd. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| nCodCaract | integer | não | Código da característica de produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da característica do produto gerado pelo Omie. |
| cCodIntCaract | string(60) | não | Código de integração da característica do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da característica utilizado no seu aplicativo quando incluir uma característica no Omie. Assim, poderá utilizar esse campo para resgatar as informações da característica desejada. Caso informe esse campo, não informe a tag nCodCaract. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cConteudo | string(60) | não | Conteúdo da característica. |
| cExibirItemNF | string(1) | não | Exibir esta característica no item da NF-e emitida (S/N). |
| cExibirItemPedido | string(1) | não | Exibir esta característica no item do Pedido, Remessa ou Devolução (S/N). |
| cExibirOrdemProd | string(1) | não | Exibir esta característica na Ordem de Produção e Mapa de Custo (S/N). |

### prcIncluirCaractResponse

IncluirCaractProduto Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do produto gerado pelo Omie. |
| cCodIntProd | string(60) | não | Código de integração do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código utilizado no seu aplicativo quando incluir um produto no Omie. Assim, poderá utilizá-lo para resgatar as informações do produto desejado. Caso informe esse campo, não informe a tag nCodProd. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| nCodCaract | integer | não | Código da característica de produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da característica do produto gerado pelo Omie. |
| cCodIntCaract | string(60) | não | Código de integração da característica do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da característica utilizado no seu aplicativo quando incluir uma característica no Omie. Assim, poderá utilizar esse campo para resgatar as informações da característica desejada. Caso informe esse campo, não informe a tag nCodCaract. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro duranteo o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodigoStatus". |

### prcListarCaractRequest

ListarCaractProduto Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página resgatada. |
| nRegPorPagina | integer | não | Número de registros retornados por página. O padrão é 20. O limite máximo é 50 por página. |
| cOrdenarPor | string(100) | não | Ordena os resultados da página por: CODIGO - Código da Característica. CODINT - Código de Integração da Característica. NOME - Nome da Característica. |
| cOrdemDecrescente | string(1) | não | Indica se a ordem de exibição é Decrescente caso seja informado "S". |
| dDtIncDe | string(10) | não | Data de inclusão inicial. No formato dd/mm/aaaa. |
| dDtIncAte | string(10) | não | Data de inclusão final. No formato dd/mm/aaaa. |
| dDtAltDe | string(10) | não | Data de alteração inicial. No formato dd/mm/aaaa. |
| dDtAltAte | string(10) | não | Data de alteração final. No formato dd/mm/aaaa. |
| nCodProd | integer | não | Código do produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno do produto gerado pelo Omie. |
| cCodIntProd | string(60) | não | Código de integração do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código utilizado no seu aplicativo quando incluir um produto no Omie. Assim, poderá utilizá-lo para resgatar as informações do produto desejado. Caso informe esse campo, não informe a tag nCodProd. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |

### prcListarCaractResponse

ListarCaractProduto Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página resgatada. |
| nTotPaginas | integer | não | Número total de páginas encontradas. |
| nRegistros | integer | não | Número de registros retornados na página. |
| nTotRegistros | integer | não | Número total de registros encontrados. |
| listaCaracteristicas | listaCaracteristicasArray | não | Lista de características de produto. |
