# Países — `PaisesCadastro`

> Fonte: https://app.omie.com.br/api/v1/geral/paises/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Geral › Cadastros Auxiliares
- **Descrição:** Lista o cadastro de países
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/paises/`
- **Versão:** v1
- **Métodos:** `ListarPaises`

## Métodos

### ListarPaises

| Parâmetro | Tipo | Descrição |
|---|---|---|
| paisescadastro_listarpaises_request | [paisescadastro_listarpaises_request](#paisescadastro_listarpaises_request) | ListarPaises Request |

**Retorno:** paisescadastro_listarpaises_response — ListarPaises Response

Exemplo de `param`:

```json
{
"filtrar_por_codigo": "",
"filtrar_por_descricao": ""
}
```

## Tipos

### lista_paises

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodigo | string(4) | não | Código do País. |
| cDescricao | string(30) | não | Descrição do País. |
| cCodigoISO | string(2) | não | Código ISO do País. |

### lista_paisesArray

Este parâmetro é um array do tipo lista_paises

Lista de lista_paises

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### paisescadastro_listarpaises_request

ListarPaises Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| filtrar_por_codigo | text | não | Código do País (IBGE). |
| filtrar_por_descricao | text | não | Descrição do País. |
| filtrar_por_codigo_iso | string(2) | não | Código ISO do País. |

### paisescadastro_listarpaises_response

ListarPaises Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| lista_paises | lista_paisesArray | não | Lista de Países. |
