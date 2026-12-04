# Formas de Pagamento — `FormasPagVendas`

> Fonte: https://app.omie.com.br/api/v1/produtos/formaspagvendas/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Serviços e NFS-e › Cadastros Auxiliares
- **Descrição:** Lista as formas de pagamento
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/formaspagvendas/`
- **Versão:** v1
- **Métodos:** `ListarFormasPagVendas`

## Métodos

### ListarFormasPagVendas

Lista as formas de pagamento de vendas.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| formaspagvendas_listarformaspagvendas_request | [formaspagvendas_listarformaspagvendas_request](#formaspagvendas_listarformaspagvendas_request) | ListarFormasPagVendas Request |

**Retorno:** formaspagvendas_listarformaspagvendas_response — ListarFormasPagVendas Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 50
}
```

## Tipos

### cadastros

Lista os CESTs encontrados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodigo | string(3) | não | Código da forma de pagamento. |
| nQtdeParc | integer | não | Quantidade de parcelas. |
| cDescricao | string(30) | não | Descrição da forma de pagamento. |
| cListaParc | string(30) | não | Lista de dias de vencimentos. |
| nDiasParc | integer | não | Dias de deslocamento para geração da parcela. |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### formaspagvendas_listarformaspagvendas_request

ListarFormasPagVendas Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |

### formaspagvendas_listarformaspagvendas_response

ListarFormasPagVendas Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| total_de_paginas | integer | não | Número total de páginas. |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | Total de registros encontrados. |
| cadastros | cadastrosArray | não | Lista os CESTs encontrados. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
