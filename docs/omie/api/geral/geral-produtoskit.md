# Produtos - Kit — `ProdutosKit`

> Fonte: https://app.omie.com.br/api/v1/geral/produtoskit/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › Produtos
- **Descrição:** Edita kit de produtos
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/produtoskit/`
- **Versão:** v1
- **Métodos:** `AlterarComponentesKit`

## Métodos

### AlterarComponentesKit

Inclui/Altera/Exclui os componentes do KIT.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| AlterarCompKitRequest | [AlterarCompKitRequest](#alterarcompkitrequest) | AlterarComponentesKit Request |

**Retorno:** AlterarCompKitResponse — AlterarComponentesKit Response

Exemplo de `param`:

```json
{
"codigo_produto": 0,
"componentes_kit": [
{
"acao_componente": "I",
"codigo_componente": 0,
"codigo_produto_componente": 0,
"valor_unitario_componente": 1.99,
"quantidade_componente": 1,
"codigo_local_estoque": 0
}
]
}
```

## Tipos

### AlterarCompKitRequest

AlterarComponentesKit Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_produto | integer | sim | ID do produto que irá receber os componentes do KIT. (utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno gerado pelo Omie ao cadastrar o produto. Para incluir componentes do KIT, o Tipo do Produto deve ser: "KT - Kit". |
| componentes_kit | componentes_kitArray | não | Lista de Componentes do KIT. |

### AlterarCompKitResponse

AlterarComponentesKit Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro durante o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodigoStatus". |
| codigo_produto | integer | sim | ID do produto que irá receber os componentes do KIT. (utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno gerado pelo Omie ao cadastrar o produto. Para incluir componentes do KIT, o Tipo do Produto deve ser: "KT - Kit". |
| componentes_kit | componentes_kitArray | não | Lista de Componentes do KIT. |

### componentes_kit

Lista de Componentes do KIT.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| acao_componente | string(1) | não | Indica se irá Incluir/Alterar ou Excluir o componente. Pode ser: "A" - Alterar o componente. "E" - Excluir o componente "I" - Incluir o componente. |
| codigo_componente | integer | não | Identificação do componente do KIT, deve ser utilizado para Alterar e Excluir o componente. Não deve ser informado na inclusão. Esse código não aparece na tela do Omie. |
| codigo_produto_componente | integer | não | ID do produto que deseja Incluir ou Alterar no KIT. (utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno gerado pelo Omie ao cadastrar o produto. |
| quantidade_componente | decimal | não | Quantidade do componente. |
| valor_unitario_componente | decimal | não | Valor unitário do componente. |
| codigo_local_estoque | integer | não | ID do local de estoque Caso não seja informado será atribuido o local de estoque padrão. Utilize a tag "codigo_local_estoque" do método "ListarLocaisEstoque" da API: https://app.omie.com.br/api/v1/estoque/local/ para obter essa informação. |
| obs_componente | text | não | Observações do Componente. |

### componentes_kitArray

Este parâmetro é um array do tipo componentes_kit

Lista de componentes_kit

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
