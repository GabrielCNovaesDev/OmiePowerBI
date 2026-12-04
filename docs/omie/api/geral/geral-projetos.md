# Projetos — `ProjetosCadastro`

> Fonte: https://app.omie.com.br/api/v1/geral/projetos/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Geral
- **Descrição:** Cria/edita/consulta projetos
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/projetos/`
- **Versão:** v1
- **Métodos:** `AlterarProjeto`, `ConsultarProjeto`, `ExcluirProjeto`, `IncluirProjeto`, `ListarProjetos`, `UpsertProjeto`

## Métodos

### AlterarProjeto

Altera um projeto

| Parâmetro | Tipo | Descrição |
|---|---|---|
| projAlterarRequest | [projAlterarRequest](#projalterarrequest) | AlterarProjeto Request |

**Retorno:** projAlterarResponse — AlterarProjeto Response

Exemplo de `param`:

```json
{
"codigo": 0,
"codint": "123",
"nome": "",
"inativo": "N"
}
```

### ConsultarProjeto

Consulta um projeto

| Parâmetro | Tipo | Descrição |
|---|---|---|
| projConsultarRequest | [projConsultarRequest](#projconsultarrequest) | ConsultarProjeto Request |

**Retorno:** projConsultarResponse — ConsultarProjeto Response

Exemplo de `param`:

```json
{
"codigo": 0,
"codint": "123"
}
```

### ExcluirProjeto

Exclui um projeto

| Parâmetro | Tipo | Descrição |
|---|---|---|
| projExcluirRequest | [projExcluirRequest](#projexcluirrequest) | ExcluirProjeto Request |

**Retorno:** projExcluirResponse — ExcluirProjeto Response

Exemplo de `param`:

```json
{
"codigo": 0,
"codint": "123"
}
```

### IncluirProjeto

Inclui um novo projeto

| Parâmetro | Tipo | Descrição |
|---|---|---|
| projIncluirRequest | [projIncluirRequest](#projincluirrequest) | IncluirProjeto Request |

**Retorno:** projIncluirResponse — IncluirProjeto Response

Exemplo de `param`:

```json
{
"codint": "123",
"nome": "",
"inativo": "N"
}
```

### ListarProjetos

Lista os projetos cadastrados

| Parâmetro | Tipo | Descrição |
|---|---|---|
| projListarRequest | [projListarRequest](#projlistarrequest) | ListarProjetos Request |

**Retorno:** projListarResponse — ListarProjetos Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 50,
"apenas_importado_api": "N"
}
```

### UpsertProjeto

Inclui ou altera um projeto

| Parâmetro | Tipo | Descrição |
|---|---|---|
| projUpsertRequest | [projUpsertRequest](#projupsertrequest) | UpsertProjeto Request |

**Retorno:** projUpsertResponse — UpsertProjeto Response

Exemplo de `param`:

```json
{
"codigo": 0,
"codint": "123",
"nome": "",
"inativo": "N"
}
```

## Tipos

### cadastro

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | integer | não | Código do projeto. |
| codInt | string(20) | não | Código de Integração do projeto. |
| nome | string(70) | não | Nome do projeto. |
| inativo | string(1) | não | Projeto inativo [S/N]. |

### cadastroArray

Este parâmetro é um array do tipo cadastro

Lista de cadastro

### info

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| data_inc | string(10) | não | Data da Inclusão. No formato dd/mm/aaaa. |
| hora_inc | string(8) | não | Hora da Inclusão. No formato hh:mm:ss. |
| user_inc | string(10) | não | Usuário da Inclusão. |
| data_alt | string(10) | não | Data da Alteração. No formato dd/mm/aaaa. |
| hora_alt | string(8) | não | Hora da Alteração. No formato hh:mm:ss. |
| user_alt | string(10) | não | Usuário da Alteração. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### projAlterarRequest

AlterarProjeto Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | integer | não | Código do projeto. |
| codInt | string(20) | não | Código de Integração do projeto. |
| nome | string(70) | não | Nome do projeto. |
| inativo | string(1) | não | Projeto inativo [S/N]. |

### projAlterarResponse

AlterarProjeto Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | integer | não | Código do projeto. |
| codInt | string(20) | não | Código de Integração do projeto. |
| status | string(4) | não | Status do processamento |
| descricao | text | não | Descrição do status |

### projConsultarRequest

ConsultarProjeto Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | integer | não | Código do projeto. |
| codInt | string(20) | não | Código de Integração do projeto. |

### projConsultarResponse

ConsultarProjeto Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | integer | não | Código do projeto. |
| codInt | string(20) | não | Código de Integração do projeto. |
| nome | string(70) | não | Nome do projeto. |
| inativo | string(1) | não | Projeto inativo [S/N]. |

### projExcluirRequest

ExcluirProjeto Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | integer | não | Código do projeto. |
| codInt | string(20) | não | Código de Integração do projeto. |

### projExcluirResponse

ExcluirProjeto Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | integer | não | Código do projeto. |
| codInt | string(20) | não | Código de Integração do projeto. |
| status | string(4) | não | Status do processamento |
| descricao | text | não | Descrição do status |

### projIncluirRequest

IncluirProjeto Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codInt | string(20) | não | Código de Integração do projeto. |
| nome | string(70) | não | Nome do projeto. |
| inativo | string(1) | não | Projeto inativo [S/N]. |

### projIncluirResponse

IncluirProjeto Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | integer | não | Código do projeto. |
| codInt | string(20) | não | Código de Integração do projeto. |
| status | string(4) | não | Status do processamento |
| descricao | text | não | Descrição do status |

### projListarRequest

ListarProjetos Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer registros_por_pagina integer apenas_importado_api string ordenar_por string 100 ordem_descrescente string 1 filtrar_por_data_de string 10 filtrar_por_data_ate string 10 filtrar_apenas_inclusao string 1 filtrar_apenas_alteracao string 1 nome_projeto string 100(1) | não | Nome do projeto. |

### projListarResponse

ListarProjetos Response

### projUpsertRequest

UpsertProjeto Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | integer | não | Código do projeto. |
| codInt | string(20) | não | Código de Integração do projeto. |
| nome | string(70) | não | Nome do projeto. |
| inativo | string(1) | não | Projeto inativo [S/N]. |

### projUpsertResponse

UpsertProjeto Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | integer | não | Código do projeto. |
| codInt | string(20) | não | Código de Integração do projeto. |
| status | string(4) | não | Status do processamento |
| descricao | text | não | Descrição do status |
