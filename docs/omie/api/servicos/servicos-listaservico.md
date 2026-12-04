# Serviços no Município — `ListaServicoMunicipio`

> Fonte: https://app.omie.com.br/api/v1/servicos/listaservico/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Serviços e NFS-e › Cadastros Auxiliares
- **Descrição:** Lista serviços disponíveis para o município
- **Endpoint:** `POST https://app.omie.com.br/api/v1/servicos/listaservico/`
- **Versão:** v1
- **Métodos:** `ListarServMunic`

## Métodos

### ListarServMunic

| Parâmetro | Tipo | Descrição |
|---|---|---|
| listaservicomunicipio_listarservmunic_request | [listaservicomunicipio_listarservmunic_request](#listaservicomunicipio_listarservmunic_request) | ListarServMunic Request |

**Retorno:** listaservicomunicipio_listarservmunic_response — ListarServMunic Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 20
}
```

## Tipos

### cadastros

Lista os cadastros encontrados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdCodServMun | integer | não | Id do Código do Serviço no Município. (Gerado internamente, não é visualizado na tela) |
| cCodServMun | string(20) | não | Código do Serviço no Município. |
| cDescricao | string(300) | não | Descrição do Código do Serviço no Município. |
| cDescrCompleta | text | não | Descrição Completa do Serviço no Município. |
| cCodServLC116 | string(10) | não | Código do Serviço da LC116. |
| cCidade | string(40) | não | Cidade |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### listaservicomunicipio_listarservmunic_request

ListarServMunic Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |
| cCodServMun | string(20) | não | Código do Serviço no Município. |
| cCodServLC116 | string(10) | não | Código do Serviço da LC116. |

### listaservicomunicipio_listarservmunic_response

ListarServMunic Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| total_de_paginas | integer | não | Número total de páginas |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | total de registros encontrados |
| cadastros | cadastrosArray | não | Lista os cadastros encontrados. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
