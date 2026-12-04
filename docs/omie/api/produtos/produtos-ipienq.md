# IPI - Enquadramento — `ipiEnc`

> Fonte: https://app.omie.com.br/api/v1/produtos/ipienq/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Compras, Estoque e Produção › Impostos
- **Descrição:** —
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/ipienq/`
- **Versão:** v1
- **Métodos:** `ListarEnqIpi`

## Métodos

### ListarEnqIpi

Listar Enquadramento do IPI.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ipienc_listarenqipi_request | [ipienc_listarenqipi_request](#ipienc_listarenqipi_request) | ListarEnqIpi Request |

**Retorno:** ipienc_listarenqipi_response — ListarEnqIpi Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 50
}
```

## Tipos

### cadastros

Lista os Enquadramentos do IPI.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | string(3) | não | Código do Enquadramento do IPI. |
| cDescricao | string(120) | não | Descrição do Enquadramento do IPI. |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### ipienc_listarenqipi_request

ListarEnqIpi Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página para resgatar os dados. |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |

### ipienc_listarenqipi_response

ListarEnqIpi Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página para resgatar os dados. |
| total_de_paginas | integer | não | Número total de páginas. |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | Total de registros encontrados. |
| cadastros | cadastrosArray | não | Lista os Enquadramentos do IPI. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
