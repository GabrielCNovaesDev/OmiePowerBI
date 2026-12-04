# Utilitários — `NotaFiscalUtil`

> Fonte: https://app.omie.com.br/api/v1/produtos/notafiscalutil/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › NF-e
- **Descrição:** Recupera URL da NF-e (XML), do Danfe ou do logotipo da empresa
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/notafiscalutil/`
- **Versão:** v1
- **Métodos:** `GetUrlDanfe`, `GetUrlLogo`, `GetUrlNotaFiscal`

## Métodos

### GetUrlDanfe

| Parâmetro | Tipo | Descrição |
|---|---|---|
| nfUtil_GetUrlDanfe_request | [nfUtil_GetUrlDanfe_request](#nfutil_geturldanfe_request) | GetUrlDanfe Request |

**Retorno:** nfUtil_GetUrlDanfe_response — GetUrlDanfe Response

Exemplo de `param`:

```json
{
"nCodNF": 0,
"cCodNFInt": ""
}
```

### GetUrlLogo

Retorna a URL do Logotipo.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| nfUtil_GetUrlLogo_request | [nfUtil_GetUrlLogo_request](#nfutil_geturllogo_request) | GetUrlLogo Request |

**Retorno:** nfUtil_GetUrlLogo_response — GetUrlLogo Response

Exemplo de `param`:

```json
{
"nCodEmpr": 0,
"cCodEmprInt": ""
}
```

### GetUrlNotaFiscal

Retorna a URL da Nota Fiscal.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| nfUtil_GetUrlNF_request | [nfUtil_GetUrlNF_request](#nfutil_geturlnf_request) | GetUrlNotaFiscal Request |

**Retorno:** nfUtil_GetUrlNF_response — GetUrlNotaFiscal Response

Exemplo de `param`:

```json
{
"nCodNF": 0,
"cCodNFInt": ""
}
```

## Tipos

### nfUtil_GetUrlDanfe_request

GetUrlDanfe Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodNF | integer | não | Código da Nota Fiscal. |
| cCodNFInt | text | não | Código de Integração da Nota Fiscal. |

### nfUtil_GetUrlDanfe_response

GetUrlDanfe Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cUrlDanfe | text | não | URL do DANFE da Nota Fiscal. |

### nfUtil_GetUrlLogo_request

GetUrlLogo Request

### nfUtil_GetUrlLogo_response

GetUrlLogo Response

### nfUtil_GetUrlNF_request

GetUrlNotaFiscal Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodNF | integer | não | Código da Nota Fiscal. |
| cCodNFInt | text | não | Código de Integração da Nota Fiscal. |

### nfUtil_GetUrlNF_response

GetUrlNotaFiscal Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cUrlNF | text | não | URL da Nota Fiscal. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
