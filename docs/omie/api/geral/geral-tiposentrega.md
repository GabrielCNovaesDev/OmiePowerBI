# Tipo de Entrega — `TiposEntrega`

> Fonte: https://app.omie.com.br/api/v1/geral/tiposentrega/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Geral › Cadastros Auxiliares
- **Descrição:** Criar/edita/consulta e exclui tipo de entrega de fornecedores
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/tiposentrega/`
- **Versão:** v1
- **Métodos:** `AlterarTipoEntrega`, `ConsultarTipoEntrega`, `ExcluirTipoEntrega`, `IncluirTipoEntrega`, `ListarTipoEntrega`

## Métodos

### AlterarTipoEntrega

Alterar tipo de entrega

| Parâmetro | Tipo | Descrição |
|---|---|---|
| teAlterarRequest | [teAlterarRequest](#tealterarrequest) | AlterarTipoEntrega Request |

**Retorno:** teAlterarResponse — AlterarTipoEntrega Response

Exemplo de `param`:

```json
{
"nCodEntrega": 0,
"cCodIntEntrega": "",
"cDescricao": "",
"cInativo": "N"
}
```

### ConsultarTipoEntrega

Consultar tipo de entrega

| Parâmetro | Tipo | Descrição |
|---|---|---|
| teConsultarRequest | [teConsultarRequest](#teconsultarrequest) | ConsultarTipoEntrega Request |

**Retorno:** teConsultarResponse — ConsultarTipoEntrega Response

Exemplo de `param`:

```json
{
"nCodEntrega": 0,
"cCodIntEntrega": ""
}
```

### ExcluirTipoEntrega

Excluir tipo de entrega

| Parâmetro | Tipo | Descrição |
|---|---|---|
| teExcluirRequest | [teExcluirRequest](#teexcluirrequest) | ExcluirTipoEntrega Request |

**Retorno:** teExcluirResponse — ExcluirTipoEntrega Response

Exemplo de `param`:

```json
{
"nCodEntrega": 0,
"cCodIntEntrega": ""
}
```

### IncluirTipoEntrega

Incluir tipo de entrega

| Parâmetro | Tipo | Descrição |
|---|---|---|
| teIncluirRequest | [teIncluirRequest](#teincluirrequest) | IncluirTipoEntrega Request |

**Retorno:** teIncluirResponse — IncluirTipoEntrega Response

Exemplo de `param`:

```json
{
"nCodTransp": 0,
"cCodIntEntrega": "",
"cDescricao": "",
"cInativo": "N"
}
```

### ListarTipoEntrega

Listar tipo de entrega

| Parâmetro | Tipo | Descrição |
|---|---|---|
| teListarRequest | [teListarRequest](#telistarrequest) | ListarTipoEntrega Request |

**Retorno:** teListarResponse — ListarTipoEntrega Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegistrosPorPagina": 50,
"nCodTransp": 0
}
```

## Tipos

### CadTiposEntrega

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTransp | integer | não | Código da transportadora |
| nCodEntrega | integer | não | Código do tipo de entrega |
| cCodIntEntrega | string(40) | não | Código de integração do tipo de entrega |
| cDescricao | string(80) | não | Descrição do tipo de entrega |
| cInativo | string(1) | não | Tipo de entrega inativo [S/N] |

### CadTiposEntregaArray

Este parâmetro é um array do tipo CadTiposEntrega

Lista de CadTiposEntrega

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### teAlterarRequest

AlterarTipoEntrega Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodEntrega | integer | não | Código do tipo de entrega |
| cCodIntEntrega | string(40) | não | Código de integração do tipo de entrega |
| cDescricao | string(80) | não | Descrição do tipo de entrega |
| cInativo | string(1) | não | Tipo de entrega inativo [S/N] |

### teAlterarResponse

AlterarTipoEntrega Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodEntrega | integer | não | Código do tipo de entrega |
| cCodIntEntrega | string(40) | não | Código de integração do tipo de entrega |
| cCodStatus | string(4) | não | Código do status do tipo de entrega |
| cDesStatus | text | não | Descrição do status do tipo de entrega |

### teConsultarRequest

ConsultarTipoEntrega Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodEntrega | integer | não | Código do tipo de entrega |
| cCodIntEntrega | string(40) | não | Código de integração do tipo de entrega |

### teConsultarResponse

ConsultarTipoEntrega Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTransp | integer | não | Código da transportadora |
| nCodEntrega | integer | não | Código do tipo de entrega |
| cCodIntEntrega | string(40) | não | Código de integração do tipo de entrega |
| cDescricao | string(80) | não | Descrição do tipo de entrega |
| cInativo | string(1) | não | Tipo de entrega inativo [S/N] |

### teExcluirRequest

ExcluirTipoEntrega Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodEntrega | integer | não | Código do tipo de entrega |
| cCodIntEntrega | string(40) | não | Código de integração do tipo de entrega |

### teExcluirResponse

ExcluirTipoEntrega Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodEntrega | integer | não | Código do tipo de entrega |
| cCodIntEntrega | string(40) | não | Código de integração do tipo de entrega |
| cCodStatus | string(4) | não | Código do status do tipo de entrega |
| cDesStatus | text | não | Descrição do status do tipo de entrega |

### teIncluirRequest

IncluirTipoEntrega Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTransp | integer | não | Código da transportadora |
| cCodIntEntrega | string(40) | não | Código de integração do tipo de entrega |
| cDescricao | string(80) | não | Descrição do tipo de entrega |
| cInativo | string(1) | não | Tipo de entrega inativo [S/N] |

### teIncluirResponse

IncluirTipoEntrega Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodEntrega | integer | não | Código do tipo de entrega |
| cCodIntEntrega | string(40) | não | Código de integração do tipo de entrega |
| cCodStatus | string(4) | não | Código do status do tipo de entrega |
| cDesStatus | text | não | Descrição do status do tipo de entrega |

### teListarRequest

ListarTipoEntrega Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer nRegistrosPorPagina integer dDtAltDe string dDtAltAte string 10 nCodTransp integer(10) | não | Código da transportadora |

### teListarResponse

ListarTipoEntrega Response
