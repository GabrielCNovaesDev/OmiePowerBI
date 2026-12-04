# Meios de Pagamento — `MeiosPagamentoCadastro`

> Fonte: https://app.omie.com.br/api/v1/geral/meiospagamento/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › Cadastros Auxiliares
- **Descrição:** Listagem de meios de pagamentos (parcelas)
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/meiospagamento/`
- **Versão:** v1
- **Métodos:** `ListarMeiosPagamento`

## Métodos

### ListarMeiosPagamento

Listagem de meios de pagamento.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| meiospagamentocadastro_listarmeiospagamento_request | [meiospagamentocadastro_listarmeiospagamento_request](#meiospagamentocadastro_listarmeiospagamento_request) | ListarMeiosPagamento Request |

**Retorno:** meiospagamentocadastro_listarmeiospagamento_response — ListarMeiosPagamento Response

Exemplo de `param`:

```json
{
"codigo": ""
}
```

## Tipos

### MeiosPagamentoLista

Lista de meios de pagamento.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(2) | não | Código do meio de pagamento. |
| descricao | string(80) | não | Descrição do meio de pagamento. |

### MeiosPagamentoListaArray

Este parâmetro é um array do tipo MeiosPagamentoLista

Lista de MeiosPagamentoLista

### meiospagamentocadastro_listarmeiospagamento_request

ListarMeiosPagamento Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(2) | não | Código do meio de pagamento. |

### meiospagamentocadastro_listarmeiospagamento_response

ListarMeiosPagamento Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| MeiosPagamentoLista | MeiosPagamentoListaArray | não | Lista de meios de pagamento. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
