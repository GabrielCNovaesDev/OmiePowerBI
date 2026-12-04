# Familias de Produto — `FamiliasCadastro`

> Fonte: https://app.omie.com.br/api/v1/geral/familias/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Compras, Estoque e Produção › Cadastros Auxiliares
- **Descrição:** Cria/edita/consulta famílias de produto
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/familias/`
- **Versão:** v1
- **Métodos:** `AlterarFamilia`, `ConsultarFamilia`, `ExcluirFamilia`, `IncluirFamilia`, `PesquisarFamilias`, `UpsertFamilia`

## Métodos

### AlterarFamilia

Altera uma familia de produto.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| famCadastro | [famCadastro](#famcadastro) | UpsertFamilia Request |

**Retorno:** famStatus — ExcluirFamilia Response

Exemplo de `param`:

```json
{
"codigo" : 0,
"codInt" : "FA1790776279",
"codFamilia" : "",
"nomeFamilia" : "",
"inativo" : "N"
}
```

### ConsultarFamilia

Consulta uma familia de produto.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| famConsultarRequest | [famConsultarRequest](#famconsultarrequest) | ConsultarFamilia Request |

**Retorno:** famConsultarResponse — ConsultarFamilia Response

Exemplo de `param`:

```json
{
"codigo" : 0,
"codInt" : ""
}
```

### ExcluirFamilia

Exclui uma familia de produto.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| famChave | [famChave](#famchave) | ExcluirFamilia Request |

**Retorno:** famStatus — ExcluirFamilia Response

Exemplo de `param`:

```json
{
"codigo" : 0,
"codInt" : ""
}
```

### IncluirFamilia

Inclui uma familia de produto.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| famCadastro | [famCadastro](#famcadastro) | UpsertFamilia Request |

**Retorno:** famStatus — ExcluirFamilia Response

Exemplo de `param`:

```json
{
"codInt" : "FA1790776279",
"codFamilia" : "",
"nomeFamilia" : "",
"inativo" : "N"
}
```

### PesquisarFamilias

Listagem de familias cadastradas.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| famListarRequest | [famListarRequest](#famlistarrequest) | PesquisarFamilias Request |

**Retorno:** famListarResponse — PesquisarFamilias Response

Exemplo de `param`:

```json
{
"pagina" : 1,
"registros_por_pagina" : 50
}
```

### UpsertFamilia

Inclui / Altera uma familia de produto.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| famCadastro | [famCadastro](#famcadastro) | UpsertFamilia Request |

**Retorno:** famStatus — ExcluirFamilia Response

Exemplo de `param`:

```json
{
"codigo" : 0,
"codInt" : "FA1790776279",
"codFamilia" : "",
"nomeFamilia" : "",
"inativo" : "N"
}
```

## Tipos

### famCadastro

UpsertFamilia Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | integer | não | Código da Familia de Produto. |
| codInt | string(20) | não | Código de Integração da Familia de Produto. |
| codFamilia | string(50) | não | Código da Familia. |
| nomeFamilia | string(50) | não | Nome da Familia de Produto. |
| inativo | string(1) | não | Indica se a Familia de Produto está inativa [S/N]. |

### famCadastroArray

Este parâmetro é um array do tipo famCadastro

Lista de famCadastro

### famChave

ExcluirFamilia Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | integer | não | Código da Familia de Produto. |
| codInt | string(20) | não | Código de Integração da Familia de Produto. |

### famConsultarRequest

ConsultarFamilia Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | integer | não | Código da Familia de Produto. |
| codInt | string(20) | não | Código de Integração da Familia de Produto. |

### famConsultarResponse

ConsultarFamilia Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | integer | não | Código da Familia de Produto. |
| codInt | string(20) | não | Código de Integração da Familia de Produto. |
| codFamilia | string(50) | não | Código da Familia. |
| nomeFamilia | string(50) | não | Nome da Familia de Produto. |
| inativo | string(1) | não | Indica se a Familia de Produto está inativa [S/N]. |

### famListarRequest

PesquisarFamilias Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer registros_por_pagina integer apenas_importado_api string ordenar_por string 100 ordem_descrescente string 1 filtrar_por_data_de string 10 filtrar_por_data_ate string 10 filtrar_apenas_inclusao string 1 filtrar_apenas_alteracao string 1 filtro_codigo_familia text(1) | não | Filtro para consulta por Código da Familia cadastrado pelo usuário |
| filtro_nome_familia | text | não | Filtro para consulta pelo Nome da Familia de Produto cadastrado pelo usuário |

### famListarResponse

PesquisarFamilias Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer total_de_paginas integer registros integer total_de_registros integer famCadastro famCadastroArray | não | UpsertFamilia Request |

### famStatus

ExcluirFamilia Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | integer | não | Código da Familia de Produto. |
| codInt | string(20) | não | Código de Integração da Familia de Produto. |
| cCodStatus | string(4) | não | Código do Status. |
| cDesStatus | text | não | Descrição do Status da Remessa. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
