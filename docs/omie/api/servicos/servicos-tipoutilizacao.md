# Tipo de utilização — `ServicoTipoUtilizacao`

> Fonte: https://app.omie.com.br/api/v1/servicos/tipoutilizacao/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Serviços e NFS-e › Cadastros Auxiliares
- **Descrição:** Lista os Tipos de utilização
- **Endpoint:** `POST https://app.omie.com.br/api/v1/servicos/tipoutilizacao/`
- **Versão:** v1
- **Métodos:** `ListarTipoUtilizacao`

## Métodos

### ListarTipoUtilizacao

| Parâmetro | Tipo | Descrição |
|---|---|---|
| servicotipoutilizacao_listartipoutilizacao_request | [servicotipoutilizacao_listartipoutilizacao_request](#servicotipoutilizacao_listartipoutilizacao_request) | ListarTipoUtilizacao Request |

**Retorno:** servicotipoutilizacao_listartipoutilizacao_response — ListarTipoUtilizacao Response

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
| cCodigo | string(1) | não | Código do tipo de utilização do serviço |
| cDescricao | string(50) | não | Descrição do tipo de utilização do serviço |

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

### servicotipoutilizacao_listartipoutilizacao_request

ListarTipoUtilizacao Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |

### servicotipoutilizacao_listartipoutilizacao_response

ListarTipoUtilizacao Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| total_de_paginas | integer | não | Número total de páginas |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | total de registros encontrados |
| cadastros | cadastrosArray | não | Lista os tipos de utilização do serviço. |
