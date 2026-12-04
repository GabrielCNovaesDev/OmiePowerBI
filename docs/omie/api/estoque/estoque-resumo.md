# Resumo do Estoque — `ResumoEstoque`

> Fonte: https://app.omie.com.br/api/v1/estoque/resumo/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Compras, Estoque e Produção › Estoque
- **Descrição:** Resumo do Estoque de um produto
- **Endpoint:** `POST https://app.omie.com.br/api/v1/estoque/resumo/`
- **Versão:** v1
- **Métodos:** `ObterEstoqueProduto`

## Métodos

### ObterEstoqueProduto

| Parâmetro | Tipo | Descrição |
|---|---|---|
| resumoestoque_obterestoqueproduto_request | [resumoestoque_obterestoqueproduto_request](#resumoestoque_obterestoqueproduto_request) | ObterEstoqueProduto Request |

**Retorno:** resumoestoque_obterestoqueproduto_response — ObterEstoqueProduto Response

Exemplo de `param`:

```json
{
"cEAN": "",
"nIdProduto": 0,
"cCodigo": "",
"xCodigo": "",
"dDia": "30/09/2026"
}
```

## Tipos

### listaEstoque

Exibe os totais de estoque do produto.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdlocal | integer | não | Código do local do estoque. É o mesmo código que o ListarLocaisEstoque devolve em codigo_local_estoque. |
| nFisico | decimal | não | Indica a quantidade física em estoque para o produto. Para a quantidade física, use fisico. |
| nReservado | decimal | não | Indica a quantidade reservada do estoque para o produto. Para a quantidade reservada, use reservado. |
| nPrevisaoSaida | decimal | não | Indica a quantidade prevista de saída do produto. Soma as saídas previstas para este local (vendas, devoluções ao fornecedor, consumo de ordens de produção e de serviço) até o último dia do mês de dDia, inclusive as já atrasadas; vem como número positivo. |
| nPrevisaoEntrada | decimal | não | Indica a quantidade prevista de entrada do produto. Soma as compras e as ordens de produção previstas para entrar neste local até o último dia do mês de dDia, inclusive as já atrasadas. |
| nDisponivel | decimal | não | Indica a quantidade disponivel de estoque do produto. Para a quantidade disponível, use nSaldo. |
| nCMC | decimal | não | Valor do CMC da Estoque do produto. Custo médio do produto neste local na data dDia; vem 0 para usuário sem permissão de custo médio contábil. |
| nPrecoUnitario | decimal | não | Preço Unitário de venda. É o valor_unitario do cadastro do produto (ConsultarProduto, geral/produtos); repete-se em todas as linhas. |
| nPrecoUltComp | decimal | não | Preço unitário da última compra do produto. Vem 0 para usuário sem permissão de custo médio contábil. |
| dDtUltComp | string(10) | não | Data da última compra do produto. Esta consulta não preenche a data da última compra. |
| nEstoqueMinimo | decimal | não | Estoque mínimo para o produto. Estoque mínimo configurado para o produto neste local; vem vazio quando não há configuração. |
| cIcone | string(100) | não | Ícone para exibição. f058 quando nSaldo é maior que zero, f057 nos demais casos. |
| cCor | string(100) | não | Cor para exibição, em hexadecimal. 008000 quando nSaldo é maior que zero, a94442 nos demais casos. |
| cDescricaoLocal | string(250) | não | Descrição do local de estoque. |

### listaEstoqueArray

Este parâmetro é um array do tipo listaEstoque

Lista de listaEstoque

### listaImagens

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cUrlImagem | text | não | URL da Imagem do produto. |

### listaImagensArray

Este parâmetro é um array do tipo listaImagens

Lista de listaImagens

### listaProduto

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdProduto | integer | não | Código do produto. (Gerado internamente, não é visualizado na tela). É o codigo_produto do ConsultarProduto e do ListarProdutos (geral/produtos). |
| cCodigo | string(60) | não | Código do Produto. (É o código do produto que é exibido na tela do Omie.). Busca o código exato. |
| cDescricao | string(120) | não | Descrição do produto. |
| cEAN | string(14) | não | Código EAN (GTIN - Global Trade Item Number). Só números, com GTIN válido; senão a chamada é recusada. Tem prioridade sobre nIdProduto e cCodigo. |
| cNCM | string(13) | não | Código da Nomenclatura Comum do Mercosul (NCM). |
| cUnidade | string(6) | não | Código da Unidade. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### resumoestoque_obterestoqueproduto_request

ObterEstoqueProduto Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cEAN | string(14) | não | Código EAN (GTIN - Global Trade Item Number). Só números, com GTIN válido; senão a chamada é recusada. Tem prioridade sobre nIdProduto e cCodigo. |
| nIdProduto | integer | não | Código do produto. (Gerado internamente, não é visualizado na tela). É o codigo_produto do ConsultarProduto e do ListarProdutos (geral/produtos). |
| cCodigo | string(60) | não | Código do Produto. (É o código do produto que é exibido na tela do Omie.). Busca o código exato. |
| xCodigo | string(120) | não | Campo dinâmico para filtrar o cadastro de produto. Pode ser: EAN Código (SKU) Descrição. Quando mais de um produto for encontrado, a lista de itens será retornada na tag "ListaProduto" e a "listaEstoque" não será retornada. A lista volta em listaProduto, com até 50 produtos em ordem de descrição; escolha um e repita a consulta com o nIdProduto dele. Com um produto só, a posição de estoque dele já vem direto. |
| dDia | string(10) | não | Data da consulta. No formato dd/mm/aaaa; data inválida recusa a chamada. |
| cExibirImagens | string(1) | não | Exibir imagens do produto? (S/N). O padrão é N. Com S, a resposta traz listaImagens com as URLs das imagens do produto (até 6). |

### resumoestoque_obterestoqueproduto_response

ObterEstoqueProduto Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdProduto | integer | não | Código do produto. (Gerado internamente, não é visualizado na tela). É o codigo_produto do ConsultarProduto e do ListarProdutos (geral/produtos). |
| cCodigo | string(60) | não | Código do Produto. (É o código do produto que é exibido na tela do Omie.). Busca o código exato. |
| cDescricao | string(120) | não | Descrição do produto. |
| cEAN | string(14) | não | Código EAN (GTIN - Global Trade Item Number). Só números, com GTIN válido; senão a chamada é recusada. Tem prioridade sobre nIdProduto e cCodigo. |
| dDia | string(10) | não | Data da consulta. No formato dd/mm/aaaa; data inválida recusa a chamada. |
| cNCM | string(13) | não | Código da Nomenclatura Comum do Mercosul (NCM). |
| cUnidade | string(6) | não | Código da Unidade. |
| listaEstoque | listaEstoqueArray | não | Exibe os totais de estoque do produto. Uma linha por local de estoque ativo do produto; a consulta não filtra por local. Local sem nenhuma posição de estoque registrada para o produto fica de fora; sem posição em nenhum local, a lista vem vazia. |
| listaProduto | listaProduto | não | Lista com as informações dos produtos encontrados a partir do dado informado na tag "xCodigo". Essa estrutura será retornada apenas quando a tag "xCodigo" for preenchida. Vem preenchida só quando o xCodigo encontra mais de um produto; com um produto só, vem vazia e a posição dele vem em listaEstoque. |
| listaImagens | listaImagensArray | não | URLs das imagens do produto, até 6. Vem só quando cExibirImagens é S e o produto tem imagem. |
