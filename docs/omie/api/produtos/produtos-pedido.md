# Pedidos de Venda — `PedidoVendaProduto`

> Fonte: https://app.omie.com.br/api/v1/produtos/pedido/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › Pedidos de Venda
- **Descrição:** Cria/edita/consulta pedidos e orçamentos
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/pedido/`
- **Versão:** v1
- **Métodos:** `AlterarPedFaturado`, `AlterarPedidoVenda`, `ConsultarPedido`, `DevolverPedido`, `ExcluirPedido`, `IncluirPedido`, `ListarPedidos`, `SimularImpostos`, `StatusPedido`, `TrocarEtapaPedido`

## Métodos

### AlterarPedFaturado

| Parâmetro | Tipo | Descrição |
|---|---|---|
| pvpAlterarPedFatRequest | [pvpAlterarPedFatRequest](#pvpalterarpedfatrequest) | AlterarPedFaturado Request |

**Retorno:** pvpAlterarPedFatResponse — AlterarPedFaturado Response

Exemplo de `param`:

```json
{
"codigo_pedido": 0,
"codigo_pedido_integracao": "",
"codigo_rastreio":"",
"previsao_entrega": "",
"obs_venda":"",
"codVend": 0,
"codProj": 0,
"codigo_categoria": "",
"codigo_conta_corrente": 0
}
```

### AlterarPedidoVenda

| Parâmetro | Tipo | Descrição |
|---|---|---|
| pedido_venda_produto | [pedido_venda_produto](#pedido_venda_produto) | Cadastro de Pedido de Venda |

**Retorno:** pedido_venda_produto_response — AlterarPedidoVenda Response

Exemplo de `param`:

```json
{
"cabecalho": {
"bloqueado": "N",
"codigo_cliente": 3792227,
"codigo_pedido_integracao": "1790776577",
"data_previsao": "30/09/2026",
"etapa": "50",
"quantidade_itens": 1
},
"det": [
{
"ide": {
"codigo_item_integracao": "4422421",
"simples_nacional": "S"
},
"imposto": {
"cofins_padrao": {
"aliq_cofins": 3,
"base_cofins": 400,
"cod_sit_trib_cofins": "01",
"tipo_calculo_cofins": "B",
"valor_cofins": 12
},
"icms_sn": {
"aliq_icms_sn": 1.25,
"cod_sit_trib_icms_sn": 101,
"origem_icms_sn": 0,
"valor_credito_icms_sn": 5
},
"ipi": {
"cod_sit_trib_ipi": 51
},
"pis_padrao": {
"aliq_pis": 0.65,
"base_pis": 400,
"cod_sit_trib_pis": "01",
"tipo_calculo_pis": "B",
"valor_pis": 2.6
}
},
"inf_adic": {
"peso_bruto": 150,
"peso_liquido": 150
},
"produto": {
"cfop": "5.102",
"codigo_produto": "4422421",
"descricao": "Telefone Celular X",
"ncm": "9403.30.00",
"quantidade": 1,
"tipo_desconto": "V",
"unidade": "UN",
"valor_desconto": 0,
"valor_mercadoria": 200,
"valor_total": 200,
"valor_unitario": 200
}
}
],
"informacoes_adicionais": {
"codigo_categoria": "1.01.03",
"codigo_conta_corrente": 11850365,
"consumidor_final": "S",
"enviar_email": "N"
},
"agropecuario": {
"cNumReceita": "",
"cCpfResponsavel": "",
"nTipoGuia": 1,
"cUFGuia": "",
"cSerieGuia": "",
"nNumGuia": 1
},
"lista_parcelas": {
"parcela": [
{
"data_vencimento": "01/10/2026",
"numero_parcela": 1,
"percentual": 50,
"valor": 100
},
{
"data_vencimento": "12/12/2026",
"numero_parcela": 2,
"percentual": 50,
"valor": 100
}
]
},
"total_pedido": {
"base_calculo_icms": 200,
"valor_mercadorias": 200,
"valor_total_pedido": 200
}
}
```

### ConsultarPedido

Consulta de Pedido de Venda de Produto

| Parâmetro | Tipo | Descrição |
|---|---|---|
| pvpConsultarRequest | [pvpConsultarRequest](#pvpconsultarrequest) | ConsultarPedido Request |

**Retorno:** pvpConsultarResponse — ConsultarPedido Response

Exemplo de `param`:

```json
{
"codigo_pedido": 25953530
}
```

### DevolverPedido

| Parâmetro | Tipo | Descrição |
|---|---|---|
| pvpDevolverRequest | [pvpDevolverRequest](#pvpdevolverrequest) | DevolverPedido Request |

**Retorno:** pvpDevolverResponse — DevolverPedido Response

Exemplo de `param`:

```json
{
"codigo_pedido": 0,
"codigo_pedido_integracao": "",
"itens": [
{
"codigo_produto": 0,
"quantidade": 0
}
]
}
```

### ExcluirPedido

Excluir pedido de venda de produto.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| pvpExcluirRequest | [pvpExcluirRequest](#pvpexcluirrequest) | ExcluirPedido Request |

**Retorno:** pvpExcluirResponse — ExcluirPedido Response

Exemplo de `param`:

```json
{
"codigo_pedido": 0,
"codigo_pedido_integracao": ""
}
```

### IncluirPedido

Inclui um pedido de venda de produto.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| pedido_venda_produto | [pedido_venda_produto](#pedido_venda_produto) | Cadastro de Pedido de Venda |

**Retorno:** pedido_venda_produto_response — AlterarPedidoVenda Response

Exemplo de `param`:

```json
{
"cabecalho": {
"codigo_cliente": 3792227,
"codigo_pedido_integracao": "1790776577",
"data_previsao": "30/09/2026",
"etapa": "10",
"numero_pedido": "40451",
"codigo_parcela": "999",
"quantidade_itens": 2
},
"det": [
{
"ide": {
"codigo_item_integracao": "4422421"
},
"inf_adic": {
"peso_bruto": 150,
"peso_liquido": 150
},
"produto": {
"cfop": "5.102",
"codigo_produto": "4422421",
"descricao": "Telefone Celular X",
"ncm": "9403.30.00",
"quantidade": 1,
"tipo_desconto": "V",
"unidade": "UN",
"valor_desconto": 0,
"valor_unitario": 200
}
}
],
"frete": {
"modalidade": "9"
},
"informacoes_adicionais": {
"codigo_categoria": "1.01.03",
"codigo_conta_corrente": 11850365,
"consumidor_final": "S",
"enviar_email": "N"
},
"agropecuario": {
"cNumReceita": "",
"cCpfResponsavel": "",
"nTipoGuia": 1,
"cUFGuia": "",
"cSerieGuia": "",
"nNumGuia": 1
},
"lista_parcelas": {
"parcela": [
{
"data_vencimento": "01/10/2026",
"numero_parcela": 1,
"percentual": 50,
"valor": 100
},
{
"data_vencimento": "04/03/2027",
"numero_parcela": 2,
"percentual": 50,
"valor": 100
}
]
}
}
```

### ListarPedidos

Listar os pedidos de venda de produto

| Parâmetro | Tipo | Descrição |
|---|---|---|
| pvpListarRequest | [pvpListarRequest](#pvplistarrequest) | ListarPedidos Request |

**Retorno:** pvpListarResponse — ListarPedidos Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 100,
"apenas_importado_api": "N"
}
```

### SimularImpostos

Simula os impostos de um pedido de venda.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| pvpSimularImpRequest | [pvpSimularImpRequest](#pvpsimularimprequest) | SimularImpostos Request |

**Retorno:** pvpSimularImpResponse — SimularImpostos Response

Exemplo de `param`:

```json
{
"codigo_cliente": 0,
"consumidor_final": "",
"frete_simul": {
"valor_frete": 0 ,
"valor_seguro": 0 ,
"outras_despesas": 0
},
"det_simul": [
{
"codigo_cenario_impostos_item": 0,
"produto_simul":{
"codigo_produto": 0,
"quantidade": 0,
"valor_unitario": 0,
"valor_desconto": 0
}
}
]
}
```

### StatusPedido

Consulta do Status do Pedido

| Parâmetro | Tipo | Descrição |
|---|---|---|
| pvpStatusRequest | [pvpStatusRequest](#pvpstatusrequest) | StatusPedido Request |

**Retorno:** pvpStatusResponse — StatusPedido Response

Exemplo de `param`:

```json
{
"codigo_pedido": 0,
"codigo_pedido_integracao": ""
}
```

### TrocarEtapaPedido

Troca etapa do pedido.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| pvpTrocarEtapaRequest | [pvpTrocarEtapaRequest](#pvptrocaretaparequest) | TrocarEtapaPedido Request |

**Retorno:** pvpTrocarEtapaResponse — TrocarEtapaPedido Response

Exemplo de `param`:

```json
{
"codigo_pedido": 0,
"codigo_pedido_integracao": "",
"etapa":"20"
}
```

## Tipos

### ListaNfe

Lista de NF-es geradas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| numero_lote | integer | não | Número do lote da NF-e |
| status_lote | string(3) | não | Status do Lote da NF-e. |
| recibo | integer | não | Recibo |
| contingencia | string(1) | não | NF-e emitida em contingência |
| numero_nfe | string(10) | não | Número da NF-e gerada |
| serie_nfe | string(5) | não | Série da NF-e |
| status_nfe | string(44) | não | Status da NF-e |
| chave_nfe | string(44) | não | Chave de Acesso da NF-e |
| protocolo | integer | não | Número do Protocolo |
| tipo | string(1) | não | Tipo de Emissão. Pode ser: E - Entrada S - Saída |
| data_emissao | string(10) | não | Data da Emissão da NF-e |
| hora_emissao | string(8) | não | Hora da Emissão da NF-e |
| data_fatura | string(10) | não | Data do faturamento |
| hora_fatura | string(8) | não | Hora de Faturamento |
| data_saida | string(10) | não | Data de Saída |
| hora_saida | string(8) | não | Hora de Saída da NF-e |
| mensagens | mensagensArray | não | Mensagens de Erros Traz até as 10 mensagens de erro mais recentes do lote; vem vazia quando status_nfe é "006". |
| xml_distr | text | não | XML de distribuição da NF-e É um link para o arquivo, válido por 1 dia; consulte de novo para obter um link novo. |
| danfe | text | não | Link para o DANFE da NF-e gerada. É um link para o arquivo, válido por 1 dia; consulte de novo para obter um link novo. |

### ListaNfeArray

Este parâmetro é um array do tipo ListaNfe

Lista de ListaNfe

### agropecuario

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cNumReceita | string(20) | não | Número da receita ou receituário do agrotóxico/defensivo agrícola |
| cCpfResponsavel | string(14) | não | CPF do responsá¡vel técnico legalmente habilitado Obrigatório quando cNumReceita é informado. |
| nTipoGuia | integer | não | Tipo da Guia 1 - Corresponde ao GTA 2 - Corresponde ao TTA 3 - Corresponde ao DTA 4 - Corresponde ao ATV 5 - Corresponde ao PTV 6 - Corresponde ao GTV 7 - Corresponde ao Guia Florestal (DOF, SisFlora - PA e MT, SIAM - MG) |
| cUFGuia | string(2) | não | UF de emissão da Guia |
| cSerieGuia | string(9) | não | Número de série da guia |
| nNumGuia | integer | não | Número da guia Obrigatório quando nTipoGuia é informado, de 1 a 999999999. |

### cabecalho

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_pedido | integer | não | ID do pedido do venda. Esse campo não é exibido na tela do Pedido de Vendas. É uma informação interna, utilizada apenas nas APIs. Na inclusão, o valor enviado é desconsiderado: o código é atribuído automaticamente e devolvido na resposta do IncluirPedido. |
| codigo_pedido_integracao | string(60) | não | Código de integração do pedido de venda. Preencha esse campo com o código do pedido no aplicativo que você está integração com o Omie. A função dele é servir como uma mapa de relacionamento entre as aplicações. Ao realizar uma consulta/listagem de pedidos você conseguirá ver a relação entre o id do pedido gerado no Omie e o código de pedido existente em sua aplicação. Obrigatório na inclusão, com até 20 caracteres, e único: um código que já existe é recusado. |
| numero_pedido | string(15) | não | Número do pedido de venda. Esse é o número do pedido de venda no Omie, que é gerado automaticamente e exibido na tela. Atribuído automaticamente na inclusão. Em AlterarPedidoVenda, localize o pedido por codigo_pedido ou codigo_pedido_integracao; a alteração recusa esta tag. |
| sequencial | string(4) | não | Número sequencial do pedido de venda parcial. Esse é o número do pedido de venda parcial no Omie, que é gerado automaticamente e exibido na tela. |
| codigo_cliente | integer | não | Código do cliente. Utilize a tag "codigo_cliente_omie" do método "ListarClientes" da API /api/v1/geral/clientes/ para obter essa informação. |
| codigo_cliente_integracao | string(60) | não | Código de Integração do Cliente Esse campo deve ser informado apenas se você incluiu o cliente via API e informou um código de integração para o cliente. Do contrário, informe sempre a tag "codigo_cliente". Serve para localizar o cliente na gravação. ConsultarPedido e ListarPedidos devolvem o cliente em codigo_cliente. |
| data_previsao | string(10) | não | Data de Previsão de Faturamento. Utilize o formato "dd/mm/aaaa". Esse campo indica a data da previsão do faturamento do pedido e deve ser informado com uma data igual ou superior a data corrente. Obrigatória na inclusão. |
| quantidade_itens | integer | não | Quantidade de Itens. |
| etapa | string(2) | não | Etapa do pedido de venda. Esse campo indica em que coluna o pedido de venda irá figurar no processo de faturamento do Omie. Utilize a tag "codigo" do método "ListarEtapasFaturamento" da API /api/v1/produtos/etapafat/ para obter essa informação. Os valores são fixos, mas as descrições (funções atribuídas a cada coluna pode mudar. A API irá indicar a descrição de cada coluna. Os valores disponíveis para esse campo podem ser: "10" - Primeira coluna "20" - Segunda coluna "30" - Terceira coluna "40" - Quarta coluna "50" - Faturar. Na inclusão e na alteração, aceita "10", "20", "30", "40", "50", "70" ou "80" ("00" quando a empresa usa orçamento), e a etapa precisa estar ativa nas etapas de faturamento. Sem etapa, o pedido nasce na "10" (ou "00"). |
| codigo_parcela | string(3) | não | Código da parcela/Condição de pagamento. Utilize a tag "nCodigo" do método "ListarFormasPagVendas" da API /api/v1/produtos/formaspagvendas/ para obter essa informação. O código "999" é o único que permite uma definição de forma de pagamento customizada. Caso você escolha essa opção, deve também informar a tag "qtde_parcelas" e a estrutura "lista_parcelas". Consultar a API de parcelas para obter código: 'api/v1/geral/parcelas/#ListarParcelas'. Sem codigo_parcela, o pedido é gravado com "000" (à vista). Quando lista_parcelas é enviada, o pedido passa a usar "999". |
| qtde_parcelas | integer | não | Quantidade de parcelas. Valores permitidos de 1 a 999. Sem este campo, a quantidade vem da condição em codigo_parcela. Quando lista_parcelas é enviada, passa a ser o número de parcelas enviadas. |
| origem_pedido | string(3) | não | Origem do Pedido. Default: API - Importado via API. MLV - Mercado Livre Esse campo será ignorado no método AlterarPedidoVenda. |
| codigo_cenario_impostos | integer | não | Código do Cenário de Impostos. Se não informado, será assumido o cenário padrão. Fica no grupo cabecalho. É o nCodigo devolvido pelo ListarCenarios (geral/cenarios). |
| bloqueado | string(1) | não | Pedido Bloqueado pela API. Aceita "S" ou "N". Sem valor, fica "N". |
| importado_api | string(1) | não | Pedido de venda de produto importada pela API. Vem "S" nos pedidos incluídos pela API. É o indicador usado pelo filtro apenas_importado_api do ListarPedidos. |
| codigo_empresa | integer | não | DEPRECATED |
| codigo_empresa_integracao | string(20) | não | DEPRECATED |
| tipo_desconto_pedido | string(1) | não | Tipo de desconto para o pedido. Pode ser: V - Valor P - Percentual Ao informar o desconto na capa do pedido o mesmo será distribuído proporcionalmente para os itens. Uma vez realizada a distribuição os valores do desconto serão exibidos apenas nos itens. IMPORTANTE: - Não será permitido informar desconto na capa caso já exista distribuição pelos itens. - Na alteração o desconto será aplicado para todos os itens do pedido. |
| perc_desconto_pedido | decimal | não | Percentual do desconto do pedido. Ao informar o desconto na capa do pedido o mesmo será distribuído proporcionalmente para os itens. Uma vez realizada a distribuição os valores do desconto serão exibidos apenas nos itens. IMPORTANTE: - Não será permitido informar desconto na capa caso já exista distribuição pelos itens. - Na alteração o desconto será aplicado para todos os itens do pedido. |
| valor_desconto_pedido | decimal | não | Valor do desconto do pedido. Ao informar o desconto na capa do pedido o mesmo será distribuído proporcionalmente para os itens. Uma vez realizada a distribuição os valores do desconto serão exibidos apenas nos itens. IMPORTANTE: - Não será permitido informar desconto na capa caso já exista distribuição pelos itens. - Na alteração o desconto será aplicado para todos os itens do pedido. - Se o desconto for superior ao valor do pedido ele não será aplicado. |
| encerrado | string(1) | não | Indica que o pedido foi encerrado (S/N). Tag utilizada apenas nos métodos de listagem e consulta. |
| enc_motivo | string(100) | não | Descrição do motivo do encerramento. Tag utilizada apenas nos métodos de listagem e consulta. |
| enc_data | string(10) | não | Data de encerramento, Tag utilizada apenas nos métodos de listagem e consulta. |
| enc_hora | string(8) | não | Hora de encerramento, Tag utilizada apenas nos métodos de listagem e consulta. |
| enc_user | string(10) | não | Usuário do encerramento, Tag utilizada apenas nos métodos de listagem e consulta. |
| nao_gerar_boleto | string(1) | não | Indica se o boleto não deve ser gerado para a(s) parcela(s) ao emitir a nota fiscal. Informe "S" para não gerar o boleto. O padrão é "N". Quando informado dentro do tag "cabecalho", aplica-se como valor padrão para todas as parcelas, caso não seja especificado individualmente em cada uma. Quando informado dentro da tag "lista_parcelas", aplica-se individualmente para cada parcela (tem prioridade sobre o valor informado no cabeçalho). Informação localizada na Aba "Parcelas" do Pedido de Venda. |

### cbs

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| aliquota_cbs | decimal | não | Alíquota da CBS. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal atribuído ao pedido. |
| perc_dif_cbs | decimal | não | Percentual do diferimento - CBS. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal atribuído ao pedido. |
| perc_red_cbs | decimal | não | Percentual da redução de alíquota - CBS. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal atribuído ao pedido. |
| valor_dif_cbs | decimal | não | Valor total do diferimento da CBS. |
| valor_cbs | decimal | não | Valor total da CBS. |

### cliente_simul

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| clientes_contribuinte | string(1) | não | Indica que o Cliente é Contribuinte do ICMS Informar "S" ou "N". Informação localizada na Aba "Inscrições CNAE e Outros" do cadastro do Cliente. |
| clientes_estado | string(2) | não | Informação localizada na Aba "Endereço" do cadastro do Cliente. Utilize a tag "cSigla" do método "ListarEstados" da API /api/v1/geral/estados/ para obter essa informação. |
| cidades_codmunibge | string(7) | não | Código do município conforme tabela do IBGE para simulação dos impostos |
| clientes_suframa | string(20) | não | Inscrição SUFRAMA do cliente para simulação dos impostos. Informação localizada na Aba "Inscrições CNAE e Outros" do cadastro do Cliente |
| clientes_cnae | string(7) | não | Informação localizada na Aba "Inscrições CNAE e Outros" do cadastro do Cliente para simulação dos impostos |
| tipo_atividade | string(1) | não | Tipo da Atividade Informação localizada na Aba "Inscrições CNAE e Outros" do cadastro do Cliente. Utilize a tag "cCodigo" do método "ListarTipoAtiv" da API /api/v1/geral/tpativ/ para obter essa informação. |
| optante_simples_nacional | string(1) | não | Indica se o Cliente / Fornecedor é Optante do Simples Nacional Informar "S" ou "N". Informação localizada na Aba "Inscrições CNAE e Outros" do cadastro do Cliente. |

### cofins_padrao

COFINS.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cod_sit_trib_cofins | string(2) | não | CST da COFINS, 2 dígitos, conferido na tabela de CST da COFINS. |
| tipo_calculo_cofins | string(1) | não | Tipo de cálculo do COFINS, 1 caractere, conferido na tabela do imposto. |
| base_cofins | decimal | não | Base de cálculo do imposto deste grupo. Não aceita valor negativo. |
| aliq_cofins | decimal | não | Alíquota (%) do imposto deste grupo. Não aceita valor negativo. |
| qtde_unid_trib_cofins | decimal | não | Quantidade tributada do imposto deste grupo. Não aceita valor negativo. |
| valor_unid_trib_cofins | decimal | não | Valor por unidade tributada do imposto deste grupo. Não aceita valor negativo. |
| valor_cofins | decimal | não | Valor do cofins. |

### cofins_st

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cod_sit_trib_cofins_st | string(2) | não | CST da COFINS (2 dígitos). É o mesmo campo de cofins_padrao.cod_sit_trib_cofins: informe o mesmo valor nos dois. |
| tipo_calculo_cofins_st | string(1) | não | Tipo de cálculo do COFINS ST, 1 caractere, conferido na tabela do imposto. |
| base_cofins_st | decimal | não | Base de cálculo do imposto deste grupo. Não aceita valor negativo. |
| aliq_cofins_st | decimal | não | Alíquota (%) do imposto deste grupo. Não aceita valor negativo. |
| qtde_unid_trib_cofins_st | decimal | não | Quantidade tributada do imposto deste grupo. Não aceita valor negativo. |
| valor_unid_trib_cofins_st | decimal | não | Valor por unidade tributada do imposto deste grupo. Não aceita valor negativo. |
| margem_cofins_st | decimal | não | Margem de valor agregado do imposto deste grupo. Não aceita valor negativo. |
| valor_cofins_st | decimal | não | Valor do imposto deste grupo. Não aceita valor negativo. |

### combustivel

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodigoANP | string(9) | não | Código de Produto da ANP. |
| cDescrANP | string(95) | não | Descrição do Produto conforme ANP. |
| cCODIF | string(21) | não | Registro do CODIF. |
| nPercGLP | decimal | não | Percentual de GLP Derivado do Petróleo. |
| nPercGasNacional | decimal | não | Percentual de Gás Natural Nacional. |
| nPercGasImportado | decimal | não | Percentual de Gás Natural Importado. |
| nValorPartida | decimal | não | Valor de Partida. |
| nQtdeFatTempAmb | decimal | não | Quantidade Faturada à Temperatura Ambiente. |
| cUFConsumoComb | string(2) | não | UF de Consumo. |
| nBC_CIDE | decimal | não | Base de Cálculo (em quantidade) da CIDE. |
| nAliquota_CIDE | decimal | não | Valor da Alíquota em Reais da CIDE. |
| nValor_CIDE | decimal | não | Valor da CIDE. |
| nBC_UFRem | decimal | não | Base de Cálculo da UF Remetente. Base de Cálculo do ICMS retido anteriormente por Substituição Tributária. |
| nValorUFRem | decimal | não | Valor da UF Remetente. Alíquota do ICMS retido anteriormente por Substituição Tributária. |
| nBC_UFDest | decimal | não | Base de Cálculo da UF Destino. Base de Cálculo do ICMS ST da UF Destino. |
| nValorUFDest | decimal | não | Valor da UF Destino. Base de Cálculo do ICMS ST da UF Destino. |

### csll

CSLL.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| aliq_csll | decimal | não | Alíquota (%) do imposto deste grupo. Não aceita valor negativo. |
| valor_csll | decimal | não | Valor da CSLL. |

### departamentos

Dados da Aba "Departamentos" do Pedido de Venda.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodDepto | string(40) | não | ID do Departamento. Informação localizada na Aba "Departamentos" do Pedido de Venda. Utilize a tag "codigo" do método "ListarDepatartamentos" da API /api/v1/geral/departamentos/ para obter essa informação. Obrigatório em cada departamento enviado. |
| nPerc | decimal | não | Percentual de Rateio. Informação localizada na Aba "Departamentos" do Pedido de Venda. Obrigatório e maior que zero em cada departamento. |
| nValor | decimal | não | Valor do Rateio. Informação localizada na Aba "Departamentos" do Pedido de Venda. Obrigatório e maior que zero em cada departamento. |
| nValorFixo | string(1) | não | Indica que o valor foi fixado na distribuição do rateio. Informar "S" ou "N". Informação localizada na Aba "Departamentos" do Pedido de Venda. |

### departamentosArray

Este parâmetro é um array do tipo departamentos

Lista de departamentos

### det

Dados da Aba "Itens da Venda" do Pedido de Venda.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| ide | ide | não | Identificação do Item do Pedido de Vendas. |
| produto | produto | não | Identificação do Produto do Item do Pedido de Vendas. |
| observacao | observacao | não | Dados da aba "Observações" do Item do Pedido de Vendas. |
| inf_adic | inf_adic | não | Dados da aba "Informações Adicionais" do Item do Pedido de Vendas. |
| imposto | imposto | não | Informações referentes aos impostos do Item do Pedido de Vendas. Essa estrutura deve ser preenchida quando os dados dos impostos devem ser respeitados tais como foram enviados na API. Caso essa estrutura não seja enviada, o Omie irá identificar a regra de imposto que melhor se ajusta as condições da venda realizada. Para utilizar essa opção esteja seguro de que as regras e cenários de impostos estejam cadastrados corretamente no Omie. As infomações preenchidas serão decorrentes dos dados configurados. |
| rastreabilidade | rastreabilidade | não | Dados da rastreabilidade do produto. |
| combustivel | combustivel | não | Detalhamento específico de Combustível. |
| tributavel | tributavel | não | Unidade, Quantidade, Valor e EAN tributáveis do item do pedido. |
| lote_validade | lote_validadeArray | não | Informações referentes ao lote e validade do produto. A tag só deve ser informada se o produto possuir controle de lote e se a intenção é informar os lotes "manualmente" por API. |

### detArray

Este parâmetro é um array do tipo det

Lista de det

### det_simul

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_cenario_impostos_item | integer | não | Código do Cenário de Impostos. Sem valor, o item usa o cenário do cabecalho (codigo_cenario_impostos). É o nCodigo do ListarCenarios. |
| produto_simul | produto_simul | não | Informações do produto para simulação dos impostos. |

### det_simulArray

Este parâmetro é um array do tipo det_simul

Lista de det_simul

### det_simul_resp

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_cenario_impostos_item | integer | não | Código do Cenário de Impostos. Sem valor, o item usa o cenário do cabecalho (codigo_cenario_impostos). É o nCodigo do ListarCenarios. |
| produto_simul_resp | produto_simul_resp | não | Informações do produto para simulação de impostos |
| imposto | imposto | não | Informações referentes aos impostos do Item do Pedido de Vendas. Essa estrutura deve ser preenchida quando os dados dos impostos devem ser respeitados tais como foram enviados na API. Caso essa estrutura não seja enviada, o Omie irá identificar a regra de imposto que melhor se ajusta as condições da venda realizada. Para utilizar essa opção esteja seguro de que as regras e cenários de impostos estejam cadastrados corretamente no Omie. As infomações preenchidas serão decorrentes dos dados configurados. |

### det_simul_respArray

Este parâmetro é um array do tipo det_simul_resp

Lista de det_simul_resp

### exportacao

Dados da exportacao

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nao_exportacao | string(1) | não | O cliente é estrangeiro, mas na verdade não se trata de uma exportação |
| local_embarque | string(60) | não | Local de Embarque (ou de transposição de fronteira) |
| uf_embarque | string(2) | não | UF do Local de Embarque |
| local_despacho | string(60) | não | Local de Despacho |

### frete

Dados da Aba "Frete e Outras Despesas" do Pedido de Venda.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_transportadora | integer | não | ID da transportadora. Esse campo não é exibido na tela do Pedido de Vendas. É uma informação interna, utilizada apenas nas APIs. Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. Utilize a tag "codigo_cliente_omie" do método "ListarClientes" da API /api/v1/geral/clientes/ para obter essa informação. OBS: O Omie uitliza o cadastro de clientes para registrar também fornecedores e transportadoras. |
| codigo_transportadora_integracao | string(60) | não | Código Integração da Transportadora. Esse campo deve ser informado apenas se você incluiu o cliente (transportadora) via API e informou um código de integração para o cliente. Do contrário, informe sempre a tag "codigo_cliente". |
| modalidade | string(1) | não | Tipo de Frete. Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. Valores disponíveis: "0" - Contratação do Frete por conta do Remetente (CIF) "1" - Contratação do Frete por conta do Destinatário (FOB) "2" - Contratação do Frete por conta de Terceiros "3" - Transporte Próprio por conta do Remetente "4" - Transporte Próprio por conta do Destinatário "9" - Sem frete. |
| placa | string(7) | não | Placa do Veículo. Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. Com 6 ou 7 caracteres. |
| placa_estado | string(2) | não | Estado da Placa do Veículo. Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. |
| registro_transportador | string(20) | não | RNTRC (ANTT) - Registro Nacional de Transportador de Cargas. Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. |
| quantidade_volumes | integer | não | Quantidade de Volumes. Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. |
| especie_volumes | string(60) | não | Espécie dos Volumes. Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. |
| marca_volumes | string(60) | não | Marca dos Volumes. Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. |
| numeracao_volumes | string(60) | não | Numeração dos Volumes. Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. |
| peso_liquido | decimal | não | Peso Líquido (Kg). Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. |
| peso_bruto | decimal | não | Peso Bruto (Kg). Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. |
| valor_frete | decimal | não | Valor do Frete. Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. |
| valor_seguro | decimal | não | Valor do Seguro. Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. |
| numero_lacre | string(60) | não | Número do Lacre. Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. |
| outras_despesas | decimal | não | Outras Despesas Acessórias. Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. |
| veiculo_proprio | string(1) | não | O transporte será realizado com veículo próprio. Informar "S" ou "N". Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. |
| previsao_entrega | string(10) | não | Previsão de entrega do Pedido de Venda Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. |
| codigo_rastreio | string(500) | não | Código de Rastreio da Entrega do Pedido de Venda. Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. |
| icms_retido | icms_retido | não | Dados do ICMS Retido do Serviço de Transporte. Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. |
| codigo_tipo_entrega | integer | não | Código do tipo de entrega. Exige codigo_transportadora ou codigo_transportadora_integracao, e o tipo de entrega precisa ser dessa transportadora. |
| link_rastreio | string(300) | não | Link de Rastreio da Entrega do Pedido de Venda. Informação interna pode ser visualizada e consultada via API '/api/v1/produtos/pedido/'. |

### frete_simul

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| valor_frete | decimal | não | Valor do Frete. Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. |
| valor_seguro | decimal | não | Valor do Seguro. Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. |
| outras_despesas | decimal | não | Outras Despesas Acessórias. Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. |

### ibs

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| aliquota_ibs_uf | decimal | não | Alíquota do IBS de competência das UF. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal atribuído ao pedido. |
| perc_dif_ibs_uf | decimal | não | Percentual do Diferimento - IBS UF. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal atribuído ao pedido. |
| perc_red_ibs_uf | decimal | não | Percentual da redução de alíquota - IBS UF. Não deve ser informado na Inclusão/Alteração. Campos disponíveis apenas para consulta. Para os métodos de inclusão e alteração, esses campos serão alimentados conforme o cenário fiscal. |
| valor_dif_ibs_uf | decimal | não | Valor total do diferimento do IBS UF. |
| valor_ibs_uf | decimal | não | Valor total do IBS da UF. |
| aliquota_ibs_mu | decimal | não | Alíquota do IBS de competência do Município. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal atribuído ao pedido. |
| perc_dif_ibs_mu | decimal | não | Percentual do diferimento - UBS Município. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal atribuído ao pedido. |
| perc_red_ibs_mu | decimal | não | Percentual da redução de alíquota - IBS Município. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal atribuído ao pedido. |
| valor_dif_ibs_mu | decimal | não | Valor total do diferimento do IBS do município. |
| valor_ibs_mu | decimal | não | Valor total do IBS do município. |
| valor_ibs | decimal | não | Valor total do IBS. |

### ibs_cbs

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cst_ibs_cbs | string(3) | não | Código de Situação Tributária do IBS e CBS. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal atribuído ao pedido. |
| class_trib | string(6) | não | Código de Classificação Tributária do IBS e CBS. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal atribuído ao pedido. |
| base_ibs_cbs | decimal | não | Valor total da base de cálculo do IBS e da CBS. |

### icms

ICMS

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cod_sit_trib_icms | string(2) | não | CST do ICMS, 2 dígitos, conferido na tabela de CST do ICMS. |
| origem_icms | string(1) | não | Origem da mercadoria para o ICMS, 1 dígito. |
| modalidade_icms | string(1) | não | Modalidade de determinação da base de cálculo do ICMS, 1 dígito. |
| perc_red_base_icms | decimal | não | Percentual de redução da base de cálculo do imposto deste grupo. Não aceita valor negativo. |
| base_icms | decimal | não | Base de cálculo do imposto deste grupo. Não aceita valor negativo. |
| aliq_icms | decimal | não | Alíquota (%) do imposto deste grupo. Não aceita valor negativo. |
| valor_icms | decimal | não | Valor total do ICMS. |
| perc_fcp_icms | decimal | não | Percentual do FCP - Fundo de Combate a Pobreza do ICMS. |
| base_fcp_icms | decimal | não | Base de Cálculo do FCP - Fundo de Combate a Pobreza do ICMS. |
| valor_fcp_icms | decimal | não | Valor do FCP - Fundo de Combate a Pobreza do ICMS. |

### icms_efet

ICMS efetivo.

### icms_ie

ICMS Interestadual.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| base_icms_uf_destino | decimal | não | BC do ICMS na UF de Destino |
| aliq_icms_FCP | decimal | não | Percentual do ICMS relativo ao Fundo de Combate à Pobreza (FCP) na UF de Destino |
| aliq_interna_uf_destino | decimal | não | Alíquota Interna da UF de Destino |
| aliq_interestadual | decimal | não | Alíquota Interestadual das UFs Envolvidas |
| aliq_partilha_icms | decimal | não | Percentual Provisório de Partilha do ICMS Interestadual |
| valor_fcp_icms_inter | decimal | não | Valor do fundo de combate a pobreza. |
| valor_icms_uf_dest | decimal | não | Valor do ICMS - UF Destino |
| valor_icms_uf_remet | decimal | não | Valor do ICMS - UF Remetente |

### icms_retido

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| vServicoTr | decimal | não | Valor de Serviço de Transporte. Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. |
| vBCRetencaoTr | decimal | não | Base de Cálculo da Retenção. Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. |
| vAliquotaRetencaoTr | decimal | não | Percentual de Alíquota de Retenção. Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. |
| vIcmsRetidoTr | decimal | não | Valor de ICMS Retido. Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. |
| cCfopTr | string(10) | não | CFOP. Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. Utilize a tag "nCodigo" do método "ListarCFOP" da API /api/v1/produtos/cfop/ para obter essa informação. |
| cCidadeTr | string(40) | não | Cidade de Ocorrência do Fato Gerador do ICMS. Utilize o formato: CIDADE (UF), como no exemplos: "SAO PAULO (SP)" "RIO DE JANEIRO (RJ)" "FLORIANOPOLIS (SC)" Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. Utilize a tag "cCod" do método "PesquisarCidades" da API /api/v1/geral/cidades/ para obter essa informação. |

### icms_sn

ICMS - Simples Nacional.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cod_sit_trib_icms_sn | string(3) | não | CSOSN do ICMS do Simples Nacional, 3 dígitos, conferido na tabela de CSOSN. |
| origem_icms_sn | string(1) | não | Origem da mercadoria para o ICMS, 1 dígito. |
| aliq_icms_sn | decimal | não | Alíquota (%) do imposto deste grupo. Não aceita valor negativo. |
| valor_credito_icms_sn | decimal | não | Valor do crédito de ICMS do Simples Nacional. Não aceita valor negativo. |
| base_icms_sn | decimal | não | Base de cálculo do imposto deste grupo. Não aceita valor negativo. |
| valor_icms_sn | decimal | não | Valor do imposto deste grupo. Não aceita valor negativo. |

### icms_st

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cod_sit_trib_icms_st | string(2) | não | CST do ICMS (2 dígitos). É o mesmo campo de icms.cod_sit_trib_icms: informe o mesmo valor nos dois. |
| modalidade_icms_st | string(1) | não | Modalidade de determinação da base de cálculo do ICMS ST, 1 dígito. |
| perc_red_base_icms_st | decimal | não | Percentual de redução da base de cálculo do imposto deste grupo. Não aceita valor negativo. |
| base_icms_st | decimal | não | Base de cálculo do imposto deste grupo. Não aceita valor negativo. |
| aliq_icms_st | decimal | não | Alíquota (%) do imposto deste grupo. Não aceita valor negativo. |
| margem_icms_st | decimal | não | Margem de valor agregado do imposto deste grupo. Não aceita valor negativo. |
| valor_icms_st | decimal | não | Valor do imposto deste grupo. Não aceita valor negativo. |
| aliq_icms_opprop | decimal | não | Alíquota de ICMS Operação Própria. |
| perc_red_base_icms_op | decimal | não | Percentual de redução de base de cálculo de Icms Operação Própria. |
| cest | string(9) | não | CEST - Código Especificador da Substituíção Tributária. |
| perc_fcp_icms_st | decimal | não | Percentual do FCP - Fundo de Combate a Pobreza do ICMS ST. |
| base_fcp_icms_st | decimal | não | Base de Cálculo do FCP - Fundo de Combate a Pobreza do ICMS ST. |
| valor_fcp_icms_st | decimal | não | Valor do FCP - Fundo de Combate a Pobreza do ICMS ST. |

### ide

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_item_integracao | string(30) | não | Código de Integração do Item do Pedido de Venda. Informe a identificação do Item do Pedido de Venda. Caso você não tenha essa informação no seu aplicativo, informe o número sequencial de cada item do pedido. Informa de 1 a 199. Obrigatório em cada item na inclusão, com até 30 caracteres. Na alteração, identifica o item quando codigo_item não é enviado. Vazio junto com codigo_item é aceito na alteração, como o ConsultarPedido devolve o item incluído pela tela. |
| codigo_item | integer | não | ID do Item do Pedido. Em AlterarPedidoVenda, identifica o item a alterar ou excluir e tem prioridade sobre codigo_item_integracao. É o codigo_item devolvido por ConsultarPedido. |
| simples_nacional | string(1) | não | Indica que a empresa é Optante pelo Simples Nacional. Informar "S" ou "N". |
| acao_item | string(1) | não | Ação para o item. Pode ser: "E" - para excluir um item. Usado em AlterarPedidoVenda, junto com codigo_item ou codigo_item_integracao. Para kit, exclua o item do kit: os componentes saem junto. |
| id_ordem_producao | integer | não | Id da Ordem de Produção. Campo disponível apenas para consulta. Não deve ser informado na Inclusão ou Alteração. |
| regra_impostos | integer | não | DEPRECATED |

### imposto

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| icms_sn | icms_sn | não | ICMS - Simples Nacional. |
| icms | icms | não | ICMS |
| icms_st | icms_st | não | ICMS - Substituição Tributária. |
| icms_ie | icms_ie | não | ICMS Interestadual. |
| icms_efet | icms_efet | não | ICMS efetivo. Não informar na Inclusão e Alteração. Utilizado somente na Consulta e Listagem Vem preenchido quando o pedido é para consumidor final e o CST do ICMS é 60 (ou CSOSN 500). |
| ipi | ipi | não | IPI. |
| pis_padrao | pis_padrao | não | PIS. |
| pis_st | pis_st | não | PIS - Substituíção Tributária. |
| cofins_padrao | cofins_padrao | não | COFINS. |
| cofins_st | cofins_st | não | COFINS - Substituição Tributária. |
| inss | inss | não | INSS. |
| csll | csll | não | CSLL. |
| irrf | irrf | não | IRRF. |
| iss | iss | não | ISS. |

### inf_adic

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| peso_liquido | decimal | não | Peso Líquido (Kg). Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. |
| peso_bruto | decimal | não | Peso Bruto (Kg). Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. |
| numero_pedido_compra | string(15) | não | Número do Pedido de Compra. |
| item_pedido_compra | integer | não | Item do Pedido de Compra. |
| dados_adicionais_item | text | não | Informações para a Nota Fiscal. Use o caractere "\|" para quebrar linha. |
| nao_movimentar_estoque | string(1) | não | Não gerar a saída de estoque deste item ao emitir NF-e. Informar "S" ou "N". (informe "S" para ativar essa opção). |
| nao_gerar_financeiro | string(1) | não | Não gerar conta a receber para este item. Informar "S" ou "N". (Informe "S" para ativar essa opção). |
| codigo_categoria_item | string(20) | não | Código da Categoria do item. Use uma categoria de receita, ativa e que não seja totalizadora. |
| codigo_beneficio_fiscal | string(10) | não | Código do Benefício Fiscal. |
| numero_fci | string(36) | não | Número da FCI (Ficha de Conteúdo de Importação) |
| codigo_local_estoque | integer | não | Código do Local do Estoque. Sem valor, o item usa o local de estoque padrão. Informe um local de estoque de venda. |
| codigo_cenario_impostos_item | integer | não | Código do Cenário de Impostos. Sem valor, o item usa o cenário do cabecalho (codigo_cenario_impostos). É o nCodigo do ListarCenarios. |
| nao_somar_total | string(1) | não | Não somar este item no total da NF-e |
| numero_recopi | string(20) | não | Número do registro gerado pelo sistema RECOPI Nacional (Reconhecimento e Controle das Operações com Papel Imune). |

### infoCadastro

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dInc | string(10) | não | Data da Inclusão. |
| hInc | string(8) | não | Hora da Inclusão. |
| uInc | string(10) | não | Usuário da Inclusão. |
| dAlt | string(10) | não | Data da Alteração. |
| hAlt | string(8) | não | Hora da Alteração. |
| uAlt | string(10) | não | Usuário da Alteração. |
| dCan | string(10) | não | Data da Cancelamento. |
| hCan | string(8) | não | Hora da Cancelamento. |
| uCan | string(10) | não | Usuário da Cancelamento. |
| cancelado | string(1) | não | Indica se o pedido foi cancelado. |
| dFat | string(10) | não | Data de Faturamento. |
| hFat | string(8) | não | Hora de faturamento. |
| uFat | string(10) | não | Usuário que realizou o faturamento. |
| faturado | string(1) | não | Indica se o pedido está faturado. |
| denegado | string(1) | não | Indica se o pedido foi denegado. |
| autorizado | string(1) | não | Indica se o pedido foi autorizado. |
| devolvido | string(1) | não | Indica se o pedido foi devolvido. |
| devolvido_parcial | string(1) | não | Indica se o pedido foi devolvido parcialmente. |
| cImpAPI | string(1) | não | Importado pela API. |

### informacoes_adicionais

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_categoria | string(20) | não | Código da categoria. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. Utilize a tag "codigo" do método "ListarCategorias" da API /api/v1/geral/categorias/ para obter essa informação. Use uma categoria de receita, ativa e que não seja totalizadora. |
| codigo_conta_corrente | integer | não | Código da Conta Corrente. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. Utilize a tag "codigo" do método "PesquisarContaCorrente" da API /api/v1/geral/contacorrente/ para obter essa informação. Obrigatório na inclusão, exceto em pedido com origem_pedido "MLV". |
| numero_pedido_cliente | string(30) | não | Número do pedido do cliente. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. Quando outro pedido já usa este número, o pedido é gravado e a resposta traz um aviso. |
| numero_contrato | string(20) | não | Número do Contrato de Venda. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| contato | string(100) | não | Contato. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| dados_adicionais_nf | text | não | Dados adicionais para a Nota Fiscal. Utilize o caracter pipe ( \| ) como separador de linha. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| consumidor_final | string(1) | não | Nota Fiscal para Consumo Final. Informar "S" ou "N". Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| utilizar_emails | text | não | Utilizar os seguintes endereços de e-mail. Informar a lista de e-mail que receberão a Nota Fiscal. Utilize a virgula (,) como separador. Informação localizada na Aba "E-mail para o Cliente" do Pedido de Venda. |
| enviar_email | string(1) | não | Enviar e-mail com o boleto de cobrança gerado pelo faturamento (juntamente com o DANFE e o XML da NF-e). Informar "S" ou "N". Default "N" Informação localizada na Aba "E-mail para o Cliente" do Pedido de Venda. É permitido somente o preenchimento de uma das tags "enviar_pix" ou "enviar_email". Com "S", o boleto só é enviado se a conta corrente informada emitir boleto; senão, o pedido é gravado com "N". |
| enviar_pix | string(1) | não | Enviar e-mail com o PIX de cobrança gerado pelo faturamento (juntamente com o DANFE e o XML da NF-e). Informar "S" ou "N". Default "N" Informação localizada na Aba "E-mail para o Cliente" do Pedido de Venda. É permitido somente o preenchimento de uma das tags "enviar_pix" ou "enviar_email". Exige conta corrente configurada para PIX. |
| codVend | integer | não | Código do Vendedor. Informação localizada no cabeçalho do Pedido de Venda. Utilize a tag "codigo" do método "ListarVendedores" da API /api/v1/geral/vendedores/ para obter essa informação. |
| codProj | integer | não | Código do Projeto. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. Utilize a tag "codigo" do método "ListarProjetos" da API /api/v1/geral/projetos/ para obter essa informação. |
| outros_detalhes | outros_detalhes | não | Outros detalhes da NF-e. |
| impostos_embutidos | string(1) | não | DEPRECATED Ainda é processado na inclusão e na alteração: aceita "S" ou "N" (vazio é recusado), e com "S" os itens são reajustados para os impostos ficarem embutidos no total. |
| meio_pagamento | string(100) | não | Meio de Pagamento - Utilizado apenas para emissão de NF-e (campo "tPag" do XML). Esse campo indica como a parcela da nota será paga. Informação localizada na Aba "Parcelas" do Pedido de Venda. Caso informado na estrutura "informacoes_adicionais" grava o valor como padrão para todas as parcelas geradas na integração que não tiverem esse campo preenchido a partir da estrutura "parcela". Pode ser: 01 Dinheiro 02 Cheque 03 Cartão de Crédito 04 Cartão de Débito 05 Crédito Loja 10 Vale Alimentação 11 Vale Refeição 12 Vale Presente 13 Vale Combustível 15 Boleto Bancário 16 Depósito Bancário 17 Pagamento Instantâneo (PIX) 18 Transferência bancária, Carteira Digital 19 Programa de fidelidade, Cashback, Crédito Virtual. 90 Sem Pagamento 99 Outros Listagem completa disponível na API: /api/v1/geral/meiospagamento/ Também aceita "14". |
| descr_meio_pagamento | text | não | Descrição do Meio de Pagamento - Utilizado apenas para emissão de NF-e (campo "xPag" do XML). Esse campo precisa ser informado quando a tag "meio_pagamento" for igual a 99 (Outros). Informação localizada na Aba "Parcelas" do Pedido de Venda. Caso informado na estrutura "informacoes_adicionais" grava o valor como padrão para todas as parcelas geradas na integração que não tiverem esse campo preenchido a partir da estrutura "parcela". |
| tipo_documento | string(5) | não | Tipo de Documento. Informação localizada na Aba "Parcelas" do Pedido de Venda. Pode ser: 13S 13o. Salário 99999 Outros ACO Acordo ACOB Acordo - Boleto ACOT Acordo - Transferência ADI Adiantamento ANT Antecipação APL Aplicação APO Apólice APOR Aporte ASS Assinatura BIL Bilhete BOL Boleto BOLV Boleto à Vista BONUS Bonus CAP Capitalização CART Carteira CF Cupom Fiscal CHD Cheque Devolvido CHP Cheque Pré CHQ Cheque CHT Cheque de Terceiros CNT Crédito em Conta COB Cobrança COM Comissão CON Convênios CONC Cobrança de Concessionária COND Condicional CONS Consignado CONSO Consórcio CRC Cartão de Crédito CRD Cartão de Débito CRE Crediário CRP Cartão Pré-Pago CRT Cartão CRTO Cartório CTE CT-e CTR Contrato CUSJ Custos Judiciais DACTE DACTE DAE DAE DAJE DAJE DAM DAM DANFE DANFE DAR DAR DARE DARE DARJ DARJ DARM DARM DAS DAS DDA DDA DEB Débito em Conta DEBA Débito Automático DEP Depósito DEV Devolução DFE Documento Fiscal Equivalente DIN Dinheiro DLC Distribuição de Lucros DNF Documento não fiscal DNFSE DANFSE DOA Doação DOC DOC DPVAT DPVAT DRF DARF DUA DUA DUAM DUAM DUP Duplicata EMP Empréstimo ENC Encargos ETAR Estorno de Tarifa FAT Fatura FER Férias FIA Fiado FIN Financiamento FPGT Folha de Pagamento GAR Garantia GARE GARE GNRE GNRE GPS GPS GRCS GRCS GRCSU GRCSU GRF Guia de Recolhimento do FGTS GRU GRU GUIA Guia de Recolhimento HOL Holerite IMP Imposto INV Invoice IPTU IPTU IPVA IPVA JUROS Juros Limite MED Medição MULTA Multas MUTUO Mútuo NC Nota de Crédito ND Nota de Débito NF Nota Fiscal NF3E Nota Fiscal de Energia Elétrica Eletrônica NFA Nota Fiscal de Abastecimento NFC Nota Fiscal de Consumidor NFCE Nota Fiscal de Consumidor Eletrônica NFD Nota Fiscal de Devolução NFE Nota Fiscal Eletrônica NFEE Nota Fiscal Energia Elétrica NFS Nota Fiscal de Serviço NFST Nota Fiscal de Telecomunicações NFSTM Nota Fiscal de Serviço Tomado PDD PDD PED Pedido PEN Pensão Alimentícia PER Permuta PIX Pix PROF Proforma Invoice PROL Pro-Labore PROT Protesto PROV Provisão REC Recibo REE Reembolso REND Rendimentos RES Resgate RET Rescisão Trabalhista RPA RPA SAN Sangria SAQ Saque SUP Suprimento TAR Tarifa TED TED TFE Taxa de Fiscalização de Estabelecimentos TIC Ticket TID Título Descontado TRA Transferência TRAV Transferência à Vista TRLAV Licenciamento TX Taxa VIST A Vista VOU Voucher WSITE Website Listagem completa dispon"ivel na API: /api/v1/ger |
| nfRelacionada | nfRelacionada | não | Detalhes da NF referenciada. |
| nsu | string(100) | não | Número Sequencial Único NSU - Para identificar vendas por cartões ou TransactionID TID - Para identificar vendas de comercio eletrônico. Caso informado na estrutura "informacoes_adicionais" grava o valor como padrão para todas as parcelas geradas na integração que não tiverem esse campo preenchido a partir da estrutura "parcela". |

### inss

INSS.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| aliq_inss | decimal | não | Alíquota (%) do imposto deste grupo. Não aceita valor negativo. |
| valor_inss | decimal | não | Valor do INSS. |

### ipi

IPI.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cod_sit_trib_ipi | string(2) | não | CST do IPI, 2 dígitos, conferido na tabela de CST do IPI. |
| tipo_calculo_ipi | string(1) | não | Tipo de cálculo do IPI, 1 caractere, conferido na tabela do imposto. |
| enquadramento_ipi | text | não | Enquadramento do IPI |
| base_ipi | decimal | não | Base de cálculo do imposto deste grupo. Não aceita valor negativo. |
| aliq_ipi | decimal | não | Alíquota (%) do imposto deste grupo. Não aceita valor negativo. |
| qtde_unid_trib_ipi | decimal | não | Quantidade tributada do imposto deste grupo. Não aceita valor negativo. |
| valor_unid_trib_ipi | decimal | não | Valor por unidade tributada do imposto deste grupo. Não aceita valor negativo. |
| valor_ipi | decimal | não | Valor do IPI. |

### irrf

IRRF.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| aliq_irrf | decimal | não | Alíquota (%) do imposto deste grupo. Não aceita valor negativo. |
| valor_irrf | decimal | não | Valor do imposto deste grupo. Não aceita valor negativo. |

### iss

ISS.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| base_iss | decimal | não | Base de cálculo do imposto deste grupo. Não aceita valor negativo. |
| aliq_iss | decimal | não | Alíquota (%) do imposto deste grupo. Não aceita valor negativo. |
| valor_iss | decimal | não | Valor do ISS. |

### itens

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_produto | integer | não | ID do Produto. Esse campo não é exibido na tela do Pedido de Vendas. É uma informação interna, utilizada apenas nas APIs. Utilize a tag "codigo_produto" do método "ListarProdutos" da API /api/v1/geral/produtos/ para obter essa informação. Para produto com variações, informe o código da variação. |
| quantidade | decimal | não | Quantidade No método de devolução de pedido: Caso não seja preenchida será feita a devolução integral do produto. Maior que zero, até 999999999999. |

### lancamentos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nSequencia | integer | não | Número da Sequencia. Para os itens da NF identifica qual o item do XML se refere. Para as parcelas da NF identifica o número da parcela. Para os lançamentos no Conta Corrente indentifica o lançamento que será gerado. Permite sequencial de 1 a 999. Sem valor, recebe a ordem do lançamento na lista. |
| cNaturezaDocumento | string(1) | não | Natureza do Documento. Pode ser: P - Pagar R - Receber Obrigatório na operação "IncluirPedido"; não é processado nas demais operações que reutilizam esta estrutura, como "AlterarPedidoVenda". |
| nValorDocumento | decimal | não | Valor do Documento. Obrigatório na operação "IncluirPedido"; não é processado nas demais operações que reutilizam esta estrutura, como "AlterarPedidoVenda". |
| dDataDocumento | string(10) | não | Data do documento. Obrigatório na operação "IncluirPedido"; não é processado nas demais operações que reutilizam esta estrutura, como "AlterarPedidoVenda". |
| cTipoDocumento | string(5) | não | Tipo de Documento. Lista de tipos de documentos em: /api/v1/geral/tiposdoc Obrigatório na operação "IncluirPedido"; não é processado nas demais operações que reutilizam esta estrutura, como "AlterarPedidoVenda". |
| cCategoria | string(20) | não | Código da Categoria. Com cNaturezaDocumento "R", se não vier, usa informacoes_adicionais.codigo_categoria; sem nenhum dos dois, o lançamento é recusado. Com "R", precisa ser categoria de receita (1.x); com "P", de despesa (2.x). |
| nContaCorrente | integer | não | Id da Conta Corrente. Com cNaturezaDocumento "R", se não vier, usa informacoes_adicionais.codigo_conta_corrente; sem nenhum dos dois, o lançamento é recusado. Informe uma conta que não seja Omie.CASH. |
| cOrigem | string(3) | não | Origem da Nota Fiscal. Códigos Disponíveis: API - Importado via API. Obrigatório na operação "IncluirPedido"; não é processado nas demais operações que reutilizam esta estrutura, como "AlterarPedidoVenda". |
| cObs | text | não | Observações. |
| nProjeto | integer | não | Id do projeto. Sem valor, usa informacoes_adicionais.codProj. |
| nVendedor | integer | não | Id do Vendedor. Sem valor, usa informacoes_adicionais.codVend. |

### lancamentosArray

Este parâmetro é um array do tipo lancamentos

Lista de lancamentos

### lista_parcelas

Dados da Aba "Parcelas" do Pedido de Venda.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| parcela | parcelaArray | não | Dados da parcela. |

### lote_validade

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdLote | integer | não | Id do Lote do produto. Obrigatório quando o produto possui controle de lote e o método do consumo do lote está definido como 'Manual' nas configurações.. |
| nQtdLote | decimal | não | Informe aqui a quantidade do Lote para o produto. É obrigatório quando o produto possui controle de lote e o método do consumo do lote está definido como 'Manual' nas configurações. A soma de nQtdLote dos lotes do item precisa ser igual a produto.quantidade. Pedido na etapa "00" não aceita lote. |

### lote_validadeArray

Este parâmetro é um array do tipo lote_validade

Lista de lote_validade

### market_place

Dados para o Market Place.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nTaxa | decimal | não | Valor da taxa do Market Place. |
| nEnvio | decimal | não | Valor do envio do Market Place. |

### mensagens

Mensagens de Erros

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodigo | text | não | Código da mensagem de erro/aviso |
| cDescricao | text | não | Descrição da mensagem de erro/aviso. |
| cCorrecao | text | não | Correção da descrição de mensagem de erro/aviso. |

### mensagensArray

Este parâmetro é um array do tipo mensagens

Lista de mensagens

### nfRelacionada

Detalhes da NF referenciada.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cChaveRef | string(44) | não | Chave da NF-e (ou NFC-e ou SAT) Relacionada. |
| nNFRef | string(9) | não | Número da Nota Fiscal Nota Fiscal Relacionada Modelo 1/1A |
| cSerieRef | string(3) | não | Série da NF Referenciada. Nota Fiscal Relacionada Modelo 1/1A |
| dtEmissaoRef | string(10) | não | Data de emissão da NF Referenciada. Nota Fiscal Relacionada Modelo 1/1A |
| cnpjEmitRef | string(20) | não | CNPJ da Emitente da NF Referenciada. Nota Fiscal Relacionada Modelo 1/1A |
| cUfRef | string(2) | não | Estado do Emitente da NF Referenciada. Nota Fiscal Relacionada Modelo 1/1A |
| nNfPR | string(9) | não | Número da Nota Fiscal relacionada do Produtor Rural. Nota Fiscal Relacionada do Produtor Rural |
| cSeriePR | string(3) | não | Série da NF do Produtor Rural. Nota Fiscal Relacionada do Produtor Rural |
| dtEmissaoPR | string(10) | não | Data de emissão da NF do Produtor Rural. Nota Fiscal Relacionada do Produtor Rural |
| cnpjPR | string(20) | não | CNPJ/CPF do Produtor Rural. Nota Fiscal Relacionada do Produtor Rural |
| InscrEstPR | string(20) | não | Inscrição Estadual do Produtor Rural. Nota Fiscal Relacionada do Produtor Rural |
| cUfPR | string(2) | não | Estado do Produtor Rural. Nota Fiscal Relacionada do Produtor Rural |
| nCOORef | string(6) | não | Número do COO - Contador de Ordem de Operação. Cupom Fiscal Relacionado |
| nECFRef | string(3) | não | Número de Ordem Sequencial do ECF. |
| indPresenca | string(1) | não | Indicador de Presença da Operação. 1 - Operação presencial. 2 - Operação não presencial, pela Internet. 3 - Operação não presencial, Teleatendimento. 4 - NFC-e em operação com entrega a domicílio. 5 - Operação presencial, fora do estabelecimento. 9 - Operação não presencial, outros. Se não informado, utilizaremos automaticamente o "9 - Outros". Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. Aceita "1", "2", "3", "5" ou "9". |
| indIntermediario | string(1) | não | Indicador de Intermediador. Esta informação deverá ser enviada quando se tratar de uma operação não presencial. Opções disponíveis: 0=Operação sem intermediador(em site ou plataforma própria) 1=Operação em site ou plataforma de terceiros(intermediadores/marketplace) Se não informado, utilizaremos automaticamente a opção "0-Operação sem intermediador(em site ou plataforma própria)". Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| cnpjIntermediario | string(20) | não | CNPJ do Intermediador. Preencimento obrigatório caso o Indicador de Intermediador seja igual a opção "1-Operação em site ou plataforma de terceiros(intermediadores/marketplace)". Este campo representa o CNPJ do Intermediador da Transação. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| identIntermediario | string(60) | não | Identificação no Intermediador. Este identificador pode ser o nome do usuário ou identificação do perfil do vendedor no site do intermediador. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| nrProdutorRural | nrProdutorRuralArray | não | Outras notas de produtor rural relacionadas |
| nrNF | nrNFArray | não | Outras NF-e, NFC-e ou SAT relacionadas |
| nrCupomFiscal | nrCupomFiscalArray | não | Outros cupons fiscais relacionados |
| nrModelo1_1A | nrModelo1_1AArray | não | Outras notas modelo 1/1A relacionadas |
| cSigNFRef | string(1) | não | Manter o sigilo da NF-e referenciada. Preencher com "S" ou "N". Default "N" |

### nrCupomFiscal

Outros cupons fiscais relacionados

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAcaoItem | string(1) | não | Ação a ser realizada no item na alteração. Pode ser: "I" - Incluir o item. "E" - Excluir o item. |
| nrCOO | string(6) | não | Contador de Ordem de Operação (COO) |
| nrNumeroECF | string(3) | não | Número do ECF |

### nrCupomFiscalArray

Este parâmetro é um array do tipo nrCupomFiscal

Lista de nrCupomFiscal

### nrModelo1_1A

Outras notas modelo 1/1A relacionadas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAcaoItem | string(1) | não | Ação a ser realizada no item na alteração. Pode ser: "I" - Incluir o item. "E" - Excluir o item. |
| nrNumero | string(9) | não | Número da NF relacionada |
| nrSerie | string(3) | não | Série da NF relacionada |
| nrDtEmissao | string(10) | não | Data de emissão da NF relacionada |
| nrCnpjCpf | string(20) | não | CNPJ/CPF do emitente da NF relacionada |
| nrUF | string(2) | não | Unidade federativa do emitente da NF relacionada |

### nrModelo1_1AArray

Este parâmetro é um array do tipo nrModelo1_1A

Lista de nrModelo1_1A

### nrNF

Outras NF-e, NFC-e ou SAT relacionadas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAcaoItem | string(1) | não | Ação a ser realizada no item na alteração. Pode ser: "I" - Incluir o item. "E" - Excluir o item. |
| nrChave | string(44) | não | Chave da NF-e, NFC-e ou SAT relacionada |

### nrNFArray

Este parâmetro é um array do tipo nrNF

Lista de nrNF

### nrProdutorRural

Outras notas de produtor rural relacionadas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAcaoItem | string(1) | não | Ação a ser realizada no item na alteração. Pode ser: "I" - Incluir o item. "E" - Excluir o item. |
| nrNumero | string(9) | não | Número da NF relacionada |
| nrSerie | string(3) | não | Série da NF relacionada |
| nrDtEmissao | string(10) | não | Data de emissão da NF relacionada |
| nrCnpjCpf | string(20) | não | CNPJ/CPF do emitente da NF relacionada |
| nrIE | string(20) | não | Inscrição Estadual do emitente da NF relacionada |
| nrUF | string(2) | não | Unidade federativa do emitente da NF relacionada |

### nrProdutorRuralArray

Este parâmetro é um array do tipo nrProdutorRural

Lista de nrProdutorRural

### observacao

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| obs_item | text | não | Observações do item (elas não serão exibidas na Nota Fisca, mas serão impressas no pedido de vendal). Informação localizada na Aba "Observações" do Item do Pedido de Venda. |

### observacoes

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| obs_venda | text | não | Observações da venda (elas não serão exibidas na Nota Fiscal). Informação localizada na Aba "Observações" do Pedido de Venda. Use o caractere "\|" para quebrar linha. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### outros_detalhes

Outros detalhes da NF-e.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cNatOperacaoOd | string(60) | não | Natureza da Operação. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| cIndicadorOd | string(1) | não | Indicador de Presença da Operação. 1 - Operação presencial. 2 - Operação não presencial, pela Internet. 3 - Operação não presencial, Teleatendimento. 4 - NFC-e em operação com entrega a domicílio. 9 -Operação não presencial, outros. Se não informado, utilizaremos automaticamente o "9 - Outros". Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| cIndicadorIntOd | string(1) | não | Indicador de Intermediador. Esta informação deverá ser enviada quando se tratar de uma operação não presencial. Opções disponíveis: 0=Operação sem intermediador(em site ou plataforma própria) 1=Operação em site ou plataforma de terceiros(intermediadores/marketplace) Se não informado, utilizaremos automaticamente a opção "0-Operação sem intermediador(em site ou plataforma própria)". Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| cCnpjIntOd | string(20) | não | CNPJ do Intermediador. Preencimento obrigatório caso o Indicador de Intermediador seja igual a opção "1-Operação em site ou plataforma de terceiros(intermediadores/marketplace)". Este campo representa o CNPJ do Intermediador da Transação. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| cIdentificadorIntOd | string(60) | não | Identificação no Intermediador. Este identificador pode ser o nome do usuário ou identificação do perfil do vendedor no site do intermediador. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| dDataSaidaOd | string(10) | não | Data de Saída. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| cHoraSaidaOd | string(8) | não | Hora de Saída. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| cCnpjCpfOd | string(20) | não | CNPJ / CPF (do recebedor). Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| cNomeOd | string(60) | não | Nome / Razão Social. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| cInscrEstadualOd | string(20) | não | Inscrição Estadual. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| cEnderecoOd | string(60) | não | Endereço. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| cNumeroOd | string(10) | não | Número do endereço. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| cComplementoOd | string(60) | não | Complemento do endereço. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| cBairroOd | string(60) | não | Bairro. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| cEstadoOd | string(2) | não | Estado. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| cCidadeOd | string(40) | não | Cidade. Utilize o padrão: CIDADE (UF), como no exemplo: "SAO PAULO (SP)" Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. Utilize a tag "cCod" do método "PesquisarCidades" da API /api/v1/geral/cidades/ para obter essa informação. |
| cCEPOd | string(10) | não | CEP. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| cSepararEnderecoOd | string(1) | não | Separar endereço. Valores possível S ou N, sendo N o padrão. Quando igual S separa do endereço o número o e complemento, caso existirem. |
| cTelefoneOd | string(15) | não | Telefone. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| cCnpjCpfOdRet | string(20) | não | CPF/CNPJ (Local de Retirada). Preencimento opcional quando a mercadoria não está com o Emitente e deve ser retirada em outro local. Este campo representa o CPF/CNPJ do responsável pela retirada da mercadoria. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| cNomeOdRet | string(60) | não | Nome / Razão Social (Local de Retirada). Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| cInscrEstadualOdRet | string(20) | não | Inscrição Estadual (Local de Retirada). Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| cEnderecoOdRet | string(60) | não | Endereço (Local de Retirada). Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| cNumeroOdRet | string(10) | não | Número do endereço (Local de Retirada). Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| cComplementoOdRet | string(60) | não | Complemento do endereço (Local de Retirada). Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| cBairroOdRet | string(60) | não | Bairro (Local de Retirada). Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| cEstadoOdRet | string(2) | não | Estado (Local de Retirada). Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| cCidadeOdRet | string(40) | não | Cidade (Local de Retirada). Utilize o padrão: CIDADE (UF), como no exemplo: "SAO PAULO (SP)" Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. Utilize a tag "cCod" do método "PesquisarCidades" da API /api/v1/geral/cidades/ para obter essa informação. |
| cCEPOdRet | string(10) | não | CEP (Local de Retirada). Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| cSepararEnderecoOdRet | string(1) | não | Separar endereço. Valores possível S ou N, sendo N o padrão. Quando igual S separa do endereço o número o e complemento, caso existirem. |
| cTelefoneOdRet | string(15) | não | Telefone (Local de Retirada). Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |

### parcela

Dados da parcela.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| numero_parcela | integer | não | Número da Parcela. Informação localizada na Aba "Parcelas" do Pedido de Venda. Obrigatório em cada parcela, até 999. |
| valor | decimal | não | Valor da Parcela. Informação localizada na Aba "Parcelas" do Pedido de Venda. Obrigatório em cada parcela. |
| percentual | decimal | não | Percentual da Parcela. Informação localizada na Aba "Parcelas" do Pedido de Venda. Obrigatório em cada parcela. |
| data_vencimento | string(10) | não | Data de Vencimento da Parcela. Informação localizada na Aba "Parcelas" do Pedido de Venda. Obrigatória em cada parcela (dd/mm/aaaa). |
| quantidade_dias | integer | não | Quantidade de dias até o vencimento da parcela. Informação localizada na Aba "Parcelas" do Pedido de Venda. |
| tipo_documento | string(5) | não | Tipo de Documento. Informação localizada na Aba "Parcelas" do Pedido de Venda. Pode ser: 13S 13o. Salário 99999 Outros ACO Acordo ACOB Acordo - Boleto ACOT Acordo - Transferência ADI Adiantamento ANT Antecipação APL Aplicação APO Apólice APOR Aporte ASS Assinatura BIL Bilhete BOL Boleto BOLV Boleto à Vista BONUS Bonus CAP Capitalização CART Carteira CF Cupom Fiscal CHD Cheque Devolvido CHP Cheque Pré CHQ Cheque CHT Cheque de Terceiros CNT Crédito em Conta COB Cobrança COM Comissão CON Convênios CONC Cobrança de Concessionária COND Condicional CONS Consignado CONSO Consórcio CRC Cartão de Crédito CRD Cartão de Débito CRE Crediário CRP Cartão Pré-Pago CRT Cartão CRTO Cartório CTE CT-e CTR Contrato CUSJ Custos Judiciais DACTE DACTE DAE DAE DAJE DAJE DAM DAM DANFE DANFE DAR DAR DARE DARE DARJ DARJ DARM DARM DAS DAS DDA DDA DEB Débito em Conta DEBA Débito Automático DEP Depósito DEV Devolução DFE Documento Fiscal Equivalente DIN Dinheiro DLC Distribuição de Lucros DNF Documento não fiscal DNFSE DANFSE DOA Doação DOC DOC DPVAT DPVAT DRF DARF DUA DUA DUAM DUAM DUP Duplicata EMP Empréstimo ENC Encargos ETAR Estorno de Tarifa FAT Fatura FER Férias FIA Fiado FIN Financiamento FPGT Folha de Pagamento GAR Garantia GARE GARE GNRE GNRE GPS GPS GRCS GRCS GRCSU GRCSU GRF Guia de Recolhimento do FGTS GRU GRU GUIA Guia de Recolhimento HOL Holerite IMP Imposto INV Invoice IPTU IPTU IPVA IPVA JUROS Juros Limite MED Medição MULTA Multas MUTUO Mútuo NC Nota de Crédito ND Nota de Débito NF Nota Fiscal NF3E Nota Fiscal de Energia Elétrica Eletrônica NFA Nota Fiscal de Abastecimento NFC Nota Fiscal de Consumidor NFCE Nota Fiscal de Consumidor Eletrônica NFD Nota Fiscal de Devolução NFE Nota Fiscal Eletrônica NFEE Nota Fiscal Energia Elétrica NFS Nota Fiscal de Serviço NFST Nota Fiscal de Telecomunicações NFSTM Nota Fiscal de Serviço Tomado PDD PDD PED Pedido PEN Pensão Alimentícia PER Permuta PIX Pix PROF Proforma Invoice PROL Pro-Labore PROT Protesto PROV Provisão REC Recibo REE Reembolso REND Rendimentos RES Resgate RET Rescisão Trabalhista RPA RPA SAN Sangria SAQ Saque SUP Suprimento TAR Tarifa TED TED TFE Taxa de Fiscalização de Estabelecimentos TIC Ticket TID Título Descontado TRA Transferência TRAV Transferência à Vista TRLAV Licenciamento TX Taxa VIST A Vista VOU Voucher WSITE Website Listagem completa dispon"ivel na API: /api/v1/ger |
| meio_pagamento | string(100) | não | Meio de Pagamento - Utilizado apenas para emissão de NF-e (campo "tPag" do XML). Esse campo indica como a parcela da nota será paga. Informação localizada na Aba "Parcelas" do Pedido de Venda. Caso informado na estrutura "informacoes_adicionais" grava o valor como padrão para todas as parcelas geradas na integração que não tiverem esse campo preenchido a partir da estrutura "parcela". Pode ser: 01 Dinheiro 02 Cheque 03 Cartão de Crédito 04 Cartão de Débito 05 Crédito Loja 10 Vale Alimentação 11 Vale Refeição 12 Vale Presente 13 Vale Combustível 15 Boleto Bancário 16 Depósito Bancário 17 Pagamento Instantâneo (PIX) 18 Transferência bancária, Carteira Digital 19 Programa de fidelidade, Cashback, Crédito Virtual. 90 Sem Pagamento 99 Outros Listagem completa disponível na API: /api/v1/geral/meiospagamento/ Também aceita "14". |
| descr_meio_pagamento | text | não | Descrição do Meio de Pagamento - Utilizado apenas para emissão de NF-e (campo "xPag" do XML). Esse campo precisa ser informado quando a tag "meio_pagamento" for igual a 99 (Outros). Informação localizada na Aba "Parcelas" do Pedido de Venda. Caso informado na estrutura "informacoes_adicionais" grava o valor como padrão para todas as parcelas geradas na integração que não tiverem esse campo preenchido a partir da estrutura "parcela". |
| nsu | string(100) | não | Número Sequencial Único NSU - Para identificar vendas por cartões ou TransactionID TID - Para identificar vendas de comercio eletrônico. Caso informado na estrutura "informacoes_adicionais" grava o valor como padrão para todas as parcelas geradas na integração que não tiverem esse campo preenchido a partir da estrutura "parcela". |
| nao_gerar_boleto | string(1) | não | Indica se o boleto não deve ser gerado para a(s) parcela(s) ao emitir a nota fiscal. Informe "S" para não gerar o boleto. O padrão é "N". Quando informado dentro do tag "cabecalho", aplica-se como valor padrão para todas as parcelas, caso não seja especificado individualmente em cada uma. Quando informado dentro da tag "lista_parcelas", aplica-se individualmente para cada parcela (tem prioridade sobre o valor informado no cabeçalho). Informação localizada na Aba "Parcelas" do Pedido de Venda. |
| parcela_adiantamento | string(1) | não | Está é uma parcela de Adiantamento do Cliente. Informe "S" para indicar que é uma parcela de adiantamento. O padrão é "N". Informação localizada na Aba "Parcelas" do Pedido de Venda. Com "S", informe categoria_adiantamento e conta_corrente_adiantamento (conta do tipo adiantamento). Com "N", deixe os dois vazios. |
| categoria_adiantamento | string(20) | não | Código da Categoria para o Adiantamento. Será utilizada na conta a receber que representa o adiantamento desta parcela. Informação localizada na Aba "Parcelas" do Pedido de Venda. Use uma categoria de receita, ativa e que não seja totalizadora. |
| conta_corrente_adiantamento | integer | não | Conta Corrente de Adiantamento. Informação localizada na Aba "Parcelas" do Pedido de Venda. |
| bandeira | string(2) | não | Código da Bandeira da operadora de cartão. |
| cnpj_fin | string(20) | não | Informar o CNPJ da instituição de pagamento, adquirente ou subadquirente. Precisa ser um CNPJ válido (14 dígitos). |

### parcelaArray

Este parâmetro é um array do tipo parcela

Lista de parcela

### pedido_venda_produto

Cadastro de Pedido de Venda

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cabecalho | cabecalho | não | Informações do cabeçalho do pedido. |
| departamentos | departamentosArray | não | Dados da Aba "Departamentos" do Pedido de Venda. |
| frete | frete | não | Dados da Aba "Frete e Outras Despesas" do Pedido de Venda. |
| informacoes_adicionais | informacoes_adicionais | não | Dados da Aba "Informações Adicionais" do Pedido de Venda. O cenário de impostos do pedido fica em cabecalho.codigo_cenario_impostos. |
| lista_parcelas | lista_parcelas | não | Dados da Aba "Parcelas" do Pedido de Venda. Para todos os outros códigos o preenchimento é automático - Não informar essa estrutura. Use esta estrutura com cabecalho.codigo_parcela "999". Ao enviá-la, o pedido passa a usar "999" e qtde_parcelas igual ao número de parcelas enviadas. |
| observacoes | observacoes | não | Dados da Aba "Observações" do Pedido de Venda. |
| det | detArray | não | Dados da Aba "Itens da Venda" do Pedido de Venda. Até 700 itens na inclusão e até 600 na alteração. |
| market_place | market_place | não | Dados para o Market Place. Usado só na gravação: não volta em ConsultarPedido nem em ListarPedidos. |
| total_pedido | total_pedido | não | Valores totais do pedido. |
| infoCadastro | infoCadastro | não | Informações complementares do pedido. |
| exportacao | exportacao | não | Dados da exportacao |
| lancamentos | lancamentosArray | não | Lançamentos no Conta Corrente relacionados ao Pedido de Vendas taxas,entre outros). Usado só na gravação: não volta em ConsultarPedido nem em ListarPedidos. |
| agropecuario | agropecuario | não | Receituário ou guia de trânsito do produto agropecuário. Informe cNumReceita ou nTipoGuia, um dos dois. Usado só na gravação: não volta em ConsultarPedido nem em ListarPedidos. |

### pedido_venda_produtoArray

Este parâmetro é um array do tipo pedido_venda_produto

Lista de pedido_venda_produto

### pedido_venda_produto_response

AlterarPedidoVenda Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_pedido | integer | não | ID do pedido do venda. Esse campo não é exibido na tela do Pedido de Vendas. É uma informação interna, utilizada apenas nas APIs. Na inclusão, o valor enviado é desconsiderado: o código é atribuído automaticamente e devolvido na resposta do IncluirPedido. |
| codigo_pedido_integracao | string(60) | não | Código de integração do pedido de venda. Preencha esse campo com o código do pedido no aplicativo que você está integração com o Omie. A função dele é servir como uma mapa de relacionamento entre as aplicações. Ao realizar uma consulta/listagem de pedidos você conseguirá ver a relação entre o id do pedido gerado no Omie e o código de pedido existente em sua aplicação. Obrigatório na inclusão, com até 20 caracteres, e único: um código que já existe é recusado. |
| codigo_status | string(4) | não | Código do Status do Pedido de Venda. Vem "0" quando o pedido foi gravado. |
| descricao_status | text | não | Descrição do status. |
| numero_pedido | string(15) | não | Número do pedido de venda. Esse é o número do pedido de venda no Omie, que é gerado automaticamente e exibido na tela. Atribuído automaticamente na inclusão. Em AlterarPedidoVenda, localize o pedido por codigo_pedido ou codigo_pedido_integracao; a alteração recusa esta tag. |

### pis_padrao

PIS.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cod_sit_trib_pis | string(2) | não | CST do PIS, 2 dígitos, conferido na tabela de CST do PIS. |
| tipo_calculo_pis | string(1) | não | Tipo de cálculo do PIS, 1 caractere, conferido na tabela do imposto. |
| base_pis | decimal | não | Base de cálculo do imposto deste grupo. Não aceita valor negativo. |
| aliq_pis | decimal | não | Alíquota (%) do imposto deste grupo. Não aceita valor negativo. |
| qtde_unid_trib_pis | decimal | não | Quantidade tributada do imposto deste grupo. Não aceita valor negativo. |
| valor_unid_trib_pis | decimal | não | Valor por unidade tributada do imposto deste grupo. Não aceita valor negativo. |
| valor_pis | decimal | não | Valor do PIS. |

### pis_st

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cod_sit_trib_pis_st | string(2) | não | CST do PIS (2 dígitos). É o mesmo campo de pis_padrao.cod_sit_trib_pis: informe o mesmo valor nos dois. |
| tipo_calculo_pis_st | string(1) | não | Tipo de cálculo do PIS ST, 1 caractere, conferido na tabela do imposto. |
| base_pis_st | decimal | não | Base de cálculo do imposto deste grupo. Não aceita valor negativo. |
| aliq_pis_st | decimal | não | Alíquota (%) do imposto deste grupo. Não aceita valor negativo. |
| qtde_unid_trib_pis_st | decimal | não | Quantidade tributada do imposto deste grupo. Não aceita valor negativo. |
| valor_unid_trib_pis_st | decimal | não | Valor por unidade tributada do imposto deste grupo. Não aceita valor negativo. |
| margem_pis_st | decimal | não | Margem de valor agregado do imposto deste grupo. Não aceita valor negativo. |
| valor_pis_st | decimal | não | Valor do imposto deste grupo. Não aceita valor negativo. |

### produto

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_produto | integer | não | ID do Produto. Esse campo não é exibido na tela do Pedido de Vendas. É uma informação interna, utilizada apenas nas APIs. Utilize a tag "codigo_produto" do método "ListarProdutos" da API /api/v1/geral/produtos/ para obter essa informação. Para produto com variações, informe o código da variação. |
| codigo_produto_integracao | string(60) | não | Código de integração do Produto. Esse campo deve ser informado apenas se você incluiu o produto via API e informou um código de integração para o produto. Do contrário, informe sempre a tag "codigo_produto". |
| codigo | string(60) | não | Código do Produto exibido na tela do Pedido de Vendas. |
| descricao | string(120) | não | Descrição do Produto. |
| cfop | string(10) | não | CFOP - Código Fiscal de Operações e Prestações. Utilize a tag "nCodigo" do método "ListarCFOP" da API /api/v1/produtos/cfop/ para obter essa informação. Aceita com ou sem ponto ("5102" ou "5.102"). |
| ncm | string(13) | não | NCM - Nomenclatura Comum do Mercosul Utilize a tag "cCodigo" do método "ListarNCM" da API /api/v1/produtos/ncm/ para obter essa informação. |
| ean | string(14) | não | EAN - European Article Number |
| unidade | string(6) | não | Unidade. Utilize a tag "codigo" do método "ListarUnidades" da API /api/v1/geral/unidade/ para obter essa informação. |
| quantidade | decimal | não | Quantidade No método de devolução de pedido: Caso não seja preenchida será feita a devolução integral do produto. Maior que zero, até 999999999999. |
| valor_unitario | decimal | não | Valor Únitário Maior que zero, com até 11 dígitos inteiros e 6 decimais. |
| codigo_tabela_preco | integer | não | Código da tabela de preço. (Interno, utilizado apenas na integração via API, não é exibido na tela). Deve ser informada opcionalmente, caso a tabela de preços esteja configurada no Omie. |
| valor_mercadoria | decimal | não | Valor da Mercadoria |
| tipo_desconto | string(1) | não | Tipo de Desconto. Informe "V" (valor) ou "P" (percentual). É exigido quando percentual_desconto ou valor_desconto é enviado. Com desconto no cabecalho (tipo_desconto_pedido), deixe os campos de desconto do item vazios. |
| percentual_desconto | decimal | não | Percentual de Desconto. |
| valor_desconto | decimal | não | Valor do Desconto Até o valor de quantidade × valor_unitario. |
| valor_deducao | decimal | não | Valor da Dedução |
| valor_icms_desonerado | decimal | não | Valor do ICMS desonerado |
| motivo_icms_desonerado | string(2) | não | Código do Motivo de desoneração do ICMS Códigos válidos para desoneração do ICMS 01 Táxi 03 Produtor Agropecuário 04 Frotista/Locadora 05 Diplomático/Consular 06 Utilitários e Motocicletas da Amazônia Ocidental e Áreas de Livre Comércio (Resolução 714/88 e 790/94 ? CONTRAN e suas alterações) 07 SUFRAMA 08 Venda a Órgão Público 09 Outros. (NT 2011/004) 10 Deficiente Condutor (Convênio ICMS 38/12) 11 Deficiente Não Condutor (Convênio ICMS 38/12) 16 Olimpíadas Rio 2016 90 Solicitado pelo Fisco |
| valor_total | decimal | não | Valor Total. |
| indicador_escala | string(1) | não | Indicador de Produção em Escala Relevante. Pode ser: "S" para Produzido em Escala Relevante. "N" para Produzido em Escala NÃO Relevante. |
| cnpj_fabricante | string(20) | não | CNPJ do Fabricante da Mercadoria. |
| kit | string(1) | não | Indica se o produto é um kit |
| componente_kit | string(1) | não | Indica se o produto é um componente de um kit |
| codigo_item_kit | integer | não | ID do Item do kit (pai) que o componente pertence |
| reservado | string(1) | não | (S/N) Indica se o estoque do produto será reservado. |

### produto_simul

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_produto | integer | não | ID do Produto. Esse campo não é exibido na tela do Pedido de Vendas. É uma informação interna, utilizada apenas nas APIs. Utilize a tag "codigo_produto" do método "ListarProdutos" da API /api/v1/geral/produtos/ para obter essa informação. Para produto com variações, informe o código da variação. |
| codigo_produto_integracao | string(60) | não | Código de integração do Produto. Esse campo deve ser informado apenas se você incluiu o produto via API e informou um código de integração para o produto. Do contrário, informe sempre a tag "codigo_produto". |
| codigo_item_integracao | string(30) | não | Código de Integração do Item do Pedido de Venda. Informe a identificação do Item do Pedido de Venda. Caso você não tenha essa informação no seu aplicativo, informe o número sequencial de cada item do pedido. Informa de 1 a 199. Obrigatório em cada item na inclusão, com até 30 caracteres. Na alteração, identifica o item quando codigo_item não é enviado. Vazio junto com codigo_item é aceito na alteração, como o ConsultarPedido devolve o item incluído pela tela. |
| quantidade | decimal | não | Quantidade No método de devolução de pedido: Caso não seja preenchida será feita a devolução integral do produto. Maior que zero, até 999999999999. |
| valor_unitario | decimal | não | Valor Únitário Maior que zero, com até 11 dígitos inteiros e 6 decimais. |
| valor_desconto | decimal | não | Valor do Desconto Até o valor de quantidade × valor_unitario. |

### produto_simul_resp

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_produto | integer | não | ID do Produto. Esse campo não é exibido na tela do Pedido de Vendas. É uma informação interna, utilizada apenas nas APIs. Utilize a tag "codigo_produto" do método "ListarProdutos" da API /api/v1/geral/produtos/ para obter essa informação. Para produto com variações, informe o código da variação. |
| codigo_produto_integracao | string(60) | não | Código de integração do Produto. Esse campo deve ser informado apenas se você incluiu o produto via API e informou um código de integração para o produto. Do contrário, informe sempre a tag "codigo_produto". |
| codigo_item_integracao | string(30) | não | Código de Integração do Item do Pedido de Venda. Informe a identificação do Item do Pedido de Venda. Caso você não tenha essa informação no seu aplicativo, informe o número sequencial de cada item do pedido. Informa de 1 a 199. Obrigatório em cada item na inclusão, com até 30 caracteres. Na alteração, identifica o item quando codigo_item não é enviado. Vazio junto com codigo_item é aceito na alteração, como o ConsultarPedido devolve o item incluído pela tela. |
| codigo_item_kit | integer | não | ID do Item do kit (pai) que o componente pertence |
| quantidade | decimal | não | Quantidade No método de devolução de pedido: Caso não seja preenchida será feita a devolução integral do produto. Maior que zero, até 999999999999. |
| valor_unitario | decimal | não | Valor Únitário Maior que zero, com até 11 dígitos inteiros e 6 decimais. |
| valor_desconto | decimal | não | Valor do Desconto Até o valor de quantidade × valor_unitario. |
| valor_icms_desonerado | decimal | não | Valor do ICMS desonerado |
| motivo_icms_desonerado | string(2) | não | Código do Motivo de desoneração do ICMS Códigos válidos para desoneração do ICMS 01 Táxi 03 Produtor Agropecuário 04 Frotista/Locadora 05 Diplomático/Consular 06 Utilitários e Motocicletas da Amazônia Ocidental e Áreas de Livre Comércio (Resolução 714/88 e 790/94 ? CONTRAN e suas alterações) 07 SUFRAMA 08 Venda a Órgão Público 09 Outros. (NT 2011/004) 10 Deficiente Condutor (Convênio ICMS 38/12) 11 Deficiente Não Condutor (Convênio ICMS 38/12) 16 Olimpíadas Rio 2016 90 Solicitado pelo Fisco |
| valor_total | decimal | não | Valor Total. |
| cfop | string(10) | não | CFOP - Código Fiscal de Operações e Prestações. Utilize a tag "nCodigo" do método "ListarCFOP" da API /api/v1/produtos/cfop/ para obter essa informação. Aceita com ou sem ponto ("5102" ou "5.102"). |

### pvpAlterarPedFatRequest

AlterarPedFaturado Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_pedido | integer | não | ID do pedido do venda. Esse campo não é exibido na tela do Pedido de Vendas. É uma informação interna, utilizada apenas nas APIs. Na inclusão, o valor enviado é desconsiderado: o código é atribuído automaticamente e devolvido na resposta do IncluirPedido. |
| codigo_pedido_integracao | string(60) | não | Código de integração do pedido de venda. Preencha esse campo com o código do pedido no aplicativo que você está integração com o Omie. A função dele é servir como uma mapa de relacionamento entre as aplicações. Ao realizar uma consulta/listagem de pedidos você conseguirá ver a relação entre o id do pedido gerado no Omie e o código de pedido existente em sua aplicação. Obrigatório na inclusão, com até 20 caracteres, e único: um código que já existe é recusado. |
| numero_pedido | string(15) | não | Número do pedido de venda. Esse é o número do pedido de venda no Omie, que é gerado automaticamente e exibido na tela. Atribuído automaticamente na inclusão. Em AlterarPedidoVenda, localize o pedido por codigo_pedido ou codigo_pedido_integracao; a alteração recusa esta tag. |
| codigo_rastreio | string(500) | não | Código de Rastreio da Entrega do Pedido de Venda. Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. |
| link_rastreio | string(300) | não | Link de Rastreio da Entrega do Pedido de Venda. Informação interna pode ser visualizada e consultada via API '/api/v1/produtos/pedido/'. |
| previsao_entrega | string(10) | não | Previsão de entrega do Pedido de Venda Informação localizada na Aba "Frete e Outras Despesas" do Pedido de Venda. |
| obs_venda | text | não | Observações da venda (elas não serão exibidas na Nota Fiscal). Informação localizada na Aba "Observações" do Pedido de Venda. Use o caractere "\|" para quebrar linha. |
| codVend | integer | não | Código do Vendedor. Informação localizada no cabeçalho do Pedido de Venda. Utilize a tag "codigo" do método "ListarVendedores" da API /api/v1/geral/vendedores/ para obter essa informação. |
| codProj | integer | não | Código do Projeto. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. Utilize a tag "codigo" do método "ListarProjetos" da API /api/v1/geral/projetos/ para obter essa informação. |
| codigo_categoria | string(20) | não | Código da categoria. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. Utilize a tag "codigo" do método "ListarCategorias" da API /api/v1/geral/categorias/ para obter essa informação. Use uma categoria de receita, ativa e que não seja totalizadora. |
| codigo_conta_corrente | integer | não | Código da Conta Corrente. Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. Utilize a tag "codigo" do método "PesquisarContaCorrente" da API /api/v1/geral/contacorrente/ para obter essa informação. Obrigatório na inclusão, exceto em pedido com origem_pedido "MLV". |

### pvpAlterarPedFatResponse

AlterarPedFaturado Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_pedido | integer | não | ID do pedido do venda. Esse campo não é exibido na tela do Pedido de Vendas. É uma informação interna, utilizada apenas nas APIs. Na inclusão, o valor enviado é desconsiderado: o código é atribuído automaticamente e devolvido na resposta do IncluirPedido. |
| codigo_pedido_integracao | string(60) | não | Código de integração do pedido de venda. Preencha esse campo com o código do pedido no aplicativo que você está integração com o Omie. A função dele é servir como uma mapa de relacionamento entre as aplicações. Ao realizar uma consulta/listagem de pedidos você conseguirá ver a relação entre o id do pedido gerado no Omie e o código de pedido existente em sua aplicação. Obrigatório na inclusão, com até 20 caracteres, e único: um código que já existe é recusado. |
| numero_pedido | string(15) | não | Número do pedido de venda. Esse é o número do pedido de venda no Omie, que é gerado automaticamente e exibido na tela. Atribuído automaticamente na inclusão. Em AlterarPedidoVenda, localize o pedido por codigo_pedido ou codigo_pedido_integracao; a alteração recusa esta tag. |
| codigo_status | string(4) | não | Código do Status do Pedido de Venda. Vem "0" quando o pedido foi gravado. |
| descricao_status | text | não | Descrição do status. |

### pvpConsultarRequest

ConsultarPedido Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_pedido | integer | não | ID do pedido do venda. Esse campo não é exibido na tela do Pedido de Vendas. É uma informação interna, utilizada apenas nas APIs. Na inclusão, o valor enviado é desconsiderado: o código é atribuído automaticamente e devolvido na resposta do IncluirPedido. |
| codigo_pedido_integracao | string(60) | não | Código de integração do pedido de venda. Preencha esse campo com o código do pedido no aplicativo que você está integração com o Omie. A função dele é servir como uma mapa de relacionamento entre as aplicações. Ao realizar uma consulta/listagem de pedidos você conseguirá ver a relação entre o id do pedido gerado no Omie e o código de pedido existente em sua aplicação. Obrigatório na inclusão, com até 20 caracteres, e único: um código que já existe é recusado. |
| numero_pedido | string(15) | não | Número do pedido de venda. Esse é o número do pedido de venda no Omie, que é gerado automaticamente e exibido na tela. Atribuído automaticamente na inclusão. Em AlterarPedidoVenda, localize o pedido por codigo_pedido ou codigo_pedido_integracao; a alteração recusa esta tag. |

### pvpConsultarResponse

ConsultarPedido Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pedido_venda_produto | pedido_venda_produto | não | Cadastro de Pedido de Venda |

### pvpDevolverRequest

DevolverPedido Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_pedido | integer | não | ID do pedido do venda. Esse campo não é exibido na tela do Pedido de Vendas. É uma informação interna, utilizada apenas nas APIs. Na inclusão, o valor enviado é desconsiderado: o código é atribuído automaticamente e devolvido na resposta do IncluirPedido. |
| codigo_pedido_integracao | string(60) | não | Código de integração do pedido de venda. Preencha esse campo com o código do pedido no aplicativo que você está integração com o Omie. A função dele é servir como uma mapa de relacionamento entre as aplicações. Ao realizar uma consulta/listagem de pedidos você conseguirá ver a relação entre o id do pedido gerado no Omie e o código de pedido existente em sua aplicação. Obrigatório na inclusão, com até 20 caracteres, e único: um código que já existe é recusado. |
| itens | itens | não | Informações dos itens que serão devolvidos. Caso essa tag não seja preenchida será realizado a devolução integral de todos os itens do pedido. |
| cCodStatus | string(4) | não | Vem "0" quando a devolução foi registrada. |
| cDesStatus | text nIdDevolucao integer | não | ID da devolução. |
| nIdMotivDevol | integer | não | ID do motivo da devolução. Opcional no registro da devolução, porém exigido no faturamento. Se não for informado aqui, o motivo terá que ser preenchido na tela antes de chamar o FaturarDevolucao. A lista de motivos disponíveis está em: /api/v1/geral/motivodevolucao/ |

### pvpDevolverResponse

DevolverPedido Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodStatus | string(4) | não | Vem "0" quando a devolução foi registrada. |
| cDesStatus | text nIdDevolucao integer | não | ID da devolução. |
| cNumeroDevolucao | string(15) | não | Número do documento da devolução gerada, como aparece na tela. |

### pvpExcluirRequest

ExcluirPedido Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_pedido | integer | não | ID do pedido do venda. Esse campo não é exibido na tela do Pedido de Vendas. É uma informação interna, utilizada apenas nas APIs. Na inclusão, o valor enviado é desconsiderado: o código é atribuído automaticamente e devolvido na resposta do IncluirPedido. |
| codigo_pedido_integracao | string(60) | não | Código de integração do pedido de venda. Preencha esse campo com o código do pedido no aplicativo que você está integração com o Omie. A função dele é servir como uma mapa de relacionamento entre as aplicações. Ao realizar uma consulta/listagem de pedidos você conseguirá ver a relação entre o id do pedido gerado no Omie e o código de pedido existente em sua aplicação. Obrigatório na inclusão, com até 20 caracteres, e único: um código que já existe é recusado. |

### pvpExcluirResponse

ExcluirPedido Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_pedido | integer | não | ID do pedido do venda. Esse campo não é exibido na tela do Pedido de Vendas. É uma informação interna, utilizada apenas nas APIs. Na inclusão, o valor enviado é desconsiderado: o código é atribuído automaticamente e devolvido na resposta do IncluirPedido. |
| codigo_pedido_integracao | string(60) | não | Código de integração do pedido de venda. Preencha esse campo com o código do pedido no aplicativo que você está integração com o Omie. A função dele é servir como uma mapa de relacionamento entre as aplicações. Ao realizar uma consulta/listagem de pedidos você conseguirá ver a relação entre o id do pedido gerado no Omie e o código de pedido existente em sua aplicação. Obrigatório na inclusão, com até 20 caracteres, e único: um código que já existe é recusado. |
| numero_pedido | string(15) | não | Número do pedido de venda. Esse é o número do pedido de venda no Omie, que é gerado automaticamente e exibido na tela. Atribuído automaticamente na inclusão. Em AlterarPedidoVenda, localize o pedido por codigo_pedido ou codigo_pedido_integracao; a alteração recusa esta tag. |
| codigo_status | string(4) | não | Código do Status do Pedido de Venda. Vem "0" quando o pedido foi gravado. |
| descricao_status | text | não | Descrição do status. |

### pvpListarRequest

ListarPedidos Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Página devolvida. |
| registros_por_pagina | integer | não | Até 100 pedidos por página (padrão 100); valor acima de 100 vira 100. |
| apenas_importado_api | string(1) | não | Com "S", traz só os pedidos incluídos pela API (cabecalho.importado_api "S"). Aceita "S" ou "N". |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. Os pedidos saem sempre em ordem de codigo_pedido. |
| filtrar_por_data_de | string(10) | não | Data de inclusão ou de alteração do pedido (dd/mm/aaaa). Sem filtrar_apenas_inclusao/alteracao, traz os pedidos incluídos ou alterados no período. Informe as duas datas: só com a inicial, o filtro vai até hoje; só com a final, fica restrito a esse dia (ou de hoje até ela, se for futura). |
| filtrar_por_data_ate | string(10) | não | Data de inclusão ou de alteração do pedido (dd/mm/aaaa). Sem filtrar_apenas_inclusao/alteracao, traz os pedidos incluídos ou alterados no período. Informe as duas datas: só com a inicial, o filtro vai até hoje; só com a final, fica restrito a esse dia (ou de hoje até ela, se for futura). |
| filtrar_por_hora_de | string(8) | não | Filtra os registros a partir da hora específicada. Vale junto com filtrar_por_data_de e filtrar_por_data_ate. |
| filtrar_por_hora_ate | string(8) | não | Filtra os registros até a hora específicada. Vale junto com filtrar_por_data_de e filtrar_por_data_ate. |
| filtrar_apenas_inclusao | string(1) | não | Com "S", filtrar_por_data_de/ate considera só a data de inclusão. Padrão "N". |
| filtrar_apenas_alteracao | string(1) | não | Com "S", filtrar_por_data_de/ate considera só a data de alteração. Padrão "N". |
| filtrar_por_cliente | integer | não | Filtra os registros do cliente específicado. É o cabecalho.codigo_cliente do pedido (codigo_cliente_omie do ListarClientes). |
| filtrar_por_vendedor | integer | não | Filtra os registros do vendedor específicado. É o informacoes_adicionais.codVend do pedido. |
| filtrar_por_projeto | integer | não | Filtra os registros do projeto específicado. É o informacoes_adicionais.codProj do pedido. |
| etapa | string(2) | não | Etapa do pedido de venda. Esse campo indica em que coluna o pedido de venda irá figurar no processo de faturamento do Omie. Utilize a tag "codigo" do método "ListarEtapasFaturamento" da API /api/v1/produtos/etapafat/ para obter essa informação. Os valores são fixos, mas as descrições (funções atribuídas a cada coluna pode mudar. A API irá indicar a descrição de cada coluna. Os valores disponíveis para esse campo podem ser: "10" - Primeira coluna "20" - Segunda coluna "30" - Terceira coluna "40" - Quarta coluna "50" - Faturar. Na inclusão e na alteração, aceita "10", "20", "30", "40", "50", "70" ou "80" ("00" quando a empresa usa orçamento), e a etapa precisa estar ativa nas etapas de faturamento. Sem etapa, o pedido nasce na "10" (ou "00"). |
| numero_pedido_de | integer | não | Filtra os registros a partir do número do pedido específicado. Informando só um dos dois, o outro limite fica em aberto. |
| numero_pedido_ate | integer | não | Filtra os registros até o número do pedido específicado. Informando só um dos dois, o outro limite fica em aberto. |
| apenas_resumo | string(1) | não | Exibir apenas o resumo do pedido de vendas. Preencher com "S" ou "N". Com "S", cada pedido traz cabecalho, frete, informacoes_adicionais, observacoes, infoCadastro e exportacao; det, lista_parcelas, total_pedido e departamentos ficam de fora. |
| data_previsao_de | string(10) | não | Data de Previsão do faturamento inicio. Informe as duas datas: só com a inicial, o filtro vai até hoje; só com a final, fica restrito a esse dia (ou de hoje até ela, se for futura). |
| data_previsao_ate | string(10) | não | Data de Previsão do faturamento final. Informe as duas datas: só com a inicial, o filtro vai até hoje; só com a final, fica restrito a esse dia (ou de hoje até ela, se for futura). |
| data_faturamento_de | string(10) | não | Data de Faturamento inicial. É a data de infoCadastro.dFat. Informe as duas datas: só com a inicial, o filtro vai até hoje; só com a final, fica restrito a esse dia (ou de hoje até ela, se for futura). |
| data_faturamento_ate | string(10) | não | Data de Faturamento final. É a data de infoCadastro.dFat. Informe as duas datas: só com a inicial, o filtro vai até hoje; só com a final, fica restrito a esse dia (ou de hoje até ela, se for futura). |
| data_emissao_de | string(10) | não | DEPRECATED Não é aplicado: use data_faturamento_de/data_faturamento_ate. |
| data_emissao_ate | string(10) | não | DEPRECATED Não é aplicado: use data_faturamento_de/data_faturamento_ate. |
| data_cancelamento_de | string(10) | não | Data de Cancelamento inicial. É a data de infoCadastro.dCan. Informe as duas datas: só com a inicial, o filtro vai até hoje; só com a final, fica restrito a esse dia (ou de hoje até ela, se for futura). |
| data_cancelamento_ate | string(10) | não | Data de Cancelamento final. É a data de infoCadastro.dCan. Informe as duas datas: só com a inicial, o filtro vai até hoje; só com a final, fica restrito a esse dia (ou de hoje até ela, se for futura). |
| status_pedido | string(100) | não | Status do Pedido. FATURADO CANCELADO AUTORIZADO DENEGADO DEVOLVIDO Cada valor corresponde ao indicador "S" em infoCadastro (faturado, cancelado, autorizado, denegado, devolvido). |
| ordem_descrescente | string(1) | não | DEPRECATED Ainda é aplicado: com "S", inverte a ordem dos pedidos dentro de cada página. |

### pvpListarResponse

ListarPedidos Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Página devolvida. |
| total_de_paginas | integer | não | Total de páginas. |
| registros | integer | não | Quantidade de pedidos nesta página. |
| total_de_registros | integer | não | Total de pedidos que atendem aos filtros. |
| pedido_venda_produto | pedido_venda_produtoArray | não | Cadastro de Pedido de Venda |

### pvpSimularImpRequest

SimularImpostos Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_cliente | integer | não | Código do cliente. Utilize a tag "codigo_cliente_omie" do método "ListarClientes" da API /api/v1/geral/clientes/ para obter essa informação. |
| cliente_simul | cliente_simul | não | Informações de cliente para simulação dos impostos. Sem codigo_cliente, informe ao menos clientes_estado, cidades_codmunibge e optante_simples_nacional. |
| codigo_cliente_integracao | string(60) | não | Código de Integração do Cliente Esse campo deve ser informado apenas se você incluiu o cliente via API e informou um código de integração para o cliente. Do contrário, informe sempre a tag "codigo_cliente". Serve para localizar o cliente na gravação. ConsultarPedido e ListarPedidos devolvem o cliente em codigo_cliente. |
| consumidor_final | string(1) | não | Nota Fiscal para Consumo Final. Informar "S" ou "N". Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| impostos_embutidos | string(1) | não | DEPRECATED Ainda é processado na inclusão e na alteração: aceita "S" ou "N" (vazio é recusado), e com "S" os itens são reajustados para os impostos ficarem embutidos no total. |
| frete_simul | frete_simul | não | Dados da Aba "Frete e Outras Despesas" do Pedido de Venda para simulação dos impostos. |
| uf_entrega | string(2) | não | Estado onde ocorrerá a entrega do produto. Só preencher esse essa informação caso a entrega do produto não seja no mesmo endereço do cadastro do cliente. |
| indPresenca | string(1) | não | Indicador de Presença da Operação. 1 - Operação presencial. 2 - Operação não presencial, pela Internet. 3 - Operação não presencial, Teleatendimento. 4 - NFC-e em operação com entrega a domicílio. 5 - Operação presencial, fora do estabelecimento. 9 - Operação não presencial, outros. Se não informado, utilizaremos automaticamente o "9 - Outros". Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. Aceita "1", "2", "3", "5" ou "9". |
| det_simul | det_simulArray | não | Dados do item do Pedido de Vendas para simulação dos impostos. |

### pvpSimularImpResponse

SimularImpostos Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_cliente | integer | não | Código do cliente. Utilize a tag "codigo_cliente_omie" do método "ListarClientes" da API /api/v1/geral/clientes/ para obter essa informação. |
| codigo_cliente_integracao | string(60) | não | Código de Integração do Cliente Esse campo deve ser informado apenas se você incluiu o cliente via API e informou um código de integração para o cliente. Do contrário, informe sempre a tag "codigo_cliente". Serve para localizar o cliente na gravação. ConsultarPedido e ListarPedidos devolvem o cliente em codigo_cliente. |
| consumidor_final | string(1) | não | Nota Fiscal para Consumo Final. Informar "S" ou "N". Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. |
| frete_simul | frete_simul | não | Dados da Aba "Frete e Outras Despesas" do Pedido de Venda para simulação dos impostos. |
| uf_entrega | string(2) | não | Estado onde ocorrerá a entrega do produto. Só preencher esse essa informação caso a entrega do produto não seja no mesmo endereço do cadastro do cliente. |
| indPresenca | string(1) | não | Indicador de Presença da Operação. 1 - Operação presencial. 2 - Operação não presencial, pela Internet. 3 - Operação não presencial, Teleatendimento. 4 - NFC-e em operação com entrega a domicílio. 5 - Operação presencial, fora do estabelecimento. 9 - Operação não presencial, outros. Se não informado, utilizaremos automaticamente o "9 - Outros". Informação localizada na Aba "Informações Adicionais" do Pedido de Venda. Aceita "1", "2", "3", "5" ou "9". |
| det_simul_resp | det_simul_respArray | não | Retorno com o detalhe do item com a simulação de impostos |

### pvpStatusRequest

StatusPedido Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_pedido | integer | não | ID do pedido do venda. Esse campo não é exibido na tela do Pedido de Vendas. É uma informação interna, utilizada apenas nas APIs. Na inclusão, o valor enviado é desconsiderado: o código é atribuído automaticamente e devolvido na resposta do IncluirPedido. |
| codigo_pedido_integracao | string(60) | não | Código de integração do pedido de venda. Preencha esse campo com o código do pedido no aplicativo que você está integração com o Omie. A função dele é servir como uma mapa de relacionamento entre as aplicações. Ao realizar uma consulta/listagem de pedidos você conseguirá ver a relação entre o id do pedido gerado no Omie e o código de pedido existente em sua aplicação. Obrigatório na inclusão, com até 20 caracteres, e único: um código que já existe é recusado. |

### pvpStatusResponse

StatusPedido Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_pedido | integer | não | ID do pedido do venda. Esse campo não é exibido na tela do Pedido de Vendas. É uma informação interna, utilizada apenas nas APIs. Na inclusão, o valor enviado é desconsiderado: o código é atribuído automaticamente e devolvido na resposta do IncluirPedido. |
| codigo_pedido_integracao | string(60) | não | Código de integração do pedido de venda. Preencha esse campo com o código do pedido no aplicativo que você está integração com o Omie. A função dele é servir como uma mapa de relacionamento entre as aplicações. Ao realizar uma consulta/listagem de pedidos você conseguirá ver a relação entre o id do pedido gerado no Omie e o código de pedido existente em sua aplicação. Obrigatório na inclusão, com até 20 caracteres, e único: um código que já existe é recusado. |
| numero_pedido | string(15) | não | Número do pedido de venda. Esse é o número do pedido de venda no Omie, que é gerado automaticamente e exibido na tela. Atribuído automaticamente na inclusão. Em AlterarPedidoVenda, localize o pedido por codigo_pedido ou codigo_pedido_integracao; a alteração recusa esta tag. |
| etapa | string(2) | não | Etapa do pedido de venda. Esse campo indica em que coluna o pedido de venda irá figurar no processo de faturamento do Omie. Utilize a tag "codigo" do método "ListarEtapasFaturamento" da API /api/v1/produtos/etapafat/ para obter essa informação. Os valores são fixos, mas as descrições (funções atribuídas a cada coluna pode mudar. A API irá indicar a descrição de cada coluna. Os valores disponíveis para esse campo podem ser: "10" - Primeira coluna "20" - Segunda coluna "30" - Terceira coluna "40" - Quarta coluna "50" - Faturar. Na inclusão e na alteração, aceita "10", "20", "30", "40", "50", "70" ou "80" ("00" quando a empresa usa orçamento), e a etapa precisa estar ativa nas etapas de faturamento. Sem etapa, o pedido nasce na "10" (ou "00"). |
| cancelada | string(1) | não | NF-e Cancelada? Devolve "S" ou "N": é o mesmo indicador de infoCadastro.cancelado do pedido. |
| faturada | string(1) | não | Indica com "S" ou "N" se o pedido já foi faturado (mesmo valor de infoCadastro.faturado). |
| ambiente | string(1) | não | Ambiente de emissão da NF-e gravado no pedido. |
| valor_total_pedido | decimal | não | Valor total do pedido. |
| ListaNfe | ListaNfeArray | não | Lista de NF-es geradas |

### pvpTrocarEtapaRequest

TrocarEtapaPedido Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_pedido | integer | não | ID do pedido do venda. Esse campo não é exibido na tela do Pedido de Vendas. É uma informação interna, utilizada apenas nas APIs. Na inclusão, o valor enviado é desconsiderado: o código é atribuído automaticamente e devolvido na resposta do IncluirPedido. |
| codigo_pedido_integracao | string(60) | não | Código de integração do pedido de venda. Preencha esse campo com o código do pedido no aplicativo que você está integração com o Omie. A função dele é servir como uma mapa de relacionamento entre as aplicações. Ao realizar uma consulta/listagem de pedidos você conseguirá ver a relação entre o id do pedido gerado no Omie e o código de pedido existente em sua aplicação. Obrigatório na inclusão, com até 20 caracteres, e único: um código que já existe é recusado. |
| numero_pedido | string(15) | não | Número do pedido de venda. Esse é o número do pedido de venda no Omie, que é gerado automaticamente e exibido na tela. Atribuído automaticamente na inclusão. Em AlterarPedidoVenda, localize o pedido por codigo_pedido ou codigo_pedido_integracao; a alteração recusa esta tag. |
| etapa | string(2) | não | Etapa do pedido de venda. Esse campo indica em que coluna o pedido de venda irá figurar no processo de faturamento do Omie. Utilize a tag "codigo" do método "ListarEtapasFaturamento" da API /api/v1/produtos/etapafat/ para obter essa informação. Os valores são fixos, mas as descrições (funções atribuídas a cada coluna pode mudar. A API irá indicar a descrição de cada coluna. Os valores disponíveis para esse campo podem ser: "10" - Primeira coluna "20" - Segunda coluna "30" - Terceira coluna "40" - Quarta coluna "50" - Faturar. Na inclusão e na alteração, aceita "10", "20", "30", "40", "50", "70" ou "80" ("00" quando a empresa usa orçamento), e a etapa precisa estar ativa nas etapas de faturamento. Sem etapa, o pedido nasce na "10" (ou "00"). |

### pvpTrocarEtapaResponse

TrocarEtapaPedido Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_pedido | integer | não | ID do pedido do venda. Esse campo não é exibido na tela do Pedido de Vendas. É uma informação interna, utilizada apenas nas APIs. Na inclusão, o valor enviado é desconsiderado: o código é atribuído automaticamente e devolvido na resposta do IncluirPedido. |
| codigo_pedido_integracao | string(60) | não | Código de integração do pedido de venda. Preencha esse campo com o código do pedido no aplicativo que você está integração com o Omie. A função dele é servir como uma mapa de relacionamento entre as aplicações. Ao realizar uma consulta/listagem de pedidos você conseguirá ver a relação entre o id do pedido gerado no Omie e o código de pedido existente em sua aplicação. Obrigatório na inclusão, com até 20 caracteres, e único: um código que já existe é recusado. |
| numero_pedido | string(15) | não | Número do pedido de venda. Esse é o número do pedido de venda no Omie, que é gerado automaticamente e exibido na tela. Atribuído automaticamente na inclusão. Em AlterarPedidoVenda, localize o pedido por codigo_pedido ou codigo_pedido_integracao; a alteração recusa esta tag. |
| codigo_status | string(4) | não | Código do Status do Pedido de Venda. Vem "0" quando o pedido foi gravado. |
| descricao_status | text | não | Descrição do status. |

### rastreabilidade

Dados da rastreabilidade do produto.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| numeroLote | string(20) | não | Número do Lote Obrigatório na inclusão quando o grupo rastreabilidade é enviado. |
| qtdeProdutoLote | decimal | não | Quantidade de Produto |
| dataFabricacaoLote | string(10) | não | Data de Fabricação/Produção Obrigatória na inclusão quando o grupo rastreabilidade é enviado (dd/mm/aaaa). |
| dataValidadeLote | string(10) | não | Data de Validade Obrigatória na inclusão quando o grupo rastreabilidade é enviado (dd/mm/aaaa). |
| codigoAgregacaoLote | string(20) | não | Código de Agregação |

### total_pedido

Valores totais do pedido.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| base_calculo_icms | decimal | não | Base de Cálculo do ICMS. |
| base_calculo_st | decimal | não | Base de cálculo da substituição tributária. |
| valor_pis | decimal | não | Valor do PIS. |
| valor_cofins | decimal | não | Valor do cofins. |
| valor_csll | decimal | não | Valor da CSLL. |
| valor_icms | decimal | não | Valor total do ICMS. |
| valor_st | decimal | não | Valor total da ST. |
| valor_inss | decimal | não | Valor do INSS. |
| valor_IPI | decimal | não | Valor do IPI. |
| valor_ir | decimal | não | Valor do IR. .Preenchimento automático - Não informar. |
| valor_iss | decimal | não | Valor do ISS. |
| valor_deducoes | decimal | não | Valor das deduções. |
| valor_descontos | decimal | não | Valor dos descontos. Na gravação, é aplicado como desconto em valor no pedido. Use este campo ou o desconto do cabecalho, um dos dois. |
| valor_mercadorias | decimal | não | valor das mercadorias. |
| valor_total_pedido | decimal | não | Valor total do pedido. |
| base_ibs_cbs | decimal | não | Valor total da base de cálculo do IBS e da CBS. |
| valor_dif_ibs_uf | decimal | não | Valor total do diferimento do IBS UF. |
| valor_ibs_uf | decimal | não | Valor total do IBS da UF. |
| valor_dif_ibs_mu | decimal | não | Valor total do diferimento do IBS do município. |
| valor_ibs_mu | decimal | não | Valor total do IBS do município. |
| valor_ibs | decimal | não | Valor total do IBS. |
| valor_dif_cbs | decimal | não | Valor total do diferimento da CBS. |
| valor_cbs | decimal | não | Valor total da CBS. |
| valor_tot_ibs_cbs_is | decimal | não | Total da NF-e com IBS/CBS/IS. |

### trib_reg

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cst_reg_ibs_cst | string(3) | não | Código da Situação Tributária do IBS e CBS (Tributação Regular). Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal atribuído ao pedido. |
| class_trib_reg | string(6) | não | Código de Classificação Tributária do IBS e CBS (Tributação Regular). Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal atribuído ao pedido. |
| aliquota_reg_ibs_uf | decimal | não | Valor da alíquota do IBS da UF na tributação regular. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal atribuído ao pedido. |
| aliquota_reg_ibs_mu | decimal | não | Valor da alíquota do IBS do Município na tributação regular. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal atribuído ao pedido. |
| aliquota_reg_cbs | decimal | não | Valor da alíquota da CBS na tributação regular. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal atribuído ao pedido. |
| valor_reg_ibs_uf | decimal | não | Valor do Tributo do IBS da UF na tributação regular. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal atribuído ao pedido. |
| valor_reg_ibs_mu | decimal | não | Valor do Tributo do IBS do Município na tributação regular. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal atribuído ao pedido. |
| valor_reg_cbs | decimal | não | Valor do Tributo da CBS na tributação regular. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme a configuração do cenário fiscal atribuído ao pedido. |

### tributavel

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cUnidTrib | string(6) | não | Unidade tributável do Item. |
| nQuantTrib | decimal | não | Quantidade tributável do item. |
| nValorTrib | decimal | não | Valor tributável do item. Calculado automaticamente: na inclusão e na alteração, envie só cUnidTrib, nQuantTrib e cEanTrib. |
| cEanTrib | string(14) | não | código EAN tributável do item. |
