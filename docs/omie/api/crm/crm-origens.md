# Origens — `origens`

> Fonte: https://app.omie.com.br/api/v1/crm/origens/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** CRM › Cadastros Auxiliares
- **Descrição:** Lista de origens disponíveis para a oportunidade
- **Endpoint:** `POST https://app.omie.com.br/api/v1/crm/origens/`
- **Versão:** v1
- **Métodos:** `AlterarOrigem`, `ExcluirOrigem`, `IncluirOrigem`, `ListarOrigens`

## Métodos

### AlterarOrigem

Altera uma origem de oportunidade do CRM.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| origens_alterarorigem_request | [origens_alterarorigem_request](#origens_alterarorigem_request) | AlterarOrigem Request |

**Retorno:** origens_alterarorigem_response — AlterarOrigem Response

Exemplo de `param`:

```json
{
"nCodigo": 1234567,
"cDescricao": "Indicação de cliente"
}
```

### ExcluirOrigem

Exclui uma origem de oportunidade do CRM.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| origens_excluirorigem_request | [origens_excluirorigem_request](#origens_excluirorigem_request) | ExcluirOrigem Request |

**Retorno:** origens_excluirorigem_response — ExcluirOrigem Response

Exemplo de `param`:

```json
{
"nCodigo": 1234567,
"cConfirmo": "S"
}
```

### IncluirOrigem

Inclui uma origem de oportunidade no CRM.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| origens_incluirorigem_request | [origens_incluirorigem_request](#origens_incluirorigem_request) | IncluirOrigem Request |

**Retorno:** origens_incluirorigem_response — IncluirOrigem Response

Exemplo de `param`:

```json
{
"cDescricao": "Indicação de cliente",
"cInativo": "N"
}
```

### ListarOrigens

Origens da oportunidade.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| origens_listarorigens_request | [origens_listarorigens_request](#origens_listarorigens_request) | ListarOrigens Request |

**Retorno:** origens_listarorigens_response — ListarOrigens Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 20
}
```

## Tipos

### cadastros

Lista os cadastros encontrados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do tipo de oportunidade. |
| cDescricao | string(30) | não | Descrição do tipo de oportunidade. |
| cObservacao | text | não | Observação do tipo de oportunidade. |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### origens_alterarorigem_request

AlterarOrigem Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do tipo de oportunidade. |
| cDescricao | string(30) | não | Descrição do tipo de oportunidade. |
| cObservacao | string(2000) | não | Observação livre, até 2000 caracteres. |
| cInativo | string(1) | não | S para inativa, N para ativa. Padrão N. |
| nCodResponsavel | integer | não | Código do usuário do CRM responsável pela origem (nCodigo de ListarUsuarios). 0 para nenhum. |

### origens_alterarorigem_response

AlterarOrigem Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do tipo de oportunidade. |
| cDescricao | string(30) | não | Descrição do tipo de oportunidade. |
| cCodStatus | string(5) | não | 0 quando deu certo. |
| cDescStatus | string(200) | não | Resumo do que foi feito. |

### origens_excluirorigem_request

ExcluirOrigem Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do tipo de oportunidade. |
| cConfirmo | string(1) | sim | S para confirmar a exclusão. Só envie depois de o usuário confirmar. |

### origens_excluirorigem_response

ExcluirOrigem Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do tipo de oportunidade. |
| cCodStatus | string(5) | não | 0 quando deu certo. |
| cDescStatus | string(200) | não | Resumo do que foi feito. |

### origens_incluirorigem_request

IncluirOrigem Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cDescricao | string(30) | não | Descrição do tipo de oportunidade. |
| cObservacao | string(2000) | não | Observação livre, até 2000 caracteres. |
| cInativo | string(1) | não | S para inativa, N para ativa. Padrão N. |
| nCodResponsavel | integer | não | Código do usuário do CRM responsável pela origem (nCodigo de ListarUsuarios). 0 para nenhum. |

### origens_incluirorigem_response

IncluirOrigem Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do tipo de oportunidade. |
| cDescricao | string(30) | não | Descrição do tipo de oportunidade. |
| cCodStatus | string(5) | não | 0 quando deu certo. |
| cDescStatus | string(200) | não | Resumo do que foi feito. |

### origens_listarorigens_request

ListarOrigens Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |

### origens_listarorigens_response

ListarOrigens Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| total_de_paginas | integer | não | Número total de páginas. |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | Total de registros encontrados. |
| cadastros | cadastrosArray | não | Lista os cadastros encontrados. |
