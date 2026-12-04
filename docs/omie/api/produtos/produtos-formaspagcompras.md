# Formas de Pagamento — `FormasPagCompras`

> Fonte: https://app.omie.com.br/api/v1/produtos/formaspagcompras/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Compras, Estoque e Produção › Cadastros Auxiliares
- **Descrição:** Lista as opções de forma de pagamento de uma compra
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/formaspagcompras/`
- **Versão:** v1
- **Métodos:** `ListarFormasPagCompras`

## Métodos

### ListarFormasPagCompras

Listar formas de Pagamento de Compras.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| formaspagcompras_listarformaspagcompras_request | [formaspagcompras_listarformaspagcompras_request](#formaspagcompras_listarformaspagcompras_request) | ListarFormasPagCompras Request |

**Retorno:** formaspagcompras_listarformaspagcompras_response — ListarFormasPagCompras Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 50
}
```

## Tipos

### cadastros

Lista as formas de pagamento de compras encontradas.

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

### formaspagcompras_listarformaspagcompras_request

ListarFormasPagCompras Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |

### formaspagcompras_listarformaspagcompras_response

ListarFormasPagCompras Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| total_de_paginas | integer | não | Número total de páginas. |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | Total de registros encontrados. |
| cadastros | cadastrosArray | não | Lista as formas de pagamento de compras encontradas. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
