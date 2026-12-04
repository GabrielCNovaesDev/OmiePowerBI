# Documentos Anexos — `DocumentoAnexo`

> Fonte: https://app.omie.com.br/api/v1/geral/anexo/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Geral › Cadastros Auxiliares
- **Descrição:** Criar/edita/consulta e exclui documentos anexos
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/anexo/`
- **Versão:** v1
- **Métodos:** `ConsultarAnexo`, `ExcluirAnexo`, `IncluirAnexo`, `ListarAnexo`, `ObterAnexo`

## Métodos

### ConsultarAnexo

Consulta os dados de um anexo vinculado a um documento.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| docConsultarAnexoRequest | [docConsultarAnexoRequest](#docconsultaranexorequest) | ConsultarAnexo Request |

**Retorno:** docConsultarAnexoResponse — ConsultarAnexo Response

Exemplo de `param`:

```json
{
"cCodIntAnexo": "",
"cTabela": "",
"nId": 0,
"nIdAnexo": 0,
"cNomeArquivo": ""
}
```

### ExcluirAnexo

Exclui um anexo vinculado a um documento.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| docExcluirAnexoRequest | [docExcluirAnexoRequest](#docexcluiranexorequest) | ExcluirAnexo Request |

**Retorno:** docExcluirAnexoResponse — ExcluirAnexo Response

Exemplo de `param`:

```json
{
"cCodIntAnexo": "",
"cTabela": "",
"nId": 0,
"nIdAnexo": 0,
"cNomeArquivo": ""
}
```

### IncluirAnexo

Inclui o anexo para um documento.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| docIncluirAnexoRequest | [docIncluirAnexoRequest](#docincluiranexorequest) | IncluirAnexo Request |

**Retorno:** docIncluirAnexoResponse — IncluirAnexo Response

Exemplo de `param`:

```json
{
"cCodIntAnexo": "",
"cTabela": "",
"nId": 0,
"cNomeArquivo": "",
"cTipoArquivo": "",
"cArquivo": "",
"cMd5": ""
}
```

### ListarAnexo

Lista os anexos vinculados a um documento.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| docListarAnexosRequest | [docListarAnexosRequest](#doclistaranexosrequest) | ListarAnexo Request |

**Retorno:** docListarAnexosResponse — ListarAnexo Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 50,
"nId": 0,
"cTabela":""
}
```

### ObterAnexo

| Parâmetro | Tipo | Descrição |
|---|---|---|
| docObterAnexoRequest | [docObterAnexoRequest](#docobteranexorequest) | ObterAnexo Request |

**Retorno:** docObterAnexoResponse — ObterAnexo Response

Exemplo de `param`:

```json
{
"cCodIntAnexo": "",
"cTabela": "",
"nId": 0,
"nIdAnexo": 0,
"cNomeArquivo": ""
}
```

## Tipos

### docConsultarAnexoRequest

ConsultarAnexo Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntAnexo | string(20) | não | Código de integração do anexo. (Interno, utilizado apenas na integração via API, não é exibido na tela). Utilize esse campo para informar o código do anexo utilizado no seu aplicativo quando incluir o anexo no Omie. Assim, poderá utilizar esse campo para resgatar o anexo desejado. |
| cTabela | string(100) | não | Nome da tabela onde o anexo está incluído. Pode ser: cliente produto servico pedido-venda remessa-produto devolucao-venda nota-complementar ordem-servico contrato-servico pedido-compra nota-entrada importacao-mercadoria devolucao-fornecedor ordem-producao conta-pagar conta-receber conta-corrente conta-corrente-lancamento crm-contas crm-contatos crm-oportunidades com-recebimento crm-parceiros contabilista componente-kit |
| nId | integer | não | ID do documento de acordo com a tabela especificada. Por exemplo: Caso você informe "cliente" na tag "cTabela" você deve informar o ID do cliente neste campo. |
| nIdAnexo | integer | não | ID do anexo. Gerado automático na inclusão. Informe esse campo para Obter, Consultar e Excluir o anexo. |
| cNomeArquivo | string(100) | não | Nome do arquivo que foi adicionado. Preencha essa tag, apenas se você não tiver ou souber qual é o código de integração do anexo (tag cCodIntAnexo). Caso a tag cCodIntAnexo esteja preenchida, o conteúdo dessa tag será desconsiderado. |

### docConsultarAnexoResponse

ConsultarAnexo Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntAnexo | string(20) | não | Código de integração do anexo. (Interno, utilizado apenas na integração via API, não é exibido na tela). Utilize esse campo para informar o código do anexo utilizado no seu aplicativo quando incluir o anexo no Omie. Assim, poderá utilizar esse campo para resgatar o anexo desejado. |
| cTabela | string(100) | não | Nome da tabela onde o anexo está incluído. Pode ser: cliente produto servico pedido-venda remessa-produto devolucao-venda nota-complementar ordem-servico contrato-servico pedido-compra nota-entrada importacao-mercadoria devolucao-fornecedor ordem-producao conta-pagar conta-receber conta-corrente conta-corrente-lancamento crm-contas crm-contatos crm-oportunidades com-recebimento crm-parceiros contabilista componente-kit |
| nId | integer | não | ID do documento de acordo com a tabela especificada. Por exemplo: Caso você informe "cliente" na tag "cTabela" você deve informar o ID do cliente neste campo. |
| nIdAnexo | integer | não | ID do anexo. Gerado automático na inclusão. Informe esse campo para Obter, Consultar e Excluir o anexo. |
| cNomeArquivo | string(100) | não | Nome do arquivo que foi adicionado. Preencha essa tag, apenas se você não tiver ou souber qual é o código de integração do anexo (tag cCodIntAnexo). Caso a tag cCodIntAnexo esteja preenchida, o conteúdo dessa tag será desconsiderado. |
| cTipoArquivo | string(10) | não | Tipo de Arquivo. |
| info | info | não | Informações complementares do anexo. |

### docExcluirAnexoRequest

ExcluirAnexo Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntAnexo | string(20) | não | Código de integração do anexo. (Interno, utilizado apenas na integração via API, não é exibido na tela). Utilize esse campo para informar o código do anexo utilizado no seu aplicativo quando incluir o anexo no Omie. Assim, poderá utilizar esse campo para resgatar o anexo desejado. |
| cTabela | string(100) | não | Nome da tabela onde o anexo está incluído. Pode ser: cliente produto servico pedido-venda remessa-produto devolucao-venda nota-complementar ordem-servico contrato-servico pedido-compra nota-entrada importacao-mercadoria devolucao-fornecedor ordem-producao conta-pagar conta-receber conta-corrente conta-corrente-lancamento crm-contas crm-contatos crm-oportunidades com-recebimento crm-parceiros contabilista componente-kit |
| nId | integer | não | ID do documento de acordo com a tabela especificada. Por exemplo: Caso você informe "cliente" na tag "cTabela" você deve informar o ID do cliente neste campo. |
| nIdAnexo | integer | não | ID do anexo. Gerado automático na inclusão. Informe esse campo para Obter, Consultar e Excluir o anexo. |
| cNomeArquivo | string(100) | não | Nome do arquivo que foi adicionado. Preencha essa tag, apenas se você não tiver ou souber qual é o código de integração do anexo (tag cCodIntAnexo). Caso a tag cCodIntAnexo esteja preenchida, o conteúdo dessa tag será desconsiderado. |

### docExcluirAnexoResponse

ExcluirAnexo Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntAnexo | string(20) | não | Código de integração do anexo. (Interno, utilizado apenas na integração via API, não é exibido na tela). Utilize esse campo para informar o código do anexo utilizado no seu aplicativo quando incluir o anexo no Omie. Assim, poderá utilizar esse campo para resgatar o anexo desejado. |
| cTabela | string(100) | não | Nome da tabela onde o anexo está incluído. Pode ser: cliente produto servico pedido-venda remessa-produto devolucao-venda nota-complementar ordem-servico contrato-servico pedido-compra nota-entrada importacao-mercadoria devolucao-fornecedor ordem-producao conta-pagar conta-receber conta-corrente conta-corrente-lancamento crm-contas crm-contatos crm-oportunidades com-recebimento crm-parceiros contabilista componente-kit |
| nId | integer | não | ID do documento de acordo com a tabela especificada. Por exemplo: Caso você informe "cliente" na tag "cTabela" você deve informar o ID do cliente neste campo. |
| nIdAnexo | integer | não | ID do anexo. Gerado automático na inclusão. Informe esse campo para Obter, Consultar e Excluir o anexo. |
| cNomeArquivo | string(100) | não | Nome do arquivo que foi adicionado. Preencha essa tag, apenas se você não tiver ou souber qual é o código de integração do anexo (tag cCodIntAnexo). Caso a tag cCodIntAnexo esteja preenchida, o conteúdo dessa tag será desconsiderado. |
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro duranteo o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodigoStatus". |

### docIncluirAnexoRequest

IncluirAnexo Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntAnexo | string(20) | não | Código de integração do anexo. (Interno, utilizado apenas na integração via API, não é exibido na tela). Utilize esse campo para informar o código do anexo utilizado no seu aplicativo quando incluir o anexo no Omie. Assim, poderá utilizar esse campo para resgatar o anexo desejado. |
| cTabela | string(100) | não | Nome da tabela onde o anexo está incluído. Pode ser: cliente produto servico pedido-venda remessa-produto devolucao-venda nota-complementar ordem-servico contrato-servico pedido-compra nota-entrada importacao-mercadoria devolucao-fornecedor ordem-producao conta-pagar conta-receber conta-corrente conta-corrente-lancamento crm-contas crm-contatos crm-oportunidades com-recebimento crm-parceiros contabilista componente-kit |
| nId | integer | não | ID do documento de acordo com a tabela especificada. Por exemplo: Caso você informe "cliente" na tag "cTabela" você deve informar o ID do cliente neste campo. |
| cNomeArquivo | string(100) | não | Nome do arquivo que foi adicionado. Preencha essa tag, apenas se você não tiver ou souber qual é o código de integração do anexo (tag cCodIntAnexo). Caso a tag cCodIntAnexo esteja preenchida, o conteúdo dessa tag será desconsiderado. |
| cTipoArquivo | string(10) | não | Tipo de Arquivo. |
| cArquivo | text | sim | Conteúdo do arquivo a ser anexado, compactado (zip) e convertido em base 64. |
| cMd5 | string(32) | sim | MD5 do arquivo enviado na tag "cArquivo". |

### docIncluirAnexoResponse

IncluirAnexo Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntAnexo | string(20) | não | Código de integração do anexo. (Interno, utilizado apenas na integração via API, não é exibido na tela). Utilize esse campo para informar o código do anexo utilizado no seu aplicativo quando incluir o anexo no Omie. Assim, poderá utilizar esse campo para resgatar o anexo desejado. |
| cTabela | string(100) | não | Nome da tabela onde o anexo está incluído. Pode ser: cliente produto servico pedido-venda remessa-produto devolucao-venda nota-complementar ordem-servico contrato-servico pedido-compra nota-entrada importacao-mercadoria devolucao-fornecedor ordem-producao conta-pagar conta-receber conta-corrente conta-corrente-lancamento crm-contas crm-contatos crm-oportunidades com-recebimento crm-parceiros contabilista componente-kit |
| nId | integer | não | ID do documento de acordo com a tabela especificada. Por exemplo: Caso você informe "cliente" na tag "cTabela" você deve informar o ID do cliente neste campo. |
| nIdAnexo | integer | não | ID do anexo. Gerado automático na inclusão. Informe esse campo para Obter, Consultar e Excluir o anexo. |
| cNomeArquivo | string(100) | não | Nome do arquivo que foi adicionado. Preencha essa tag, apenas se você não tiver ou souber qual é o código de integração do anexo (tag cCodIntAnexo). Caso a tag cCodIntAnexo esteja preenchida, o conteúdo dessa tag será desconsiderado. |
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro duranteo o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodigoStatus". |

### docListarAnexosRequest

ListarAnexo Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página resgatada. |
| nRegPorPagina | integer | não | Número de registros retornados por página. O padrão é 20. O limite máximo é 50 por página. |
| cOrdenarPor | string(100) | não | Ordem os resultados da página por: ARQUIVO - Nome do arquivo. |
| cOrdemDecrescente | string(1) | não | Indica se a ordem de exibição é Decrescente caso seja informado "S". |
| dDtIncDe | string(10) | não | Data de inclusão inicial. No formato dd/mm/aaaa. |
| dDtIncAte | string(10) | não | Data de inclusão final. No formato dd/mm/aaaa. |
| dDtAltDe | string(10) | não | Data de alteração inicial. No formato dd/mm/aaaa. |
| dDtAltAte | string(10) | não | Data de alteração final. No formato dd/mm/aaaa. |
| nId | integer | não | ID do documento de acordo com a tabela especificada. Por exemplo: Caso você informe "cliente" na tag "cTabela" você deve informar o ID do cliente neste campo. |
| cTabela | string(100) | não | Nome da tabela onde o anexo está incluído. Pode ser: cliente produto servico pedido-venda remessa-produto devolucao-venda nota-complementar ordem-servico contrato-servico pedido-compra nota-entrada importacao-mercadoria devolucao-fornecedor ordem-producao conta-pagar conta-receber conta-corrente conta-corrente-lancamento crm-contas crm-contatos crm-oportunidades com-recebimento crm-parceiros contabilista componente-kit |

### docListarAnexosResponse

ListarAnexo Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página resgatada. |
| nTotPaginas | integer | não | Número total de páginas encontradas. |
| nRegistros | integer | não | Número de registros retornados na página. |
| nTotRegistros | integer | não | Número total de registros encontrados. |
| listaAnexos | listaAnexosArray | não | Lista de anexos do título do contas a receber encontrados. |

### docObterAnexoRequest

ObterAnexo Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntAnexo | string(20) | não | Código de integração do anexo. (Interno, utilizado apenas na integração via API, não é exibido na tela). Utilize esse campo para informar o código do anexo utilizado no seu aplicativo quando incluir o anexo no Omie. Assim, poderá utilizar esse campo para resgatar o anexo desejado. |
| cTabela | string(100) | não | Nome da tabela onde o anexo está incluído. Pode ser: cliente produto servico pedido-venda remessa-produto devolucao-venda nota-complementar ordem-servico contrato-servico pedido-compra nota-entrada importacao-mercadoria devolucao-fornecedor ordem-producao conta-pagar conta-receber conta-corrente conta-corrente-lancamento crm-contas crm-contatos crm-oportunidades com-recebimento crm-parceiros contabilista componente-kit |
| nId | integer | não | ID do documento de acordo com a tabela especificada. Por exemplo: Caso você informe "cliente" na tag "cTabela" você deve informar o ID do cliente neste campo. |
| nIdAnexo | integer | não | ID do anexo. Gerado automático na inclusão. Informe esse campo para Obter, Consultar e Excluir o anexo. |
| cNomeArquivo | string(100) | não | Nome do arquivo que foi adicionado. Preencha essa tag, apenas se você não tiver ou souber qual é o código de integração do anexo (tag cCodIntAnexo). Caso a tag cCodIntAnexo esteja preenchida, o conteúdo dessa tag será desconsiderado. |

### docObterAnexoResponse

ObterAnexo Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntAnexo | string(20) | não | Código de integração do anexo. (Interno, utilizado apenas na integração via API, não é exibido na tela). Utilize esse campo para informar o código do anexo utilizado no seu aplicativo quando incluir o anexo no Omie. Assim, poderá utilizar esse campo para resgatar o anexo desejado. |
| cTabela | string(100) | não | Nome da tabela onde o anexo está incluído. Pode ser: cliente produto servico pedido-venda remessa-produto devolucao-venda nota-complementar ordem-servico contrato-servico pedido-compra nota-entrada importacao-mercadoria devolucao-fornecedor ordem-producao conta-pagar conta-receber conta-corrente conta-corrente-lancamento crm-contas crm-contatos crm-oportunidades com-recebimento crm-parceiros contabilista componente-kit |
| nId | integer | não | ID do documento de acordo com a tabela especificada. Por exemplo: Caso você informe "cliente" na tag "cTabela" você deve informar o ID do cliente neste campo. |
| nIdAnexo | integer | não | ID do anexo. Gerado automático na inclusão. Informe esse campo para Obter, Consultar e Excluir o anexo. |
| cNomeArquivo | string(100) | não | Nome do arquivo que foi adicionado. Preencha essa tag, apenas se você não tiver ou souber qual é o código de integração do anexo (tag cCodIntAnexo). Caso a tag cCodIntAnexo esteja preenchida, o conteúdo dessa tag será desconsiderado. |
| cLinkDownload | string(500) | não | URL para download do anexo solicitado. |
| dDtExpiracao | string(10) | não | Data de expiração da url disponibilizada. No formato dd/mm/aaaa. |
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro duranteo o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodigoStatus". |

### info

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dInc | string(10) | não | Data da Inclusão. No formato dd/mm/aaaa. |
| hInc | string(8) | não | Hora da Inclusão. No formato hh:mm:ss. |
| uInc | string(10) | não | Usuário da Inclusão. |
| dAlt | string(10) | não | Data da Alteração. No formato dd/mm/aaaa. |
| hAlt | string(8) | não | Hora da Alteração. No formato hh:mm:ss. |
| uAlt | string(10) | não | Usuário da Alteração. |
| cImpAPI | string(1) | não | Importado pela API (S/N). |

### listaAnexos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntAnexo | string(20) | não | Código de integração do anexo. (Interno, utilizado apenas na integração via API, não é exibido na tela). Utilize esse campo para informar o código do anexo utilizado no seu aplicativo quando incluir o anexo no Omie. Assim, poderá utilizar esse campo para resgatar o anexo desejado. |
| cTipoArquivo | string(10) | não | Tipo de Arquivo. |
| nId | integer | não | ID do documento de acordo com a tabela especificada. Por exemplo: Caso você informe "cliente" na tag "cTabela" você deve informar o ID do cliente neste campo. |
| nIdAnexo | integer | não | ID do anexo. Gerado automático na inclusão. Informe esse campo para Obter, Consultar e Excluir o anexo. |
| cNomeArquivo | string(100) | não | Nome do arquivo que foi adicionado. Preencha essa tag, apenas se você não tiver ou souber qual é o código de integração do anexo (tag cCodIntAnexo). Caso a tag cCodIntAnexo esteja preenchida, o conteúdo dessa tag será desconsiderado. |
| cTabela | string(100) | não | Nome da tabela onde o anexo está incluído. Pode ser: cliente produto servico pedido-venda remessa-produto devolucao-venda nota-complementar ordem-servico contrato-servico pedido-compra nota-entrada importacao-mercadoria devolucao-fornecedor ordem-producao conta-pagar conta-receber conta-corrente conta-corrente-lancamento crm-contas crm-contatos crm-oportunidades com-recebimento crm-parceiros contabilista componente-kit |
| info | info | não | Informações complementares do anexo. |

### listaAnexosArray

Este parâmetro é um array do tipo listaAnexos

Lista de listaAnexos

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
