# Departamentos — `DepartamentosCadastro`

> Fonte: https://app.omie.com.br/api/v1/geral/departamentos/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Geral › Cadastros Auxiliares
- **Descrição:** Lista o cadastro de departamentos
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/departamentos/`
- **Versão:** v1
- **Métodos:** `AlterarDepartamento`, `AlterarSituacaoDepartamento`, `ConsultarDepartamento`, `ExcluirDepartamento`, `IncluirDepartamento`, `ListarDepartamentos`, `ListarDepatartamentos`

## Métodos

### AlterarDepartamento

Altera os dados de um departamento existente

| Parâmetro | Tipo | Descrição |
|---|---|---|
| departamento_alterar_request | [departamento_alterar_request](#departamento_alterar_request) | AlterarDepartamento Request |

**Retorno:** departamento_alterar_response — AlterarDepartamento Response

Exemplo de `param`:

```json
{
"descricao":"",
"codigo":"000000000723648"
}
```

### AlterarSituacaoDepartamento

Inativa ou reativa um departamento e os departamentos abaixo dele.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| departamento_situacao_request | [departamento_situacao_request](#departamento_situacao_request) | AlterarSituacaoDepartamento Request |

**Retorno:** departamento_situacao_response — AlterarSituacaoDepartamento Response

Exemplo de `param`:

```json
{
"codigo":"000000000723648",
"inativo":"S"
}
```

### ConsultarDepartamento

| Parâmetro | Tipo | Descrição |
|---|---|---|
| departamento_consultar | [departamento_consultar](#departamento_consultar) | ConsultarDepartamento Request |

**Retorno:** departamentos — ConsultarDepartamento Response

Exemplo de `param`:

```json
{
"codigo": ""
}
```

### ExcluirDepartamento

Exclui um departamento do cadastro

| Parâmetro | Tipo | Descrição |
|---|---|---|
| departamento_excluir_request | [departamento_excluir_request](#departamento_excluir_request) | ExcluirDepartamento Request |

**Retorno:** departamento_excluir_response — ExcluirDepartamento Response

Exemplo de `param`:

```json
{
"codigo": ""
}
```

### IncluirDepartamento

Inclui um novo departamento no cadastro

| Parâmetro | Tipo | Descrição |
|---|---|---|
| departamento_incluir_request | [departamento_incluir_request](#departamento_incluir_request) | IncluirDepartamento Request |

**Retorno:** departamento_incluir_response — IncluirDepartamento Response

Exemplo de `param`:

```json
{
"descricao":"",
"codigo":"000000000723648"
}
```

### ListarDepartamentos

Lista os departamentos cadastrados no Omie.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| departamento_listar_request | [departamento_listar_request](#departamento_listar_request) | ListarDepatartamentos Request |

**Retorno:** departamento_listar_response — ListarDepatartamentos Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 50
}
```

### ListarDepatartamentos

DEPRECATED

| Parâmetro | Tipo | Descrição |
|---|---|---|
| departamento_listar_request | [departamento_listar_request](#departamento_listar_request) | ListarDepatartamentos Request |

**Retorno:** departamento_listar_response — ListarDepatartamentos Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 50
}
```

## Tipos

### departamento_alterar_request

AlterarDepartamento Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(40) | não | Código do Departamento ou Centro de Custo |
| descricao | string(50) | não | Nome do Departamento ou Centro de Custo |

### departamento_alterar_response

AlterarDepartamento Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(40) | não | Código do Departamento ou Centro de Custo |
| descricao | string(50) | não | Nome do Departamento ou Centro de Custo |
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro durante o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodigoStatus". |

### departamento_consultar

ConsultarDepartamento Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(40) | não | Código do Departamento ou Centro de Custo |

### departamento_excluir_request

ExcluirDepartamento Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(40) | não | Código do Departamento ou Centro de Custo |

### departamento_excluir_response

ExcluirDepartamento Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(40) | não | Código do Departamento ou Centro de Custo |
| descricao | string(50) | não | Nome do Departamento ou Centro de Custo |
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro durante o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodigoStatus". |

### departamento_incluir_request

IncluirDepartamento Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(40) | não | Código do Departamento ou Centro de Custo |
| descricao | string(50) | não | Nome do Departamento ou Centro de Custo |

### departamento_incluir_response

IncluirDepartamento Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(40) | não | Código do Departamento ou Centro de Custo |
| descricao | string(50) | não | Nome do Departamento ou Centro de Custo |
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro durante o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodigoStatus". |

### departamento_listar_request

ListarDepatartamentos Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página de registros. |
| registros_por_pagina | integer | não | Quantidade de registros por página retornados na consulta. |
| apenas_importado_api | string(1) | não | DEPRECATED |
| ordenar_por | string(100) | não | DEPRECATED |
| ordem_descrescente | string(1) | não | DEPRECATED |
| filtrar_por_data_de | string(10) | não | DEPRECATED |
| filtrar_por_data_ate | string(10) | não | DEPRECATED |
| filtrar_apenas_inclusao | string(1) | não | DEPRECATED |
| filtrar_apenas_alteracao | string(1) | não | DEPRECATED |

### departamento_listar_response

ListarDepatartamentos Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página de registros. |
| total_de_paginas | integer | não | Quantidade total de páginas disponíveis para a consulta. |
| registros | integer | não | Quantidade de registros retornados nesta página. |
| total_de_registros | integer | não | Quantidade total de registros encontrados pela consulta. |
| departamentos | departamentosArray | não | ConsultarDepartamento Response |

### departamento_situacao_request

AlterarSituacaoDepartamento Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(40) | não | Código do Departamento ou Centro de Custo |
| inativo | string(1) | não | Indica que o Departamento ou Centro de Custo está inativo |

### departamento_situacao_response

AlterarSituacaoDepartamento Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(40) | não | Código do Departamento ou Centro de Custo |
| descricao | string(50) | não | Nome do Departamento ou Centro de Custo |
| inativo | string(1) | não | Indica que o Departamento ou Centro de Custo está inativo |
| departamentos_abaixo | integer | não | Quantos departamentos abaixo deste mudaram de situação junto com ele. |
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro durante o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodigoStatus". |

### departamentos

ConsultarDepartamento Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(40) | não | Código do Departamento ou Centro de Custo |
| descricao | string(50) | não | Nome do Departamento ou Centro de Custo |
| estrutura | string(40) | não | Utilizado para estruturação dos Departamentos no modo "diagrama" |
| inativo | string(1) | não | Indica que o Departamento ou Centro de Custo está inativo |
| nivel_totalizador | string(1) | não | Indica que o Departamento ou Centro de Custo é um nível totalizador |

### departamentosArray

Este parâmetro é um array do tipo departamentos

Lista de departamentos

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
