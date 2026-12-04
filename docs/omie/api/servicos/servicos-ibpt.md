# IBPT — `TabelaIBPT`

> Fonte: https://app.omie.com.br/api/v1/servicos/ibpt/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Serviços e NFS-e › Cadastros Auxiliares
- **Descrição:** Lista de impostos definidos na tabela do IBPT
- **Endpoint:** `POST https://app.omie.com.br/api/v1/servicos/ibpt/`
- **Versão:** v1
- **Métodos:** `ListarProdutosIBPT`, `ListarServicosIBPT`

## Métodos

### ListarProdutosIBPT

Lista os produtos da Tabela do IBPT.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tabelaibpt_listarprodutosibpt_request | [tabelaibpt_listarprodutosibpt_request](#tabelaibpt_listarprodutosibpt_request) | ListarProdutosIBPT Request |

**Retorno:** tabelaibpt_listarprodutosibpt_response — ListarProdutosIBPT Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 20
}
```

### ListarServicosIBPT

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tabelaibpt_listarservicosibpt_request | [tabelaibpt_listarservicosibpt_request](#tabelaibpt_listarservicosibpt_request) | ListarServicosIBPT Request |

**Retorno:** tabelaibpt_listarservicosibpt_response — ListarServicosIBPT Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 20
}
```

## Tipos

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### produtos

Lista os produtos encontrados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdIBPT | integer | não | Id do IBPT. (Gerado internamente, não é visualizado na tela) |
| nIdNCM | string(13) | não | Id do NCM. (Gerado internamente, não é visualizado na tela) |
| cDescricao | string(500) | não | Descrição do IBPT. |
| dDtInicio | string(10) | não | Data de Início da vigência da Tabela do IBPT. |
| dDtFinal | string(10) | não | Data final da vigência da Tabela do IBPT. |
| nAliqMun | decimal | não | Alíquota Municipal. |
| nAliqEst | decimal | não | Alíquota Estadual. |
| nAliqFedNac | decimal | não | Alíquota Federal - Nacional. |
| nAliqFedImp | decimal | não | Alíquota Federal - Importação. |
| cFonte | string(34) | não | Fonte da Tabela do IBPT. |
| cChave | string(6) | não | Chave da Tabela do IBPT. |
| cVersao | string(6) | não | Versão da Tabela do IBPT. |

### produtosArray

Este parâmetro é um array do tipo produtos

Lista de produtos

### servicos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdIBPT | integer | não | Id do IBPT. (Gerado internamente, não é visualizado na tela) |
| nIdNBS | string(9) | não | Id do NBS. (Gerado internamente, não é visualizado na tela) |
| cDescricao | string(500) | não | Descrição do IBPT. |
| dDtInicio | string(10) | não | Data de Início da vigência da Tabela do IBPT. |
| dDtFinal | string(10) | não | Data final da vigência da Tabela do IBPT. |
| nAliqMun | decimal | não | Alíquota Municipal. |
| nAliqEst | decimal | não | Alíquota Estadual. |
| nAliqFedNac | decimal | não | Alíquota Federal - Nacional. |
| nAliqFedImp | decimal | não | Alíquota Federal - Importação. |
| cFonte | string(34) | não | Fonte da Tabela do IBPT. |
| cChave | string(6) | não | Chave da Tabela do IBPT. |
| cVersao | string(6) | não | Versão da Tabela do IBPT. |

### servicosArray

Este parâmetro é um array do tipo servicos

Lista de servicos

### tabelaibpt_listarprodutosibpt_request

ListarProdutosIBPT Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |

### tabelaibpt_listarprodutosibpt_response

ListarProdutosIBPT Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| total_de_paginas | integer | não | Número total de páginas |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | total de registros encontrados |
| produtos | produtosArray | não | Lista os produtos encontrados. |

### tabelaibpt_listarservicosibpt_request

ListarServicosIBPT Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |

### tabelaibpt_listarservicosibpt_response

ListarServicosIBPT Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| total_de_paginas | integer | não | Número total de páginas |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | total de registros encontrados |
| servicos | servicosArray | não | Lista os serviços encontrados. |
