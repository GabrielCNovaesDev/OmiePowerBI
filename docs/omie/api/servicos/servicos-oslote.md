# Ordens de Serviço - Fat. em Lote — `OrdemServicoLote`

> Fonte: https://app.omie.com.br/api/v1/servicos/oslote/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Serviços e NFS-e
- **Descrição:** Faturamento de Ordens de Serviço em Lote
- **Endpoint:** `POST https://app.omie.com.br/api/v1/servicos/oslote/`
- **Versão:** v1
- **Métodos:** `FaturarLoteOS`, `ListarLoteNfse`, `ListarLotesOS`, `StatusLoteOS`

## Métodos

### FaturarLoteOS

| Parâmetro | Tipo | Descrição |
|---|---|---|
| FaturarLoteOSRequest | [FaturarLoteOSRequest](#faturarloteosrequest) | FaturarLoteOS Request |

**Retorno:** FaturarLoteOSResponse — FaturarLoteOS Response

Exemplo de `param`:

```json
{
"cEtapa":"50"
}
```

### ListarLoteNfse

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ListarLoteNfseRequest | [ListarLoteNfseRequest](#listarlotenfserequest) | ListarLoteNfse Request |

**Retorno:** ListarLoteNfseResponse — ListarLoteNfse Response

Exemplo de `param`:

```json
{
"dDtFat":"30/09/2026",
"cStatusLote":"001"
}
```

### ListarLotesOS

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ListarLotesOSRequest | [ListarLotesOSRequest](#listarlotesosrequest) | ListarLotesOS Request |

**Retorno:** ListarLotesOSResponse — ListarLotesOS Response

Exemplo de `param`:

```json
{
"dDtIncDe":"30/09/2026",
"dDtIncAte":"30/09/2026"
}
```

### StatusLoteOS

Status do lote faturado a partir do ID.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| StatusLoteOsRequest | [StatusLoteOsRequest](#statusloteosrequest) | StatusLoteOS Request |

**Retorno:** StatusLoteOsResponse — StatusLoteOS Response

Exemplo de `param`:

```json
{
"nIdLoteFat":45223245
}
```

## Tipos

### FaturarLoteOSRequest

FaturarLoteOS Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cEtapa | string(2) | não | Etapa da Operação de Venda. Utilize a tag "codigo" do método "ListarEtapasFaturamento" da API /api/v1/produtos/etapafat/ para obter essa informação. Os valores são fixos, mas as descrições (funções atribuídas a cada coluna pode mudar. A API irá indicar a descrição de cada coluna. Os valores disponíveis para esse campo podem ser: "10" - Primeira coluna "20" - Segunda coluna "30" - Terceira coluna "40" - Quarta coluna "50" - Faturar |

### FaturarLoteOSResponse

FaturarLoteOS Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nQtdeFat | integer | não | Qtde de Ordens de Serviço faturadas. |
| nIdLoteFat | integer | não | Id do Lote de Faturamento da Ordem de Serviço |

### ListarLoteNfseRequest

ListarLoteNfse Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer nRegistros integer dDtFat string(10) | não | Data de Faturamento |
| cStatusLote | string(3) | não | Código do status do lote enviado para a prefeitura. Pode ser: 001 - Aguardando envio para a prefeitura. 002 - Enviado para a prefeitura, aguardando processamento. 003 - Processado com erro. 004 - Processado com sucesso. 005 - Cancelado com sucesso. |

### ListarLoteNfseResponse

ListarLoteNfse Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer nTotPaginas integer nRegistros integer nTotRegistros integer nfseLote nfseLoteArray | não | Notas encontradas para o Status e data de faturamento enviadas |

### ListarLotesOSRequest

ListarLotesOS Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer nRegistros integer nIdLoteFat integer | não | Id do Lote de Faturamento da Ordem de Serviço |
| cExibirDetalhes | string(1) | não | Exibe detalhamento do processamento por lote (S/N). Default "N" |
| dDtIncDe | string(10) | não | Data de Inclusão do processamento |
| dDtIncAte | string(10) | não | Data de Inclusão até do processamento |

### ListarLotesOSResponse

ListarLotesOS Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer nTotPaginas integer nRegistros integer nTotRegistros integer lotes lotesArray | não | Notas encontradas para data de faturamento enviadas |

### StatusLoteOsRequest

StatusLoteOS Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdLoteFat | integer | não | Id do Lote de Faturamento da Ordem de Serviço |

### StatusLoteOsResponse

StatusLoteOS Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdLoteFat | integer | não | Id do Lote de Faturamento da Ordem de Serviço |
| nQtdeTotal | integer | não | Quantidade de Contrato de Serviço na Fila |
| nQtdeProcessadas | integer | não | Quantidade de Contrato de Serviços processados |
| cOrigem | string(3) | não | Origem do faturamento. MAN-Manual SCH-Scheduler API - Integração |
| cStatus | string(10) | não | Status do faturamento. RUNNING DONE ERROR |

### detalhes

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdPedido | integer | não | Id do pedido processado |
| cStatus | string(10) | não | Status do faturamento. RUNNING DONE ERROR |
| cMensagem | string(500) | não | Detalhamento do Status do processamento. |

### lotes

Notas encontradas para data de faturamento enviadas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdLoteFat | integer | não | Id do Lote de Faturamento da Ordem de Serviço |
| nQtdeTotal | integer | não | Quantidade de Contrato de Serviço na Fila |
| nQtdeProcessadas | integer | não | Quantidade de Contrato de Serviços processados |
| cOrigem | string(3) | não | Origem do faturamento. MAN-Manual SCH-Scheduler API - Integração |
| cStatus | string(10) | não | Status do faturamento. RUNNING DONE ERROR |
| dUltimaAtual | text hUltimaAtual string dInicioProc text hInicioProc string 8 dConclusaoProc text hConclusaoProc string 8 detalhes detalhes(8) | não | Ordens de serviços que foram processadas pelo lote filtrado |

### lotesArray

Este parâmetro é um array do tipo lotes

Lista de lotes

### nfseLote

Notas encontradas para o Status e data de faturamento enviadas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nLote | integer | não | Lote da NFS-e gerada. |
| cNumOs | string(15) | não | Número da Ordem de Serviço (Conforme visualizada em tela pelo cliente) |
| cNumContrato | string(20) | não | Número do Contrato |
| nCodOS | integer | não | ID da Ordem de Serviço (código interno de controle). |
| cNumRps | string(10) | não | Número do Recibo Provisório de Serviços (RPS). |
| cNumNfse | string(20) | não | Número da NFS-e gerada. |
| cCodVerif | string(50) | não | Código de Verificação da NFS-e gerada. |
| nCodNF | integer | não | Código da Nota Fiscal gerada. (Gerado Internamente, não é exibido na tela) |
| dDtFat | string(10) | não | Data de Faturamento |
| cStatusLote | string(3) | não | Código do status do lote enviado para a prefeitura. Pode ser: 001 - Aguardando envio para a prefeitura. 002 - Enviado para a prefeitura, aguardando processamento. 003 - Processado com erro. 004 - Processado com sucesso. 005 - Cancelado com sucesso. |

### nfseLoteArray

Este parâmetro é um array do tipo nfseLote

Lista de nfseLote

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
