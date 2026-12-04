# Tipos de Contas Correntes — `TipoCCCadastro`

> Fonte: https://app.omie.com.br/api/v1/geral/tipocc/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Finanças › Cadastros Auxiliares
- **Descrição:** Lista os tipos de contas correntes
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/tipocc/`
- **Versão:** v1
- **Métodos:** `ListarTiposCC`

## Métodos

### ListarTiposCC

Listar os tipos de contas correntes.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tipocccadastro_listartiposcc_request | [tipocccadastro_listartiposcc_request](#tipocccadastro_listartiposcc_request) | ListarTiposCC Request |

**Retorno:** tipocccadastro_listartiposcc_response — ListarTiposCC Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 50
}
```

## Tipos

### cadastros

Lista os cadastros encontrados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodigo | string(2) | não | Código do tipo de oportunidade. |
| cDescricao | string(40) | não | Descrição do tipo de oportunidade. |
| cGrupo | string(2) | não | Observação do tipo de oportunidade. |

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

### tipocccadastro_listartiposcc_request

ListarTiposCC Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |

### tipocccadastro_listartiposcc_response

ListarTiposCC Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| total_de_paginas | integer | não | Número total de páginas |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | total de registros encontrados |
| cadastros | cadastrosArray | não | Lista os cadastros encontrados. |
