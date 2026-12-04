# Bandeiras de Cartão — `BandeiraCartao`

> Fonte: https://app.omie.com.br/api/v1/geral/bandeiracartao/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Finanças › Cadastros Auxiliares
- **Descrição:** Lista as Bandeiras de Cartão de débito e crédito
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/bandeiracartao/`
- **Versão:** v1
- **Métodos:** `ListarBandeiras`

## Métodos

### ListarBandeiras

| Parâmetro | Tipo | Descrição |
|---|---|---|
| bandeiracartao_listarbandeiras_request | [bandeiracartao_listarbandeiras_request](#bandeiracartao_listarbandeiras_request) | ListarBandeiras Request |

**Retorno:** bandeiracartao_listarbandeiras_response — ListarBandeiras Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 50
}
```

## Tipos

### bandeiracartao_listarbandeiras_request

ListarBandeiras Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página. |
| nRegPorPagina | integer | não | Número de registros por página. |

### bandeiracartao_listarbandeiras_response

ListarBandeiras Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nRegistros | integer | não | Número de registros. |
| nPagina | integer | não | Número da página. |
| nTotPaginas | integer | não | Número total de páginas. |
| nTotRegistros | integer | não | Número total de registros. |
| listaBandeira | listaBandeiraArray | não | Código e descrição. |

### listaBandeira

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodigo | string(60) | não | Código da bandeira |
| cDescricao | string(60) | não | Descrição da bandeira do cartão. |

### listaBandeiraArray

Este parâmetro é um array do tipo listaBandeira

Lista de listaBandeira

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
