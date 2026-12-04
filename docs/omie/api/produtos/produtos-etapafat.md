# Etapas de Faturamento — `EtapasFaturamento`

> Fonte: https://app.omie.com.br/api/v1/produtos/etapafat/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Serviços e NFS-e › Cadastros Auxiliares
- **Descrição:** Lista as etapas do faturamento
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/etapafat/`
- **Versão:** v1
- **Métodos:** `ListarEtapasFaturamento`

## Métodos

### ListarEtapasFaturamento

Lista as etapas do faturamento

| Parâmetro | Tipo | Descrição |
|---|---|---|
| etapasfaturamento_listaretapasfaturamento_request | [etapasfaturamento_listaretapasfaturamento_request](#etapasfaturamento_listaretapasfaturamento_request) | ListarEtapasFaturamento Request |

**Retorno:** etapasfaturamento_listaretapasfaturamento_response — ListarEtapasFaturamento Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 20
}
```

## Tipos

### cadastros

Lista de etapas do processo de faturamento.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodOperacao | string(2) | não | Código da Operação de faturamento. |
| cDescOperacao | string(30) | não | Descrição da Operação de faturamento. |
| etapas | etapasArray | não | Lista de etapas |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### etapas

Lista de etapas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodigo | string(2) | não | Código da etapa do processo de faturamento. |
| cDescricao | string(30) | não | Descrição da etapa do processo de faturamento. |
| cDescrPadrao | string(30) | não | Descrição padrão da etapa do processo de faturamento. |
| cInativo | string(1) | não | Indica se a etapa do processo está Inativa "S" = INATIVA "N" = ATIVA |

### etapasArray

Este parâmetro é um array do tipo etapas

Lista de etapas

### etapasfaturamento_listaretapasfaturamento_request

ListarEtapasFaturamento Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |

### etapasfaturamento_listaretapasfaturamento_response

ListarEtapasFaturamento Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| total_de_paginas | integer | não | Número total de páginas |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | total de registros encontrados |
| cadastros | cadastrosArray | não | Lista de etapas do processo de faturamento. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
