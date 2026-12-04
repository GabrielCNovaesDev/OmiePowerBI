# Orçamento de Caixa — `OrcamentoCaixa`

> Fonte: https://app.omie.com.br/api/v1/financas/caixa/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Finanças
- **Descrição:** Listagem do orçamento de caixa (Previsto x Realizado)
- **Endpoint:** `POST https://app.omie.com.br/api/v1/financas/caixa/`
- **Versão:** v1
- **Métodos:** `ListarOrcamentos`

## Métodos

### ListarOrcamentos

| Parâmetro | Tipo | Descrição |
|---|---|---|
| orcamentocaixa_listarorcamentos_request | [orcamentocaixa_listarorcamentos_request](#orcamentocaixa_listarorcamentos_request) | ListarOrcamentos Request |

**Retorno:** orcamentocaixa_listarorcamentos_response — ListarOrcamentos Response

Exemplo de `param`:

```json
{
"nAno": 2018,
"nMes": 3
}
```

## Tipos

### ListaOrcamentos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodCateg | string(20) | não | Código da Categoria |
| cDesCateg | text | não | Descrição da Categoria. |
| nValorPrevisto | decimal | não | Valor Previsto. |
| nValorRealilzado | decimal | não | Valor Realizado / a realizar. |

### ListaOrcamentosArray

Este parâmetro é um array do tipo ListaOrcamentos

Lista de ListaOrcamentos

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### orcamentocaixa_listarorcamentos_request

ListarOrcamentos Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nAno | integer | não | Ano. |
| nMes | integer | não | Mês. |

### orcamentocaixa_listarorcamentos_response

ListarOrcamentos Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nAno | integer | não | Ano. |
| nMes | integer | não | Mês. |
| ListaOrcamentos | ListaOrcamentosArray | não | Orçamento por categorias. |
