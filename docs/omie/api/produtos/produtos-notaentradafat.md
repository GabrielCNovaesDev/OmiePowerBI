# Nota de Entrada - Faturamento — `NotaEntradaFaturamento`

> Fonte: https://app.omie.com.br/api/v1/produtos/notaentradafat/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Compras, Estoque e Produção
- **Descrição:** Operações de faturamento de Notas de Entrada
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/notaentradafat/`
- **Versão:** v1
- **Métodos:** `CancelarNotaEnt`, `ConcluirNotaEnt`, `ConferirNotaEnt`, `DuplicarNotaEnt`

## Métodos

### CancelarNotaEnt

Cancelar nota de entrada.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| nefatCancelarRequest | [nefatCancelarRequest](#nefatcancelarrequest) | CancelarNotaEnt Request |

**Retorno:** nefatCancelarResponse — CancelarNotaEnt Response

Exemplo de `param`:

```json
{
"nCodNotaEnt" : 0,
"cCodIntNotaEnt" : ""
}
```

### ConcluirNotaEnt

Concluir nota de entrada.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| nefatConcluirRequest | [nefatConcluirRequest](#nefatconcluirrequest) | ConcluirNotaEnt Request |

**Retorno:** nefatConcluirResponse — ConcluirNotaEnt Response

Exemplo de `param`:

```json
{
"nCodNotaEnt" : 0,
"cCodIntNotaEnt" : ""
}
```

### ConferirNotaEnt

Conferir nota de entrada.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| nefatConferirRequest | [nefatConferirRequest](#nefatconferirrequest) | ConferirNotaEnt Request |

**Retorno:** nefatConferirResponse — ConferirNotaEnt Response

Exemplo de `param`:

```json
{
"nCodNotaEnt" : 0,
"cCodIntNotaEnt" : ""
}
```

### DuplicarNotaEnt

Duplicar nota de entrada.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| nefatDuplicarRequest | [nefatDuplicarRequest](#nefatduplicarrequest) | DuplicarNotaEnt Request |

**Retorno:** nefatDuplicarResponse — DuplicarNotaEnt Response

Exemplo de `param`:

```json
{
"nCodNotaEnt" : 0,
"cCodIntNotaEnt" : ""
}
```

## Tipos

### nefatCancelarRequest

CancelarNotaEnt Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodNotaEnt | integer | não | ID da nota de entrada. |
| cCodIntNotaEnt | string(20) | não | Código de integração da nota de entrada. |

### nefatCancelarResponse

CancelarNotaEnt Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodNotaEnt | integer | não | ID da nota de entrada. |
| cCodIntNotaEnt | string(20) | não | Código de integração da nota de entrada. |
| cCodStatus | string(4) | não | Código do status. |
| cDescStatus | text | não | Descrição do status. |

### nefatConcluirRequest

ConcluirNotaEnt Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodNotaEnt | integer | não | ID da nota de entrada. |
| cCodIntNotaEnt | string(20) | não | Código de integração da nota de entrada. |

### nefatConcluirResponse

ConcluirNotaEnt Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodNotaEnt | integer | não | ID da nota de entrada. |
| cCodIntNotaEnt | string(20) | não | Código de integração da nota de entrada. |
| cCodStatus | string(4) | não | Código do status. |
| cDescStatus | text | não | Descrição do status. |

### nefatConferirRequest

ConferirNotaEnt Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodNotaEnt | integer | não | ID da nota de entrada. |
| cCodIntNotaEnt | string(20) | não | Código de integração da nota de entrada. |

### nefatConferirResponse

ConferirNotaEnt Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodNotaEnt | integer | não | ID da nota de entrada. |
| cCodIntNotaEnt | string(20) | não | Código de integração da nota de entrada. |
| cCodStatus | string(4) | não | Código do status. |
| cDescStatus | text | não | Descrição do status. |

### nefatDuplicarRequest

DuplicarNotaEnt Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodNotaEnt | integer | não | ID da nota de entrada. |
| cCodIntNotaEnt | string(20) | não | Código de integração da nota de entrada. |

### nefatDuplicarResponse

DuplicarNotaEnt Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodNotaEnt | integer | não | ID da nota de entrada. |
| cCodIntNotaEnt | string(20) | não | Código de integração da nota de entrada. |
| cCodStatus | string(4) | não | Código do status. |
| cDescStatus | text | não | Descrição do status. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
