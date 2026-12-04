# Devolução de venda - Faturamento — `DevolucaoVendaFaturamento`

> Fonte: https://app.omie.com.br/api/v1/produtos/devolucaovendafaturamento/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › Pedidos de Venda
- **Descrição:** Operações de faturamento da devolução de venda
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/devolucaovendafaturamento/`
- **Versão:** v1
- **Métodos:** `FaturarDevolucaoVenda`, `StatusDevolucaoVenda`

## Métodos

### FaturarDevolucaoVenda

| Parâmetro | Tipo | Descrição |
|---|---|---|
| FaturarDevolucaoVendaRequest | [FaturarDevolucaoVendaRequest](#faturardevolucaovendarequest) | FaturarDevolucaoVenda Request |

**Retorno:** FaturarDevolucaoVendaResponse — FaturarDevolucaoVenda Response

Exemplo de `param`:

```json
{
"nCodDevol": 0
}
```

### StatusDevolucaoVenda

| Parâmetro | Tipo | Descrição |
|---|---|---|
| StatusDevolucaoVendaRequest | [StatusDevolucaoVendaRequest](#statusdevolucaovendarequest) | StatusDevolucaoVenda Request |

**Retorno:** StatusDevolucaoVendaResponse — StatusDevolucaoVenda Response

Exemplo de `param`:

```json
{
"nCodDevol": 0
}
```

## Tipos

### FaturarDevolucaoVendaRequest

FaturarDevolucaoVenda Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodDevol | integer | sim | Código da Devolução de Venda. |

### FaturarDevolucaoVendaResponse

FaturarDevolucaoVenda Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodDevol | integer | sim | Código da Devolução de Venda. |
| cCodStatus | string(4) | não | Código do Status. |
| cDescStatus | text | não | Descrição do Status. |

### ListaNfe

Lista de NF-es geradas.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cNumLote | integer | não | Número do lote da NF-e. |
| cStatusLote | string(3) | não | Status do Lote da NF-e. |
| cRecibo | integer | não | Recibo. |
| cContingencia | string(1) | não | NF-e emitida em contingência. |
| cNumNfe | string(10) | não | Número da NF-e gerada. |
| cSerieNfe | string(5) | não | Série da NF-e. |
| cStatusNfe | string(44) | não | Status da NF-e. |
| cChaveNfe | string(44) | não | Chave de Acesso da NF-e. |
| cProtocolo | integer | não | Número do Protocolo. |
| cTipo | string(1) | não | Tipo de Emissão. Pode ser: E - Entrada S - Saída. |
| dEmissao | string(10) | não | Data da Emissão da NF-e. |
| hEmissao | string(8) | não | Hora da Emissão da NF-e. |
| dFatura | string(10) | não | Data do faturamento. |
| hFatura | string(8) | não | Hora de Faturamento. |
| dSaida | string(10) | não | Data de Saída. |
| hSaida | string(8) | não | Hora de Saída da NF-e. |
| listaMensagens | listaMensagensArray | não | Mensagens de Erros. |
| cXmlDistr | text | não | XML de distribuição da NF-e. |
| cUrlDanfe | text | não | Link para o DANFE da NF-e gerada. |

### ListaNfeArray

Este parâmetro é um array do tipo ListaNfe

Lista de ListaNfe

### StatusDevolucaoVendaRequest

StatusDevolucaoVenda Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodDevol | integer | sim | Código da Devolução de Venda. |

### StatusDevolucaoVendaResponse

StatusDevolucaoVenda Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodDevol | integer | sim | Código da Devolução de Venda. |
| cNumPed | string(15) | não | Número da Devolução do Pedido de Venda. |
| cEtapa | string cCancelada string 1(2) | não | NF-e cancelada? (S/N). |
| cFaturada | string(1) | não | NF-e faturada? (S/N). |
| cAmbiente | string(1) | não | Ambiente que a nota foi gerada. |
| vTotal | decimal | não | Valor total do pedido. |
| ListaNfe | ListaNfeArray | não | Lista de NF-es geradas. |
| cCodStatus | string(4) | não | Código do Status. |
| cDescStatus | text | não | Descrição do Status. |

### listaMensagens

Mensagens de Erros.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodigo | text | não | Código da mensagem de erro ou aviso. |
| cDescricao | text | não | Descrição da mensagem de erro ou aviso. |
| cCorrecao | text | não | Correção da descrição de mensagem de erro ou aviso. |

### listaMensagensArray

Este parâmetro é um array do tipo listaMensagens

Lista de listaMensagens

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
