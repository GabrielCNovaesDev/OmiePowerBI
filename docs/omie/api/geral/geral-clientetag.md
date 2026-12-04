# Tags — `ClientesTags`

> Fonte: https://app.omie.com.br/api/v1/geral/clientetag/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Geral
- **Descrição:** Cria/edita/consulta tags quem são usadas no cadastro de clientes, fornecedores, etc
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/clientetag/`
- **Versão:** v1
- **Métodos:** `ExcluirTags`, `ExcluirTodas`, `IncluirTags`, `ListarTags`

## Métodos

### ExcluirTags

Remove tags associadas a um cliente.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cTagExcluirRequest | [cTagExcluirRequest](#ctagexcluirrequest) | ExcluirTags Request |

**Retorno:** cTagExcluirResponse — ExcluirTags Response

Exemplo de `param`:

```json
{
"nCodCliente": 0,
"cCodIntCliente": "",
"tags": [ { "tag": "Grupo A" }, { "tag": "Grupo B" } ]
}
```

### ExcluirTodas

Remove todas as tags associadas a um cliente.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cTagExcluirTodasRequest | [cTagExcluirTodasRequest](#ctagexcluirtodasrequest) | ExcluirTodas Request |

**Retorno:** cTagExcluirTodasResponse — ExcluirTodas Response

Exemplo de `param`:

```json
{
"nCodCliente": 0,
"cCodIntCliente": ""
}
```

### IncluirTags

Associa tags a um cliente.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cTagIncluirRequest | [cTagIncluirRequest](#ctagincluirrequest) | IncluirTags Request |

**Retorno:** cTagIncluirResponse — IncluirTags Response

Exemplo de `param`:

```json
{
"nCodCliente": 0,
"cCodIntCliente": "",
"tags": [ { "tag": "Grupo A" }, { "tag": "Grupo B" } ]
}
```

### ListarTags

Lista as tags de um determinado cliente.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cTagListarRequest | [cTagListarRequest](#ctaglistarrequest) | ListarTags Request |

**Retorno:** cTagListarResponse — ListarTags Response

Exemplo de `param`:

```json
{
"nCodCliente": 0,
"cCodIntCliente": ""
}
```

## Tipos

### cTagExcluirRequest

ExcluirTags Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCliente | integer | não | Código do cliente. (Código interno utilizado apenas na API, não aparece na tela). |
| cCodIntCliente | string(60) | não | Código de integração do cliente. (Utilizado para integração via API, não aparece na tela) |
| tags | tagsArray | não | Tags do Cliente ou Fornecedor |

### cTagExcluirResponse

ExcluirTags Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCliente | integer | não | Código do cliente. (Código interno utilizado apenas na API, não aparece na tela). |
| cCodIntCliente | string(60) | não | Código de integração do cliente. (Utilizado para integração via API, não aparece na tela) |
| cCodStatus | string(4) | não | Código do Status. |
| cDesStatus | text | não | Descrição do Status. |

### cTagExcluirTodasRequest

ExcluirTodas Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCliente | integer | não | Código do cliente. (Código interno utilizado apenas na API, não aparece na tela). |
| cCodIntCliente | string(60) | não | Código de integração do cliente. (Utilizado para integração via API, não aparece na tela) |

### cTagExcluirTodasResponse

ExcluirTodas Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCliente | integer | não | Código do cliente. (Código interno utilizado apenas na API, não aparece na tela). |
| cCodIntCliente | string(60) | não | Código de integração do cliente. (Utilizado para integração via API, não aparece na tela) |
| cCodStatus | string(4) | não | Código do Status. |
| cDesStatus | text | não | Descrição do Status. |

### cTagIncluirRequest

IncluirTags Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCliente | integer | não | Código do cliente. (Código interno utilizado apenas na API, não aparece na tela). |
| cCodIntCliente | string(60) | não | Código de integração do cliente. (Utilizado para integração via API, não aparece na tela) |
| tags | tagsArray | não | Tags do Cliente ou Fornecedor |

### cTagIncluirResponse

IncluirTags Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCliente | integer | não | Código do cliente. (Código interno utilizado apenas na API, não aparece na tela). |
| cCodIntCliente | string(60) | não | Código de integração do cliente. (Utilizado para integração via API, não aparece na tela) |
| cCodStatus | string(4) | não | Código do Status. |
| cDesStatus | text | não | Descrição do Status. |
| tagsLista | tagsListaArray | não | Tags do Cliente ou Fornecedor. |

### cTagListarRequest

ListarTags Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCliente | integer | não | Código do cliente. (Código interno utilizado apenas na API, não aparece na tela). |
| cCodIntCliente | string(60) | não | Código de integração do cliente. (Utilizado para integração via API, não aparece na tela) |

### cTagListarResponse

ListarTags Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCliente | integer | não | Código do cliente. (Código interno utilizado apenas na API, não aparece na tela). |
| cCodIntCliente | string(60) | não | Código de integração do cliente. (Utilizado para integração via API, não aparece na tela) |
| tagsLista | tagsListaArray | não | Tags do Cliente ou Fornecedor. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### tags

Tags do Cliente ou Fornecedor

### tagsArray

Este parâmetro é um array do tipo tags

Lista de tags

### tagsLista

Tags do Cliente ou Fornecedor.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| tag | text nCodTag integer | não | Código da Tag. Criada pelo Omie no momento da inclusão. |

### tagsListaArray

Este parâmetro é um array do tipo tagsLista

Lista de tagsLista
