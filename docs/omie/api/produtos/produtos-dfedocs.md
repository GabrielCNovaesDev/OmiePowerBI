# Obter Documentos — `DfeDocs`

> Fonte: https://app.omie.com.br/api/v1/produtos/dfedocs/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › Pedidos de Venda
- **Descrição:** Disponibiliza PDF e XML de documentos fiscais (NF-e, NFC-e, CT-e, etc)
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/dfedocs/`
- **Versão:** v1
- **Métodos:** `ObterCTe`, `ObterCupom`, `ObterDanfeSimp`, `ObterNfe`, `ObterPedVenda`

## Métodos

### ObterCTe

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ObterCTeRequest | [ObterCTeRequest](#obtercterequest) | ObterCTe Request |

**Retorno:** ObterCTeResponse — ObterCTe Response

Exemplo de `param`:

```json
{
"nIdCTe": 0
}
```

### ObterCupom

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ObterCupomRequest | [ObterCupomRequest](#obtercupomrequest) | ObterCupom Request |

**Retorno:** ObterCupomResponse — ObterCupom Response

Exemplo de `param`:

```json
{
"nIdCupom": 0
}
```

### ObterDanfeSimp

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ObterDanfeSimpRequest | [ObterDanfeSimpRequest](#obterdanfesimprequest) | ObterDanfeSimp Request |

**Retorno:** ObterDanfeSimpResponse — ObterDanfeSimp Response

Exemplo de `param`:

```json
{
"nIdNfe": 0
}
```

### ObterNfe

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ObterNFeRequest | [ObterNFeRequest](#obternferequest) | ObterNfe Request |

**Retorno:** ObterNFeResponse — ObterNfe Response

Exemplo de `param`:

```json
{
"nIdNfe": 0
}
```

### ObterPedVenda

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ObterPedVendaRequest | [ObterPedVendaRequest](#obterpedvendarequest) | ObterPedVenda Request |

**Retorno:** ObterPedVendaResponse — ObterPedVenda Response

Exemplo de `param`:

```json
{
"nIdPed": 0
}
```

## Tipos

### ObterCTeRequest

ObterCTe Request

### ObterCTeResponse

ObterCTe Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cNumCTe | text | não | Número do CTe. |
| nChaveCTe | string(44) | não | Chave do CTe. |
| dDataEmisCTe | string(10) | não | Data da emissão do CTe. |
| cModeloCTe | string(2) | não | Modelo do CTe. |
| cXmlCTe | text | não | XML do CTe. |
| cPdf | text | não | Link do PDF. |
| cLinkPortal | text | não | Link para acessar os documentos no Portal Omie. |

### ObterCupomRequest

ObterCupom Request

### ObterCupomResponse

ObterCupom Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cNumCupom | integer | não | Número do Cupom Fiscal. |
| nChaveCupom | integer | não | Chave do Cupom Fiscal. |
| dDataEmisCupom | string(10) | não | Data da emissão do Cupom Fiscal. |
| cXmlCupom | text | não | XML do Cupom Fiscal. |
| cModeloCupom | string(2) | não | Modelo do Cupom Fiscal (NFCe = 60\SAT = 59). |
| cPdf | text | não | Link do PDF. |
| cLinkPortal | text | não | Link para acessar os documentos no Portal Omie. |

### ObterDanfeSimpRequest

ObterDanfeSimp Request

### ObterDanfeSimpResponse

ObterDanfeSimp Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cNumNfe | string(10) | não | Número da Nota Fiscal. |
| nChaveNfe | string(44) | não | Chave da Nota Fiscal. |
| cPdf | text | não | Link do PDF. |

### ObterNFeRequest

ObterNfe Request

### ObterNFeResponse

ObterNfe Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cNumNfe | string(10) | não | Número da Nota Fiscal. |
| nChaveNfe | string(44) | não | Chave da Nota Fiscal. |
| dDataEmisNfe | string(10) | não | Data da emissão da Nota Fiscal. |
| cXmlNfe | text | não | XML da Nota Fiscal. |
| cPdf | text | não | Link do PDF. |
| cLinkPortal | text | não | Link para acessar os documentos no Portal Omie. |

### ObterPedVendaRequest

ObterPedVenda Request

### ObterPedVendaResponse

ObterPedVenda Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cNumPed | string(15) | não | Retorna o número do pedido de venda. |
| cPdfPed | text | não | Link temporário do PDF do pedido de venda. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
