# Contas a Receber - Boletos — `ContaReceberBoleto`

> Fonte: https://app.omie.com.br/api/v1/financas/contareceberboleto/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Finanças
- **Descrição:** Gera/Obtém/Prorroga e Cancela Boletos de um título a receber
- **Endpoint:** `POST https://app.omie.com.br/api/v1/financas/contareceberboleto/`
- **Versão:** v1
- **Métodos:** `CancelarBoleto`, `GerarBoleto`, `ObterBoleto`, `ProrrogarBoleto`

## Métodos

### CancelarBoleto

| Parâmetro | Tipo | Descrição |
|---|---|---|
| boletoCancelarRequest | [boletoCancelarRequest](#boletocancelarrequest) | CancelarBoleto Request |

**Retorno:** boletoCancelarResponse — CancelarBoleto Response

Exemplo de `param`:

```json
{
"nCodTitulo": 0,
"cCodIntTitulo": ""
}
```

### GerarBoleto

Gera um Boleto referente a um Contas a Receber.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| boletoGerarRequest | [boletoGerarRequest](#boletogerarrequest) | GerarBoleto Request |

**Retorno:** boletoGerarResponse — GerarBoleto Response

Exemplo de `param`:

```json
{
"nCodTitulo": 0,
"cCodIntTitulo": ""
}
```

### ObterBoleto

| Parâmetro | Tipo | Descrição |
|---|---|---|
| boletoObterRequest | [boletoObterRequest](#boletoobterrequest) | ObterBoleto Request |

**Retorno:** boletoObterResponse — ObterBoleto Response

Exemplo de `param`:

```json
{
"nCodTitulo": 0,
"cCodIntTitulo": ""
}
```

### ProrrogarBoleto

| Parâmetro | Tipo | Descrição |
|---|---|---|
| boletoProrrogarRequest | [boletoProrrogarRequest](#boletoprorrogarrequest) | ProrrogarBoleto Request |

**Retorno:** boletoProrrogarResponse — ProrrogarBoleto Response

Exemplo de `param`:

```json
{
"nCodTitulo": 0,
"cCodIntTitulo": "",
"dDtVenc":"30/09/2026"
}
```

## Tipos

### boletoCancelarRequest

CancelarBoleto Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTitulo | integer | não | Código do título Código Interno do título no Omie. Utilize a tag "codigo_lancamento_omie" do método "ListarContasReceber" da API /api/v1/financas/contareceber/ para obter essa informação. |
| cCodIntTitulo | string(60) | não | Código de Integração do Título. Utilize a tag "codigo_lancamento_integracao" do método "ListarContasReceber" da API /api/v1/financas/contareceber/ para obter essa informação. |

### boletoCancelarResponse

CancelarBoleto Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro durante o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodStatus". |

### boletoGerarRequest

GerarBoleto Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTitulo | integer | não | Código do título Código Interno do título no Omie. Utilize a tag "codigo_lancamento_omie" do método "ListarContasReceber" da API /api/v1/financas/contareceber/ para obter essa informação. |
| cCodIntTitulo | string(60) | não | Código de Integração do Título. Utilize a tag "codigo_lancamento_integracao" do método "ListarContasReceber" da API /api/v1/financas/contareceber/ para obter essa informação. |

### boletoGerarResponse

GerarBoleto Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cLinkBoleto | string(500) | não | Link do Boleto. ATENÇÃO: O link é temporário e tem validade de 24 horas. Não armazene o link para uso posterior; faça o download do PDF logo após a chamada. Para obter o arquivo novamente depois de expirado, chame o método "ObterBoleto" outra vez. |
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro durante o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodStatus". |
| dDtEmBol | string(10) | não | Data de emissão do boleto. |
| cNumBoleto | string(30) | não | Número do boleto. |
| cCodBarras | string(70) | não | Código de barras do Boleto. |
| nPerJuros | decimal | não | Percentual de juros. |
| nPerMulta | decimal | não | Percentual de multa. |
| cNumBancario | string(30) | não | Número bancário do boleto. |
| dDescontoCond1 | string(10) | não | Data de desconto condicional. |
| vDescontoCond1 | decimal | não | Valor do desconto condicional. |
| dDescontoCond2 | string(10) | não | Data do desconto condicional. |
| vDescontoCond2 | decimal | não | Valor do desconto condicional. |
| dDescontoCond3 | string(10) | não | Data do desconto condicional. |
| vDescontoCond3 | decimal | não | Valor do desconto condicional. |

### boletoObterRequest

ObterBoleto Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTitulo | integer | não | Código do título Código Interno do título no Omie. Utilize a tag "codigo_lancamento_omie" do método "ListarContasReceber" da API /api/v1/financas/contareceber/ para obter essa informação. |
| cCodIntTitulo | string(60) | não | Código de Integração do Título. Utilize a tag "codigo_lancamento_integracao" do método "ListarContasReceber" da API /api/v1/financas/contareceber/ para obter essa informação. |

### boletoObterResponse

ObterBoleto Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cLinkBoleto | string(500) | não | Link do Boleto. ATENÇÃO: O link é temporário e tem validade de 24 horas. Não armazene o link para uso posterior; faça o download do PDF logo após a chamada. Para obter o arquivo novamente depois de expirado, chame o método "ObterBoleto" outra vez. |
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro durante o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodStatus". |
| dDtEmBol | string(10) | não | Data de emissão do boleto. |
| cNumBoleto | string(30) | não | Número do boleto. |
| cCodBarras | string(70) | não | Código de barras do Boleto. |
| nPerJuros | decimal | não | Percentual de juros. |
| nPerMulta | decimal | não | Percentual de multa. |
| cNumBancario | string(30) | não | Número bancário do boleto. |
| dDescontoCond1 | string(10) | não | Data de desconto condicional. |
| vDescontoCond1 | decimal | não | Valor do desconto condicional. |
| dDescontoCond2 | string(10) | não | Data do desconto condicional. |
| vDescontoCond2 | decimal | não | Valor do desconto condicional. |
| dDescontoCond3 | string(10) | não | Data do desconto condicional. |
| vDescontoCond3 | decimal | não | Valor do desconto condicional. |

### boletoProrrogarRequest

ProrrogarBoleto Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTitulo | integer | não | Código do título Código Interno do título no Omie. Utilize a tag "codigo_lancamento_omie" do método "ListarContasReceber" da API /api/v1/financas/contareceber/ para obter essa informação. |
| cCodIntTitulo | string(60) | não | Código de Integração do Título. Utilize a tag "codigo_lancamento_integracao" do método "ListarContasReceber" da API /api/v1/financas/contareceber/ para obter essa informação. |
| dDtVenc | string(10) | sim | Data de vencimento. |

### boletoProrrogarResponse

ProrrogarBoleto Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cLinkBoleto | string(500) | não | Link do Boleto. ATENÇÃO: O link é temporário e tem validade de 24 horas. Não armazene o link para uso posterior; faça o download do PDF logo após a chamada. Para obter o arquivo novamente depois de expirado, chame o método "ObterBoleto" outra vez. |
| cCodStatus | string(4) | não | Código do status do processamento. Se o retorno for "0" significa que a solicitação foi executada com sucesso. Se o retorno for maior que "0" ocorreu algum erro durante o processamento da solicitação. A tag "cDesStatus" descreve o problema ocorrido. |
| cDesStatus | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag "cCodStatus". |
| dDtEmBol | string(10) | não | Data de emissão do boleto. |
| cNumBoleto | string(30) | não | Número do boleto. |
| cCodBarras | string(70) | não | Código de barras do Boleto. |
| nPerJuros | decimal | não | Percentual de juros. |
| nPerMulta | decimal | não | Percentual de multa. |
| cNumBancario | string(30) | não | Número bancário do boleto. |
| dDescontoCond1 | string(10) | não | Data de desconto condicional. |
| vDescontoCond1 | decimal | não | Valor do desconto condicional. |
| dDescontoCond2 | string(10) | não | Data do desconto condicional. |
| vDescontoCond2 | decimal | não | Valor do desconto condicional. |
| dDescontoCond3 | string(10) | não | Data do desconto condicional. |
| vDescontoCond3 | decimal | não | Valor do desconto condicional. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
