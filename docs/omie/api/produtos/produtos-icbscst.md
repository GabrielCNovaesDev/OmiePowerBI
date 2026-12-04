# IBS e CBS - CST — `IcbsCst`

> Fonte: https://app.omie.com.br/api/v1/produtos/icbscst/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Geral › Cadastros Auxiliares
- **Descrição:** Listagem das CSTs do IBS e CBS.
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/icbscst/`
- **Versão:** v1
- **Métodos:** `ListarCSTIbsCbs`

## Métodos

### ListarCSTIbsCbs

Listagem das CST's do IBS e CBS.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| icbsCstListarRequest | [icbsCstListarRequest](#icbscstlistarrequest) | ListarCSTIbsCbs Request |

**Retorno:** icbsCstListarResponse — ListarCSTIbsCbs Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegistrosPorPagina": 50
}
```

## Tipos

### cadastros

Lista os CST's do IBS e CBS.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodigo | string(3) | não | Código do CST do IBS e CBS. |
| cDescricao | string(64) | não | Descrição do CST do IBS e CBS. |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### icbsCstListarRequest

ListarCSTIbsCbs Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página retornada. |
| nRegistrosPorPagina | integer | não | Número de registros retornados na página. |
| cDescricao | string(64) | não | Descrição do CST do IBS e CBS. |

### icbsCstListarResponse

ListarCSTIbsCbs Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página retornada. |
| nTotalPaginas | integer | não | Número total de páginas. |
| nRegistrosPorPagina | integer | não | Número de registros retornados na página. |
| nTotalRegistros | integer | não | Total de registros encontrados. |
| cadastros | cadastrosArray | não | Lista os CST's do IBS e CBS. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
