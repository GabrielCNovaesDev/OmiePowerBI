# Parcelas — `Parcelas`

> Fonte: https://app.omie.com.br/api/v1/geral/parcelas/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Geral › Cadastros Auxiliares
- **Descrição:** Lista as parcelas cadastradas
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/parcelas/`
- **Versão:** v1
- **Métodos:** `IncluirParcela`, `ListarParcelas`

## Métodos

### IncluirParcela

| Parâmetro | Tipo | Descrição |
|---|---|---|
| parcelaIncluirRequest | [parcelaIncluirRequest](#parcelaincluirrequest) | IncluirParcela Request |

**Retorno:** parcelaIncluirResponse — IncluirParcela Response

Exemplo de `param`:

```json
{
"cParcela": ""
}
```

### ListarParcelas

Lista de Parcelas cadastradas.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| parcelaListarRequest | [parcelaListarRequest](#parcelalistarrequest) | ListarParcelas Request |

**Retorno:** parcelaListarResponse — ListarParcelas Response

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
| nCodigo | string(3) | não | Código da parcela. |
| cDescricao | string(30) | não | Descrição da parcela. |
| nParcelas | integer | não | Número de parcelas. |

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

### parcelaIncluirRequest

IncluirParcela Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cParcela | text | sim | Descrição da parcela a ser criada Possíveis formatos: "10/20/30/40" - Com este tipo de formatação, o sistema entenderá que deve cadastrar 4 Parcelas. Sendo a primeira para 10 dias, a segunda para 20 dias e, assim, sucessivamente. "A Vista/40/60" - Nesta formatação, será cadastrada para 3 Parcelas. Sendo a primeira a vista, a segunda para 40 dias e, a terceira, para 60 dias. "Para 93 dias" - Com esse preenchimento, será cadastrada uma Parcela para 93 dias após o faturamento. "50" - Ao indicar um número único, o sistema entenderá que se trata da quantidade total de Parcelas. Neste caso, será cadastrado 50 Parcelas. |

### parcelaIncluirResponse

IncluirParcela Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodStatus | string(4) | não | Código de status da operação ("0" para sucesso). |
| cDesStatus | text | não | Descrição textual do status da operação. |
| cCodParcela | string(3) | não | Código da parcela gerada. |
| cDesParcela | string(200) | não | Descrição da parcela gerada. |

### parcelaListarRequest

ListarParcelas Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |
| filtrar_por_descricao | string(100) | não | Filtrar parcelas por descrição. |

### parcelaListarResponse

ListarParcelas Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| total_de_paginas | integer | não | Número total de páginas |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | Total de registros encontrados. |
| cadastros | cadastrosArray | não | Lista os cadastros encontrados. |
