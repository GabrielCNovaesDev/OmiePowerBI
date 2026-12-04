# Consultas — `NFConsultar`

> Fonte: https://app.omie.com.br/api/v1/produtos/nfconsultar/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › NF-e
- **Descrição:** Lista de NF-e emitidas
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/nfconsultar/`
- **Versão:** v1
- **Métodos:** `ConsultarNF`, `ListarNF`

## Métodos

### ConsultarNF

Consulta uma Nota Fiscal.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| nfChave | [nfChave](#nfchave) | ConsultarNF Request |

**Retorno:** nfCadastro — ConsultarNF Response

Exemplo de `param`:

```json
{
"nCodNF": 0,
"nNF": "1"
}
```

### ListarNF

Listar as Notas Fiscais cadastradas.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| nfListarRequest | [nfListarRequest](#nflistarrequest) | ListarNF Request |

**Retorno:** nfListarResponse — ListarNF Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 20,
"ordenar_por": "CODIGO"
}
```

## Tipos

### CBSTot

Grupo de Valores Totais referentes ao CBS.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| vCbs | decimal | não | Valor da CBS. |
| vCbsDif | decimal | não | Valor total do diferimento da CBS. |
| vCbsCred | decimal | não | Valor total do crédito presumido. |
| vCBCbs | decimal | não | Valor total da base de cálculo da CBS. |

### Categorias

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodigoCategoria | string(20) | não | Código do Categoria. |
| nPercentualDistribuicao | decimal | não | Percentual da distribuição. |
| nValorDistribuicao | decimal | não | Valor da distribuição. |
| nValorFixo | string(1) | não | Indica que o valor foi fixado na distribuição (S/N). |

### CategoriasArray

Este parâmetro é um array do tipo Categorias

Lista de Categorias

### Departamentos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodigoDepartamento | string(40) | não | Código do Departamento. |
| nPercentualDistribuicao | decimal | não | Percentual da distribuição. |
| nValorDistribuicao | decimal | não | Valor da distribuição. |
| nValorFixo | string(1) | não | Indica que o valor foi fixado na distribuição (S/N). |

### DepartamentosArray

Este parâmetro é um array do tipo Departamentos

Lista de Departamentos

### IBSTot

Grupo de Valores Totais referentes ao IBS.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| vIbsUf | decimal | não | Valor do IBS de competência da UF. |
| vIbsMunDif | decimal | não | Valor total do diferimento do IBS do município. |
| vIbsMun | decimal | não | Valor do IBS de competência do Município. |
| vIbsCred | decimal | não | Valor total do crédito presumido. |
| vBCIbs | decimal | não | Valor total da base de cálculo do IBS. |
| vIbsUfDif | decimal | não | Valor total do diferimento do IBS UF. |
| vIbs | decimal | não | Valor do IBS. |

### ICMSTot

Grupo de Valores Totais referentes ao ICMS.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| vBC | decimal | não | Base de Cálculo do ICMS. |
| vICMS | decimal | não | Valor de ICMS. |
| vBCST | decimal | não | Base de Cálculo do ICMS ST. |
| vST | decimal | não | Valor Total do ICMS ST. |
| vProd | decimal | não | Valor Total Bruto dos Produtos. |
| vFrete | decimal | não | Valor Total do Frete. |
| vSeg | decimal | não | Valor Total do Seguro. |
| vDesc | decimal | não | Valor do Desconto. |
| vII | decimal | não | Valor de Impostos de Importação. |
| vIPI | decimal | não | Valor de IPI. |
| vPIS | decimal | não | Valor do PIS. |
| vCOFINS | decimal | não | Valor de COFINS. |
| vOutro | decimal | não | Outras Despesas acessórias. |
| vNF | decimal | não | Valor Total da NF-e. |
| vTotTrib | decimal | não | Valor aproximado total de tributos federais, estaduais e municipais. Vem 0 quando a nota não é para consumidor final. |
| vICMSDesonerado | decimal | não | Valor do ICMS Desonerado. |
| vBCFCP | decimal | não | Base de Cálculo do Fundo de Combate a Pobreza. |
| vFCP | decimal | não | Valor do ICMS relativo ao Fundo de Combate à Pobreza (FCP) da UF de Destino. |
| vBCFCPST | decimal | não | Base de Cálculo do Fundo de Combate a Pobreza ST. |
| vFCPST | decimal | não | Valor do FCPST. |

### ISSQNtot

Grupo de Valores Totais referentes ao ISSQN.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| vServ | decimal | não | Valor Total dos Serviços sob não-incidência ou não tributados pelo ICMS. |
| vBC | decimal | não | Base de Cálculo do ICMS. |
| vISS | decimal | não | Valor de ISS. |
| vPIS | decimal | não | Valor do PIS. |
| vCOFINS | decimal | não | Valor de COFINS. |

### compl

Dados complementares da NF.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdNF | integer | não | Código da Nota Fiscal. Interno, utilizando apenas nas APIs. Para consultar esta nota no ConsultarNF, informe este valor em nCodNF. |
| nIdPedido | integer | não | Código de identificação do pedido. Interno, utilizando apenas nas APIs. É o codigo_pedido do ConsultarPedido e do ListarPedidos (produtos/pedido); com tpNF "0", é o nCodPed do pedido de compra (produtos/pedidocompra). |
| cCodCateg | string(20) | não | Código da Categoria. |
| cChaveNFe | string(44) | não | Chave da NF-e. |
| nIdReceb | integer | não | Identificação do Recebimento. Interno, utilizando apenas nas APIs. É o nIdReceb do ConsultarRecebimento (produtos/recebimentonfe); 0 quando a nota não veio de um recebimento. |
| nIdTransp | integer | não | Identificação da Transportadora. Interno, utilizando apenas nas APIs. |
| cModFrete | string(1) | não | Código da modalidade do frete. |

### det

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| prod | prod | não | Dados do item da nota. |
| nfProdInt | nfProdInt | não | Códigos do produto e do item na nota. |
| itemPedido | itemPedido | não | Dados do Item do Pedido de Venda. Vem só com cDetalhesPedido "S". |
| rastreabilidade | rastreabilidade | não | Dados específicos para rastreabilidade do produto. Vem vazio quando o item não tem lote. |

### detArray

Este parâmetro é um array do tipo det

Lista de det

### ide

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| indPag | string(1) | não | Indicador da forma de pagamento: 0 - pagamento à vista; 1 - pagamento à prazo; 2 - outros. |
| mod | text | não | Código do Modelo do Documento Fiscal: Utilizar o código 55 para identificação da NF-e, emitida em substituição ao modelo 1 ou 1A. Vem sempre 55. |
| serie | string(5) | não | Série do Documento Fiscal. Só refina a busca por nNF, cChaveNFe ou nIdPedido. |
| nNF | string(10) | não | Número do Documento Fiscal. Pode ir com ou sem zeros à esquerda. |
| dEmi | string(10) | não | Data de emissão. No formato dd/mm/aaaa, data exata. Só refina a busca por nNF, cChaveNFe ou nIdPedido. |
| hEmi | string(8) | não | Hora de Emissão. |
| dSaiEnt | string(10) | não | Data de saida. |
| hSaiEnt | string(8) | não | Hora de Saída ou da Entrada da Mercadoria/Produto. |
| tpNF | string(1) | não | Tipo de Operação: 0-entrada / 1-saída. Com nIdPedido e tpNF "0", o pedido é procurado entre os pedidos de compra recebidos. |
| tpAmb | string(1) | não | Tipo de Ambiente. Pode Ser: 1 - Produção 2 - Homologação. Vale com qualquer caminho de busca, inclusive nCodNF; vazio considera os dois ambientes. |
| finNFe | string(1) | não | Finalidade de emissão da NFe: 1 - NF-e normal 2 - NF-e complementar 3 - NF-e de ajuste 4 - NF-e de devolução. |
| dReg | string(10) | não | Data de Registro. |
| dCan | string(10) | não | Data de cancelamento. |
| dInut | string(10) | não | Data de Inutilização. |
| cDeneg | string(1) | não | S quando a NF-e foi denegada; N nos demais casos. |

### info

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dInc | string(10) | não | Data da Inclusão. |
| hInc | string(8) | não | Hora da Inclusão. |
| uInc | string(10) | não | Usuário da Inclusão. |
| dAlt | string(10) | não | Data da Alteração. |
| hAlt | string(8) | não | Hora da Alteração. |
| uAlt | string(10) | não | Usuário da Alteração. |
| cImpAPI | string(1) | não | Importado pela API. |

### itemPedido

Dados do Item do Pedido de Venda.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdItemPedido | integer | não | Id do item do Pedido de Venda. |
| cItemDevolvido | string(1) | não | Indica se o Item do Pedido de Vendas foi devolvido (S/N). Preenchido só quando a nota veio de pedido de venda. |
| nItemQtdDevolvida | decimal | não | Quantidade devolvida do Item do Pedido de Vendas. Preenchido só quando a nota veio de pedido de venda. |

### nfCadastro

ConsultarNF Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| ide | ide nfEmitInt nfEmitInt nfDestInt nfDestInt det detArray total total | não | Totais da nota, por grupo de imposto. |
| compl | compl | não | Dados complementares da NF. |
| info | info | não | Informações complementares. |
| titulos | titulosArray | não | Titulos gerados para a nota fiscal. No ListarNF, não vem com cApenasResumo "S". |
| pedido | pedido | não | Dados do pedido. Vem só com cDetalhesPedido "S" (no ListarNF, também com cApenasResumo diferente de "S"). Na nota de entrada, traz o pedido de compra ou o recebimento. |

### nfChave

ConsultarNF Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodNFInt | string(20) | não | Código de Integração da NF (DEPRECATED). Continua localizando a nota pelo código de integração; prefira nCodNF. |
| nCodNF | integer | não | Código de Identificação da NF. É o nIdNF devolvido no grupo compl por ListarNF e ConsultarNF. É o mesmo código que o ObterNfe (produtos/dfedocs) chama de nIdNfe; nesta operação ele vai sempre em nCodNF. |
| nNF | string(10) | não | Número do Documento Fiscal. Pode ir com ou sem zeros à esquerda. |
| serie | string(5) | não | Série do Documento Fiscal. Só refina a busca por nNF, cChaveNFe ou nIdPedido. |
| dEmi | string(10) | não | Data de emissão. No formato dd/mm/aaaa, data exata. Só refina a busca por nNF, cChaveNFe ou nIdPedido. |
| tpNF | string(1) | não | Tipo de Operação: 0-entrada / 1-saída. Com nIdPedido e tpNF "0", o pedido é procurado entre os pedidos de compra recebidos. |
| cChaveNFe | string(44) | não | Chave da NF-e. |
| nIdPedido | integer | não | Código de identificação do pedido. Interno, utilizando apenas nas APIs. É o codigo_pedido do ConsultarPedido e do ListarPedidos (produtos/pedido); com tpNF "0", é o nCodPed do pedido de compra (produtos/pedidocompra). |
| nIdCliente | integer | não | ID do Cliente. É o codigo_cliente_omie do ListarClientes (geral/clientes). Só refina a busca por nNF, cChaveNFe ou nIdPedido; código não cadastrado recusa a chamada. |
| cnpj_cpf | string(100) | não | CNPJ / CPF. Aceita com ou sem pontuação; é trocado pelo código do cliente e, como nIdCliente, só refina a busca. Documento inválido ou não cadastrado recusa a chamada. |
| cDetalhesPedido | string(1) | não | Exibe os detalhes do pedido que originou a Nota Fiscal. Preecher com "S" ou "N". Com "S", traz o grupo pedido e, em cada item, o grupo itemPedido. |
| tpAmb | string(1) | não | Tipo de Ambiente. Pode Ser: 1 - Produção 2 - Homologação. Vale com qualquer caminho de busca, inclusive nCodNF; vazio considera os dois ambientes. |

### nfDestInt

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCli | integer | não | Código do cliente. É o codigo_cliente_omie do ConsultarCliente (geral/clientes). |
| cCodCliInt | string(60) | não | Código de integração do cliente Fornecedor. Vem vazio nesta API; para o código de integração, consulte o ConsultarCliente com codigo_cliente_omie = nCodCli e leia codigo_cliente_integracao. |
| cRazao | string(60) | não | Razão social do cliente ou fornecedor, conforme o cadastro no ERP. |
| cnpj_cpf | string(20) | não | CNPJ ou CPF do cliente ou fornecedor, conforme o cadastro no ERP. |

### nfEmitInt

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodEmp | integer | não | Código da Empresa. |
| cCodEmpInt | string(20) | não | Código de integração da empresa. Vem vazio nesta API. |

### nfListarRequest

ListarNF Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página. O padrão é 1. |
| registros_por_pagina | integer | não | Registros por página. O limite é de 100; valor acima de 100 ou não informado é considerado como 100. |
| apenas_importado_api | string(1) | não | Informe "N" para listar todas as notas. |
| ordenar_por | string(100) | não | A lista vem sempre pelo código interno da nota (compl.nIdNF); para inverter, use ordem_decrescente "S". |
| ordem_decrescente | string(1) | não | Ordem decrescente. Com "S", do maior para o menor código interno da nota (compl.nIdNF). |
| filtrar_por_data_de | string(10) | não | Data inicial (dd/mm/aaaa) do filtro por inclusão ou alteração da nota. Só filtra com filtrar_apenas_inclusao ou filtrar_apenas_alteracao em "S". |
| filtrar_por_data_ate | string(10) | não | Data final (dd/mm/aaaa) do filtro por inclusão ou alteração da nota. Só filtra com filtrar_apenas_inclusao ou filtrar_apenas_alteracao em "S". |
| filtrar_apenas_inclusao | string(1) | não | Com "S", as datas de filtrar_por_data_de/ate filtram pela inclusão da nota (info.dInc). |
| filtrar_apenas_alteracao | string(1) | não | Com "S", as datas de filtrar_por_data_de/ate filtram pela alteração da nota (info.dAlt). Com este e filtrar_apenas_inclusao em "S", a nota precisa atender às duas. |
| filtrar_por_status | string(1) | não | Status da NF: N-Não cancelada C-Cancelada. Outro valor recusa a chamada. |
| dEmiInicial | string(10) | não | Data de Emissão inicial. No formato dd/mm/aaaa. Informada só a inicial, a final passa a ser hoje (ou a própria inicial, se for futura). |
| hEmiInicial | string(8) | não | Hora de Emissão inicial. No formato hh:mm:ss; só tem efeito com dEmiInicial ou dEmiFinal. Hora inválida é desconsiderada. |
| dEmiFinal | string(10) | não | Data de Emissão final. No formato dd/mm/aaaa. Informada só a final, a busca fica nesse dia (ou começa hoje, se a final for futura). Final anterior à inicial passa a ser igual à inicial. |
| hEmiFinal | string(8) | não | Hora de Emissão final. No formato hh:mm:ss; só tem efeito com dEmiInicial ou dEmiFinal. Hora inválida é desconsiderada. |
| dSaiEntInicial | string(10) | não | Data de Saida inicial. No formato dd/mm/aaaa. Informada só a inicial, a final passa a ser hoje (ou a própria inicial, se for futura). |
| dSaiEntFinal | string(10) | não | Data de Saida final. No formato dd/mm/aaaa. Informada só a final, a busca fica nesse dia (ou começa hoje, se a final for futura). Final anterior à inicial passa a ser igual à inicial. |
| dRegInicial | string(10) | não | Data de Registro inicial. No formato dd/mm/aaaa. Informada só a inicial, a final passa a ser hoje (ou a própria inicial, se for futura). |
| dRegFinal | string(10) | não | Data de Registro final. No formato dd/mm/aaaa. Informada só a final, a busca fica nesse dia (ou começa hoje, se a final for futura). Final anterior à inicial passa a ser igual à inicial. |
| dCanInicial | string(10) | não | Data de Cancelamento inicial. No formato dd/mm/aaaa. Informada só a inicial, a final passa a ser hoje (ou a própria inicial, se for futura). |
| dCanFinal | string(10) | não | Data de Cancelamento final. No formato dd/mm/aaaa. Informada só a final, a busca fica nesse dia (ou começa hoje, se a final for futura). Final anterior à inicial passa a ser igual à inicial. |
| dInutInicial | string(10) | não | Data de Inutilização inicial. No formato dd/mm/aaaa. Informada só a inicial, a final passa a ser hoje (ou a própria inicial, se for futura). |
| dInutFinal | string(10) | não | Data de Inutilização final. No formato dd/mm/aaaa. Informada só a final, a busca fica nesse dia (ou começa hoje, se a final for futura). Final anterior à inicial passa a ser igual à inicial. |
| tpNF | string(1) | não | Tipo de Operação: 0-entrada / 1-saída. Com nIdPedido e tpNF "0", o pedido é procurado entre os pedidos de compra recebidos. |
| tpAmb | string(1) | não | Tipo de Ambiente. Pode Ser: 1 - Produção 2 - Homologação. Vale com qualquer caminho de busca, inclusive nCodNF; vazio considera os dois ambientes. |
| cSerie | string(5) | não | Série da NF-e. Nesta listagem a série vai em cSerie; no ConsultarNF ela se chama serie. |
| nNFInicial | integer | não | Número da Nota Fiscal inicial. Informada só a inicial, vale até o último número; só a final, vale desde o número 1. |
| nNFFinal | integer | não | Número da Nota Fiscal final. Informada só a inicial, vale até o último número; só a final, vale desde o número 1. |
| cDetalhesPedido | string(1) | não | Exibe os detalhes do pedido que originou a Nota Fiscal. Preecher com "S" ou "N". Com "S", traz o grupo pedido e, em cada item, o grupo itemPedido. |
| cApenasResumo | string(1) | não | Exibe apenas a resumo da Nota Fiscal. Preencher com "S" ou "N". Com "S", a nota vem sem det, titulos e pedido; os totais continuam. Valor diferente de S ou N recusa a chamada. |
| opPedido | string(2) | não | Operação do Pedido de venda que originou a NF. Pode ser: Vendas 01 Venda de Serviço 11 Venda de Produto 12 Venda de Produto pelo PDV 13 Devolução de Venda 14 Remessa de Produto 16 Nota Complementar de Saída Compras 21 Compra de Produto 23 Devolução ao Fornecedor 24 Retorno de Remessa 26 Nota Complementar de Entrada 22 Compra de Produto (Importação) 28 Ordem de Produção. |
| cNumeroPedidoCliente | string(30) | não | Pesquisa pelo numero do Pedido do Cliente. É o numero_pedido_cliente (grupo informacoes_adicionais) do ConsultarPedido (produtos/pedido); busca o valor exato, só em pedidos de venda. |
| nIdCliente | integer | não | ID do Cliente. É o codigo_cliente_omie do ListarClientes (geral/clientes). Só refina a busca por nNF, cChaveNFe ou nIdPedido; código não cadastrado recusa a chamada. |
| cnpj_cpf | string(100) | não | CNPJ / CPF. Aceita com ou sem pontuação; é trocado pelo código do cliente e, como nIdCliente, só refina a busca. Documento inválido ou não cadastrado recusa a chamada. |
| ordem_descrescente | string(1) | não | DEPRECATED. Use ordem_decrescente. |

### nfListarResponse

ListarNF Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página. O padrão é 1. |
| total_de_paginas | integer | não | Total de páginas. |
| registros | integer | não | Notas nesta página. |
| total_de_registros | integer | não | Total de notas no filtro. |
| nfCadastro | nfCadastroArray | não | ConsultarNF Response |

### nfProdInt

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do Produto. É o codigo_produto do ConsultarProduto (geral/produtos). |
| cCodProdInt | string(60) | não | Código de Integração do produto. Vem vazio nesta API; para o código de integração, consulte o ConsultarProduto com codigo_produto = nCodProd e leia codigo_produto_integracao. |
| nCodItem | integer | não | Código do item. |
| cCodItemInt | string(20) | não | Código de Integração do Item. Vem vazio nesta API. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### pedido

Dados do pedido.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cNumPedido | string(15) | não | Número do Pedido do Venda. |
| dIncPedido | string(10) | não | Data da Inclusão do Pedido de Venda. |
| hIncPedido | string(8) | não | Hora da Inclusão do Pedido de Venda. |
| uIncPedido | string(10) | não | Usuário da Inclusão do Pedido de Venda. |
| dAltPedido | string(10) | não | Data da Alteração do Pedido de Venda. |
| hAltPedido | string(8) | não | Hora da Alteração do Pedido de Venda. |
| uAltPedido | string(10) | não | Usuário da Alteração do Pedido de Venda. |
| cCancelado | string(1) | não | Indica que o Pedido de Venda foi cancelado. |
| dCanPedido | string(10) | não | Data de Cancelamento do Pedido de Venda. |
| hCanPedido | string(8) | não | Hora de Cancelamento do Pedido de Venda. |
| uCanPedido | string(10) | não | Usuário de Cancelamento do Pedido de Venda. |
| cDevolvido | string(1) | não | Indica que o Pedido de Venda foi devolvido. |
| cDevParcial | string(1) | não | Indica que o Pedido de Venda se foi uma devolução parcial. |
| dDevPedido | string(10) | não | Data de Cancelamento do Pedido de Venda. Traz a data da devolução do pedido. |
| hDevPedido | string(8) | não | Hora de Cancelamento do Pedido de Venda. Traz a hora da devolução do pedido. |
| uDevPedido | string(10) | não | Usuário de Cancelamento do Pedido de Venda. Traz o usuário da devolução do pedido. |
| nIdVendedor | integer | não | Código do Vendedor no Pedido. |
| nIdProjeto | integer | não | Código do Projeto no Pedido. |
| opPedido | string(2) | não | Operação do Pedido de venda que originou a NF. Pode ser: Vendas 01 Venda de Serviço 11 Venda de Produto 12 Venda de Produto pelo PDV 13 Devolução de Venda 14 Remessa de Produto 16 Nota Complementar de Saída Compras 21 Compra de Produto 23 Devolução ao Fornecedor 24 Retorno de Remessa 26 Nota Complementar de Entrada 22 Compra de Produto (Importação) 28 Ordem de Produção. |
| nIdPedDev | integer | não | Id do Pedido de venda devolvido. |
| Departamentos | DepartamentosArray | não | Distribuição por Departamentos. Preenchido só no ListarNF, em nota de pedido de venda. |
| Categorias | CategoriasArray | não | Distribuição por Categorias. Preenchido só no ListarNF, em nota de pedido de venda. |

### prod

Dados do item da nota.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cProd | string(60) | não | Código do produto ou serviço. |
| cEAN | string(14) | não | GTIN (Global Trade Item Number) do produto, antigo código EAN ou código de barras. |
| xProd | string(120) | não | Descrição do produto ou serviço. |
| NCM | string(13) | não | Código NCM do produto no item da nota. |
| EXTIPI | string(3) | não | DEPRECATED. |
| CFOP | string(10) | não | Código Fiscal de Operações e Prestações. |
| uCom | string(6) | não | Unidade Comercial. |
| qCom | decimal | não | Quantidade Comercial. |
| vUnCom | decimal | não | Valor Unitário de Comercialização. |
| vProd | decimal | não | Valor Total Bruto dos Produtos. |
| cEANTrib | string(14) | não | GTIN (Global Trade Item Number) da unidade tributável, antigo código EAN ou código de barras. |
| uTrib | string(6) | não | Unidade Tributável. |
| qTrib | decimal | não | Quantidade Tributável. |
| vUnTrib | decimal | não | Valor Unitário de tributação. |
| vFrete | decimal | não | Valor Total do Frete. |
| vSeg | decimal | não | Valor Total do Seguro. |
| vDesc | decimal | não | Valor do Desconto. |
| vOutro | decimal | não | Outras despesas acessórias. |
| vII | decimal | não | Valor de Impostos de Importação. |
| indTot | decimal | não | Indica se valor do Item (vProd) entra no valor total da NF-e (vProd). Vem sempre 1. |
| cProdOrig | string(60) | não | Código do produto conforme informado na Nota Fiscal. Preenchido só em nota que veio de um recebimento (compl.nIdReceb maior que zero), com o código e a descrição como vieram na nota do fornecedor. No ListarNF, só com cDetalhesPedido "S". |
| xProdOrig | string(120) | não | Descrição original do produto conforme informado na Nota Fiscal. Preenchido só em nota que veio de um recebimento (compl.nIdReceb maior que zero), com o código e a descrição como vieram na nota do fornecedor. No ListarNF, só com cDetalhesPedido "S". |
| nCMCUnitario | decimal | não | CMC Unitário. CMC do movimento de estoque gerado por este item; 0 quando o item não movimentou estoque. |
| nCMCTotal | decimal | não | CMC Total. |
| vTotItem | decimal | não | Valor total do item. Não abate o desconto (vDesc). |
| vFCP | decimal | não | Valor do ICMS relativo ao Fundo de Combate à Pobreza (FCP) da UF de Destino. |
| pCOFINS | decimal | não | Alíquota de COFINS. |
| vCOFINS | decimal | não | Valor de COFINS. |
| pPIS | decimal | não | Alíquota de PIS. |
| vPIS | decimal | não | Valor do PIS. |
| pISS | decimal | não | Alíquota de ISS. |
| vISS | decimal | não | Valor de ISS. |
| pIPI | decimal | não | Alíquota de IPI. |
| vIPI | decimal | não | Valor de IPI. |
| pIR | decimal | não | Alíquota de IR. |
| vIR | decimal | não | Valor de IR. |
| pINSS | decimal | não | Alíquota de INSS. |
| vINSS | decimal | não | Valor de INSS. |
| pCSLL | decimal | não | Alíquota de Contribuição Social sobre Lucro Líquido. |
| vCSLL | decimal | não | Valor da Contribuição Social sobre Lucro Líquido. |
| pICMS | decimal | não | Alíquota de ICMS. |
| vICMS | decimal | não | Valor de ICMS. |
| pICMSST | decimal | não | Alíquota de ICMSST. |
| vICMSST | decimal | não | Valor de ICMSST. |
| codigo_local_estoque | integer | não | Código do local do estoque. É o codigo_local_estoque do ListarLocaisEstoque. |
| cCOFINSRetido | string(1) | não | Indica se houve retenção de COFINS Possíveis valores: S = Sim N = Não. |
| cPISRetido | string(1) | não | Indica se houve retenção de PIS Possíveis valores: S = Sim N = Não. |
| cINSSRetido | string(1) | não | Indica se houve retenção de INSS Possíveis valores: S = Sim N = Não. |
| cIRRetido | string(1) | não | Indica se houve retenção de IR Possíveis valores: S = Sim N = Não. |
| cISSRetido | string(1) | não | Indica se houve retenção de ISS Possíveis valores: S = Sim N = Não. |
| cICMSRetido | string(1) | não | Indica se houve retenção de ICMS Possíveis valores: S = Sim N = Não. Não vem preenchido nesta API. |
| cCSLLRetido | string(1) | não | Indica se houve retenção de CSLL Possíveis valores: S = Sim N = Não. |
| pFCPST | decimal | não | Alíquota de FCPST. |
| vFCPST | decimal | não | Valor do FCPST. |
| pFCP | decimal | não | Alíquota de FCP. |
| pMVAST | decimal | não | Percentual da margem do valor adicionado da base de cálculo do ICMS ST. |
| pRedBC | decimal | não | Percentual de Redução da Base de Cálculo do ICMS. |
| vBCCOFINS | decimal | não | Base de Cálculo do COFINS. |
| vBCST | decimal | não | Base de Cálculo do ICMS ST. |
| vBCIPI | decimal | não | Base de Cálculo do IPI. |
| vBCISS | decimal | não | Base de Cálculo do ISS. |
| vBCPIS | decimal | não | Base de Cálculo do PIS. |
| vBCUFDest | decimal | não | Base de Cálculo do ICMS na UF de Destino. |
| vBC | decimal | não | Base de Cálculo do ICMS. |
| cOrigem | string(1) | não | Código da origem da mercadoria (0 a 8, como na NF-e). |
| pIcmsUfDest | decimal | não | Alíquota interna da UF de Destino. |
| pIcmsInterest | decimal | não | Alíquota Interestadual das UF envolvidas. |
| pRedBcICMDest | decimal | não | Percentual de Redução da Base de Cálculo do ICMS Destino. |
| vICMDest | decimal | não | Valor do ICMS Interestadual para a UF de Destino. |
| vICMRemet | decimal | não | Valor do ICMS Interestadual para a UF do Remetente. |
| vIbs | decimal | não | Valor do IBS. |
| pAliqIBSMun | decimal | não | Alíquota do IBS de competência do Município. |
| pAliqIBSUF | decimal | não | Alíquota do IBS de competência das UF. |
| vAliqIbsUf | decimal | não | Valor da alíquota do IBS da UF. |
| vAliqIbsMun | decimal | não | Valor da alíquota do IBS do Município. |
| vIbsUf | decimal | não | Valor do IBS de competência da UF. |
| vIbsMun | decimal | não | Valor do IBS de competência do Município. |
| vCbs | decimal | não | Valor da CBS. |
| pAliqCbs | decimal | não | Alíquota da CBS. |
| pReducaoCbs | decimal | não | Percentual da redução de alíquota do cClassTrib. |
| pReducaoIbsMun | decimal | não | Percentual da redução de alíquota do cClassTrib - IBS UF. |
| pReducaoIbsUf | decimal | não | Percentual da redução de alíquota do cClassTrib - IBS UF. |
| vBCIbsCbs | decimal | não | Base de cálculo do IBS e CBS. |
| vAliqCbs | decimal | não | Valor da alíquota da CBS. |

### rastreabilidade

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| numeroLote | string(20) | não | Número do Lote. |
| qtdeProdutoLote | decimal | não | Quantidade de Produto. |
| dataFabricacaoLote | string(10) | não | Data de Fabricação/Produção. |
| dataValidadeLote | string(10) | não | Data de Validade. |
| codigoAgregacaoLote | string(20) | não | Código de Agregação. |

### retTrib

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| vRetPIS | decimal | não | Valor Retido de PIS. |
| vRetCOFINS | decimal | não | Valor Retido de COFINS. |
| vRetCSLL | decimal | não | Valor Retido de CSLL. |
| vBCIRRF | decimal | não | Base de Cálculo do IRRF. |
| vIRRF | decimal | não | Valor Retido do IRRF. |
| vBCRetPrev | decimal | não | Base de Cálculo da Retenção da Previdência Social. |
| vRetPrev | decimal | não | Valor da Retenção da Previdência Social. |

### titulos

Titulos gerados para a nota fiscal.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTitulo | integer | não | Código do titulo. (Gerado internamente, não é visualizado na tela). É o codigo_lancamento_omie do ConsultarContaReceber (financas/contareceber) na nota de saída, ou do ConsultarContaPagar na de entrada. |
| cCodIntTitulo | string(60) | não | Código de integração do título. (Utilizado em títulos criados via API, não é visualizado na tela). |
| cNumTitulo | string(20) | não | Número do título. (Informado pelo usuário / visualizado na tela). |
| dDtEmissao | string(10) | não | Data de emissão do título. |
| dDtVenc | string(10) | não | Data de vencimento do título. |
| dDtPrevisao | string(10) | não | Data de previsão de Pagamento/Recebimento. |
| nValorTitulo | decimal | não | Valor do título. |
| cCodCateg | string(20) | não | Código da Categoria. |
| dReg | string(10) | não | Data de Registro. |
| nParcela | integer | não | Número da parcela. |
| nTotParc | integer | não | Número total de parcelas. |
| nCodProjeto | integer | não | Código do Projeto. |
| nCodVendedor | integer | não | Código do Vendedor. |
| nCodComprador | integer | não | Número do Comprador. |
| nCodTitRepet | integer | não | Código do título da repetição. |
| cDoc | string(5) | não | Tipo de documento do título; corresponde ao codigo_tipo_documento do ConsultarContaReceber. |
| cPagForma | string(3) | não | Forma de pagamento do título; corresponde ao codigo_forma_pagamento do ConsultarContaPagar (financas/contapagar). |

### titulosArray

Este parâmetro é um array do tipo titulos

Lista de titulos

### total

Totais da nota, por grupo de imposto.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| ICMSTot | ICMSTot | não | Grupo de Valores Totais referentes ao ICMS. Em nota com ISS, os totais vêm em ISSQNtot e este grupo vem zerado. |
| ISSQNtot | ISSQNtot | não | Grupo de Valores Totais referentes ao ISSQN. Preenchido só quando a nota tem ISS; nas demais, os totais estão em ICMSTot. |
| retTrib | retTrib | não | Grupo de Retenções de Tributos. Vem zerado nesta API; os valores retidos estão em cada item, em det.prod (vPIS, vCOFINS, vCSLL, vIR, vINSS, vISS), com o indicador correspondente em S (cPISRetido, cCOFINSRetido, cCSLLRetido, cIRRetido, cINSSRetido, cISSRetido). |
| CBSTot | CBSTot | não | Grupo de Valores Totais referentes ao CBS. |
| IBSTot | IBSTot | não | Grupo de Valores Totais referentes ao IBS. |
