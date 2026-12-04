# NCM — `NCM`

> Fonte: https://app.omie.com.br/api/v1/produtos/ncm/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › Cadastros Auxiliares
- **Descrição:** Lista/consulta de códigos NCM (Nomenclatura Comum do Mercosul)
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/ncm/`
- **Versão:** v1
- **Métodos:** `ConsultarNCM`, `ListarNCM`

## Métodos

### ConsultarNCM

Consulta um NCM.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ncmConsultarRequest | [ncmConsultarRequest](#ncmconsultarrequest) | ConsultarNCM Request |

**Retorno:** ncmConsultarResponse — ConsultarNCM Response

Exemplo de `param`:

```json
{
"cCodigo": ""
}
```

### ListarNCM

Lista os NCMs cadastrados.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ncmListarRequest | [ncmListarRequest](#ncmlistarrequest) | ListarNCM Request |

**Retorno:** ncmListarResponse — ListarNCM Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 50
}
```

## Tipos

### listaNCM

Lista de NCM.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodigo | string(13) | não | Código do NCM. No formato 9999.99.99. |
| cEX | string(2) | não | EX. Exceção (EX) do NCM, com 2 dígitos; vazio no NCM sem exceção. |
| cDescricao | string(200) | não | Descrição do NCM. |

### listaNCMArray

Este parâmetro é um array do tipo listaNCM

Lista de listaNCM

### ncmConsultarRequest

ConsultarNCM Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodigo | string(13) | não | Código do NCM. No formato 9999.99.99. |

### ncmConsultarResponse

ConsultarNCM Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodigo | string(13) | não | Código do NCM. No formato 9999.99.99. |
| cEX | string(2) | não | EX. Exceção (EX) do NCM, com 2 dígitos; vazio no NCM sem exceção. |
| cDescricao | string(200) | não | Descrição do NCM. |

### ncmListarRequest

ListarNCM Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página resgatada. |
| nRegPorPagina | integer | não | Número de registros retornados por página. O limite é de 100 registros por página; valor acima de 100 ou não informado é considerado como 100. |
| cOrdenarPor | string(100) | não | Ordem os resultados da página por: CODIGO - Código do NCM. DESCRICAO - Nome do NCM. O padrão é CODIGO; aceita maiúsculas ou minúsculas. Outro valor recusa a chamada. |
| cOrdemDecrescente | string(1) | não | Indica se a ordem de exibição é Decrescente caso seja informado "S". O padrão é N; valor diferente de S ou N recusa a chamada. |
| cCodigo | string(13) | não | Código do NCM. No formato 9999.99.99. |
| cDescricao | string(200) | não | Descrição do NCM. |

### ncmListarResponse

ListarNCM Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página resgatada. |
| nTotPaginas | integer | não | Número total de páginas encontradas. |
| nRegistros | integer | não | Número de registros retornados na página. |
| nTotRegistros | integer | não | Número total de registros encontrados. |
| listaNCM | listaNCMArray | não | Lista de NCM. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
