# Cidades — `CidadesCadastro`

> Fonte: https://app.omie.com.br/api/v1/geral/cidades/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Geral › Cadastros Auxiliares
- **Descrição:** Lista o cadastro de cidades
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/cidades/`
- **Versão:** v1
- **Métodos:** `PesquisarCidades`

## Métodos

### PesquisarCidades

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cidadescadastro_pesquisarcidades_request | [cidadescadastro_pesquisarcidades_request](#cidadescadastro_pesquisarcidades_request) | PesquisarCidades Request |

**Retorno:** cidadescadastro_pesquisarcidades_response — PesquisarCidades Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 50
}
```

## Tipos

### cidadescadastro_pesquisarcidades_request

PesquisarCidades Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer registros_por_pagina integer apenas_importado_api string ordenar_por string 100 ordem_descrescente string 1 filtrar_por_data_de string 10 filtrar_por_data_ate string 10 filtrar_apenas_inclusao string 1 filtrar_apenas_alteracao string 1 filtrar_cidade_contendo string 40 filtrar_por_uf string 2 filtrar_por_cidade string 40(1) | não | Código da Cidade Código da Cidade ou Código IBGE. |

### cidadescadastro_pesquisarcidades_response

PesquisarCidades Response

### lista_cidades

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCod | string(40) | não | Código da Cidade |
| cNome | string(40) | não | Nome da Cidade |
| cUF | string(2) | não | UF da cidade |
| nCodIBGE | string(7) | não | Código IBGE da Cidade |
| nCodSIAFI | integer | não | Código SIAFI da Cidade |

### lista_cidadesArray

Este parâmetro é um array do tipo lista_cidades

Lista de lista_cidades

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
