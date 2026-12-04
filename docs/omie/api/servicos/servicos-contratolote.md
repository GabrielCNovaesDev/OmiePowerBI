# Contratos de Serviço - Fat. em Lote — `ContratoLote`

> Fonte: https://app.omie.com.br/api/v1/servicos/contratolote/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Serviços e NFS-e
- **Descrição:** Faturamento de Contratos de Serviço em Lote
- **Endpoint:** `POST https://app.omie.com.br/api/v1/servicos/contratolote/`
- **Versão:** v1
- **Métodos:** `FaturarLoteContrato`, `ListarLotesContrato`, `StatusLoteContrato`

## Métodos

### FaturarLoteContrato

| Parâmetro | Tipo | Descrição |
|---|---|---|
| FaturarLoteContratoRequest | [FaturarLoteContratoRequest](#faturarlotecontratorequest) | FaturarLoteContrato Request |

**Retorno:** FaturarLoteContratoResponse — FaturarLoteContrato Response

Exemplo de `param`:

```json
{
"cCodIntLote":"9999999"
}
```

### ListarLotesContrato

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ListarLotesContratoRequest | [ListarLotesContratoRequest](#listarlotescontratorequest) | ListarLotesContrato Request |

**Retorno:** ListarLotesContratoResponse — ListarLotesContrato Response

Exemplo de `param`:

```json
{
"dDtIncDe":"30/09/2026",
"dDtIncAte":"30/09/2026"
}
```

### StatusLoteContrato

Status do lote faturado a partir do ID.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| StatusLoteContratoRequest | [StatusLoteContratoRequest](#statuslotecontratorequest) | StatusLoteContrato Request |

**Retorno:** StatusLoteContratoResponse — StatusLoteContrato Response

Exemplo de `param`:

```json
{
"nIdLoteFat":45223245
}
```

## Tipos

### FaturarLoteContratoRequest

FaturarLoteContrato Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntLote | string(20) | não | Codigo integração do Lote. |

### FaturarLoteContratoResponse

FaturarLoteContrato Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nQtdeFat | integer | não | Qtde de contratos de serviços faturados. |
| nIdLoteFat | integer | não | Id do Lote de Faturamento da Controle de Serviço |

### ListarLotesContratoRequest

ListarLotesContrato Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer nRegistros integer nIdLoteFat integer | não | Id do Lote de Faturamento da Controle de Serviço |
| cExibirDetalhes | string(1) | não | Exibe detalhamento do processamento por lote (S/N). Default "N" |
| dDtIncDe | string(10) | não | Data de Inclusão do processamento |
| dDtIncAte | string(10) | não | Data de Inclusão até do processamento |

### ListarLotesContratoResponse

ListarLotesContrato Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer nTotPaginas integer nRegistros integer nTotRegistros integer lotes lotesArray | não | Contratos de Serviço encontrados para data de faturamento enviadas |

### StatusLoteContratoRequest

StatusLoteContrato Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdLoteFat | integer | não | Id do Lote de Faturamento da Controle de Serviço |

### StatusLoteContratoResponse

StatusLoteContrato Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdLoteFat | integer | não | Id do Lote de Faturamento da Controle de Serviço |
| nQtdeTotal | integer | não | Quantidade de Contratos de Serviço na Fila |
| nQtdeProcessadas | integer | não | Quantidade de Contratos de Serviço processadas |
| cOrigem | string(3) | não | Origem do faturamento. MAN-Manual SCH-Scheduler API - Integração |
| cStatus | string(10) | não | Status do faturamento. RUNNING DONE ERROR |

### detalhes

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdPedido | integer | não | Id da Ordem de Serviço gerada |
| nIdContrato | integer | não | Id do contrato processado |
| cStatus | string(10) | não | Status do faturamento. RUNNING DONE ERROR |
| cMensagem | string(500) | não | Detalhamento do Status do processamento. |

### lotes

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdLoteFat | integer | não | Id do Lote de Faturamento da Controle de Serviço |
| nQtdeTotal | integer | não | Quantidade de Contratos de Serviço na Fila |
| nQtdeProcessadas | integer | não | Quantidade de Contratos de Serviço processadas |
| cOrigem | string(3) | não | Origem do faturamento. MAN-Manual SCH-Scheduler API - Integração |
| cStatus | string(10) | não | Status do faturamento. RUNNING DONE ERROR |
| dUltimaAtual | text hUltimaAtual string dInicioProc text hInicioProc string 8 dConclusaoProc text hConclusaoProc string 8 detalhes detalhes(8) | não | Contrato de Serviços que foram processadas pelo lote filtrado |

### lotesArray

Este parâmetro é um array do tipo lotes

Lista de lotes

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
