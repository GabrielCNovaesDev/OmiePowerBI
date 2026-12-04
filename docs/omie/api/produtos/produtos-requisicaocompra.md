# Requisições de Compra — `RequisicaoCompra`

> Fonte: https://app.omie.com.br/api/v1/produtos/requisicaocompra/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Compras, Estoque e Produção
- **Descrição:** Cria/edita/consulta requisições de compra
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/requisicaocompra/`
- **Versão:** v1
- **Métodos:** `AlterarReq`, `ConsultarReq`, `ExcluirReq`, `IncluirReq`, `PesquisarReq`, `UpsertReq`

## Métodos

### AlterarReq

| Parâmetro | Tipo | Descrição |
|---|---|---|
| requisicaoCadastro | [requisicaoCadastro](#requisicaocadastro) | ConsultarReq Response |

**Retorno:** rcStatus — UpsertReq Response

Exemplo de `param`:

```json
{
"codCateg": "2.04.06",
"codIntReqCompra": "INT001",
"codProj": 0,
"codReqCompra": 0,
"dtSugestao": "30/09/2026",
"obsIntReqCompra": "",
"obsReqCompra": "",
"ItensReqCompra": [
{
"codIntItem": "                    ",
"codIntProd": "",
"codItem": 200000003040063,
"codProd": 993848,
"obsItem": "",
"precoUnit": 12,
"qtde": 1
}
]
}
```

### ConsultarReq

| Parâmetro | Tipo | Descrição |
|---|---|---|
| rcChave | [rcChave](#rcchave) | ConsultarReq Request |

**Retorno:** requisicaoCadastro — ConsultarReq Response

Exemplo de `param`:

```json
{
"codIntReqCompra": "INT001",
"codReqCompra": 0
}
```

### ExcluirReq

| Parâmetro | Tipo | Descrição |
|---|---|---|
| rcChave | [rcChave](#rcchave) | ConsultarReq Request |

**Retorno:** rcStatus — UpsertReq Response

Exemplo de `param`:

```json
{
"codIntReqCompra": "INT001",
"codReqCompra": 0
}
```

### IncluirReq

| Parâmetro | Tipo | Descrição |
|---|---|---|
| requisicaoCadastro | [requisicaoCadastro](#requisicaocadastro) | ConsultarReq Response |

**Retorno:** rcStatus — UpsertReq Response

Exemplo de `param`:

```json
{
"codCateg": "2.04.06",
"codIntReqCompra": "INT001",
"codProj": 0,
"codReqCompra": 0,
"dtSugestao": "30/09/2026",
"obsIntReqCompra": "",
"obsReqCompra": "",
"ItensReqCompra": [
{
"codIntItem": "                    ",
"codIntProd": "",
"codItem": 200000003040063,
"codProd": 993848,
"obsItem": "",
"precoUnit": 12,
"qtde": 1
}
]
}
```

### PesquisarReq

| Parâmetro | Tipo | Descrição |
|---|---|---|
| rcListarRequest | [rcListarRequest](#rclistarrequest) | PesquisarReq Request |

**Retorno:** rcListarResponse — PesquisarReq Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 50
}
```

### UpsertReq

| Parâmetro | Tipo | Descrição |
|---|---|---|
| requisicaoCadastro | [requisicaoCadastro](#requisicaocadastro) | ConsultarReq Response |

**Retorno:** rcStatus — UpsertReq Response

Exemplo de `param`:

```json
{
"codCateg": "2.04.06",
"codIntReqCompra": "INT001",
"codProj": 0,
"codReqCompra": 0,
"dtSugestao": "30/09/2026",
"obsIntReqCompra": "",
"obsReqCompra": "",
"ItensReqCompra": [
{
"codIntItem": "                    ",
"codIntProd": "",
"codItem": 200000003040063,
"codProd": 993848,
"obsItem": "",
"precoUnit": 12,
"qtde": 1
}
]
}
```

## Tipos

### ItensReqCompra

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codItem | integer | não | Código do Item da Requisição de Compras. Código do item, atribuído automaticamente na inclusão; no IncluirReq o valor informado não é considerado. No AlterarReq localiza o item quando codIntItem não é informado; se não corresponder a nenhum item da requisição, um item novo é incluído. |
| codIntItem | string(20) | não | Código de integração do Item da requisição de Compra. Identificador que você define para o item, com até 20 caracteres. No AlterarReq tem prioridade sobre codItem para localizar o item; se não corresponder a nenhum item da requisição, um item novo é incluído. Itens não enviados no AlterarReq permanecem na requisição. |
| codProd | integer | não | Código do Produto. Corresponde ao campo codigo_produto do ListarProdutos. Para usar o código exibido na tela (campo codigo do ListarProdutos, ex. PRD1068), consulte o ListarProdutos e informe aqui o codigo_produto retornado. Quando informado, tem prioridade sobre o codIntProd. O produto precisa estar cadastrado. Informe codProd ou codIntProd em cada item; sem nenhum dos dois, o item é gravado sem produto. |
| codIntProd | string(60) | não | Código de Integração do Produto. Código de integração do produto, campo codigo_produto_integracao do ListarProdutos, diferente do código exibido na tela. Considerado quando o codProd não é informado. Nas consultas, este campo vem vazio. Informe codProd ou codIntProd em cada item; sem nenhum dos dois, o item é gravado sem produto. |
| qtde | decimal | não | Quantidade. Quantidade a comprar, na unidade do cadastro do produto, impressa na carta de cotação junto com a unidade. Zero ou ausente grava quantidade zero no item novo e mantém a quantidade atual no item que já existe. |
| precoUnit | decimal | não | Preço unitário sugerido. Preço unitário estimado, opcional. Não é impressa na carta de cotação. Multiplicado pela quantidade, forma o valor do item. |
| obsItem | text | não | Observações do item. É impressa na carta de cotação, logo abaixo da descrição do produto. Descrição, unidade, NCM e EAN já são impressos a partir do cadastro do produto, sem necessidade de repeti-los aqui. |

### ItensReqCompraArray

Este parâmetro é um array do tipo ItensReqCompra

Lista de ItensReqCompra

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### rcChave

ConsultarReq Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codReqCompra | integer | não | Código da Requisição de Compras. Código da requisição, atribuído automaticamente na inclusão e devolvido na resposta. |
| codIntReqCompra | string(20) | não | Código de integração da requisição de Compra. Identificador que você define para a requisição, com até 20 caracteres. |

### rcListarRequest

PesquisarReq Request

### rcListarResponse

PesquisarReq Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer total_de_paginas integer registros integer total_de_registros integer requisicaoCadastro requisicaoCadastroArray | não | ConsultarReq Response |

### rcStatus

UpsertReq Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codReqCompra | integer | não | Código da Requisição de Compras. Código da requisição, atribuído automaticamente na inclusão e devolvido na resposta. |
| codIntReqCompra | string(20) | não | Código de integração da requisição de Compra. Identificador que você define para a requisição, com até 20 caracteres. |
| cCodStatus | string(4) | não | Código do Status. Código de retorno da operação; 0 indica sucesso. |
| cDesStatus | text | não | Descrição do Status da Remessa. Mensagem de retorno da operação sobre a requisição de compras. |

### requisicaoCadastro

ConsultarReq Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codReqCompra | integer | não | Código da Requisição de Compras. Código da requisição, atribuído automaticamente na inclusão e devolvido na resposta. |
| codIntReqCompra | string(20) | não | Código de integração da requisição de Compra. Identificador que você define para a requisição, com até 20 caracteres. |
| codCateg | string(20) | não | Código da Categoria. Código da categoria no formato com pontos (ex. 2.01.01), campo codigo do ListarCategorias. A categoria precisa estar cadastrada. |
| codProj | integer | não | Código do Projeto. Corresponde ao campo codigo do ListarProjetos. Opcional; o projeto precisa estar cadastrado. |
| dtSugestao | string(10) | não | Data de Sugestão de Entrega. Data de entrega sugerida ao fornecedor, no formato dd/mm/aaaa, impressa na carta de cotação como Sugestão de Entrega. Obrigatória no IncluirReq; no AlterarReq, se não informada, a data atual é mantida. |
| obsReqCompra | text | não | Preencha aqui as observações desta requisição (elas serão impressas na carta de cotação para o fornecedor). É impressa na carta de cotação enviada ao fornecedor. No AlterarReq, texto vazio mantém a observação atual. |
| obsIntReqCompra | text | não | Preencha aqui as observações internas desta requisição (elas serão exibidas apenas aqui). Não é impressa na carta de cotação. No AlterarReq, texto vazio mantém a observação atual. |
| ItensReqCompra | ItensReqCompraArray | não | Itens da Requisição de Compras. Cada item aceita só codItem, codIntItem, codProd, codIntProd, qtde, precoUnit e obsItem. O produto vai em codProd (o codigo_produto do ListarProdutos) ou em codIntProd. |

### requisicaoCadastroArray

Este parâmetro é um array do tipo requisicaoCadastro

Lista de requisicaoCadastro
