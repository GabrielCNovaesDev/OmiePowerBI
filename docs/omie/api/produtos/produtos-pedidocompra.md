# Pedidos de Compra — `PedidoCompra`

> Fonte: https://app.omie.com.br/api/v1/produtos/pedidocompra/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Compras, Estoque e Produção
- **Descrição:** Cria/edita/consulta pedidos de compra
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/pedidocompra/`
- **Versão:** v1
- **Métodos:** `AlteraPedCompra`, `ConsultarPedCompra`, `EncerraPedCompra`, `ExcluirPedCompra`, `IncluirPedCompra`, `ListarMotivosEncerramento`, `PesquisarPedCompra`, `UpsertPedCompra`

## Métodos

### AlteraPedCompra

| Parâmetro | Tipo | Descrição |
|---|---|---|
| com_pedido_alterar_request | [com_pedido_alterar_request](#com_pedido_alterar_request) | AlteraPedCompra Request |

**Retorno:** com_pedido_alterar_response — AlteraPedCompra Response

Exemplo de `param`:

```json
{
"cabecalho_alterar": {
"cCodIntPed": "INT001",
"dDtPrevisao": "01/03/2027",
"cCodParc": "",
"nQtdeParc": 3,
"nCodFor": "14170458",
"cCodIntFor": "",
"cCodCateg": "",
"nCodCompr": 0,
"cContato": "",
"cContrato":"",
"nCodCC": "1208238",
"nCodIntCC": 0,
"nCodProj": 0,
"cObs": "Pedido alterado via API",
"cObsInt": "Pedido alterado via API"
},
"frete_alterar": {
"nCodTransp": 0,
"cCodIntTransp": "",
"cTpFrete": "9",
"cPlaca": "XXX-9999",
"cUF": "SP",
"nQtdVol": 5,
"cEspVol": "",
"cMarVol": "",
"cNumVol": "",
"nPesoLiq": 5.00,
"nPesoBruto": 10.00,
"nValFrete": 50.00,
"nValSeguro": 10.00,
"cLacre": "",
"nValOutras": 0.00
},
"departamentos_alterar": [
{
"cCodDepto": "200000002498904",
"nPerc": 90
},
{
"cCodDepto": "200000002498905",
"nPerc": 10
}
],
"produtos_alterar": [
{
"cCodIntItem": "ITEM001",
"cCodIntProd": "",
"nCodProd": "2037060",
"cProduto": "",
"cDescricao": "",
"cNCM": "",
"cUnidade": "",
"cEAN": "",
"nPesoLiq": 0,
"nPesoBruto": 0,
"nQtde": 10,
"nValUnit": 200,
"nDesconto": 0.00,
"nValorIcms": 360.00,
"nValorSt": 0.00,
"nValorIpi": 20.00,
"nValorPis": 33.00,
"nValorCofins": 152.00,
"cObs": "Item alterado via API",
"cMkpAtuPv": "N",
"cMkpAtuSm": "N",
"nMkpPerc": 0,
"codigo_local_estoque": "",
"cCodCateg": ""
}
]
}
```

### ConsultarPedCompra

| Parâmetro | Tipo | Descrição |
|---|---|---|
| com_pedido_consultar_request | [com_pedido_consultar_request](#com_pedido_consultar_request) | ConsultarPedCompra Request |

**Retorno:** pedidos_pesquisa

Exemplo de `param`:

```json
{
"nCodPed": 0,
"cCodIntPed": "INT001",
"cNumero": ""
}
```

### EncerraPedCompra

| Parâmetro | Tipo | Descrição |
|---|---|---|
| pedidocompra_encerrapedcompra_request | [pedidocompra_encerrapedcompra_request](#pedidocompra_encerrapedcompra_request) | EncerraPedCompra Request |

**Retorno:** pedidocompra_encerrapedcompra_response — EncerraPedCompra Response

Exemplo de `param`:

```json
{
"nCodPed": 1234567890,
"nIdMotivoEnc": 1,
"cObsEnc": "Compra desistida junto ao fornecedor."
}
```

### ExcluirPedCompra

Excluir um Pedido de Compra.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| com_pedido_excluir_request | [com_pedido_excluir_request](#com_pedido_excluir_request) | ExcluirPedCompra Request |

**Retorno:** com_pedido_excluir_response — ExcluirPedCompra Response

Exemplo de `param`:

```json
{
"nCodPed": 0,
"cCodIntPed": "INT001"
}
```

### IncluirPedCompra

Incluir um Pedido de Compra.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| com_pedido_incluir_request | [com_pedido_incluir_request](#com_pedido_incluir_request) | IncluirPedCompra Request |

**Retorno:** com_pedido_incluir_response — IncluirPedCompra Response

Exemplo de `param`:

```json
{
"cabecalho_incluir": {
"cCodIntPed": "INT001",
"dDtPrevisao": "09/11/2026",
"cCodParc": "",
"nQtdeParc": 1,
"nCodFor": "14170458",
"cCodIntFor": "",
"cCodCateg": "",
"nCodCompr": 0,
"cContato": "",
"cContrato":"",
"nCodCC": "1208238",
"nCodIntCC": 0,
"nCodProj": 0,
"cNumPedido": "71876",
"cObs": "Pedido incluido via API",
"cObsInt": "Pedido Cadastrado via API"
},
"frete_incluir": {
"nCodTransp": 0,
"cCodIntTransp": "",
"cTpFrete": "9",
"cPlaca": "XXX-9999",
"cUF": "SP",
"nQtdVol": 5,
"cEspVol": "",
"cMarVol": "",
"cNumVol": "",
"nPesoLiq": 0.00,
"nPesoBruto": 0.00,
"nValFrete": 0,
"nValSeguro": 0.00,
"cLacre": "",
"nValOutras": 0.00
},
"departamentos_incluir": [
{
"cCodDepto": "200000002498904",
"nPerc": 50
},
{
"cCodDepto": "200000002498905",
"nPerc": 50
}
],
"produtos_incluir": [
{
"cCodIntItem": "ITEM001",
"cCodIntProd": "",
"nCodProd": "2037060",
"cProduto": "",
"cDescricao": "",
"cNCM": "",
"cUnidade": "",
"cEAN": "",
"nPesoLiq": 0,
"nPesoBruto": 0,
"nQtde": 10,
"nValUnit": 200,
"nDesconto": 0.00,
"nValorIcms": 360.00,
"nValorSt": 0.00,
"nValorIpi": 20.00,
"nValorPis": 33.00,
"nValorCofins": 152.00,
"cObs": "",
"cMkpAtuPv": "N",
"cMkpAtuSm": "N",
"nMkpPerc": 0,
"codigo_local_estoque": "",
"cCodCateg": ""
}
]
}
```

### ListarMotivosEncerramento

| Parâmetro | Tipo | Descrição |
|---|---|---|
| pedidocompra_listarmotivosencerramento_request | [pedidocompra_listarmotivosencerramento_request](#pedidocompra_listarmotivosencerramento_request) | ListarMotivosEncerramento Request |

**Retorno:** pedidocompra_listarmotivosencerramento_response — ListarMotivosEncerramento Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegistrosPorPagina": 100
}
```

### PesquisarPedCompra

| Parâmetro | Tipo | Descrição |
|---|---|---|
| com_pedido_pesquisar_request | [com_pedido_pesquisar_request](#com_pedido_pesquisar_request) | PesquisarPedCompra Request |

**Retorno:** com_pedido_pesquisar_response — PesquisarPedCompra Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegsPorPagina": 10,
"lApenasImportadoApi": "F",
"lExibirPedidosPendentes": "T",
"lExibirPedidosFaturados": "F",
"lExibirPedidosRecebidos": "F",
"lExibirPedidosCancelados": "F",
"lExibirPedidosEncerrados": "F",
"lExibirPedidosRecParciais": "F",
"lExibirPedidosFatParciais": "F",
"dDataInicial": "01/01/2021",
"dDataFinal": "31/12/2021",
"lApenasAlterados": "F"
}
```

### UpsertPedCompra

| Parâmetro | Tipo | Descrição |
|---|---|---|
| com_pedido_upsert_request | [com_pedido_upsert_request](#com_pedido_upsert_request) | UpsertPedCompra Request |

**Retorno:** com_pedido_upsert_response — UpsertPedCompra Response

Exemplo de `param`:

```json
{
"cabecalho_upsert": {
"cCodIntPed": "INT001",
"dDtPrevisao": "28/12/2026",
"cCodParc": "",
"nQtdeParc": 3,
"nCodFor": "14170458",
"cCodIntFor": "",
"cCodCateg": "",
"nCodCompr": 0,
"cContato": "",
"cContrato":"",
"nCodCC": "1208238",
"nCodIntCC": 0,
"nCodProj": 0,
"cObs": "Pedido alterado via API - Upsert",
"cObsInt": "Pedido alterado via API - Upsert"
},
"frete_upsert": {
"nCodTransp": 0,
"cCodIntTransp": "",
"cTpFrete": "9",
"cPlaca": "XXX-9999",
"cUF": "SP",
"nQtdVol": 5,
"cEspVol": "",
"cMarVol": "",
"cNumVol": "",
"nPesoLiq": 5.00,
"nPesoBruto": 10.00,
"nValFrete": 50.00,
"nValSeguro": 10.00,
"cLacre": "",
"nValOutras": 0.00
},
"departamentos_upsert": [
{
"cCodDepto": "200000002498904",
"nPerc": 40
},
{
"cCodDepto": "200000002498905",
"nPerc": 30
},
{
"cCodDepto": "200000002498906",
"nPerc": 15
},
{
"cCodDepto": "200000002498907",
"nPerc": 15
}
],
"produtos_upsert": [
{
"cCodIntItem": "ITEM001",
"cCodIntProd": "",
"nCodProd": "2037060",
"cProduto": "",
"cDescricao": "",
"cNCM": "",
"cUnidade": "",
"cEAN": "",
"nPesoLiq": 0,
"nPesoBruto": 0,
"nQtde": 10,
"nValUnit": 200,
"nDesconto": 0.00,
"nValorIcms": 360.00,
"nValorSt": 0.00,
"nValorIpi": 20.00,
"nValorPis": 33.00,
"nValorCofins": 152.00,
"cObs": "Item alterado via API - Upsert",
"cMkpAtuPv": "N",
"cMkpAtuSm": "N",
"nMkpPerc": 0,
"codigo_local_estoque": "",
"cCodCateg": ""
},
{
"cCodIntItem": "ITEM002",
"cCodIntProd": "",
"nCodProd": "2037060",
"cProduto": "",
"cDescricao": "",
"cNCM": "",
"cUnidade": "",
"cEAN": "",
"nPesoLiq": 0,
"nPesoBruto": 0,
"nQtde": 20,
"nValUnit": 200,
"nDesconto": 0.00,
"nValorIcms": 720.00,
"nValorSt": 0.00,
"nValorIpi": 40.00,
"nValorPis": 66.00,
"nValorCofins": 304.00,
"cObs": "Item incluído via API - Upsert",
"cMkpAtuPv": "N",
"cMkpAtuSm": "N",
"nMkpPerc": 0,
"codigo_local_estoque": "",
"cCodCateg": ""
}
]
}
```

## Tipos

### agropecuario

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cNumReceita | string(20) | não | Número da receita ou receituário do agrotóxico/defensivo agrícola. |
| cCpfResponsavel | string(14) | não | CPF do responsável técnico legalmente habilitado. Obrigatório quando cNumReceita é informado. O CPF é validado. |
| nTipoGuia | integer | não | Tipo da Guia 1 - Corresponde ao GTA 2 - Corresponde ao TTA 3 - Corresponde ao DTA 4 - Corresponde ao ATV 5 - Corresponde ao PTV 6 - Corresponde ao GTV 7 - Corresponde ao Guia Florestal (DOF, SisFlora - PA e MT, SIAM - MG). Com nTipoGuia, informe também nNumGuia. |
| cUFGuia | string(2) | não | UF de emissão da Guia. Sigla da UF (ex.: SP). |
| cSerieGuia | string(9) | não | Número de série da guia. |
| nNumGuia | integer | não | Número da guia. De 1 a 999999999. Obrigatório quando nTipoGuia é informado. |

### agropecuarioArray

Este parâmetro é um array do tipo agropecuario

Lista de agropecuario

### cabecalho_alterar

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodPed | integer | não | Código interno do pedido de compra (este é o código do pedido no Omie). |
| cCodIntPed | string(20) | não | Código de integração do pedido de compra (este é o código do pedido no seu sistema). |
| dDtPrevisao | string(10) | não | Data de previsão de entrega do pedido de compra. |
| cCodParc | string(3) | não | Código da Condição de Pagamento/Parcelamento. "999" - Padrão. |
| nQtdeParc | integer | não | Quantidade de parcelas do pedido. |
| cCnpjCpfFor | string(20) | não | CNPJ / CPF Quando informada as tags nCodFor e cCodIntFor não devem ser informadas. Aceita com ou sem máscara. O fornecedor precisa estar cadastrado com esse CPF/CNPJ. |
| nCodFor | integer | não | Código interno do fornecedor do pedido (este é o código do fornecedor no Omie). |
| cCodIntFor | string(20) | não | Código de integração do fornecedor do pedido (este é o código do fornecedor no seu sistema). |
| cCodCateg | string(20) | não | Código da categoria de compra. |
| nCodCompr | integer | não | Código do comprador do pedido. |
| cContato | string(100) | não | Nome do contato no fornecedor responsável pelo pedido de compra. |
| cContrato | string(20) | não | Número do Contrato de Compra. |
| nCodCC | integer | não | Código interno da conta corrente do pedido de compra (este é o código da conta corrente no Omie). |
| nCodIntCC | string(20) | não | Código de integração da conta corrente do pedido (este é o código da conta corrente no seu sistema). Corresponde ao cCodCCInt da conta corrente (/api/v1/geral/contacorrente/). |
| nCodProj | integer | não | Código do projeto relacionado ao pedido de compra. |
| cNumPedido | string(30) | não | Número do pedido para o fornecedor. |
| cObs | text | não | Observações do pedido de compra (elas não serão impressas no pedido enviado ao fornecedor). |
| cObsInt | text | não | Observações internas do pedido (elas serão exibidas apenas para quem consultar o pedido de compra). |

### cabecalho_consulta

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodPed | integer | não | Código interno do pedido de compra (este é o código do pedido no Omie). |
| cCodIntPed | string(20) | não | Código de integração do pedido de compra (este é o código do pedido no seu sistema). |
| dIncData | string(10) | não | Data de inclusão ou de criação. |
| cIncHora | string(8) | não | Hora de inclusão ou de criação. |
| cEtapa | string(2) | não | Etapa atual do pedido de compra. Usa os mesmos códigos do filtro cEtapa do PesquisarPedCompra ("10", "15", "20", "30", "40", "60", "80"). |
| cNumero | string(15) | não | Número do pedido de compra. |
| dDtPrevisao | string(10) | não | Data de previsão de entrega do pedido de compra. |
| cCodParc | string(3) | não | Código da Condição de Pagamento/Parcelamento. "999" - Padrão. |
| nQtdeParc | integer | não | Quantidade de parcelas do pedido. |
| nCodFor | integer | não | Código interno do fornecedor do pedido (este é o código do fornecedor no Omie). |
| cCodIntFor | string(20) | não | Código de integração do fornecedor do pedido (este é o código do fornecedor no seu sistema). |
| cCodCateg | string(20) | não | Código da categoria de compra. |
| nCodCompr | integer | não | Código do comprador do pedido. |
| cContato | string(100) | não | Nome do contato no fornecedor responsável pelo pedido de compra. |
| cContrato | string(20) | não | Número do Contrato de Compra. |
| nCodCC | integer | não | Código interno da conta corrente do pedido de compra (este é o código da conta corrente no Omie). |
| nCodIntCC | string(20) | não | Código de integração da conta corrente do pedido (este é o código da conta corrente no seu sistema). Corresponde ao cCodCCInt da conta corrente (/api/v1/geral/contacorrente/). |
| nCodProj | integer | não | Código do projeto relacionado ao pedido de compra. |
| cNumPedido | string(30) | não | Número do pedido para o fornecedor. |
| cObs | text | não | Observações do pedido de compra (elas não serão impressas no pedido enviado ao fornecedor). |
| cObsInt | text | não | Observações internas do pedido (elas serão exibidas apenas para quem consultar o pedido de compra). |

### cabecalho_incluir

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntPed | string(20) | não | Código de integração do pedido de compra (este é o código do pedido no seu sistema). |
| dDtPrevisao | string(10) | não | Data de previsão de entrega do pedido de compra. |
| cCodParc | string(3) | não | Código da Condição de Pagamento/Parcelamento. "999" - Padrão. |
| nQtdeParc | integer | não | Quantidade de parcelas do pedido. |
| cCnpjCpfFor | string(20) | não | CNPJ / CPF Quando informada as tags nCodFor e cCodIntFor não devem ser informadas. Aceita com ou sem máscara. O fornecedor precisa estar cadastrado com esse CPF/CNPJ. |
| nCodFor | integer | não | Código interno do fornecedor do pedido (este é o código do fornecedor no Omie). |
| cCodIntFor | string(20) | não | Código de integração do fornecedor do pedido (este é o código do fornecedor no seu sistema). |
| cCodCateg | string(20) | não | Código da categoria de compra. |
| nCodCompr | integer | não | Código do comprador do pedido. |
| cContato | string(100) | não | Nome do contato no fornecedor responsável pelo pedido de compra. |
| cContrato | string(20) | não | Número do Contrato de Compra. |
| nCodCC | integer | não | Código interno da conta corrente do pedido de compra (este é o código da conta corrente no Omie). |
| nCodIntCC | string(20) | não | Código de integração da conta corrente do pedido (este é o código da conta corrente no seu sistema). Corresponde ao cCodCCInt da conta corrente (/api/v1/geral/contacorrente/). |
| nCodProj | integer | não | Código do projeto relacionado ao pedido de compra. |
| cNumPedido | string(30) | não | Número do pedido para o fornecedor. |
| cObs | text | não | Observações do pedido de compra (elas não serão impressas no pedido enviado ao fornecedor). |
| cObsInt | text | não | Observações internas do pedido (elas serão exibidas apenas para quem consultar o pedido de compra). |
| cEmailAprovador | string(120) | não | Informe aqui o E-mail do usúario que irá aprovar o pedido. Esse usúario deve ter permissão de acesso para realizar a aprovação. Ao informar esse campo o pedido de compra será atribuído a etapa de aprovação com o status de aprovado. Precisa ser o e-mail de um usuário do aplicativo. A aprovação só é feita quando a aprovação de pedidos de compra está ativa no aplicativo e esse usuário tem permissão para aprovar. Na UpsertPedCompra, vale só quando o pedido é incluído. |

### cabecalho_upsert

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodPed | integer | não | Código interno do pedido de compra (este é o código do pedido no Omie). |
| cCodIntPed | string(20) | não | Código de integração do pedido de compra (este é o código do pedido no seu sistema). |
| dDtPrevisao | string(10) | não | Data de previsão de entrega do pedido de compra. |
| cCodParc | string(3) | não | Código da Condição de Pagamento/Parcelamento. "999" - Padrão. |
| nQtdeParc | integer | não | Quantidade de parcelas do pedido. |
| cCnpjCpfFor | string(20) | não | CNPJ / CPF Quando informada as tags nCodFor e cCodIntFor não devem ser informadas. Aceita com ou sem máscara. O fornecedor precisa estar cadastrado com esse CPF/CNPJ. |
| nCodFor | integer | não | Código interno do fornecedor do pedido (este é o código do fornecedor no Omie). |
| cCodIntFor | string(20) | não | Código de integração do fornecedor do pedido (este é o código do fornecedor no seu sistema). |
| cCodCateg | string(20) | não | Código da categoria de compra. |
| nCodCompr | integer | não | Código do comprador do pedido. |
| cContato | string(100) | não | Nome do contato no fornecedor responsável pelo pedido de compra. |
| cContrato | string(20) | não | Número do Contrato de Compra. |
| nCodCC | integer | não | Código interno da conta corrente do pedido de compra (este é o código da conta corrente no Omie). |
| nCodIntCC | string(20) | não | Código de integração da conta corrente do pedido (este é o código da conta corrente no seu sistema). Corresponde ao cCodCCInt da conta corrente (/api/v1/geral/contacorrente/). |
| nCodProj | integer | não | Código do projeto relacionado ao pedido de compra. |
| cNumPedido | string(30) | não | Número do pedido para o fornecedor. |
| cObs | text | não | Observações do pedido de compra (elas não serão impressas no pedido enviado ao fornecedor). |
| cObsInt | text | não | Observações internas do pedido (elas serão exibidas apenas para quem consultar o pedido de compra). |
| cEmailAprovador | string(120) | não | Informe aqui o E-mail do usúario que irá aprovar o pedido. Esse usúario deve ter permissão de acesso para realizar a aprovação. Ao informar esse campo o pedido de compra será atribuído a etapa de aprovação com o status de aprovado. Precisa ser o e-mail de um usuário do aplicativo. A aprovação só é feita quando a aprovação de pedidos de compra está ativa no aplicativo e esse usuário tem permissão para aprovar. Na UpsertPedCompra, vale só quando o pedido é incluído. |

### caracteristicas_consulta

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cNome | text | não | Nome da Característica do Pedido de Compra. |
| cConteudo | string(7000) | não | Conteúdo da Característica do Pedido de Compra. |

### com_pedido_alterar_request

AlteraPedCompra Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cabecalho_alterar | cabecalho_alterar | não | Cabeçalho do Pedido de Compra. Só os campos enviados com valor são alterados; campo vazio ou zero mantém o valor atual do pedido. |
| frete_alterar | frete_alterar | não | Frete, Transporte e Outras Despesas do Pedido de Compra. Só os campos enviados com valor são alterados. |
| produtos_alterar | produtos_alterarArray | não | Produtos do Pedido de Compra. Cada item precisa já existir no pedido, localizado por cCodIntItem ou nCodItem; só os campos enviados com valor mudam. Para acrescentar item a um pedido existente, use UpsertPedCompra. |
| departamentos_alterar | departamentos_alterarArray | não | Rateio do Pedido de Compra por departamento. Cada departamento precisa já estar no rateio do pedido. Para acrescentar departamento, use UpsertPedCompra. |
| parcelas_alterar | parcelas_alterarArray | não | Parcelas do Pedido de Compra. Quando enviado, substitui todas as parcelas do pedido. |
| agropecuario | agropecuarioArray | não | Dados de receituário agronômico ou de guia de trânsito do pedido. Use cNumReceita (com cCpfResponsavel) ou nTipoGuia (com nNumGuia), um dos dois. |

### com_pedido_alterar_response

AlteraPedCompra Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodPed | integer | não | Código interno do pedido de compra (este é o código do pedido no Omie). |
| cCodIntPed | string(20) | não | Código de integração do pedido de compra (este é o código do pedido no seu sistema). |
| cCodStatus | string(4) | não | Código do status. Retorna "0" quando a operação é concluída com sucesso. |
| cDescStatus | text | não | Descrição do status. |
| cNumero | string(15) | não | Número do pedido de compra. |

### com_pedido_consultar_request

ConsultarPedCompra Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodPed | integer | não | Código interno do pedido de compra (este é o código do pedido no Omie). |
| cCodIntPed | string(20) | não | Código de integração do pedido de compra (este é o código do pedido no seu sistema). |
| cNumero | string(15) | não | Número do pedido de compra. |

### com_pedido_excluir_request

ExcluirPedCompra Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodPed | integer | não | Código interno do pedido de compra (este é o código do pedido no Omie). |
| cCodIntPed | string(20) | não | Código de integração do pedido de compra (este é o código do pedido no seu sistema). |

### com_pedido_excluir_response

ExcluirPedCompra Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodPed | integer | não | Código interno do pedido de compra (este é o código do pedido no Omie). |
| cCodIntPed | string(20) | não | Código de integração do pedido de compra (este é o código do pedido no seu sistema). |
| cCodStatus | string(4) | não | Código do status. Retorna "0" quando a operação é concluída com sucesso. |
| cDescStatus | text | não | Descrição do status. |

### com_pedido_incluir_request

IncluirPedCompra Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cabecalho_incluir | cabecalho_incluir | não | Cabeçalho do Pedido de Compra. |
| frete_incluir | frete_incluir | não | Frete, Transporte e Outras Despesas do Pedido de Compra. |
| produtos_incluir | produtos_incluirArray | não | Produtos do Pedido de Compra. |
| departamentos_incluir | departamentos_incluirArray | não | Rateio do Pedido de Compra por departamento. |
| parcelas_incluir | parcelas_incluirArray | não | Parcelas do Pedido de Compra. Com parcelas informadas, o pedido fica com cCodParc "999" e nQtdeParc igual à quantidade enviada. Com 999 parcelas ou mais, elas são consolidadas numa só, com o valor total. |
| agropecuario | agropecuarioArray | não | Dados de receituário agronômico ou de guia de trânsito do pedido. Use cNumReceita (com cCpfResponsavel) ou nTipoGuia (com nNumGuia), um dos dois. |

### com_pedido_incluir_response

IncluirPedCompra Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodPed | integer | não | Código interno do pedido de compra (este é o código do pedido no Omie). |
| cCodIntPed | string(20) | não | Código de integração do pedido de compra (este é o código do pedido no seu sistema). |
| cCodStatus | string(4) | não | Código do status. Retorna "0" quando a operação é concluída com sucesso. |
| cDescStatus | text | não | Descrição do status. |
| cNumero | string(15) | não | Número do pedido de compra. |

### com_pedido_pesquisar_request

PesquisarPedCompra Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página retornada. |
| nRegsPorPagina | integer | não | Registros por página. |
| lApenasImportadoApi | string(1) | não | Exibir apenas pedidos importados por esta API. |
| lExibirPedidosPendentes | text | não | Exibir os pedidos de compra pendentes. |
| lExibirPedidosFaturados | text | não | Exibir os pedidos de compra faturados pelo fornecedor. |
| lExibirPedidosRecebidos | text | não | Exibir os pedidos de compra recebidos. |
| lExibirPedidosCancelados | text | não | Exibir os pedidos de compra cancelados. |
| lExibirPedidosEncerrados | text | não | Exibir os pedidos de compra encerrados. |
| lExibirPedidosRecParciais | text | não | Exibir os pedidos de compra recebidos parcialmente. Aceita "T" ou "F". Para esta situação, o período considera a data de recebimento. |
| lExibirPedidosFatParciais | text | não | Exibir os pedidos de compra faturados parcialmente. Aceita "T" ou "F". Para esta situação, o período considera a data de faturamento. |
| dDataInicial | text | não | Exibir os pedidos de compra a partir desta data. |
| dDataFinal | text | não | Exibir os pedidos de compra até esta data. |
| lApenasAlterados | boolean | não | Exibir apenas pedidos alterados no periodo. Default = false. Com true, o período dDataInicial/dDataFinal passa a considerar a data de alteração do pedido. |
| cEtapa | string(2) | não | Etapa atual do pedido de compra. Usa os mesmos códigos do filtro cEtapa do PesquisarPedCompra ("10", "15", "20", "30", "40", "60", "80"). |

### com_pedido_pesquisar_response

PesquisarPedCompra Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página retornada. |
| nRegsPorPagina | integer | não | Registros por página. |
| lApenasImportadoApi | string(1) | não | Exibir apenas pedidos importados por esta API. |
| lExibirPedidosPendentes | text | não | Exibir os pedidos de compra pendentes. |
| lExibirPedidosFaturados | text | não | Exibir os pedidos de compra faturados pelo fornecedor. |
| lExibirPedidosRecebidos | text | não | Exibir os pedidos de compra recebidos. |
| lExibirPedidosCancelados | text | não | Exibir os pedidos de compra cancelados. |
| lExibirPedidosEncerrados | text | não | Exibir os pedidos de compra encerrados. |
| dDataInicial | text | não | Exibir os pedidos de compra a partir desta data. |
| dDataFinal | text | não | Exibir os pedidos de compra até esta data. |
| nTotalPaginas | integer | não | Número total de páginas. |
| nTotalRegistros | integer | não | Total de registros encontrados. |
| pedidos_pesquisa | pedidos_pesquisaArray | não | Lista com os pedidos de compra. Os pedidos vêm do mais recente para o mais antigo. |
| cEtapa | string(2) | não | Etapa atual do pedido de compra. Usa os mesmos códigos do filtro cEtapa do PesquisarPedCompra ("10", "15", "20", "30", "40", "60", "80"). |

### com_pedido_upsert_request

UpsertPedCompra Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cabecalho_upsert | cabecalho_upsert | não | Cabeçalho do Pedido de Compra. |
| frete_upsert | frete_upsert | não | Frete, Transporte e Outras Despesas do Pedido de Compra. |
| produtos_upsert | produtos_upsertArray | não | Produtos do Pedido de Compra. Item localizado por cCodIntItem ou nCodItem é alterado; item não localizado é incluído. |
| departamentos_upsert | departamentos_upsertArray | não | Rateio do Pedido de Compra por departamento. Departamento já no rateio é alterado; os demais são incluídos. |
| parcelas_upsert | parcelas_upsertArray | não | Parcelas do Pedido de Compra. Quando enviado em pedido existente, substitui todas as parcelas do pedido. |
| agropecuario | agropecuarioArray | não | Dados de receituário agronômico ou de guia de trânsito do pedido. Use cNumReceita (com cCpfResponsavel) ou nTipoGuia (com nNumGuia), um dos dois. |

### com_pedido_upsert_response

UpsertPedCompra Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodPed | integer | não | Código interno do pedido de compra (este é o código do pedido no Omie). |
| cCodIntPed | string(20) | não | Código de integração do pedido de compra (este é o código do pedido no seu sistema). |
| cCodStatus | string(4) | não | Código do status. Retorna "0" quando a operação é concluída com sucesso. |
| cDescStatus | text | não | Descrição do status. |
| cNumero | string(15) | não | Número do pedido de compra. |

### departamentos_alterar

Rateio do Pedido de Compra por departamento.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodDepto | text | não | Código do Departamento. Vem sem zeros à esquerda. |
| nPerc | decimal | não | Percentual de rateio. |

### departamentos_alterarArray

Este parâmetro é um array do tipo departamentos_alterar

Lista de departamentos_alterar

### departamentos_consulta

Departamentos do Pedido de Compras.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodDepto | text | não | Código do Departamento. Vem sem zeros à esquerda. |
| nPerc | decimal | não | Percentual de rateio. |
| nValor | decimal | não | Valor do rateio. |

### departamentos_consultaArray

Este parâmetro é um array do tipo departamentos_consulta

Lista de departamentos_consulta

### departamentos_incluir

Rateio do Pedido de Compra por departamento.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodDepto | text | não | Código do Departamento. Vem sem zeros à esquerda. |
| nPerc | decimal | não | Percentual de rateio. |

### departamentos_incluirArray

Este parâmetro é um array do tipo departamentos_incluir

Lista de departamentos_incluir

### departamentos_upsert

Rateio do Pedido de Compra por departamento.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodDepto | text | não | Código do Departamento. Vem sem zeros à esquerda. |
| nPerc | decimal | não | Percentual de rateio. |

### departamentos_upsertArray

Este parâmetro é um array do tipo departamentos_upsert

Lista de departamentos_upsert

### frete_alterar

Frete, Transporte e Outras Despesas do Pedido de Compra.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTransp | integer | não | Código interno da transportadora (este é o código da transportadora no Omie). |
| cCodIntTransp | string(20) | não | Código de integração da transportadora (este é o código da transportadora no seu sistema). |
| cTpFrete | string(1) | não | Modalidade do frete no pedido. |
| cPlaca | string(7) | não | Placa do veículo de transporte. |
| cUF | string(2) | não | UF da placa do veículo do transporte. |
| nQtdVol | integer | não | Quantidade de volumes. |
| cEspVol | string(60) | não | Espécie dos volumes. |
| cMarVol | string(60) | não | Marca dos volumes. |
| cNumVol | string(60) | não | Numeração dos volumes. |
| nPesoLiq | decimal | não | Peso líquido (Kg). |
| nPesoBruto | decimal | não | Peso bruto (Kg). |
| nValFrete | decimal | não | Valor do frete. |
| nValSeguro | decimal | não | Valor do seguro. |
| cLacre | string(60) | não | Número do lacre. |
| nValOutras | decimal | não | Valor das outras despesas acessórias. |

### frete_consulta

Frete, Transporte e Outras Despesas do Pedido de Compra.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTransp | integer | não | Código interno da transportadora (este é o código da transportadora no Omie). |
| cCodIntTransp | string(20) | não | Código de integração da transportadora (este é o código da transportadora no seu sistema). |
| cTpFrete | string(1) | não | Modalidade do frete no pedido. |
| cPlaca | string(7) | não | Placa do veículo de transporte. |
| cUF | string(2) | não | UF da placa do veículo do transporte. |
| nQtdVol | integer | não | Quantidade de volumes. |
| cEspVol | string(60) | não | Espécie dos volumes. |
| cMarVol | string(60) | não | Marca dos volumes. |
| cNumVol | string(60) | não | Numeração dos volumes. |
| nPesoLiq | decimal | não | Peso líquido (Kg). |
| nPesoBruto | decimal | não | Peso bruto (Kg). |
| nValFrete | decimal | não | Valor do frete. |
| nValSeguro | decimal | não | Valor do seguro. |
| cLacre | string(60) | não | Número do lacre. |
| nValOutras | decimal | não | Valor das outras despesas acessórias. |

### frete_incluir

Frete, Transporte e Outras Despesas do Pedido de Compra.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTransp | integer | não | Código interno da transportadora (este é o código da transportadora no Omie). |
| cCodIntTransp | string(20) | não | Código de integração da transportadora (este é o código da transportadora no seu sistema). |
| cTpFrete | string(1) | não | Modalidade do frete no pedido. |
| cPlaca | string(7) | não | Placa do veículo de transporte. |
| cUF | string(2) | não | UF da placa do veículo do transporte. |
| nQtdVol | integer | não | Quantidade de volumes. |
| cEspVol | string(60) | não | Espécie dos volumes. |
| cMarVol | string(60) | não | Marca dos volumes. |
| cNumVol | string(60) | não | Numeração dos volumes. |
| nPesoLiq | decimal | não | Peso líquido (Kg). |
| nPesoBruto | decimal | não | Peso bruto (Kg). |
| nValFrete | decimal | não | Valor do frete. |
| nValSeguro | decimal | não | Valor do seguro. |
| cLacre | string(60) | não | Número do lacre. |
| nValOutras | decimal | não | Valor das outras despesas acessórias. |

### frete_upsert

Frete, Transporte e Outras Despesas do Pedido de Compra.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTransp | integer | não | Código interno da transportadora (este é o código da transportadora no Omie). |
| cCodIntTransp | string(20) | não | Código de integração da transportadora (este é o código da transportadora no seu sistema). |
| cTpFrete | string(1) | não | Modalidade do frete no pedido. |
| cPlaca | string(7) | não | Placa do veículo de transporte. |
| cUF | string(2) | não | UF da placa do veículo do transporte. |
| nQtdVol | integer | não | Quantidade de volumes. |
| cEspVol | string(60) | não | Espécie dos volumes. |
| cMarVol | string(60) | não | Marca dos volumes. |
| cNumVol | string(60) | não | Numeração dos volumes. |
| nPesoLiq | decimal | não | Peso líquido (Kg). |
| nPesoBruto | decimal | não | Peso bruto (Kg). |
| nValFrete | decimal | não | Valor do frete. |
| nValSeguro | decimal | não | Valor do seguro. |
| cLacre | string(60) | não | Número do lacre. |
| nValOutras | decimal | não | Valor das outras despesas acessórias. |

### motivos

Lista dos motivos de encerramento cadastrados no aplicativo.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdMotivoEnc | integer | não | ID do motivo do encerramento, aceito na tag nIdMotivoEnc da operação EncerraPedCompra. |
| cDescricao | string(150) | não | Descrição do motivo do encerramento. |
| cInativo | string(1) | não | Indica se o motivo está inativo [S/N]. |

### motivosArray

Este parâmetro é um array do tipo motivos

Lista de motivos

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### parcelas_alterar

Parcelas do Pedido de Compra.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nParcela | integer | não | Número da parcela. |
| dVencto | string(10) | não | Data de vencimento da parcela. |
| nValor | decimal | não | Valor da parcela. |
| nDias | integer | não | Dias para vencimento da parcela (a partir da data de previsão de entrega). |
| nPercent | decimal | não | Percentual da parcela em relação ao total do pedido de compra. |
| cTipoDoc | text | não | Tipo de Documento. Lista de tipos de documentos em: /api/v1/geral/tiposdoc. |

### parcelas_alterarArray

Este parâmetro é um array do tipo parcelas_alterar

Lista de parcelas_alterar

### parcelas_consulta

Parcelas do Pedido de Compras.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nParcela | integer | não | Número da parcela. |
| dVencto | string(10) | não | Data de vencimento da parcela. |
| nValor | decimal | não | Valor da parcela. |
| nDias | integer | não | Dias para vencimento da parcela (a partir da data de previsão de entrega). |
| nPercent | decimal | não | Percentual da parcela em relação ao total do pedido de compra. |
| cTipoDoc | text | não | Tipo de Documento. Lista de tipos de documentos em: /api/v1/geral/tiposdoc. |

### parcelas_consultaArray

Este parâmetro é um array do tipo parcelas_consulta

Lista de parcelas_consulta

### parcelas_incluir

Parcelas do Pedido de Compra.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nParcela | integer | não | Número da parcela. |
| dVencto | string(10) | não | Data de vencimento da parcela. |
| nValor | decimal | não | Valor da parcela. |
| nDias | integer | não | Dias para vencimento da parcela (a partir da data de previsão de entrega). |
| nPercent | decimal | não | Percentual da parcela em relação ao total do pedido de compra. |
| cTipoDoc | string(5) | não | Tipo de Documento. Lista de tipos de documentos em: /api/v1/geral/tiposdoc. |

### parcelas_incluirArray

Este parâmetro é um array do tipo parcelas_incluir

Lista de parcelas_incluir

### parcelas_upsert

Parcelas do Pedido de Compra.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nParcela | integer | não | Número da parcela. |
| dVencto | string(10) | não | Data de vencimento da parcela. |
| nValor | decimal | não | Valor da parcela. |
| nDias | integer | não | Dias para vencimento da parcela (a partir da data de previsão de entrega). |
| nPercent | decimal | não | Percentual da parcela em relação ao total do pedido de compra. |
| cTipoDoc | text | não | Tipo de Documento. Lista de tipos de documentos em: /api/v1/geral/tiposdoc. |

### parcelas_upsertArray

Este parâmetro é um array do tipo parcelas_upsert

Lista de parcelas_upsert

### pedidocompra_encerrapedcompra_request

EncerraPedCompra Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodPed | integer | não | Código interno do pedido de compra (este é o código do pedido no Omie). |
| cCodIntPed | string(20) | não | Código de integração do pedido de compra (este é o código do pedido no seu sistema). |
| nIdMotivoEnc | integer | não | ID do motivo do encerramento, aceito na tag nIdMotivoEnc da operação EncerraPedCompra. |
| cDescEnc | string(150) | não | Descrição do motivo do encerramento. Alternativa ao nIdMotivoEnc para quem não conhece o ID do motivo. O Omie procura um motivo com essa mesma descrição no aplicativo e o reaproveita; se não existir, cadastra um novo. Quando as duas tags são enviadas, prevalece o nIdMotivoEnc. Não pode ser preenchida apenas com números, pois o valor seria interpretado como ID de motivo. |
| cObsEnc | text | não | Observações do encerramento. Utilizado apenas quando o pedido está aprovado e, portanto, é encerrado. Se não for informado, o Omie registra "Encerramento enviado via API.". |

### pedidocompra_encerrapedcompra_response

EncerraPedCompra Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodPed | integer | não | Código interno do pedido de compra (este é o código do pedido no Omie). |
| cCodIntPed | string(20) | não | Código de integração do pedido de compra (este é o código do pedido no seu sistema). |
| cAcaoRealizada | string(10) | não | Ação efetivamente realizada no pedido. "ENCERRADO" quando o pedido estava aprovado, "CANCELADO" quando ainda não estava. |
| cCodStatus | string(4) | não | Código do status. Retorna "0" quando a operação é concluída com sucesso. |
| cDescStatus | text | não | Descrição do status. |

### pedidocompra_listarmotivosencerramento_request

ListarMotivosEncerramento Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página retornada. |
| nRegistrosPorPagina | integer | não | Número de registros retornados na página. |

### pedidocompra_listarmotivosencerramento_response

ListarMotivosEncerramento Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página retornada. |
| nTotalPaginas | integer | não | Número total de páginas. |
| nRegistrosPorPagina | integer | não | Número de registros retornados na página. |
| nTotalRegistros | integer | não | Total de registros encontrados. |
| motivos | motivosArray | não | Lista dos motivos de encerramento cadastrados no aplicativo. Ordenados pela descrição. |

### pedidos_pesquisa

Lista com os pedidos de compra.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cabecalho_consulta | cabecalho_consulta | não | Cabeçalho do Pedido de Compra. |
| frete_consulta | frete_consulta | não | Frete, Transporte e Outras Despesas do Pedido de Compra. |
| produtos_consulta | produtos_consultaArray | não | Produtos do Pedido de Compra. |
| parcelas_consulta | parcelas_consultaArray | não | Parcelas do Pedido de Compras. |
| departamentos_consulta | departamentos_consultaArray | não | Departamentos do Pedido de Compras. |
| caracteristicas_consulta | caracteristicas_consulta | não | Características do Pedido de compra. |

### pedidos_pesquisaArray

Este parâmetro é um array do tipo pedidos_pesquisa

Lista de pedidos_pesquisa

### produtos_alterar

Produtos do Pedido de Compra.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntItem | string(20) | não | Código de integração do item do pedido de compra (este é o código do item no seu sistema). |
| nCodItem | integer | não | Código interno do item do pedido de compra (este é o código do item no Omie). |
| cCodIntProd | string(20) | não | Código de integração do cadastro do produto (este é o código do produto no seu sistema). |
| nCodProd | integer | não | Código interno do cadastro do produto (este é o código do produto no Omie). |
| cProduto | string(60) | não | Código do item no pedido (pode ser o mesmo código que aparece na NF-e do fornecedor). |
| cDescricao | string(120) | não | Descrição do item no pedido. |
| cNCM | string(13) | não | Código NCM do item. |
| cUnidade | string(6) | não | Unidade do item no pedido. |
| cEAN | string(14) | não | Código EAN / GTIN do item no pedido. |
| nPesoLiq | decimal | não | Peso líquido (Kg). |
| nPesoBruto | decimal | não | Peso bruto (Kg). |
| nQtde | decimal | não | Quantidade do item no pedido. |
| nValUnit | decimal | não | Valor unitário do item no pedido. |
| nDesconto | decimal | não | Valor do desconto do item no pedido. |
| nValorIcms | decimal | não | Valor do ICMS. |
| nValorSt | decimal | não | Valor do ICMS ST. |
| nValorIpi | decimal | não | Valor do IPI. |
| nValorPis | decimal | não | Valor do PIS. |
| nValorCofins | decimal | não | Valor do COFINS. |
| cObs | text | não | Observações do pedido de compra (elas não serão impressas no pedido enviado ao fornecedor). |
| cMkpAtuPv | string(1) | não | Indica que deve atualizar o preço de venda do produto no recebimento. |
| cMkpAtuSm | string(1) | não | Indica que deve atualizar o preço apenas se for maior que o atual. |
| nMkpPerc | decimal | não | Percentual a ser utilizado para a atualização do preço de venda do produto. |
| codigo_local_estoque | integer | não | Código do Local do Estoque. Caso não informado assumirá o Local do Estoque padrão. |
| cCodCateg | string(20) | não | Código da categoria de compra. |

### produtos_alterarArray

Este parâmetro é um array do tipo produtos_alterar

Lista de produtos_alterar

### produtos_consulta

Produtos do Pedido de Compra.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntItem | string(20) | não | Código de integração do item do pedido de compra (este é o código do item no seu sistema). |
| nCodItem | integer | não | Código interno do item do pedido de compra (este é o código do item no Omie). |
| cCodIntProd | string(20) | não | Código de integração do cadastro do produto (este é o código do produto no seu sistema). |
| nCodProd | integer | não | Código interno do cadastro do produto (este é o código do produto no Omie). |
| cProduto | string(60) | não | Código do item no pedido (pode ser o mesmo código que aparece na NF-e do fornecedor). |
| cDescricao | string(120) | não | Descrição do item no pedido. |
| cNCM | string(13) | não | Código NCM do item. |
| cEAN | string(14) | não | Código EAN / GTIN do item no pedido. |
| cUnidade | string(6) | não | Unidade do item no pedido. |
| nPesoLiq | decimal | não | Peso líquido (Kg). |
| nPesoBruto | decimal | não | Peso bruto (Kg). |
| nQtde | decimal | não | Quantidade do item no pedido. |
| nValUnit | decimal | não | Valor unitário do item no pedido. |
| nValMerc | decimal | não | Valor total do produto (de mercadoria) no pedido. |
| nDesconto | decimal | não | Valor do desconto do item no pedido. |
| nValorIcms | decimal | não | Valor do ICMS. |
| nValorSt | decimal | não | Valor do ICMS ST. |
| nValorIpi | decimal | não | Valor do IPI. |
| nValorPis | decimal | não | Valor do PIS. |
| nValorCofins | decimal | não | Valor do COFINS. |
| nFrete | decimal | não | Valor do frete (proporcional para o item do pedido). |
| nSeguro | decimal | não | Valor do seguro (proporcional para o item do pedido). |
| nDespesas | decimal | não | Valor das outras despesas acessórias (proporcional para o item do pedido). |
| nValTot | decimal | não | Valor total do item (considerando descontos, despesas e impostos). |
| cObs | text | não | Observações do pedido de compra (elas não serão impressas no pedido enviado ao fornecedor). |
| cMkpAtuPv | string(1) | não | Indica que deve atualizar o preço de venda do produto no recebimento. |
| cMkpAtuSm | string(1) | não | Indica que deve atualizar o preço apenas se for maior que o atual. |
| nMkpPerc | decimal | não | Percentual a ser utilizado para a atualização do preço de venda do produto. |
| codigo_local_estoque | integer | não | Código do Local do Estoque. Caso não informado assumirá o Local do Estoque padrão. |
| cCodCateg | string(20) | não | Código da categoria de compra. |
| nQtdeRec | decimal | não | Quantidade recebida do Item. |

### produtos_consultaArray

Este parâmetro é um array do tipo produtos_consulta

Lista de produtos_consulta

### produtos_incluir

Produtos do Pedido de Compra.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntItem | string(20) | não | Código de integração do item do pedido de compra (este é o código do item no seu sistema). |
| cCodIntProd | string(20) | não | Código de integração do cadastro do produto (este é o código do produto no seu sistema). |
| nCodProd | integer | não | Código interno do cadastro do produto (este é o código do produto no Omie). |
| cProduto | string(60) | não | Código do item no pedido (pode ser o mesmo código que aparece na NF-e do fornecedor). |
| cDescricao | string(120) | não | Descrição do item no pedido. |
| cNCM | string(13) | não | Código NCM do item. |
| cUnidade | string(6) | não | Unidade do item no pedido. |
| cEAN | string(14) | não | Código EAN / GTIN do item no pedido. |
| nPesoLiq | decimal | não | Peso líquido (Kg). |
| nPesoBruto | decimal | não | Peso bruto (Kg). |
| nQtde | decimal | não | Quantidade do item no pedido. |
| nValUnit | decimal | não | Valor unitário do item no pedido. |
| nDesconto | decimal | não | Valor do desconto do item no pedido. |
| nValorIcms | decimal | não | Valor do ICMS. |
| nValorSt | decimal | não | Valor do ICMS ST. |
| nValorIpi | decimal | não | Valor do IPI. |
| nValorPis | decimal | não | Valor do PIS. |
| nValorCofins | decimal | não | Valor do COFINS. |
| cObs | text | não | Observações do pedido de compra (elas não serão impressas no pedido enviado ao fornecedor). |
| cMkpAtuPv | string(1) | não | Indica que deve atualizar o preço de venda do produto no recebimento. |
| cMkpAtuSm | string(1) | não | Indica que deve atualizar o preço apenas se for maior que o atual. |
| nMkpPerc | decimal | não | Percentual a ser utilizado para a atualização do preço de venda do produto. |
| codigo_local_estoque | integer | não | Código do Local do Estoque. Caso não informado assumirá o Local do Estoque padrão. |
| cCodCateg | string(20) | não | Código da categoria de compra. |

### produtos_incluirArray

Este parâmetro é um array do tipo produtos_incluir

Lista de produtos_incluir

### produtos_upsert

Produtos do Pedido de Compra.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntItem | string(20) | não | Código de integração do item do pedido de compra (este é o código do item no seu sistema). |
| nCodItem | integer | não | Código interno do item do pedido de compra (este é o código do item no Omie). |
| cCodIntProd | string(20) | não | Código de integração do cadastro do produto (este é o código do produto no seu sistema). |
| nCodProd | integer | não | Código interno do cadastro do produto (este é o código do produto no Omie). |
| cProduto | string(60) | não | Código do item no pedido (pode ser o mesmo código que aparece na NF-e do fornecedor). |
| cDescricao | string(120) | não | Descrição do item no pedido. |
| cNCM | string(13) | não | Código NCM do item. |
| cUnidade | string(6) | não | Unidade do item no pedido. |
| cEAN | string(14) | não | Código EAN / GTIN do item no pedido. |
| nPesoLiq | decimal | não | Peso líquido (Kg). |
| nPesoBruto | decimal | não | Peso bruto (Kg). |
| nQtde | decimal | não | Quantidade do item no pedido. |
| nValUnit | decimal | não | Valor unitário do item no pedido. |
| nDesconto | decimal | não | Valor do desconto do item no pedido. |
| nValorIcms | decimal | não | Valor do ICMS. |
| nValorSt | decimal | não | Valor do ICMS ST. |
| nValorIpi | decimal | não | Valor do IPI. |
| nValorPis | decimal | não | Valor do PIS. |
| nValorCofins | decimal | não | Valor do COFINS. |
| cObs | text | não | Observações do pedido de compra (elas não serão impressas no pedido enviado ao fornecedor). |
| cMkpAtuPv | string(1) | não | Indica que deve atualizar o preço de venda do produto no recebimento. |
| cMkpAtuSm | string(1) | não | Indica que deve atualizar o preço apenas se for maior que o atual. |
| nMkpPerc | decimal | não | Percentual a ser utilizado para a atualização do preço de venda do produto. |
| codigo_local_estoque | integer | não | Código do Local do Estoque. Caso não informado assumirá o Local do Estoque padrão. |
| cCodCateg | string(20) | não | Código da categoria de compra. |

### produtos_upsertArray

Este parâmetro é um array do tipo produtos_upsert

Lista de produtos_upsert
