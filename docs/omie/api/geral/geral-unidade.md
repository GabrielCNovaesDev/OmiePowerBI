# Unidades — `UnidadesCadastro`

> Fonte: https://app.omie.com.br/api/v1/geral/unidade/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Compras, Estoque e Produção › Cadastros Auxiliares
- **Descrição:** Consulta unidades de medida
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/unidade/`
- **Versão:** v1
- **Métodos:** `ListarUnidades`

## Métodos

### ListarUnidades

Lista as unidades de medidas.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| unidadescadastro_listarunidades_request | [unidadescadastro_listarunidades_request](#unidadescadastro_listarunidades_request) | ListarUnidades Request |

**Retorno:** unidadescadastro_listarunidades_response — ListarUnidades Response

Exemplo de `param`:

```json
{
"codigo" : ""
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

### unidade_cadastro

Dados da Unidade de Medida.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(6) | não | Código da Unidade. |
| descricao | string(20) | não | Descrição da Unidade. |

### unidade_cadastroArray

Este parâmetro é um array do tipo unidade_cadastro

Lista de unidade_cadastro

### unidadescadastro_listarunidades_request

ListarUnidades Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(6) | não | Código da Unidade. |

### unidadescadastro_listarunidades_response

ListarUnidades Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| unidade_cadastro | unidade_cadastroArray | não | Dados da Unidade de Medida. |
