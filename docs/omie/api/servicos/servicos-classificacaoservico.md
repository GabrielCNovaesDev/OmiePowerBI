# Classificação do Serviço — `ClassificacaoServico`

> Fonte: https://app.omie.com.br/api/v1/servicos/classificacaoservico/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Serviços e NFS-e › Cadastros Auxiliares
- **Descrição:** Lista as Classificações do Serviço
- **Endpoint:** `POST https://app.omie.com.br/api/v1/servicos/classificacaoservico/`
- **Versão:** v1
- **Métodos:** `ListarClassificacaoServico`

## Métodos

### ListarClassificacaoServico

| Parâmetro | Tipo | Descrição |
|---|---|---|
| classificacaoservico_listarclassificacaoservico_request | [classificacaoservico_listarclassificacaoservico_request](#classificacaoservico_listarclassificacaoservico_request) | ListarClassificacaoServico Request |

**Retorno:** classificacaoservico_listarclassificacaoservico_response — ListarClassificacaoServico Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 20
}
```

## Tipos

### cadastros

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodigo | string(4) | não | Código da classificação do serviço |
| cDescricao | string(100) | não | Descrição da classificação do serviço |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### classificacaoservico_listarclassificacaoservico_request

ListarClassificacaoServico Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |

### classificacaoservico_listarclassificacaoservico_response

ListarClassificacaoServico Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| total_de_paginas | integer | não | Número total de páginas |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | total de registros encontrados |
| cadastros | cadastrosArray | não | Lista os tipos de classificações do serviço. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
