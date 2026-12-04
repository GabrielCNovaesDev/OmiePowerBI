# Contas - Características — `ContasCaracteristicas`

> Fonte: https://app.omie.com.br/api/v1/crm/contascaract/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** CRM
- **Descrição:** Cria/edita/consulta caracterísitcas da conta
- **Endpoint:** `POST https://app.omie.com.br/api/v1/crm/contascaract/`
- **Versão:** v1
- **Métodos:** `AlterarCaractConta`, `ConsultarCaractConta`, `ExcluirCaractConta`, `ExcluirTodasCaractConta`, `IncluirCaractConta`

## Métodos

### AlterarCaractConta

| Parâmetro | Tipo | Descrição |
|---|---|---|
| contascaracteristicas_alterarcaractconta_request | [contascaracteristicas_alterarcaractconta_request](#contascaracteristicas_alterarcaractconta_request) | AlterarCaractConta Request |

**Retorno:** contascaracteristicas_alterarcaractconta_response — AlterarCaractConta Response

Exemplo de `param`:

```json
{
"nCod": 0,
"cCodInt": "",
"campo": "",
"conteudo": ""
}
```

### ConsultarCaractConta

| Parâmetro | Tipo | Descrição |
|---|---|---|
| contascaracteristicas_consultarcaractconta_request | [contascaracteristicas_consultarcaractconta_request](#contascaracteristicas_consultarcaractconta_request) | ConsultarCaractConta Request |

**Retorno:** contascaracteristicas_consultarcaractconta_response — ConsultarCaractConta Response

Exemplo de `param`:

```json
{
"nCod": 0,
"cCodInt": ""
}
```

### ExcluirCaractConta

| Parâmetro | Tipo | Descrição |
|---|---|---|
| contascaracteristicas_excluircaractconta_request | [contascaracteristicas_excluircaractconta_request](#contascaracteristicas_excluircaractconta_request) | ExcluirCaractConta Request |

**Retorno:** contascaracteristicas_excluircaractconta_response — ExcluirCaractConta Response

Exemplo de `param`:

```json
{
"nCod": 0,
"cCodInt": "",
"campo": ""
}
```

### ExcluirTodasCaractConta

| Parâmetro | Tipo | Descrição |
|---|---|---|
| contascaracteristicas_excluirtodascaractconta_request | [contascaracteristicas_excluirtodascaractconta_request](#contascaracteristicas_excluirtodascaractconta_request) | ExcluirTodasCaractConta Request |

**Retorno:** contascaracteristicas_excluirtodascaractconta_response — ExcluirTodasCaractConta Response

Exemplo de `param`:

```json
{
"nCod": 0,
"cCodInt": ""
}
```

### IncluirCaractConta

| Parâmetro | Tipo | Descrição |
|---|---|---|
| contascaracteristicas_incluircaractconta_request | [contascaracteristicas_incluircaractconta_request](#contascaracteristicas_incluircaractconta_request) | IncluirCaractConta Request |

**Retorno:** contascaracteristicas_incluircaractconta_response — IncluirCaractConta Response

Exemplo de `param`:

```json
{
"nCod": 0,
"cCodInt": "",
"campo": "",
"conteudo": ""
}
```

## Tipos

### caracteristicas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| campo | string(30) | sim | Nome da característica. |
| conteudo | string(60) | sim | Conteúdo da característica. |

### caracteristicasArray

Este parâmetro é um array do tipo caracteristicas

Lista de caracteristicas

### contascaracteristicas_alterarcaractconta_request

AlterarCaractConta Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCod | integer | não | Código da conta |
| cCodInt | text | não | Código de integração com sistemas legados |
| campo | string(30) | sim | Nome da característica. |
| conteudo | string(60) | sim | Conteúdo da característica. |

### contascaracteristicas_alterarcaractconta_response

AlterarCaractConta Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCod | integer | não | Código da conta |
| cCodInt | text | não | Código de integração com sistemas legados |
| cCodStatus | string(4) | não | Código do status de processamento |
| cDesStatus | text | não | Descrição do status de processamento |

### contascaracteristicas_consultarcaractconta_request

ConsultarCaractConta Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCod | integer | não | Código da conta |
| cCodInt | text | não | Código de integração com sistemas legados |

### contascaracteristicas_consultarcaractconta_response

ConsultarCaractConta Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCod | integer | não | Código da conta |
| cCodInt | text | não | Código de integração com sistemas legados |
| caracteristicas | caracteristicasArray | não | Características da conta |

### contascaracteristicas_excluircaractconta_request

ExcluirCaractConta Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCod | integer | não | Código da conta |
| cCodInt | text | não | Código de integração com sistemas legados |
| campo | string(30) | sim | Nome da característica. |

### contascaracteristicas_excluircaractconta_response

ExcluirCaractConta Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCod | integer | não | Código da conta |
| cCodInt | text | não | Código de integração com sistemas legados |
| cCodStatus | string(4) | não | Código do status de processamento |
| cDesStatus | text | não | Descrição do status de processamento |

### contascaracteristicas_excluirtodascaractconta_request

ExcluirTodasCaractConta Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCod | integer | não | Código da conta |
| cCodInt | text | não | Código de integração com sistemas legados |

### contascaracteristicas_excluirtodascaractconta_response

ExcluirTodasCaractConta Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCod | integer | não | Código da conta |
| cCodInt | text | não | Código de integração com sistemas legados |
| cCodStatus | string(4) | não | Código do status de processamento |
| cDesStatus | text | não | Descrição do status de processamento |

### contascaracteristicas_incluircaractconta_request

IncluirCaractConta Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCod | integer | não | Código da conta |
| cCodInt | text | não | Código de integração com sistemas legados |
| campo | string(30) | sim | Nome da característica. |
| conteudo | string(60) | sim | Conteúdo da característica. |

### contascaracteristicas_incluircaractconta_response

IncluirCaractConta Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCod | integer | não | Código da conta |
| cCodInt | text | não | Código de integração com sistemas legados |
| cCodStatus | string(4) | não | Código do status de processamento |
| cDesStatus | text | não | Descrição do status de processamento |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
