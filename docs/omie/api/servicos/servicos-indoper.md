# Indicador de Operação — `IndicadorOperacao`

> Fonte: https://app.omie.com.br/api/v1/servicos/indoper/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Serviços e NFS-e › Cadastros Auxiliares
- **Descrição:** Listagem dos indicadores de operação (Reforma Tributária)
- **Endpoint:** `POST https://app.omie.com.br/api/v1/servicos/indoper/`
- **Versão:** v1
- **Métodos:** `ListarIndOper`

## Métodos

### ListarIndOper

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ListarIndOperRequest | [ListarIndOperRequest](#listarindoperrequest) | ListarIndOper Request |

**Retorno:** ListarIndOperResponse — ListarIndOper Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegistrosPorPagina": 50
}
```

## Tipos

### ListarIndOperRequest

ListarIndOper Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página retornada |
| nRegistrosPorPagina | integer | não | Número de registros retornados na página. |
| cDescricao | string(255) | não | Nome do Indicador de Operação. |

### ListarIndOperResponse

ListarIndOper Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página retornada |
| nTotalPaginas | integer | não | Número total de páginas |
| nRegistrosPorPagina | integer | não | Número de registros retornados na página. |
| nTotalRegistros | integer | não | Total de registros encontrados. |
| cadastros | cadastrosArray | não | Lista de Indicador de Operação. |

### cadastros

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodigo | string(6) | não | Código do Indicador de Operação. |
| cDescricao | string(255) | não | Nome do Indicador de Operação. |
| cDescrCompl | string(300) | não | Descrição do Indicador de Operação. |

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
