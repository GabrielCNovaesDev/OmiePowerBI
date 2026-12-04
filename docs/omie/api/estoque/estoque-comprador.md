# Compradores — `Compradores`

> Fonte: https://app.omie.com.br/api/v1/estoque/comprador/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Compras, Estoque e Produção › Cadastros Auxiliares
- **Descrição:** Consulta lista de compradores cadastrados
- **Endpoint:** `POST https://app.omie.com.br/api/v1/estoque/comprador/`
- **Versão:** v1
- **Métodos:** `AlterarComprador`, `ExcluirComprador`, `IncluirComprador`, `ListarCompradores`

## Métodos

### AlterarComprador

Altera um comprador.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| compradores_alterarcomprador_request | [compradores_alterarcomprador_request](#compradores_alterarcomprador_request) | AlterarComprador Request |

**Retorno:** compradores_alterarcomprador_response — AlterarComprador Response

Exemplo de `param`:

```json
{
"nCodigo": 1234567,
"cNome": "Maria Souza Lima"
}
```

### ExcluirComprador

Exclui um comprador.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| compradores_excluircomprador_request | [compradores_excluircomprador_request](#compradores_excluircomprador_request) | ExcluirComprador Request |

**Retorno:** compradores_excluircomprador_response — ExcluirComprador Response

Exemplo de `param`:

```json
{
"nCodigo": 1234567,
"cConfirmo": "S"
}
```

### IncluirComprador

Inclui um comprador.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| compradores_incluircomprador_request | [compradores_incluircomprador_request](#compradores_incluircomprador_request) | IncluirComprador Request |

**Retorno:** compradores_incluircomprador_response — IncluirComprador Response

Exemplo de `param`:

```json
{
"cNome": "Maria Souza"
}
```

### ListarCompradores

Lista os compradores cadastrados.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| compradores_listarcompradores_request | [compradores_listarcompradores_request](#compradores_listarcompradores_request) | ListarCompradores Request |

**Retorno:** compradores_listarcompradores_response — ListarCompradores Response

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
| nCodigo | integer | não | Código do tipo de oportunidade. |
| cDescricao | string(70) | não | Descrição do tipo de oportunidade. |
| cInativo | string(1) | não | Comprador Inativo S/N. |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### compradores_alterarcomprador_request

AlterarComprador Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do tipo de oportunidade. |
| cNome | string(70) | sim | Nome do comprador, até 70 caracteres. Não pode repetir o de outro comprador. |
| cInativo | string(1) | não | Comprador Inativo S/N. |

### compradores_alterarcomprador_response

AlterarComprador Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do tipo de oportunidade. |
| cNome | string(70) | sim | Nome do comprador, até 70 caracteres. Não pode repetir o de outro comprador. |
| cInativo | string(1) | não | Comprador Inativo S/N. |
| cCodStatus | string(5) | não | 0 quando deu certo. |
| cDescStatus | string(200) | não | Resumo do que foi feito. |

### compradores_excluircomprador_request

ExcluirComprador Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do tipo de oportunidade. |
| cConfirmo | string(1) | sim | S para confirmar a exclusão. Só envie depois de o usuário confirmar. |

### compradores_excluircomprador_response

ExcluirComprador Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do tipo de oportunidade. |
| cCodStatus | string(5) | não | 0 quando deu certo. |
| cDescStatus | string(200) | não | Resumo do que foi feito. |

### compradores_incluircomprador_request

IncluirComprador Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cNome | string(70) | sim | Nome do comprador, até 70 caracteres. Não pode repetir o de outro comprador. |

### compradores_incluircomprador_response

IncluirComprador Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do tipo de oportunidade. |
| cNome | string(70) | sim | Nome do comprador, até 70 caracteres. Não pode repetir o de outro comprador. |
| cInativo | string(1) | não | Comprador Inativo S/N. |
| cCodStatus | string(5) | não | 0 quando deu certo. |
| cDescStatus | string(200) | não | Resumo do que foi feito. |

### compradores_listarcompradores_request

ListarCompradores Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |
| filtro_nome_comprador | text | não | Filtro para consulta pelo Nome do Comprador cadastrado |

### compradores_listarcompradores_response

ListarCompradores Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| total_de_paginas | integer | não | Número total de páginas. |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | Total de registros encontrados. |
| cadastros | cadastrosArray | não | Lista os cadastros encontrados. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
