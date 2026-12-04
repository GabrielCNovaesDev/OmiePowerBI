# Clientes - Características — `ClientesCaracteristicas`

> Fonte: https://app.omie.com.br/api/v1/geral/clientescaract/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Geral
- **Descrição:** Cria/edita/consulta características de clientes
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/clientescaract/`
- **Versão:** v1
- **Métodos:** `AlterarCaractCliente`, `ConsultarCaractCliente`, `ExcluirCaractCliente`, `ExcluirTodasCaractCliente`, `IncluirCaractCliente`

## Métodos

### AlterarCaractCliente

| Parâmetro | Tipo | Descrição |
|---|---|---|
| AlterarCaractClienteRequest | [AlterarCaractClienteRequest](#alterarcaractclienterequest) | AlterarCaractCliente Request |

**Retorno:** AlterarCaractClienteResponse — AlterarCaractCliente Response

Exemplo de `param`:

```json
{
"codigo_cliente_omie": 0,
"codigo_cliente_integracao": "",
"campo": "",
"conteudo": ""
}
```

### ConsultarCaractCliente

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ConsultarCaractClienteRequest | [ConsultarCaractClienteRequest](#consultarcaractclienterequest) | ConsultarCaractCliente Request |

**Retorno:** ConsultarCaractClienteResponse — ConsultarCaractCliente Response

Exemplo de `param`:

```json
{
"codigo_cliente_omie": 0,
"codigo_cliente_integracao": ""
}
```

### ExcluirCaractCliente

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ExcluirCaractClienteRequest | [ExcluirCaractClienteRequest](#excluircaractclienterequest) | ExcluirCaractCliente Request |

**Retorno:** ExcluirCaractClienteResponse — ExcluirCaractCliente Response

Exemplo de `param`:

```json
{
"codigo_cliente_omie": 0,
"codigo_cliente_integracao": "",
"campo": ""
}
```

### ExcluirTodasCaractCliente

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ExcluirTodasCaractClienteRequest | [ExcluirTodasCaractClienteRequest](#excluirtodascaractclienterequest) | ExcluirTodasCaractCliente Request |

**Retorno:** ExcluirTodasCaractClienteResponse — ExcluirTodasCaractCliente Response

Exemplo de `param`:

```json
{
"codigo_cliente_omie": 0,
"codigo_cliente_integracao": ""
}
```

### IncluirCaractCliente

| Parâmetro | Tipo | Descrição |
|---|---|---|
| IncluirCaractClienteRequest | [IncluirCaractClienteRequest](#incluircaractclienterequest) | IncluirCaractCliente Request |

**Retorno:** IncluirCaractClienteResponse — IncluirCaractCliente Response

Exemplo de `param`:

```json
{
"codigo_cliente_omie": 0,
"codigo_cliente_integracao": "",
"campo": "",
"conteudo": ""
}
```

## Tipos

### AlterarCaractClienteRequest

AlterarCaractCliente Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_cliente_omie | integer | não | Código do cliente ou fornecedor. |
| codigo_cliente_integracao | string(60) | não | Código de integração com sistemas legados. |
| campo | string(30) | não | Nome da característica. Caso não encontre a característica um novo cadastro será adicionado. |
| conteudo | string(60) | não | Conteúdo da característica. Caso o valor desse campo não seja informado a característica será excluída para o cliente ou fornecedor. |

### AlterarCaractClienteResponse

AlterarCaractCliente Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_cliente_omie | integer | não | Código do cliente ou fornecedor. |
| codigo_cliente_integracao | string(60) | não | Código de integração com sistemas legados. |
| codigo_status | string(4) | não | Código do status de processamento. |
| descricao_status | text | não | Descrição do status de processamento. |

### ConsultarCaractClienteRequest

ConsultarCaractCliente Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_cliente_omie | integer | não | Código do cliente ou fornecedor. |
| codigo_cliente_integracao | string(60) | não | Código de integração com sistemas legados. |

### ConsultarCaractClienteResponse

ConsultarCaractCliente Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_cliente_omie | integer | não | Código do cliente ou fornecedor. |
| codigo_cliente_integracao | string(60) | não | Código de integração com sistemas legados. |
| caracteristicas | caracteristicasArray | não | Características do cliente ou fornecedor. |

### ExcluirCaractClienteRequest

ExcluirCaractCliente Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_cliente_omie | integer | não | Código do cliente ou fornecedor. |
| codigo_cliente_integracao | string(60) | não | Código de integração com sistemas legados. |
| campo | string(30) | não | Nome da característica. Caso não encontre a característica um novo cadastro será adicionado. |

### ExcluirCaractClienteResponse

ExcluirCaractCliente Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_cliente_omie | integer | não | Código do cliente ou fornecedor. |
| codigo_cliente_integracao | string(60) | não | Código de integração com sistemas legados. |
| codigo_status | string(4) | não | Código do status de processamento. |
| descricao_status | text | não | Descrição do status de processamento. |

### ExcluirTodasCaractClienteRequest

ExcluirTodasCaractCliente Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_cliente_omie | integer | não | Código do cliente ou fornecedor. |
| codigo_cliente_integracao | string(60) | não | Código de integração com sistemas legados. |

### ExcluirTodasCaractClienteResponse

ExcluirTodasCaractCliente Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_cliente_omie | integer | não | Código do cliente ou fornecedor. |
| codigo_cliente_integracao | string(60) | não | Código de integração com sistemas legados. |
| codigo_status | string(4) | não | Código do status de processamento. |
| descricao_status | text | não | Descrição do status de processamento. |

### IncluirCaractClienteRequest

IncluirCaractCliente Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_cliente_omie | integer | não | Código do cliente ou fornecedor. |
| codigo_cliente_integracao | string(60) | não | Código de integração com sistemas legados. |
| campo | string(30) | não | Nome da característica. Caso não encontre a característica um novo cadastro será adicionado. |
| conteudo | string(60) | não | Conteúdo da característica. Caso o valor desse campo não seja informado a característica será excluída para o cliente ou fornecedor. |

### IncluirCaractClienteResponse

IncluirCaractCliente Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_cliente_omie | integer | não | Código do cliente ou fornecedor. |
| codigo_cliente_integracao | string(60) | não | Código de integração com sistemas legados. |
| codigo_status | string(4) | não | Código do status de processamento. |
| descricao_status | text | não | Descrição do status de processamento. |

### caracteristicas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| campo | string(30) | não | Nome da característica. Caso não encontre a característica um novo cadastro será adicionado. |
| conteudo | string(60) | não | Conteúdo da característica. Caso o valor desse campo não seja informado a característica será excluída para o cliente ou fornecedor. |

### caracteristicasArray

Este parâmetro é um array do tipo caracteristicas

Lista de caracteristicas

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
