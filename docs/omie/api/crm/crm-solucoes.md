# Soluções — `solucoes`

> Fonte: https://app.omie.com.br/api/v1/crm/solucoes/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** CRM › Cadastros Auxiliares
- **Descrição:** Lista das soluções ofertadas através do CRM
- **Endpoint:** `POST https://app.omie.com.br/api/v1/crm/solucoes/`
- **Versão:** v1
- **Métodos:** `AlterarSolucao`, `ExcluirSolucao`, `IncluirSolucao`, `ListarSolucoes`

## Métodos

### AlterarSolucao

| Parâmetro | Tipo | Descrição |
|---|---|---|
| solucoes_alterarsolucao_request | [solucoes_alterarsolucao_request](#solucoes_alterarsolucao_request) | AlterarSolucao Request |

**Retorno:** solucoes_alterarsolucao_response — AlterarSolucao Response

Exemplo de `param`:

```json
{
"nCodigo": 1234567,
"cDescricao": "Consultoria de implantação"
}
```

### ExcluirSolucao

| Parâmetro | Tipo | Descrição |
|---|---|---|
| solucoes_excluirsolucao_request | [solucoes_excluirsolucao_request](#solucoes_excluirsolucao_request) | ExcluirSolucao Request |

**Retorno:** solucoes_excluirsolucao_response — ExcluirSolucao Response

Exemplo de `param`:

```json
{
"nCodigo": 1234567,
"cConfirmo": "S"
}
```

### IncluirSolucao

| Parâmetro | Tipo | Descrição |
|---|---|---|
| solucoes_incluirsolucao_request | [solucoes_incluirsolucao_request](#solucoes_incluirsolucao_request) | IncluirSolucao Request |

**Retorno:** solucoes_incluirsolucao_response — IncluirSolucao Response

Exemplo de `param`:

```json
{
"cDescricao": "Consultoria de implantação",
"cInativo": "N"
}
```

### ListarSolucoes

| Parâmetro | Tipo | Descrição |
|---|---|---|
| solucoes_listarsolucoes_request | [solucoes_listarsolucoes_request](#solucoes_listarsolucoes_request) | ListarSolucoes Request |

**Retorno:** solucoes_listarsolucoes_response — ListarSolucoes Response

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
| cDescricao | string(100) | não | Descrição da solução. |
| cObservacao | text | não | Observações. |
| cInativo | string(1) | não | Indica se a solução está inativa. |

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

### solucoes_alterarsolucao_request

AlterarSolucao Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código da solução. |
| cDescricao | string(100) | não | Descrição da solução. |
| cObservacao | string(2000) | não | Observação livre, até 2000 caracteres. |
| cInativo | string(1) | não | Indica se a solução está inativa. |

### solucoes_alterarsolucao_response

AlterarSolucao Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código da solução. |
| cDescricao | string(100) | não | Descrição da solução. |
| cCodStatus | string(5) | não | 0 quando deu certo. |
| cDescStatus | string(200) | não | Resumo do que foi feito. |

### solucoes_excluirsolucao_request

ExcluirSolucao Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código da solução. |
| cConfirmo | string(1) | sim | S para confirmar a exclusão. Só envie depois de o usuário confirmar. |

### solucoes_excluirsolucao_response

ExcluirSolucao Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código da solução. |
| cCodStatus | string(5) | não | 0 quando deu certo. |
| cDescStatus | string(200) | não | Resumo do que foi feito. |

### solucoes_incluirsolucao_request

IncluirSolucao Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cDescricao | string(100) | não | Descrição da solução. |
| cObservacao | string(2000) | não | Observação livre, até 2000 caracteres. |
| cInativo | string(1) | não | Indica se a solução está inativa. |

### solucoes_incluirsolucao_response

IncluirSolucao Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código da solução. |
| cDescricao | string(100) | não | Descrição da solução. |
| cCodStatus | string(5) | não | 0 quando deu certo. |
| cDescStatus | string(200) | não | Resumo do que foi feito. |

### solucoes_listarsolucoes_request

ListarSolucoes Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |
| nCodigo | integer | não | Código da solução. |

### solucoes_listarsolucoes_response

ListarSolucoes Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| total_de_paginas | integer | não | Número total de páginas |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | total de registros encontrados |
| cadastros | cadastrosArray | não | Lista os cadastros encontrados. |
