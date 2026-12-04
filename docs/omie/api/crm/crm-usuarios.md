# Pré-Vendas — `usuariosCRM`

> Fonte: https://app.omie.com.br/api/v1/crm/usuarios/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** CRM › Cadastros Auxiliares
- **Descrição:** Lista dos usuários de pré-venda
- **Endpoint:** `POST https://app.omie.com.br/api/v1/crm/usuarios/`
- **Versão:** v1
- **Métodos:** `ListarUsuarios`, `ObterUsuarios`

## Métodos

### ListarUsuarios

| Parâmetro | Tipo | Descrição |
|---|---|---|
| usuarioscrm_listarusuarios_request | [usuarioscrm_listarusuarios_request](#usuarioscrm_listarusuarios_request) | ListarUsuarios Request |

**Retorno:** usuarioscrm_listarusuarios_response — ListarUsuarios Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 20
}
```

### ObterUsuarios

| Parâmetro | Tipo | Descrição |
|---|---|---|
| usuarioscrm_obterusuarios_request | [usuarioscrm_obterusuarios_request](#usuarioscrm_obterusuarios_request) | ObterUsuarios Request |

**Retorno:** usuarioscrm_obterusuarios_response — ObterUsuarios Response

Exemplo de `param`:

```json
{
"cExibirTodos": "S"
}
```

## Tipos

### cadastros

Lista os cadastros encontrados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do usuário / vendedor / prevenda. |
| cNome | string(100) | não | Nome do usuário. |
| cEmail | string(200) | não | Email do usuário. |
| cTelefone | string(45) | não | Telefone do usuário. |
| cCelular | string(45) | não | Celular do usuário. |
| nMetaAnual | decimal | não | Meta anual individual do usuário. |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### listaUsuarios

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do usuário / vendedor / prevenda. |
| cNome | string(100) | não | Nome do usuário. |
| cEmail | string(200) | não | Email do usuário. |
| nMeta | decimal | não | Meta anual individual do usuário. |
| cTelefone | string(45) | não | Telefone do usuário. |
| cCelular | string(45) | não | Celular do usuário. |

### listaUsuariosArray

Este parâmetro é um array do tipo listaUsuarios

Lista de listaUsuarios

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### usuarioscrm_listarusuarios_request

ListarUsuarios Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. O limite é de 100 registros por página; valor acima de 100 ou não informado é considerado como 100. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API Informe "N" para listar os usuários de todas as origens. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: CODIGO. Aceita CODIGO (padrão) ou NOME. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. Use o padrão N: a lista vem em ordem crescente. |
| email_usuario | text | não | E-Mail do usuário. Localiza o vendedor do CRM pelo e-mail e, quando informado, vale no lugar de codigo_usuario. |
| codigo_usuario | integer | não | Código do usuário. É o nCodigo do vendedor do CRM; filtra por esse vendedor. |
| apenas_ativos | string(1) | não | Retornar apenas usuários ativos (S/N). Padrão N: sem enviar S, a lista inclui os usuários inativos. |

### usuarioscrm_listarusuarios_response

ListarUsuarios Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| total_de_paginas | integer | não | Número total de páginas |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | total de registros encontrados |
| cadastros | cadastrosArray | não | Lista os cadastros encontrados. |

### usuarioscrm_obterusuarios_request

ObterUsuarios Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cExibirTodos | string(1) | não | Exibe todos os usuários. (S/N). O padrão é "N" A lista vem completa com qualquer valor. Envie "S": a chamada precisa de pelo menos uma tag. |

### usuarioscrm_obterusuarios_response

ObterUsuarios Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| listaUsuarios | listaUsuariosArray | não | cadastro de usuário. |
