# Características de produtos — `CaracteristicasCadastro`

> Fonte: https://app.omie.com.br/api/v1/geral/caracteristicas/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › Cadastros Auxiliares
- **Descrição:** Cria/edita/consulta características que serão usadas nos produtos
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/caracteristicas/`
- **Versão:** v1
- **Métodos:** `AlterarCaracteristica`, `ConsultarCaracteristica`, `ExcluirCaracteristica`, `IncluirCaracteristica`, `ListarCaracteristicas`

## Métodos

### AlterarCaracteristica

| Parâmetro | Tipo | Descrição |
|---|---|---|
| caractAlterarRequest | [caractAlterarRequest](#caractalterarrequest) | AlterarCaracteristica Request |

**Retorno:** caractAlterarResponse — AlterarCaracteristica Response

Exemplo de `param`:

```json
{
"nCodCaract": 0,
"cCodIntCaract": "",
"cNomeCaract": ""
}
```

### ConsultarCaracteristica

| Parâmetro | Tipo | Descrição |
|---|---|---|
| caractConsultarRequest | [caractConsultarRequest](#caractconsultarrequest) | ConsultarCaracteristica Request |

**Retorno:** caractConsultarResponse — ConsultarCaracteristica Response

Exemplo de `param`:

```json
{
"nCodCaract": 0,
"cCodIntCaract": ""
}
```

### ExcluirCaracteristica

| Parâmetro | Tipo | Descrição |
|---|---|---|
| caractExcluirRequest | [caractExcluirRequest](#caractexcluirrequest) | ExcluirCaracteristica Request |

**Retorno:** caractExcluirResponse — ExcluirCaracteristica Response

Exemplo de `param`:

```json
{
"nCodCaract": 0,
"cCodIntCaract": ""
}
```

### IncluirCaracteristica

| Parâmetro | Tipo | Descrição |
|---|---|---|
| caractIncluirRequest | [caractIncluirRequest](#caractincluirrequest) | IncluirCaracteristica Request |

**Retorno:** caractIncluirResponse — IncluirCaracteristica Response

Exemplo de `param`:

```json
{
"cCodIntCaract": "CPROD1790776558",
"cNomeCaract": ""
}
```

### ListarCaracteristicas

| Parâmetro | Tipo | Descrição |
|---|---|---|
| caractListarRequest | [caractListarRequest](#caractlistarrequest) | ListarCaracteristicas Request |

**Retorno:** caractListarResponse — ListarCaracteristicas Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 50
}
```

## Tipos

### caractAlterarRequest

AlterarCaracteristica Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCaract | integer | não | Código da característica de produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da característica do produto gerado pelo Omie. |
| cCodIntCaract | string(60) | não | Código de integração da característica do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da característica utilizado no seu aplicativo quando incluir uma característica no Omie. Assim, poderá utilizar esse campo para resgatar as informações da característica desejada. Caso informe esse campo, não informe a tag nCodCaract. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cNomeCaract | string(30) | não | Nome da característica. (Não será permitida a inclusão de mais de uma característica com a mesma descrição. |
| cValorDef | string(1) | não | Definir os conteúdos possíveis para essa característica (S/N). Como padrão o valor é "N". |

### caractAlterarResponse

AlterarCaracteristica Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCaract | integer | não | Código da característica de produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da característica do produto gerado pelo Omie. |
| cCodIntCaract | string(60) | não | Código de integração da característica do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da característica utilizado no seu aplicativo quando incluir uma característica no Omie. Assim, poderá utilizar esse campo para resgatar as informações da característica desejada. Caso informe esse campo, não informe a tag nCodCaract. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro duranteo o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodigoStatus". |

### caractConsultarRequest

ConsultarCaracteristica Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCaract | integer | não | Código da característica de produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da característica do produto gerado pelo Omie. |
| cCodIntCaract | string(60) | não | Código de integração da característica do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da característica utilizado no seu aplicativo quando incluir uma característica no Omie. Assim, poderá utilizar esse campo para resgatar as informações da característica desejada. Caso informe esse campo, não informe a tag nCodCaract. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |

### caractConsultarResponse

ConsultarCaracteristica Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCaract | integer | não | Código da característica de produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da característica do produto gerado pelo Omie. |
| cCodIntCaract | string(60) | não | Código de integração da característica do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da característica utilizado no seu aplicativo quando incluir uma característica no Omie. Assim, poderá utilizar esse campo para resgatar as informações da característica desejada. Caso informe esse campo, não informe a tag nCodCaract. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cNomeCaract | string(30) | não | Nome da característica. (Não será permitida a inclusão de mais de uma característica com a mesma descrição. |
| conteudosPermitidos | conteudosPermitidosArray info info | não | Informações complementares da característica do produto. |

### caractExcluirRequest

ExcluirCaracteristica Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCaract | integer | não | Código da característica de produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da característica do produto gerado pelo Omie. |
| cCodIntCaract | string(60) | não | Código de integração da característica do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da característica utilizado no seu aplicativo quando incluir uma característica no Omie. Assim, poderá utilizar esse campo para resgatar as informações da característica desejada. Caso informe esse campo, não informe a tag nCodCaract. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |

### caractExcluirResponse

ExcluirCaracteristica Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCaract | integer | não | Código da característica de produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da característica do produto gerado pelo Omie. |
| cCodIntCaract | string(60) | não | Código de integração da característica do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da característica utilizado no seu aplicativo quando incluir uma característica no Omie. Assim, poderá utilizar esse campo para resgatar as informações da característica desejada. Caso informe esse campo, não informe a tag nCodCaract. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro duranteo o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodigoStatus". |

### caractIncluirRequest

IncluirCaracteristica Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntCaract | string(60) | não | Código de integração da característica do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da característica utilizado no seu aplicativo quando incluir uma característica no Omie. Assim, poderá utilizar esse campo para resgatar as informações da característica desejada. Caso informe esse campo, não informe a tag nCodCaract. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cNomeCaract | string(30) | não | Nome da característica. (Não será permitida a inclusão de mais de uma característica com a mesma descrição. |
| cValorDef | string(1) | não | Definir os conteúdos possíveis para essa característica (S/N). Como padrão o valor é "N". |

### caractIncluirResponse

IncluirCaracteristica Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCaract | integer | não | Código da característica de produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da característica do produto gerado pelo Omie. |
| cCodIntCaract | string(60) | não | Código de integração da característica do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da característica utilizado no seu aplicativo quando incluir uma característica no Omie. Assim, poderá utilizar esse campo para resgatar as informações da característica desejada. Caso informe esse campo, não informe a tag nCodCaract. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro duranteo o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodigoStatus". |

### caractListarRequest

ListarCaracteristicas Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página resgatada. |
| nRegPorPagina | integer | não | Número de registros retornados por página. O padrão é 20. O limite máximo é 50 por página. |
| cOrdenarPor | string(100) | não | Ordem os resultados da página por: CODIGO - Código do Característica. CODINT - Código de Integração da Característica. NOME - Nome da Característica. |
| cOrdemDecrescente | string(1) | não | Indica se a ordem de exibição é Decrescente caso seja informado "S". |
| dDtIncDe | string(10) | não | Data de inclusão inicial. No formato dd/mm/aaaa. |
| dDtIncAte | string(10) | não | Data de inclusão final. No formato dd/mm/aaaa. |
| dDtAltDe | string(10) | não | Data de alteração inicial. No formato dd/mm/aaaa. |
| dDtAltAte | string(10) | não | Data de alteração final. No formato dd/mm/aaaa. |

### caractListarResponse

ListarCaracteristicas Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Número da página resgatada. |
| nTotPaginas | integer | não | Número total de páginas encontradas. |
| nRegistros | integer | não | Número de registros retornados na página. |
| nTotRegistros | integer | não | Número total de registros encontrados. |
| listaCaracteristicas | listaCaracteristicasArray | não | Lista de características de produto. |

### conteudosPermitidos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cConteudo | text | não | Descrição do conteúdo da característica. |
| nIdConteudo | integer | não | Id do do Conteúdo/valor da característica. |

### conteudosPermitidosArray

Este parâmetro é um array do tipo conteudosPermitidos

Lista de conteudosPermitidos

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

### listaCaracteristicas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCaract | integer | não | Código da característica de produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da característica do produto gerado pelo Omie. |
| cCodIntCaract | string(60) | não | Código de integração da característica do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da característica utilizado no seu aplicativo quando incluir uma característica no Omie. Assim, poderá utilizar esse campo para resgatar as informações da característica desejada. Caso informe esse campo, não informe a tag nCodCaract. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cNomeCaract | string(30) | não | Nome da característica. (Não será permitida a inclusão de mais de uma característica com a mesma descrição. |
| conteudosPermitidos | conteudosPermitidosArray info info | não | Informações complementares da característica do produto. |

### listaCaracteristicasArray

Este parâmetro é um array do tipo listaCaracteristicas

Lista de listaCaracteristicas

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
