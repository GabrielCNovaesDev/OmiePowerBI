# Motivos de Devolução — `MotivoDevolucao`

> Fonte: https://app.omie.com.br/api/v1/geral/motivodevolucao/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › Cadastros Auxiliares
- **Descrição:** Lista os Motivos de Devolução
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/motivodevolucao/`
- **Versão:** v1
- **Métodos:** `ListarMotivosDevol`

## Métodos

### ListarMotivosDevol

| Parâmetro | Tipo | Descrição |
|---|---|---|
| motivodevolucao_listarmotivosdevol_request | [motivodevolucao_listarmotivosdevol_request](#motivodevolucao_listarmotivosdevol_request) | ListarMotivosDevol Request |

**Retorno:** motivodevolucao_listarmotivosdevol_response — ListarMotivosDevol Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 20
}
```

## Tipos

### listaMotivo

Lista os cadastros encontrados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do motivo da devolução. |
| cDescricao | string(150) | não | Descrição do motivo da devolução. |
| cInativo | string(1) | não | Indica se o motivo da devolução está inativo. Pode ser "S" ou "N". |

### listaMotivoArray

Este parâmetro é um array do tipo listaMotivo

Lista de listaMotivo

### motivodevolucao_listarmotivosdevol_request

ListarMotivosDevol Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página retornada. |
| nRegPorPagina | integer | não | Número de registros a serem exibidos por página. Máximo 500. |

### motivodevolucao_listarmotivosdevol_response

ListarMotivosDevol Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página retornada. |
| nTotPaginas | integer | não | Número total de páginas. |
| nRegistros | integer | não | Número de registros retornados na página. |
| nTotRegistros | integer | não | Total de registros encontrados. |
| listaMotivo | listaMotivoArray | não | Lista os cadastros encontrados. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
