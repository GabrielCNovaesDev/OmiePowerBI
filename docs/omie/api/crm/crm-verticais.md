# Verticais — `verticais`

> Fonte: https://app.omie.com.br/api/v1/crm/verticais/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** CRM › Cadastros Auxiliares
- **Descrição:** Lista das verticais atendidas
- **Endpoint:** `POST https://app.omie.com.br/api/v1/crm/verticais/`
- **Versão:** v1
- **Métodos:** `AlterarVertical`, `ExcluirVertical`, `IncluirVertical`, `ListarVerticais`

## Métodos

### AlterarVertical

Altera uma vertical do CRM.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| verticais_alterarvertical_request | [verticais_alterarvertical_request](#verticais_alterarvertical_request) | AlterarVertical Request |

**Retorno:** verticais_alterarvertical_response — AlterarVertical Response

Exemplo de `param`:

```json
{
"nCodigo": 1234567,
"cDescricao": "Varejo de moda"
}
```

### ExcluirVertical

Exclui uma vertical do CRM.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| verticais_excluirvertical_request | [verticais_excluirvertical_request](#verticais_excluirvertical_request) | ExcluirVertical Request |

**Retorno:** verticais_excluirvertical_response — ExcluirVertical Response

Exemplo de `param`:

```json
{
"nCodigo": 1234567,
"cConfirmo": "S"
}
```

### IncluirVertical

Inclui uma vertical no CRM.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| verticais_incluirvertical_request | [verticais_incluirvertical_request](#verticais_incluirvertical_request) | IncluirVertical Request |

**Retorno:** verticais_incluirvertical_response — IncluirVertical Response

Exemplo de `param`:

```json
{
"cDescricao": "Varejo de moda"
}
```

### ListarVerticais

Lista as verticais cadastradas.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| verticais_listarverticais_request | [verticais_listarverticais_request](#verticais_listarverticais_request) | ListarVerticais Request |

**Retorno:** verticais_listarverticais_response — ListarVerticais Response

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
| nCodigo | integer | não | Código da solução. |
| cDescricao | string(50) | não | Descrição da solução. |
| cObservacao | text | não | Observações. |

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

### verticais_alterarvertical_request

AlterarVertical Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código da solução. |
| cDescricao | string(50) | não | Descrição da solução. |
| cObservacao | string(2000) | não | Observação livre, até 2000 caracteres. |

### verticais_alterarvertical_response

AlterarVertical Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código da solução. |
| cDescricao | string(50) | não | Descrição da solução. |
| cCodStatus | string(5) | não | 0 quando deu certo. |
| cDescStatus | string(200) | não | Resumo do que foi feito. |

### verticais_excluirvertical_request

ExcluirVertical Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código da solução. |
| cConfirmo | string(1) | sim | S para confirmar a exclusão. Só envie depois de o usuário confirmar. |

### verticais_excluirvertical_response

ExcluirVertical Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código da solução. |
| cCodStatus | string(5) | não | 0 quando deu certo. |
| cDescStatus | string(200) | não | Resumo do que foi feito. |

### verticais_incluirvertical_request

IncluirVertical Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cDescricao | string(50) | não | Descrição da solução. |
| cObservacao | string(2000) | não | Observação livre, até 2000 caracteres. |

### verticais_incluirvertical_response

IncluirVertical Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código da solução. |
| cDescricao | string(50) | não | Descrição da solução. |
| cCodStatus | string(5) | não | 0 quando deu certo. |
| cDescStatus | string(200) | não | Resumo do que foi feito. |

### verticais_listarverticais_request

ListarVerticais Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |

### verticais_listarverticais_response

ListarVerticais Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| total_de_paginas | integer | não | Número total de páginas. |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | Total de registros encontrados. |
| cadastros | cadastrosArray | não | Lista os cadastros encontrados. |
