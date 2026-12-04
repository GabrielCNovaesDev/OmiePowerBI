# Movimento Estoque — `MovimentoEstoque`

> Fonte: https://app.omie.com.br/api/v1/estoque/movestoque/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Compras, Estoque e Produção › Estoque
- **Descrição:** Lista os movimentos de estoque de entrada/saida por período
- **Endpoint:** `POST https://app.omie.com.br/api/v1/estoque/movestoque/`
- **Versão:** v1
- **Métodos:** `ConsultarPrevisao`, `ListarMovimentos`

## Métodos

### ConsultarPrevisao

| Parâmetro | Tipo | Descrição |
|---|---|---|
| movimentoestoque_consultarprevisao_request | [movimentoestoque_consultarprevisao_request](#movimentoestoque_consultarprevisao_request) | ConsultarPrevisao Request |

**Retorno:** movimentoestoque_consultarprevisao_response — ConsultarPrevisao Response

Exemplo de `param`:

```json
{
"nCodProd": 1
}
```

### ListarMovimentos

| Parâmetro | Tipo | Descrição |
|---|---|---|
| movimentoestoque_listarmovimentos_request | [movimentoestoque_listarmovimentos_request](#movimentoestoque_listarmovimentos_request) | ListarMovimentos Request |

**Retorno:** movimentoestoque_listarmovimentos_response — ListarMovimentos Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 20,
"codigo_local_estoque": 0
}
```

## Tipos

### cadastros

Lista os cadastros de produtos encontrados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do produto. (Gerado internamente, não é visualizado na tela). |
| cCodIntProd | string(60) | não | Código de Integração do produto. (Utilizado em produtos criados via API, não é visualizado na tela). |
| cCodigo | string(60) | não | Código do produto, conforme o fornecedor utiliza. |
| cDescricao | string(120) | não | Descrição do produto. |
| movimentos | movimentosArray | não | Movimentos de entrada/saída do produto. |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### movimentoestoque_consultarprevisao_request

ConsultarPrevisao Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do produto. (Gerado internamente, não é visualizado na tela). |
| cCodIntProd | string(60) | não | Código de Integração do produto. (Utilizado em produtos criados via API, não é visualizado na tela). |
| cCodigo | string(60) | não | Código do produto, conforme o fornecedor utiliza. |
| dDtInicial | string(10) | não | Data inicial da pesquisa. |
| dDtFinal | string(10) | não | Data final da pesquisa. |
| codigo_local_estoque | integer | não | Código do Local do Estoque. Se não informado assumirá o Local de Estoque padrão. |

### movimentoestoque_consultarprevisao_response

ConsultarPrevisao Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodProd | integer | não | Código do produto. (Gerado internamente, não é visualizado na tela). |
| cCodIntProd | string(60) | não | Código de Integração do produto. (Utilizado em produtos criados via API, não é visualizado na tela). |
| cCodigo | string(60) | não | Código do produto, conforme o fornecedor utiliza. |
| cDescricao | string(120) | não | Descrição do produto. |
| nQtdePrevista | decimal | não | Quantidade prevista de estoque. |
| codigo_local_estoque | integer | não | Código do Local do Estoque. Se não informado assumirá o Local de Estoque padrão. |

### movimentoestoque_listarmovimentos_request

ListarMovimentos Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |
| data_inicial | string(10) | não | Data de inicio do período a ser pesquisado. |
| data_final | string(10) | não | Data final do período a ser pesquisado. |
| hora_inicial | string(8) | não | Hora Inicial. |
| hora_final | string(8) | não | Hora Final. |
| codigo_local_estoque | integer | não | Código do Local do Estoque. Se não informado assumirá o Local de Estoque padrão. |

### movimentoestoque_listarmovimentos_response

ListarMovimentos Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| total_de_paginas | integer | não | Número total de páginas. |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | Total de registros encontrados. |
| cadastros | cadastrosArray | não | Lista os cadastros de produtos encontrados. |

### movimentos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dDataMovimento | string(10) | não | Data do movimento. |
| nQtdeEntradas | decimal | não | Quantidade total de entradas para o dia. |
| nQtdeSaidas | decimal | não | Quantidade total de saídas para o dia. |

### movimentosArray

Este parâmetro é um array do tipo movimentos

Lista de movimentos

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
