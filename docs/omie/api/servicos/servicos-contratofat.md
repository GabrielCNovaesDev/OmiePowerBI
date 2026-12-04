# Contratos de Serviço - Faturamento — `ContratoFaturamento`

> Fonte: https://app.omie.com.br/api/v1/servicos/contratofat/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Serviços e NFS-e
- **Descrição:** Operações de faturamento do Contrato de Serviço
- **Endpoint:** `POST https://app.omie.com.br/api/v1/servicos/contratofat/`
- **Versão:** v1
- **Métodos:** `AtivarContrato`, `CancelarContrato`, `FaturarContrato`, `ObterContratos`, `ReativarContrato`, `SuspenderContrato`, `ValidarContrato`

## Métodos

### AtivarContrato

Ativa um contrato

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ctrAtivarRequest | [ctrAtivarRequest](#ctrativarrequest) | AtivarContrato Request |

**Retorno:** ctrAtivarResponse — AtivarContrato Response

Exemplo de `param`:

```json
{
"nCodCtr": 0
}
```

### CancelarContrato

Cancela contrato

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ctrCancelarRequest | [ctrCancelarRequest](#ctrcancelarrequest) | CancelarContrato Request |

**Retorno:** ctrCancelarResponse — CancelarContrato Response

Exemplo de `param`:

```json
{
"nCodCtr": 0
}
```

### FaturarContrato

Fatura um contrato.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ctrFaturarRequest | [ctrFaturarRequest](#ctrfaturarrequest) | FaturarContrato Request |

**Retorno:** ctrFaturarResponse — FaturarContrato Response

Exemplo de `param`:

```json
{
"nCodCtr": 0
}
```

### ObterContratos

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ctrObterRequest | [ctrObterRequest](#ctrobterrequest) | ObterContratos Request |

**Retorno:** ctrObterResponse — ObterContratos Response

Exemplo de `param`:

```json
{
"cEtapa": "50"
}
```

### ReativarContrato

Reativar contrato

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ctrReativarRequest | [ctrReativarRequest](#ctrreativarrequest) | ReativarContrato Request |

**Retorno:** ctrReativarResponse — ReativarContrato Response

Exemplo de `param`:

```json
{
"nCodCtr": 0
}
```

### SuspenderContrato

Suspende contrato

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ctrSuspenderRequest | [ctrSuspenderRequest](#ctrsuspenderrequest) | SuspenderContrato Request |

**Retorno:** ctrSuspenderResponse — SuspenderContrato Response

Exemplo de `param`:

```json
{
"nCodCtr": 0
}
```

### ValidarContrato

Valida os dados de um contrato para faturamento.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ctrValidarRequest | [ctrValidarRequest](#ctrvalidarrequest) | ValidarContrato Request |

**Retorno:** ctrValidarResponse — ValidarContrato Response

Exemplo de `param`:

```json
{
"nCodCtr": 0
}
```

## Tipos

### ctrAtivarRequest

AtivarContrato Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCtr | integer | sim | Código do Contrato de Serviço. |

### ctrAtivarResponse

AtivarContrato Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCtr | integer | sim | Código do Contrato de Serviço. |
| cCodStatus | string(4) | não | Código do Status |
| cDescStatus | text | não | Descrição do Status |

### ctrCancelarRequest

CancelarContrato Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCtr | integer | sim | Código do Contrato de Serviço. |

### ctrCancelarResponse

CancelarContrato Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCtr | integer | sim | Código do Contrato de Serviço. |
| cCodStatus | string(4) | não | Código do Status |
| cDescStatus | text | não | Descrição do Status |

### ctrFaturarRequest

FaturarContrato Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCtr | integer | sim | Código do Contrato de Serviço. |

### ctrFaturarResponse

FaturarContrato Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCtr | integer | sim | Código do Contrato de Serviço. |
| nCodOS | integer | não | Código da Ordem de Serviço gerada. |
| cCodStatus | string(4) | não | Código do Status |
| cDescStatus | text | não | Descrição do Status |

### ctrObterRequest

ObterContratos Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cEtapa | string(2) | sim | Código da Etapa. Valores possíveis: 10 - Lista todos os contratos. 20 - Lista somente os contratos ativos, que devem ser faturados até a data atual, que a data atual esteja dentro do período de vigência e ainda não foram faturados no mês. 30 - Lista os contratos faturados no mês atual. 40 - Lista todos os contratos ativos que precisam ser renovados nos próximos 90 dias. |

### ctrObterResponse

ObterContratos Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cEtapa | string(2) | sim | Código da Etapa. Valores possíveis: 10 - Lista todos os contratos. 20 - Lista somente os contratos ativos, que devem ser faturados até a data atual, que a data atual esteja dentro do período de vigência e ainda não foram faturados no mês. 30 - Lista os contratos faturados no mês atual. 40 - Lista todos os contratos ativos que precisam ser renovados nos próximos 90 dias. |
| listaContratos | listaContratosArray | não | Lista de contratos encontrados na etapa solicitada. |

### ctrReativarRequest

ReativarContrato Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCtr | integer | sim | Código do Contrato de Serviço. |

### ctrReativarResponse

ReativarContrato Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCtr | integer | sim | Código do Contrato de Serviço. |
| cCodStatus | string(4) | não | Código do Status |
| cDescStatus | text | não | Descrição do Status |

### ctrSuspenderRequest

SuspenderContrato Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCtr | integer | sim | Código do Contrato de Serviço. |

### ctrSuspenderResponse

SuspenderContrato Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCtr | integer | sim | Código do Contrato de Serviço. |
| cCodStatus | string(4) | não | Código do Status |
| cDescStatus | text | não | Descrição do Status |

### ctrValidarRequest

ValidarContrato Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCtr | integer | sim | Código do Contrato de Serviço. |

### ctrValidarResponse

ValidarContrato Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCtr | integer | sim | Código do Contrato de Serviço. |
| cCodStatus | string(4) | não | Código do Status |
| cDescStatus | text | não | Descrição do Status |

### listaContratos

Lista de contratos encontrados na etapa solicitada.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCtr | integer | sim | Código do Contrato de Serviço. |
| cNumCtr | string(60) | não | Número do Contrato de Serviços (Informado pelo usuário / visualizado na tela) |

### listaContratosArray

Este parâmetro é um array do tipo listaContratos

Lista de listaContratos

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
