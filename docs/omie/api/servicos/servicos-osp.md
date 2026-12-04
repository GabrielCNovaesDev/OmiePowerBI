# Ordens de Serviço - Faturamento — `OrdemServicoFaturamento`

> Fonte: https://app.omie.com.br/api/v1/servicos/osp/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Serviços e NFS-e
- **Descrição:** Operações de faturamento de OS
- **Endpoint:** `POST https://app.omie.com.br/api/v1/servicos/osp/`
- **Versão:** v1
- **Métodos:** `AssociarCodIntOS`, `CancelarOS`, `DuplicarOS`, `FaturarOS`, `ObterOS`, `ReenviarOS`, `ValidarOS`

## Métodos

### AssociarCodIntOS

| Parâmetro | Tipo | Descrição |
|---|---|---|
| osAssociarCodIntRequest | [osAssociarCodIntRequest](#osassociarcodintrequest) | AssociarCodIntOS Request |

**Retorno:** osAssociarCodIntResponse — AssociarCodIntOS Response

Exemplo de `param`:

```json
{
"cCodIntOS": "",
"nCodOS": 0
}
```

### CancelarOS

| Parâmetro | Tipo | Descrição |
|---|---|---|
| osCancelarRequest | [osCancelarRequest](#oscancelarrequest) | CancelarOS Request |

**Retorno:** osCancelarResponse — CancelarOS Response

Exemplo de `param`:

```json
{
"cCodIntOS": "",
"nCodOS": 0
}
```

### DuplicarOS

| Parâmetro | Tipo | Descrição |
|---|---|---|
| osDuplicarRequest | [osDuplicarRequest](#osduplicarrequest) | DuplicarOS Request |

**Retorno:** osDuplicarResponse — DuplicarOS Response

Exemplo de `param`:

```json
{
"cCodIntOS": "",
"nCodOS": 0
}
```

### FaturarOS

| Parâmetro | Tipo | Descrição |
|---|---|---|
| osFaturarRequest | [osFaturarRequest](#osfaturarrequest) | FaturarOS Request |

**Retorno:** osFaturarResponse — FaturarOS Response

Exemplo de `param`:

```json
{
"cCodIntOS": "",
"nCodOS": 0
}
```

### ObterOS

| Parâmetro | Tipo | Descrição |
|---|---|---|
| osObterRequest | [osObterRequest](#osobterrequest) | ObterOS Request |

**Retorno:** osObterResponse — ObterOS Response

Exemplo de `param`:

```json
{
"cEtapa": "50"
}
```

### ReenviarOS

| Parâmetro | Tipo | Descrição |
|---|---|---|
| osReenviarRequest | [osReenviarRequest](#osreenviarrequest) | ReenviarOS Request |

**Retorno:** osReenviarResponse — ReenviarOS Response

Exemplo de `param`:

```json
{
"cCodIntOS": "",
"nCodOS": 0
}
```

### ValidarOS

| Parâmetro | Tipo | Descrição |
|---|---|---|
| osValidarRequest | [osValidarRequest](#osvalidarrequest) | ValidarOS Request |

**Retorno:** osValidarResponse — ValidarOS Response

Exemplo de `param`:

```json
{
"cCodIntOS": "",
"nCodOS": 0
}
```

## Tipos

### listaOS

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdPed | integer | não | Código do Pedido de Venda |
| cNumPedido | string(15) | não | Número do Pedido de Venda |

### listaOSArray

Este parâmetro é um array do tipo listaOS

Lista de listaOS

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### osAssociarCodIntRequest

AssociarCodIntOS Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntOS | string(60) | não | Código de Integração da OS |
| nCodOS | integer | não | Código da Ordem de Serviço |

### osAssociarCodIntResponse

AssociarCodIntOS Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntOS | string(60) | não | Código de Integração da OS |
| nCodOS | integer | não | Código da Ordem de Serviço |
| cCodStatus | string(4) | não | Código do Status |
| cDescStatus | text | não | Descrição do Status |

### osCancelarRequest

CancelarOS Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntOS | string(60) | não | Código de Integração da OS |
| nCodOS | integer | não | Código da Ordem de Serviço |
| cCancelarNfse | string(1) | não | Indica se havará o cancelamento da NFS-e na prefeitura (S/N). Default "S". |

### osCancelarResponse

CancelarOS Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntOS | string(60) | não | Código de Integração da OS |
| nCodOS | integer | não | Código da Ordem de Serviço |
| cCodStatus | string(4) | não | Código do Status |
| cDescStatus | text | não | Descrição do Status |

### osDuplicarRequest

DuplicarOS Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntOS | string(60) | não | Código de Integração da OS |
| nCodOS | integer | não | Código da Ordem de Serviço |

### osDuplicarResponse

DuplicarOS Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntOS | string(60) | não | Código de Integração da OS |
| nCodOS | integer | não | Código da Ordem de Serviço |
| cCodStatus | string(4) | não | Código do Status |
| cDescStatus | text | não | Descrição do Status |

### osFaturarRequest

FaturarOS Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntOS | string(60) | não | Código de Integração da OS |
| nCodOS | integer | não | Código da Ordem de Serviço |

### osFaturarResponse

FaturarOS Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntOS | string(60) | não | Código de Integração da OS |
| nCodOS | integer | não | Código da Ordem de Serviço |
| cCodStatus | string(4) | não | Código do Status |
| cDescStatus | text | não | Descrição do Status |

### osObterRequest

ObterOS Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cEtapa | string(2) | sim | Código da Etapa. Valores possíveis: |

### osObterResponse

ObterOS Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cEtapa | string(2) | sim | Código da Etapa. Valores possíveis: |

### osReenviarRequest

ReenviarOS Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntOS | string(60) | não | Código de Integração da OS |
| nCodOS | integer | não | Código da Ordem de Serviço |

### osReenviarResponse

ReenviarOS Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntOS | string(60) | não | Código de Integração da OS |
| nCodOS | integer | não | Código da Ordem de Serviço |
| cCodStatus | string(4) | não | Código do Status |
| cDescStatus | text | não | Descrição do Status |

### osValidarRequest

ValidarOS Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntOS | string(60) | não | Código de Integração da OS |
| nCodOS | integer | não | Código da Ordem de Serviço |

### osValidarResponse

ValidarOS Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntOS | string(60) | não | Código de Integração da OS |
| nCodOS | integer | não | Código da Ordem de Serviço |
| cCodStatus | string(4) | não | Código do Status |
| cDescStatus | text | não | Descrição do Status |
