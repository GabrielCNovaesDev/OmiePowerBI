# Documentos Fiscais — `DocumentosFiscais`

> Fonte: https://app.omie.com.br/api/v1/contador/xml/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Painel do Contador
- **Descrição:** Listagem dos XMLs de Documentos Fiscais (NF-e/NFC-e/CF-e SAT/NFS-e)
- **Endpoint:** `POST https://app.omie.com.br/api/v1/contador/xml/`
- **Versão:** v1
- **Métodos:** `ListarDocumentos`

## Métodos

### ListarDocumentos

Lista de XMLs de Documentos Fiscais.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| documentosfiscais_listardocumentos_request | [documentosfiscais_listardocumentos_request](#documentosfiscais_listardocumentos_request) | ListarDocumentos Request |

**Retorno:** documentosfiscais_listardocumentos_response — ListarDocumentos Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 20,
"cModelo": "55",
"dEmiInicial": "",
"dEmiFinal": ""
}
```

## Tipos

### documentosEncontrados

Lista de XMLs dos documentos encontrados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nNumero | string(10) | não | Número do Documento Fiscal. |
| cSerie | string(10) | não | Série do Documento Fiscal. |
| nChave | string(44) | não | Chave da Documento Fiscal. |
| dEmissao | string(10) | não | Data de emissão do Documento Fiscal. |
| hEmissao | string(8) | não | Hora de emissão do Documento Fiscal. |
| nValor | decimal | não | Valor do Documento Fiscal. |
| cXml | text | não | XML do Documento Fiscal. |
| nIdCupom | integer | não | ID do Cupom Fiscal (Para NFC-e / CF-e SAT e ECF). |
| nIdNF | integer | não | ID da Nota Fiscal (para NF-e / NFS-e). |
| nIdCT | integer | não | ID do Conhecimento de Transporte (Para CT-e / CT-e OS). |
| nIdPedido | integer | não | ID do Pedido de Compra/Venda. |
| nIdOS | integer | não | ID da Ordem de Serviço. |
| nIdReceb | integer | não | Id do Recebimento da Nota. |
| cStatus | string(1) | não | Status do Documento Fiscal. Pode ser: 00 - Autorizado 10 - Cancelado 20 - Denegado 30 - Devolvido 40 - Pendente (Documento em processo de faturamento) |

### documentosEncontradosArray

Este parâmetro é um array do tipo documentosEncontrados

Lista de documentosEncontrados

### documentosfiscais_listardocumentos_request

ListarDocumentos Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer nRegPorPagina integer cModelo string(2) | não | Modelo do Documento Fiscal: Pode ser: 00 - ECF 65 - NFC-e 59 - CF-e SAT 55 - NF-e 57 - CT-e 67 - CT-e OS 99 - NFS-e |
| cOperacao | string(1) | não | Tipo de Operação do Documento Fiscal. Pode ser: 0 - Entrada. 1 - Saída (Default). |
| cAmbiente | string(1) | não | Ambiente do Documento Fiscal. Pode ser: H - Homologação. P - Produção (Default). |
| dEmiInicial | string(10) | não | Data de emissão inicial do Documento Fiscal. |
| dEmiFinal | string(10) | não | Data de emissão final do Documento Fiscal. |
| hEmiInicial | string(8) | não | Hora de emissão inicial do Documento Fiscal. |
| hEmiFinal | string(8) | não | Hora de emissão final do Documento Fiscal. |
| dDtIncInicial | string(10) | não | Data de Inclusão inicial do Documento Fiscal. |
| dDtIncFinal | string(10) | não | Data de Inclusão final do Documento Fiscal. |
| cHrIncInicial | string(8) | não | Hora de Inclusão inicial do Documento Fiscal. |
| cHrIncFinal | string(8) | não | Hora de Inclusão final do Documento Fiscal. |
| nDocInicial | integer | não | Número do Documento Inicial do Documento Fiscal. |
| nDocFinal | integer | não | Número do Documento Final do Documento Fiscal. |
| cSerie | string(5) | não | Série do Documento Fiscal. |
| nChave | string(44) | não | Chave da Documento Fiscal. |
| nIdCupom | integer | não | ID do Cupom Fiscal (Para NFC-e / CF-e SAT e ECF). |
| nIdNF | integer | não | ID da Nota Fiscal (para NF-e / NFS-e). |
| nIdCT | integer | não | ID do Conhecimento de Transporte (Para CT-e / CT-e OS). |
| nIdPedido | integer | não | ID do Pedido de Compra/Venda. |
| nIdOS | integer | não | ID da Ordem de Serviço. |
| nIdReceb | integer | não | Id do Recebimento da Nota. |

### documentosfiscais_listardocumentos_response

ListarDocumentos Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdProduto | integer nPagina integer nRegPorPagina integer nRegistros integer nTotRegistros integer documentosEncontrados documentosEncontradosArray | não | Lista de XMLs dos documentos encontrados. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
