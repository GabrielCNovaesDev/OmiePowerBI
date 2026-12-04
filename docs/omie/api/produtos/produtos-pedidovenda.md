# Pedidos de Venda - Resumido — `PedidoVenda`

> Fonte: https://app.omie.com.br/api/v1/produtos/pedidovenda/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › Pedidos de Venda
- **Descrição:** Adiciona pedidos e itens de venda de produto
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/pedidovenda/`
- **Versão:** v1
- **Métodos:** `AdicionarPedido`, `AlterarItemPedido`, `ExcluirItemPedido`, `ExcluirItensPedido`, `IncluirItemPedido`, `TotalizarPedido`

## Métodos

### AdicionarPedido

| Parâmetro | Tipo | Descrição |
|---|---|---|
| AdicionarPedidoRequest | [AdicionarPedidoRequest](#adicionarpedidorequest) | AdicionarPedido Request |

**Retorno:** AdicionarPedidoResponse — AdicionarPedido Response

Exemplo de `param`:

```json
{
"codigo_pedido_integracao": "PED0001",
"codigo_cliente": 123456,
"itens": {
"codigo_produto": 654321,
"quantidade": 2,
"valor_unitario": 150.0
}
}
```

### AlterarItemPedido

Altera um item no pedido de venda.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| alterarItemPedidoRequest | [alterarItemPedidoRequest](#alteraritempedidorequest) | AlterarItemPedido Request |

**Retorno:** alterarItemPedidoResponse — AlterarItemPedido Response

Exemplo de `param`:

```json
{
"codigo_pedido": 123456789,
"codigo_item": 1,
"quantidade": 3,
"valor_unitario": 145.0
}
```

### ExcluirItemPedido

Exclui um item no pedido de venda.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| excluirItemPedidoRequest | [excluirItemPedidoRequest](#excluiritempedidorequest) | ExcluirItemPedido Request |

**Retorno:** excluirItemPedidoResponse — ExcluirItemPedido Response

Exemplo de `param`:

```json
{
"codigo_pedido": 123456789,
"codigo_item": 1
}
```

### ExcluirItensPedido

Exclui todos os itens do pedido de venda.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| excluirItensPedidoRequest | [excluirItensPedidoRequest](#excluiritenspedidorequest) | ExcluirItensPedido Request |

**Retorno:** excluirItensPedidoResponse — ExcluirItensPedido Response

Exemplo de `param`:

```json
{
"codigo_pedido": 123456789
}
```

### IncluirItemPedido

Inclui um item no pedido de venda.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| incluirItemPedidoRequest | [incluirItemPedidoRequest](#incluiritempedidorequest) | IncluirItemPedido Request |

**Retorno:** incluirItemPedidoResponse — IncluirItemPedido Response

Exemplo de `param`:

```json
{
"codigo_pedido": 123456789,
"codigo_produto": 654321,
"quantidade": 2,
"valor_unitario": 150.0
}
```

### TotalizarPedido

Recalcula os totais do pedido de venda.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| totalizarPedidoRequest | [totalizarPedidoRequest](#totalizarpedidorequest) | TotalizarPedido Request |

**Retorno:** totalizarPedidoResponse — TotalizarPedido Response

Exemplo de `param`:

```json
{
"codigo_pedido": 123456789
}
```

## Tipos

### AdicionarPedidoRequest

AdicionarPedido Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_pedido_integracao | string(60) | sim | Código de integração do pedido de venda. Preencha esse campo com o código do pedido no aplicativo que você está integração com o Omie. A função dele é servir como uma mapa de relacionamento entre as aplicações. Ao realizar uma consulta/listagem de pedidos você conseguirá ver a relação entre o id do pedido gerado no Omie e o código de pedido existente em sua aplicação. |
| codigo_cliente | integer | não | Código do cliente. Utilize a tag "codigo_cliente_omie" do método "ListarClientes" da API /api/v1/geral/clientes/ para obter essa informação. |
| codigo_cliente_integracao | string(60) | não | Código de Integração do Cliente Esse campo deve ser informado apenas se você incluiu o cliente via API e informou um código de integração para o cliente. Do contrário, informe sempre a tag "codigo_cliente". |
| data_previsao | string(10) | não | Data de Previsão de Faturamento. Utilize o formato "dd/mm/aaaa". Esse campo indica a data da previsão do faturamento do pedido e deve ser informado com uma data igual ou superior a data corrente. |
| etapa | string(2) | não | Etapa do pedido de venda. Esse campo indica em que coluna o pedido de venda irá figurar no processo de faturamento do Omie. Utilize a tag "codigo" do método "ListarEtapasFaturamento" da API /api/v1/produtos/etapafat/ para obter essa informação. Os valores são fixos, mas as descrições (funções atribuídas a cada coluna pode mudar. A API irá indicar a descrição de cada coluna. Os valores disponíveis para esse campo podem ser: "10" - Primeira coluna "20" - Segunda coluna "30" - Terceira coluna "40" - Quarta coluna "50" - Faturar. |
| codigo_parcela | string(3) | não | Código da parcela/Condição de pagamento. Utilize a tag "nCodigo" do método "ListarFormasPagVendas" da API /api/v1/produtos/formaspagvendas/ para obter essa informação. O código "999" é o único que permite uma definição de forma de pagamento customizada. Caso você escolha essa opção, deve também informar a tag "qtde_parcelas" e a estrutura "lista_parcelas". Alguns dos valores disponíveis são: "000" - A Vista "A03" - Para 3 dias "A05" - Para 5 dias "A07" - Para 7 dias "A08" - Para 8 dias "A09" - Para 9 dias "A10" - Para 10 dias "A13" - Para 13 dias "A14" - Para 14 dias "A15" - Para 15 dias "A17" - Para 17 dias "A20" - Para 20 dias "A21" - Para 21 dias "A25" - Para 25 dias "A26" - Para 26 dias "A28" - Para 28 dias "A35" - Para 35 dias "A36" - Para 36 dias "A40" - Para 40 dias "A42" - Para 42 dias "A45" - Para 45 dias "A50" - Para 50 dias "A56" - Para 56 dias "A60" - Para 60 dias "A70" - Para 70 dias "A75" - Para 75 dias "A90" - Para 90 dias "A98" - Para 98 dias "B20" - Para 120 dias "001" - 1 Parcela (para 30 dias) "002" - 2 Parcelas "003" - 3 Parcelas "004" - 4 Parcelas "005" - 5 Parcelas "006" - 6 Parcelas "007" - 7 Parcelas "010" - 10 Parcelas "012" - 12 Parcelas "024" - 24 Parcelas "036" - 36 Parcelas "048" - 48 Parcelas "S01" - 30/60 "S02" - 45/60 "S03" - 21/28/35 "S04" - 21/28/35/42 "S05" - 28/35/42 "S06" - 28/35/42/49 "S07" - 30/45/60/75/90 "S08" - 25/56 "S09" - 30/45 "S10" - 28/56 "S11" - 10/30/60 "S12" - 15/30/60 "S13" - 28/35 "S14" - 7/14/21 "S15" - 10/30/60/90 "S16" - 60/90/120 "S17" - 45/60/90 "S18" - 30/60/90 "S19" - 14/21 "S20" - 7/14 "S21" - 14/21/28 "S22" - 45/75 "S23" - 30/45/60 "S24" - 3/20/40 "S25" - 30/60/90/120 "S26" - 21/28 "S27" - a Vista/15 "S28" - a Vista/30 "S29" - a Vista/30/60 "S30" - a Vista/30/60/90 "S31" - a Vista/30/60/90/120/150 "S41" - 28/42/56 "S32" - 15/45/75 "S33" - 14/28/42 "S34" - 14/21/28/35/42 "S35" - 30/42/54/66/78/90 "S36" - 14/21/28/35 "S37" - 28/42 "S38" - 30/45/60 "S39" - 35/42/49/56 "S40" - 28/42/56/70 "S42" - 30/40/50/60 "S43" - 30/50/70/90 "S44" - 14/28 "S45" - 45/60/75/90 "S46" - a Vista/30/60/90/120 "S47" - a vista/20/40/60 "S48" - 21/42 "S49" - 15/30/45 "S50" - 14/42 "S51" - 21/35 "S52" - 28/56/84 "S53" - 28/42/56/70/84 "S54" - a Vista/30/45 "S55" - 21/45 "S56" - a Vista/28 "S57" - a Vista/60/90 "S58" - 35/45/55 "S59" - 28/35/42/56 "S60" - 30/45/60/75 "S61" - 28/35/42/49/56 "S62" - 40/70/100 "S63" - 42/56 "S64" - a Vista/28/35 "S65" - 35/42 "S66" - 20/40 "S67" - a Vista/28/35/42 |
| origem_pedido | string(3) | não | Origem do Pedido. Default: API - Importado via API. MLV - Mercado Livre. |
| codigo_cenario_impostos | integer | não | Código do Cenário de Impostos. Se não informado, será assumido o cenário padrão. |
| codigo_categoria | string(20) | não | Código da categoria. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. Utilize a tag "codigo" do método "ListarCategorias" da API /api/v1/geral/categorias/ para obter essa informação. |
| codigo_conta_corrente | integer | não | Código da Conta Corrente. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. Utilize a tag "codigo" do método "PesquisarContaCorrente" da API /api/v1/geral/contacorrente/ para obter essa informação. |
| numero_pedido_cliente | string(30) | não | Número do pedido do cliente. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| numero_contrato | string(20) | não | Número do Contrato de Venda. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| contato | string(100) | não | Contato. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| consumidor_final | string(1) | não | Nota Fiscal para Consumo Final. Informar "S" ou "N". Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| utilizar_emails | text | não | Utilizar os seguintes endereços de e-mail. Informar a lista de e-mail que receberão a Nota Fiscal. Utilize a virgula (,) como separador. Informação localizada na Aba "E-mail para o Cliente" do Pedido de Venda. |
| enviar_email | string(1) | não | Enviar e-mail com o boleto de cobrança gerado pelo faturamento (juntamente com o DANFE e o XML da NF-e). Informar "S" ou "N". Default "N" Informação localizada na Aba "E-mail para o Cliente" do Pedido de Venda. É permitido somente o preenchimento de uma das tags "enviar_pix" ou "enviar_email". |
| enviar_pix | string(1) | não | Enviar e-mail com o PIX de cobrança gerado pelo faturamento (juntamente com o DANFE e o XML da NF-e). Informar "S" ou "N". Default "N" Informação localizada na Aba "E-mail para o Cliente" do Pedido de Venda. É permitido somente o preenchimento de uma das tags "enviar_pix" ou "enviar_email". |
| codVend | integer | não | Código do Vendedor. Informação localizada no cabeçalho do Pedido de Venda. Utilize a tag "codigo" do método "ListarVendedores" da API /api/v1/geral/vendedores/ para obter essa informação. |
| codProj | integer | não | Código do Projeto. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. Utilize a tag "codigo" do método "ListarProjetos" da API /api/v1/geral/projetos/ para obter essa informação. |
| dados_adicionais_nf | text | não | Dados adicionais para a Nota Fiscal. Utilize o caracter pipe ( \| ) como separador de linha. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| itens | itensArray | não | Array de Itens do pedido de Venda. |

### AdicionarPedidoResponse

AdicionarPedido Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_pedido | integer | sim | ID do pedido do venda. Identificação do pedido de venda, esse campo não é exibido na tela do Omie. É uma informação interna, utilizada apenas nas APIs. |
| codigo_status | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro duranteo o processamento da solicitação. A tag "codigo_status" descreve o problema ocorrido. |
| descricao_status | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "codigo_status". |

### alterarItemPedidoRequest

AlterarItemPedido Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_pedido | integer | sim | ID do pedido do venda. Identificação do pedido de venda, esse campo não é exibido na tela do Omie. É uma informação interna, utilizada apenas nas APIs. |
| codigo_item | integer | não | ID do Item do Pedido. |
| codigo_item_integracao | string(30) | não | Código de Integração do Item do Pedido de Venda. Informe a identificação do Item do Pedido de Venda. Caso você não tenha essa informação no seu aplicativo, informe o número sequencial de cada item do pedido. Informa de 1 a 199. |
| codigo_produto | integer | sim | ID do Produto. Esse campo não é exibido na tela do Pedido de Vendas. É uma informação interna, utilizada apenas nas APIs. Utilize a tag "codigo_produto" do método "ListarProdutos" da API /api/v1/geral/produtos/ para obter essa informação. |
| quantidade | decimal | sim | Quantidade. |
| cfop | string(10) | não | Utilize a tag "nCodigo" do método "ListarCFOP" da API /api/v1/produtos/cfop/ para obter essa informação. |
| valor_unitario | decimal | sim | Valor Unitário. |
| tipo_desconto | string(1) | não | Tipo de desconto para o pedido. Pode ser: V - Valor P - Percentual Ao informar o desconto na capa do pedido o mesmo será distribuído proporcionalmente para os itens. Uma vez realizada a distribuição os valores do desconto serão exibidos apenas nos itens. IMPORTANTE: - Não será permitido informar desconto na capa caso já exista distribuição pelos itens. - Na alteração o desconto será aplicado para todos os itens do pedido. |
| percentual_desconto | decimal | não | Percentual de Desconto. Ao informar o desconto na capa do pedido o mesmo será distribuído proporcionalmente para os itens. Uma vez realizada a distribuição os valores do desconto serão exibidos apenas nos itens. IMPORTANTE: - Não será permitido informar desconto na capa caso já exista distribuição pelos itens. - Na alteração o desconto será aplicado para todos os itens do pedido. |
| valor_desconto | decimal | não | Valor do Desconto Ao informar o desconto na capa do pedido o mesmo será distribuído proporcionalmente para os itens. Uma vez realizada a distribuição os valores do desconto serão exibidos apenas nos itens. IMPORTANTE: - Não será permitido informar desconto na capa caso já exista distribuição pelos itens. - Na alteração o desconto será aplicado para todos os itens do pedido. - Se o desconto for superior ao valor do pedido ele não será aplicado. |
| codigo_tabela_preco | integer | não | Código da tabela de preço. (Código Interno, utilizado apenas na integração via API, não é exibido na tela). Deve ser informada opcionalmente, caso a tabela de preços esteja configurada no Omie. |
| codigo_local_estoque | integer | não | Código do Local do Estoque. |
| lote_validade | lote_validadeArray | não | Informações referentes ao lote e validade do produto. A tag só deve ser informada se o produto possuir controle de lote e se a intenção é informar os lotes "manualmente" por API. |
| codigo_cenario_impostos_item | integer | não | Código do Cenário de Impostos. |
| numero_pedido_compra | string(15) | não | Item do Pedido de Compra. |
| item_pedido_compra | integer | não | Item do Pedido de Compra. |
| quantidade_trib | decimal unidade_trib string dados_adicionais_item text(6) | não | Informações para a Nota Fiscal. |
| nao_movimentar_estoque | string(1) | não | Não gerar a saída de estoque deste item ao emitir NF-e. Informar "S" ou "N". (informe "S" para ativar essa opção). |
| nao_gerar_financeiro | string(1) | não | Não gerar conta a receber para este item. Informar "S" ou "N". (Informe "S" para ativar essa opção). |
| nao_somar_total | string codigo_categoria_item string 20(1) | não | Código da Categoria do item. |
| obs_item | text | não | Observações do item (elas não serão exibidas na Nota Fisca, mas serão impressas no pedido de venda). Informação localizada na Aba "Observações" do Item do Pedido de Venda. |
| numero_recopi | string(20) | não | Número do registro gerado pelo sistema RECOPI Nacional (Reconhecimento e Controle das Operações com Papel Imune). |

### alterarItemPedidoResponse

AlterarItemPedido Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_pedido | integer | sim | ID do pedido do venda. Identificação do pedido de venda, esse campo não é exibido na tela do Omie. É uma informação interna, utilizada apenas nas APIs. |
| codigo_item_integracao | string(30) | não | Código de Integração do Item do Pedido de Venda. Informe a identificação do Item do Pedido de Venda. Caso você não tenha essa informação no seu aplicativo, informe o número sequencial de cada item do pedido. Informa de 1 a 199. |
| codigo_item | integer | não | ID do Item do Pedido. |
| codigo_status | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro duranteo o processamento da solicitação. A tag "codigo_status" descreve o problema ocorrido. |
| descricao_status | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "codigo_status". |

### excluirItemPedidoRequest

ExcluirItemPedido Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_pedido | integer | sim | ID do pedido do venda. Identificação do pedido de venda, esse campo não é exibido na tela do Omie. É uma informação interna, utilizada apenas nas APIs. |
| codigo_item | integer | não | ID do Item do Pedido. |
| codigo_item_integracao | string(30) | não | Código de Integração do Item do Pedido de Venda. Informe a identificação do Item do Pedido de Venda. Caso você não tenha essa informação no seu aplicativo, informe o número sequencial de cada item do pedido. Informa de 1 a 199. |

### excluirItemPedidoResponse

ExcluirItemPedido Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_pedido | integer | sim | ID do pedido do venda. Identificação do pedido de venda, esse campo não é exibido na tela do Omie. É uma informação interna, utilizada apenas nas APIs. |
| codigo_item_integracao | string(30) | não | Código de Integração do Item do Pedido de Venda. Informe a identificação do Item do Pedido de Venda. Caso você não tenha essa informação no seu aplicativo, informe o número sequencial de cada item do pedido. Informa de 1 a 199. |
| codigo_item | integer | não | ID do Item do Pedido. |
| codigo_status | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro duranteo o processamento da solicitação. A tag "codigo_status" descreve o problema ocorrido. |
| descricao_status | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "codigo_status". |

### excluirItensPedidoRequest

ExcluirItensPedido Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_pedido | integer | sim | ID do pedido do venda. Identificação do pedido de venda, esse campo não é exibido na tela do Omie. É uma informação interna, utilizada apenas nas APIs. |

### excluirItensPedidoResponse

ExcluirItensPedido Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_pedido | integer | sim | ID do pedido do venda. Identificação do pedido de venda, esse campo não é exibido na tela do Omie. É uma informação interna, utilizada apenas nas APIs. |
| codigo_status | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro duranteo o processamento da solicitação. A tag "codigo_status" descreve o problema ocorrido. |
| descricao_status | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "codigo_status". |

### incluirItemPedidoRequest

IncluirItemPedido Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_pedido | integer | sim | ID do pedido do venda. Identificação do pedido de venda, esse campo não é exibido na tela do Omie. É uma informação interna, utilizada apenas nas APIs. |
| codigo_item_integracao | string(30) | não | Código de Integração do Item do Pedido de Venda. Informe a identificação do Item do Pedido de Venda. Caso você não tenha essa informação no seu aplicativo, informe o número sequencial de cada item do pedido. Informa de 1 a 199. |
| codigo_produto | integer | sim | ID do Produto. Esse campo não é exibido na tela do Pedido de Vendas. É uma informação interna, utilizada apenas nas APIs. Utilize a tag "codigo_produto" do método "ListarProdutos" da API /api/v1/geral/produtos/ para obter essa informação. |
| quantidade | decimal | sim | Quantidade. |
| cfop | string(10) | não | Utilize a tag "nCodigo" do método "ListarCFOP" da API /api/v1/produtos/cfop/ para obter essa informação. |
| valor_unitario | decimal | sim | Valor Unitário. |
| tipo_desconto | string(1) | não | Tipo de desconto para o pedido. Pode ser: V - Valor P - Percentual Ao informar o desconto na capa do pedido o mesmo será distribuído proporcionalmente para os itens. Uma vez realizada a distribuição os valores do desconto serão exibidos apenas nos itens. IMPORTANTE: - Não será permitido informar desconto na capa caso já exista distribuição pelos itens. - Na alteração o desconto será aplicado para todos os itens do pedido. |
| percentual_desconto | decimal | não | Percentual de Desconto. Ao informar o desconto na capa do pedido o mesmo será distribuído proporcionalmente para os itens. Uma vez realizada a distribuição os valores do desconto serão exibidos apenas nos itens. IMPORTANTE: - Não será permitido informar desconto na capa caso já exista distribuição pelos itens. - Na alteração o desconto será aplicado para todos os itens do pedido. |
| valor_desconto | decimal | não | Valor do Desconto Ao informar o desconto na capa do pedido o mesmo será distribuído proporcionalmente para os itens. Uma vez realizada a distribuição os valores do desconto serão exibidos apenas nos itens. IMPORTANTE: - Não será permitido informar desconto na capa caso já exista distribuição pelos itens. - Na alteração o desconto será aplicado para todos os itens do pedido. - Se o desconto for superior ao valor do pedido ele não será aplicado. |
| codigo_tabela_preco | integer | não | Código da tabela de preço. (Código Interno, utilizado apenas na integração via API, não é exibido na tela). Deve ser informada opcionalmente, caso a tabela de preços esteja configurada no Omie. |
| codigo_local_estoque | integer | não | Código do Local do Estoque. |
| codigo_cenario_impostos_item | integer | não | Código do Cenário de Impostos. |
| numero_pedido_compra | string(15) | não | Item do Pedido de Compra. |
| item_pedido_compra | integer | não | Item do Pedido de Compra. |
| quantidade_trib | decimal unidade_trib string dados_adicionais_item text(6) | não | Informações para a Nota Fiscal. |
| nao_movimentar_estoque | string(1) | não | Não gerar a saída de estoque deste item ao emitir NF-e. Informar "S" ou "N". (informe "S" para ativar essa opção). |
| nao_gerar_financeiro | string(1) | não | Não gerar conta a receber para este item. Informar "S" ou "N". (Informe "S" para ativar essa opção). |
| nao_somar_total | string codigo_categoria_item string 20(1) | não | Código da Categoria do item. |
| obs_item | text | não | Observações do item (elas não serão exibidas na Nota Fisca, mas serão impressas no pedido de venda). Informação localizada na Aba "Observações" do Item do Pedido de Venda. |
| lote_validade | lote_validadeArray | não | Informações referentes ao lote e validade do produto. A tag só deve ser informada se o produto possuir controle de lote e se a intenção é informar os lotes "manualmente" por API. |
| numero_recopi | string(20) | não | Número do registro gerado pelo sistema RECOPI Nacional (Reconhecimento e Controle das Operações com Papel Imune). |

### incluirItemPedidoResponse

IncluirItemPedido Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_pedido | integer | sim | ID do pedido do venda. Identificação do pedido de venda, esse campo não é exibido na tela do Omie. É uma informação interna, utilizada apenas nas APIs. |
| codigo_item_integracao | string(30) | não | Código de Integração do Item do Pedido de Venda. Informe a identificação do Item do Pedido de Venda. Caso você não tenha essa informação no seu aplicativo, informe o número sequencial de cada item do pedido. Informa de 1 a 199. |
| codigo_item | integer | não | ID do Item do Pedido. |
| codigo_status | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro duranteo o processamento da solicitação. A tag "codigo_status" descreve o problema ocorrido. |
| descricao_status | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "codigo_status". |

### itens

Array de Itens do pedido de Venda.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_pedido | integer | sim | ID do pedido do venda. Identificação do pedido de venda, esse campo não é exibido na tela do Omie. É uma informação interna, utilizada apenas nas APIs. |
| codigo_produto | integer | sim | ID do Produto. Esse campo não é exibido na tela do Pedido de Vendas. É uma informação interna, utilizada apenas nas APIs. Utilize a tag "codigo_produto" do método "ListarProdutos" da API /api/v1/geral/produtos/ para obter essa informação. |
| quantidade | decimal | sim | Quantidade. |
| cfop | string(10) | não | Utilize a tag "nCodigo" do método "ListarCFOP" da API /api/v1/produtos/cfop/ para obter essa informação. |
| valor_unitario | decimal | sim | Valor Unitário. |
| tipo_desconto | string(1) | não | Tipo de desconto para o pedido. Pode ser: V - Valor P - Percentual Ao informar o desconto na capa do pedido o mesmo será distribuído proporcionalmente para os itens. Uma vez realizada a distribuição os valores do desconto serão exibidos apenas nos itens. IMPORTANTE: - Não será permitido informar desconto na capa caso já exista distribuição pelos itens. - Na alteração o desconto será aplicado para todos os itens do pedido. |
| percentual_desconto | decimal | não | Percentual de Desconto. Ao informar o desconto na capa do pedido o mesmo será distribuído proporcionalmente para os itens. Uma vez realizada a distribuição os valores do desconto serão exibidos apenas nos itens. IMPORTANTE: - Não será permitido informar desconto na capa caso já exista distribuição pelos itens. - Na alteração o desconto será aplicado para todos os itens do pedido. |
| valor_desconto | decimal | não | Valor do Desconto Ao informar o desconto na capa do pedido o mesmo será distribuído proporcionalmente para os itens. Uma vez realizada a distribuição os valores do desconto serão exibidos apenas nos itens. IMPORTANTE: - Não será permitido informar desconto na capa caso já exista distribuição pelos itens. - Na alteração o desconto será aplicado para todos os itens do pedido. - Se o desconto for superior ao valor do pedido ele não será aplicado. |
| codigo_tabela_preco | integer | não | Código da tabela de preço. (Código Interno, utilizado apenas na integração via API, não é exibido na tela). Deve ser informada opcionalmente, caso a tabela de preços esteja configurada no Omie. |
| codigo_local_estoque | integer | não | Código do Local do Estoque. |
| codigo_cenario_impostos_item | integer | não | Código do Cenário de Impostos. |
| numero_pedido_compra | string(15) | não | Item do Pedido de Compra. |
| item_pedido_compra | integer | não | Item do Pedido de Compra. |
| quantidade_trib | decimal unidade_trib string dados_adicionais_item text(6) | não | Informações para a Nota Fiscal. |
| nao_movimentar_estoque | string(1) | não | Não gerar a saída de estoque deste item ao emitir NF-e. Informar "S" ou "N". (informe "S" para ativar essa opção). |
| nao_gerar_financeiro | string(1) | não | Não gerar conta a receber para este item. Informar "S" ou "N". (Informe "S" para ativar essa opção). |
| nao_somar_total | string codigo_categoria_item string 20(1) | não | Código da Categoria do item. |
| obs_item | text | não | Observações do item (elas não serão exibidas na Nota Fisca, mas serão impressas no pedido de venda). Informação localizada na Aba "Observações" do Item do Pedido de Venda. |
| lote_validade | lote_validadeArray | não | Informações referentes ao lote e validade do produto. A tag só deve ser informada se o produto possuir controle de lote e se a intenção é informar os lotes "manualmente" por API. |
| numero_recopi | string(20) | não | Número do registro gerado pelo sistema RECOPI Nacional (Reconhecimento e Controle das Operações com Papel Imune). |

### itensArray

Este parâmetro é um array do tipo itens

Lista de itens

### lote_validade

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdLote | integer | sim | Id do Lote do produto. Obrigatório quando o produto possui controle de lote e o método do consumo do lote está definido como 'Manual' nas configurações.. |
| nQtdLote | decimal | sim | Informe aqui a quantidade do Lote para o produto. É obrigatório quando o produto possui controle de lote e o método do consumo do lote está definido como 'Manual' nas configurações. |

### lote_validadeArray

Este parâmetro é um array do tipo lote_validade

Lista de lote_validade

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### totalizarPedidoRequest

TotalizarPedido Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_pedido | integer | sim | ID do pedido do venda. Identificação do pedido de venda, esse campo não é exibido na tela do Omie. É uma informação interna, utilizada apenas nas APIs. |

### totalizarPedidoResponse

TotalizarPedido Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_pedido | integer | sim | ID do pedido do venda. Identificação do pedido de venda, esse campo não é exibido na tela do Omie. É uma informação interna, utilizada apenas nas APIs. |
| codigo_status | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro duranteo o processamento da solicitação. A tag "codigo_status" descreve o problema ocorrido. |
| descricao_status | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "codigo_status". |
