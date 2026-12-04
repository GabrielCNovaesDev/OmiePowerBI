# Obter Documentos — `OsDocs`

> Fonte: https://app.omie.com.br/api/v1/servicos/osdocs/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Serviços e NFS-e
- **Descrição:** Disponibiliza PDF e XML de documentos fiscais (NFS-e, Recibo, Via Única, etc)
- **Endpoint:** `POST https://app.omie.com.br/api/v1/servicos/osdocs/`
- **Versão:** v1
- **Métodos:** `ObterDemonst`, `ObterNFSe`, `ObterOS`, `ObterRPS`, `ObterRecibo`, `ObterViaUnica`

## Métodos

### ObterDemonst

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ObterDemonstRequest | [ObterDemonstRequest](#obterdemonstrequest) | ObterDemonst Request |

**Retorno:** ObterDemonstResponse — ObterDemonst Response

Exemplo de `param`:

```json
{
"nIdNf": 0
}
```

### ObterNFSe

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ObterNFSeRequest | [ObterNFSeRequest](#obternfserequest) | ObterNFSe Request |

**Retorno:** ObterNFSeResponse — ObterNFSe Response

Exemplo de `param`:

```json
{
"nIdNf": 0
}
```

### ObterOS

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ObterOsRequest | [ObterOsRequest](#obterosrequest) | ObterOS Request |

**Retorno:** ObterOsResponse — ObterOS Response

Exemplo de `param`:

```json
{
"nIdOs": 0
}
```

### ObterRPS

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ObterRPSRequest | [ObterRPSRequest](#obterrpsrequest) | ObterRPS Request |

**Retorno:** ObterRPSResponse — ObterRPS Response

Exemplo de `param`:

```json
{
"nIdNf": 0
}
```

### ObterRecibo

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ObterReciboRequest | [ObterReciboRequest](#obterreciborequest) | ObterRecibo Request |

**Retorno:** ObterReciboResponse — ObterRecibo Response

Exemplo de `param`:

```json
{
"nIdRec": 0
}
```

### ObterViaUnica

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ObterViaUnicaRequest | [ObterViaUnicaRequest](#obterviaunicarequest) | ObterViaUnica Request |

**Retorno:** ObterViaUnicaResponse — ObterViaUnica Response

Exemplo de `param`:

```json
{
"nIdNf": 0
}
```

## Tipos

### ObterDemonstRequest

ObterDemonst Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdNf | integer | sim | ID do documento fiscal. Essa informação pode ser obtida pela API: /api/v1/mobile/faturamento/ Retornado na tag "nIdDoc" |

### ObterDemonstResponse

ObterDemonst Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cNumOs | string(15) | não | Número da Ordem de Serviço. |
| cPdfDemonst | text | não | Link para obter o PDF do Demonstrativo. |
| cLinkPortal | text | não | Link para acessar os documentos no portal Omie. |

### ObterNFSeRequest

ObterNFSe Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdNf | integer | sim | ID do documento fiscal. Essa informação pode ser obtida pela API: /api/v1/mobile/faturamento/ Retornado na tag "nIdDoc" |

### ObterNFSeResponse

ObterNFSe Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cNumOs | string(15) | não | Número da Ordem de Serviço. |
| cNumNFSe | string(10) | não | Número da NFS-e. |
| cSerieNFSe | string(5) | não | Série da NFS-e. |
| cLinkPortal | text | não | Link para acessar os documentos no portal Omie. |
| cCodVerif | string(50) | não | Código de Verificação da NFS-e. |
| cUrlNFSe | text | não | Link para obter a NFS-e na prefeitura. |
| cPdfNFSe | text | não | Link para obter o PDF da NFS-e |
| cXmlNFSe | text | não | XML da NFS-e. |

### ObterOsRequest

ObterOS Request

### ObterOsResponse

ObterOS Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cNumOs | string(15) | não | Número da Ordem de Serviço. |
| cPdfOs | text | não | Link para obter o PDF da Ordem de Serviço. |
| cLinkPortal | text | não | Link para acessar os documentos no portal Omie. |

### ObterRPSRequest

ObterRPS Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdNf | integer | sim | ID do documento fiscal. Essa informação pode ser obtida pela API: /api/v1/mobile/faturamento/ Retornado na tag "nIdDoc" |

### ObterRPSResponse

ObterRPS Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cNumOs | string(15) | não | Número da Ordem de Serviço. |
| cNumRPS | string(10) | não | Número do RPS. |
| cSerieRPS | string(10) | não | Série do RPS. |
| cPdfRPS | text | não | Link para obter o PDF do RPS. |
| cLinkPortal | text | não | Link para acessar os documentos no portal Omie. |

### ObterReciboRequest

ObterRecibo Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdRec | integer | sim | ID do recibo. Informe aqui o ID do recibo. Essa informação pode ser obtida pela API: api/v1/servicos/os/#osStatus |

### ObterReciboResponse

ObterRecibo Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cNumOs | string(15) | não | Número da Ordem de Serviço. |
| cNumRecibo | string(10) | não | Número do recibo |
| cPdfRecibo | text | não | Link para obter o PDF do recibo |
| cLinkPortal | text | não | Link para acessar os documentos no portal Omie. |

### ObterViaUnicaRequest

ObterViaUnica Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdNf | integer | sim | ID do documento fiscal. Essa informação pode ser obtida pela API: /api/v1/mobile/faturamento/ Retornado na tag "nIdDoc" |

### ObterViaUnicaResponse

ObterViaUnica Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cNumOs | string(15) | não | Número da Ordem de Serviço. |
| cNumViaUnica | string(10) | não | Número da nota fiscal Via Única. |
| cSerieViaUnica | string(5) | não | Série da nota fiscal Via Única. |
| cModelo | string(2) | não | Modelo da nota fiscal Via Única. |
| cPdfViaUnica | text | não | Link para obter o PDF da nota fiscal Via Única. |
| cLinkPortal | text | não | Link para acessar os documentos no portal Omie. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### osObterRequest

ObterOS Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cEtapa | string(2) | sim | Código da Etapa. Valores possíveis: |
