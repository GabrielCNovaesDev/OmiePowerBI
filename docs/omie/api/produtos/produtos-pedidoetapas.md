# Pedidos de Venda - Etapas — `PedidoVendaEtapa`

> Fonte: https://app.omie.com.br/api/v1/produtos/pedidoetapas/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › Pedidos de Venda
- **Descrição:** Consulta das etapas de pedido
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/pedidoetapas/`
- **Versão:** v1
- **Métodos:** `ListarEtapasPedido`

## Métodos

### ListarEtapasPedido

Lista as etapas do Pedido de Venda de Produtos.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| pedidovendaetapa_listaretapaspedido_request | [pedidovendaetapa_listaretapaspedido_request](#pedidovendaetapa_listaretapaspedido_request) | ListarEtapasPedido Request |

**Retorno:** pedidovendaetapa_listaretapaspedido_response — ListarEtapasPedido Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 20
}
```

## Tipos

### cancelamento

Dados do Cancelamento.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCancelado | string(1) | não | Pedido de Vendas foi cancelado (S/N)? |
| dDtCanc | string(10) | não | Data do Cancelamento do Pedido. No formato dd/mm/aaaa. |
| cHrCanc | string(8) | não | Hora do Cancelamento do Pedido. No formato hh:mm:ss. |
| cUsCanc | string(10) | não | Usuário que realizou o Cancelamento do pedido. |

### devolucao

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cDevolvido | string(1) | não | Pedido de Vendas foi devolvido (S/N)? |
| dDtDev | string(10) | não | Data da Devolução do Pedido. No formato dd/mm/aaaa. |
| cHrDev | string(8) | não | Hora da Devolução do Pedido. No formato hh:mm:ss. |
| cUsDev | string(10) | não | Usuário que realizou o faturamento do pedido. |

### etapasPedido

Lista de status do pedido encontrados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodPed | integer | não | Código do Pedido de Venda de Produto. |
| cCodIntPed | string(60) | não | Código de Integração do Pedido de Venda de Produto. |
| cNumero | string(15) | não | Número do Pedido de Venda. (Visualizado na tela do Omie.) |
| cEtapa | string(2) | não | Etapa do Pedido de Venda. |
| dDtEtapa | string(10) | não | Data da Etapa do Pedido de Venda. No formato dd/mm/aaaa. |
| cHrEtapa | string(8) | não | Hora da Etapa do Pedido de Venda. No formato hh:mm:ss. |
| cUsEtapa | string(10) | não | Usuário que mudou a Etapa do Pedido de Venda. |
| faturamento | faturamento | não | Dados do faturamento. |
| cancelamento | cancelamento | não | Dados do Cancelamento. |
| devolucao | devolucao | não | Dados da Devolução. |
| info | info | não | Outras informações do pedido. |

### etapasPedidoArray

Este parâmetro é um array do tipo etapasPedido

Lista de etapasPedido

### faturamento

Dados do faturamento.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cFaturado | string(1) | não | Pedido de Vendas foi faturado (S/N)? |
| dDtFat | string(10) | não | Data de Faturamento do Pedido. No formato dd/mm/aaaa. |
| cHrFat | string(8) | não | Hora do Faturamento do Pedido. No formato hh:mm:ss. |
| cUsDev | string(10) | não | Usuário que realizou o faturamento do pedido. |
| cAutorizado | string(1) | não | NFE foi autorizada (S/N)? |
| cDenegado | string(1) | não | NFE foi denegada (S/N)? |
| cDANFE | string(1) | não | DANFE foi gerado (S/N)? |
| cAmbiente | string(1) | não | Ambiente em que a NF-e foi gerada. Pode ser: H - Homologação. P - Produção. |
| cChaveNFE | string(44) | não | Chave da NF-e gerada. |
| cNumNFE | string(10) | não | Número da NF-e Gerada. |
| cSerieNFE | string(3) | não | Série da NF-e gerada. |
| dDtSainda | string(10) | não | Data de Saída da NF-e. |
| cHrSaida | string(8) | não | Hora de Saída da NF-e. |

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

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### pedidovendaetapa_listaretapaspedido_request

ListarEtapasPedido Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página resgatada. |
| nRegPorPagina | integer | não | Número de registros retornados por página. O padrão é 20. O limite máximo é 50 por página. |
| cOrdenarPor | string(100) | não | Ordem os resultados da página por: CODIGO - Código do Pedido de Venda. DATAHORA - Data + Hora da mudança da etapa do pedido. |
| cOrdemDecrescente | string(1) | não | Indica se a ordem de exibição é Decrescente caso seja informado "S". |
| dDtInicial | string(10) | não | Data inicial. No formato dd/mm/aaaa. |
| dDtFinal | string(10) | não | Data final. No formato dd/mm/aaaa. |
| cHrInicial | string(8) | não | Hora inicial. No formato hh:mm:ss. |
| cHrFinal | string(8) | não | Hora final. No Formato hh:mm:ss. |
| nCodPed | integer | não | Código do Pedido de Venda de Produto. |
| cCodIntPed | string(60) | não | Código de Integração do Pedido de Venda de Produto. |
| cEtapa | string(2) | não | Etapa do Pedido de Venda. |

### pedidovendaetapa_listaretapaspedido_response

ListarEtapasPedido Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página resgatada. |
| nTotPaginas | integer | não | Número total de páginas encontradas. |
| nRegistros | integer | não | Número de registros retornados na página. |
| nTotRegistros | integer | não | Número total de registros encontrados. |
| etapasPedido | etapasPedidoArray | não | Lista de status do pedido encontrados. |
