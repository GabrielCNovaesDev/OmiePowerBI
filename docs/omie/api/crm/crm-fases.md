# Fases — `fases`

> Fonte: https://app.omie.com.br/api/v1/crm/fases/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** CRM › Cadastros Auxiliares
- **Descrição:** Lista as fases da oportunidade
- **Endpoint:** `POST https://app.omie.com.br/api/v1/crm/fases/`
- **Versão:** v1
- **Métodos:** `AlterarFase`, `ListarFases`

## Métodos

### AlterarFase

| Parâmetro | Tipo | Descrição |
|---|---|---|
| fases_alterarfase_request | [fases_alterarfase_request](#fases_alterarfase_request) | AlterarFase Request |

**Retorno:** fases_alterarfase_response — AlterarFase Response

Exemplo de `param`:

```json
{
"nCodigo": 1234567,
"cDescricao": "Proposta enviada"
}
```

### ListarFases

Fases da Oportunidade

| Parâmetro | Tipo | Descrição |
|---|---|---|
| fases_listarfases_request | [fases_listarfases_request](#fases_listarfases_request) | ListarFases Request |

**Retorno:** fases_listarfases_response — ListarFases Response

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
| nCodigo | integer | não | Código da fase da oportunidade. |
| cDescrPadrao | string(20) | não | Descrição padrão da fase da oportunidade. |
| cDescrUsuario | string(20) | não | Descrição personalizada pelo usuário. |
| cObservacao | text | não | Observação da fase da oportunidade. |
| nOrdem | integer | não | Ordem da fase da oportunidade. |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### fases_alterarfase_request

AlterarFase Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código da fase da oportunidade. |
| cDescricao | string(20) | não | Novo nome da fase, até 20 caracteres, sem repetir o de outra fase. Vazio mantém o atual. |
| nPontos | integer | não | Pontos de performance da fase, inteiro de 0 a 999. |
| cObservacao | string(2000) | não | Observação da fase, até 2000 caracteres. Vazio apaga a observação. |

### fases_alterarfase_response

AlterarFase Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código da fase da oportunidade. |
| cDescricao | string(20) | não | Novo nome da fase, até 20 caracteres, sem repetir o de outra fase. Vazio mantém o atual. |
| cCodStatus | string(5) | não | 0 quando deu certo. |
| cDescStatus | string(200) | não | Resumo do que foi feito. |

### fases_listarfases_request

ListarFases Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |

### fases_listarfases_response

ListarFases Response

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
