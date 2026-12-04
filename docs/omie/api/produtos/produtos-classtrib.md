# IBS e CBS - CSL — `ClassTrib`

> Fonte: https://app.omie.com.br/api/v1/produtos/classtrib/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Geral › Cadastros Auxiliares
- **Descrição:** Listagem das classificações tributárias do IBS e CBS.
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/classtrib/`
- **Versão:** v1
- **Métodos:** `ListarClassTrib`

## Métodos

### ListarClassTrib

| Parâmetro | Tipo | Descrição |
|---|---|---|
| icbsClsListarRequest | [icbsClsListarRequest](#icbsclslistarrequest) | ListarClassTrib Request |

**Retorno:** icbsClsListarResponse — ListarClassTrib Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegistrosPorPagina": 50
}
```

## Tipos

### cadastros

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodigo | string(6) | não | Código da Classificação tributária do IBS e CBS. |
| cDescricao | string(250) | não | Nome da classificação tributária. |
| cDescrCompl | string(10) | não | Nome da classificação tributária. |
| cCodCst | string(3) | não | Código de Situação Tributária (CST) referente a Classificação tributária. |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### icbsClsListarRequest

ListarClassTrib Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página retornada. |
| nRegistrosPorPagina | integer | não | Número de registros retornados na página. |
| cDescricao | string(250) | não | Nome da classificação tributária. |
| cCodCst | string(3) | não | Código de Situação Tributária (CST) referente a Classificação tributária. |

### icbsClsListarResponse

ListarClassTrib Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página retornada. |
| nTotalPaginas | integer | não | Número total de páginas. |
| nRegistrosPorPagina | integer | não | Número de registros retornados na página. |
| nTotalRegistros | integer | não | Total de registros encontrados. |
| cadastros | cadastrosArray | não | Lista as Classificações tributárias do IBS e CBS. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
