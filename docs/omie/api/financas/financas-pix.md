# Contas a Receber - PIX — `PIX`

> Fonte: https://app.omie.com.br/api/v1/financas/pix/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Finanças
- **Descrição:** Gera um PIX para um contas a receber do Omie.CASH
- **Endpoint:** `POST https://app.omie.com.br/api/v1/financas/pix/`
- **Versão:** v1
- **Métodos:** `CancelarPix`, `GerarPix`, `GerarQrCodePix`, `ListarPix`, `ListarStatusPix`, `ObterPix`, `ObterStatusPix`

## Métodos

### CancelarPix

Efetua o cancelamento de um PIX

| Parâmetro | Tipo | Descrição |
|---|---|---|
| CancelarPixRequest | [CancelarPixRequest](#cancelarpixrequest) | CancelarPix Request |

**Retorno:** CancelarPixResponse — CancelarPix Response

Exemplo de `param`:

```json
{
"nIdPix": 0,
"cCodIntPix": ""
}
```

### GerarPix

Gera o QrCode de um PIX.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| GerarPixRequest | [GerarPixRequest](#gerarpixrequest) | GerarPix Request |

**Retorno:** GerarPixResponse — GerarPix Response

Exemplo de `param`:

```json
{
"cCodIntPix": "1670867357",
"nIdCliente": 0,
"vValor": 1.99,
"nIdConta": 0,
"cUrlNotif": ""
}
```

### GerarQrCodePix

| Parâmetro | Tipo | Descrição |
|---|---|---|
| GerarQrCodePixRequest | [GerarQrCodePixRequest](#gerarqrcodepixrequest) | GerarQrCodePix Request |

**Retorno:** GerarQrCodePixResponse — GerarQrCodePix Response

Exemplo de `param`:

```json
{
"nIdConta": 0
}
```

### ListarPix

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ListarPixRequest | [ListarPixRequest](#listarpixrequest) | ListarPix Request |

**Retorno:** ListarPixResponse — ListarPix Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 50
}
```

### ListarStatusPix

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ListarStatusPixRequest | [ListarStatusPixRequest](#listarstatuspixrequest) | ListarStatusPix Request |

**Retorno:** ListarStatusPixResponse — ListarStatusPix Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 50
}
```

### ObterPix

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ObterPixRequest | [ObterPixRequest](#obterpixrequest) | ObterPix Request |

**Retorno:** ObterPixResponse — ObterPix Response

Exemplo de `param`:

```json
{
"nIdPix": 0,
"cCodIntPix": "",
"nCodTitulo": 0
}
```

### ObterStatusPix

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ObterStatusPixRequest | [ObterStatusPixRequest](#obterstatuspixrequest) | ObterStatusPix Request |

**Retorno:** ObterStatusPixResponse — ObterStatusPix Response

Exemplo de `param`:

```json
{
"nIdPix": 0,
"cCodIntPix": "",
"nCodTitulo": 0
}
```

## Tipos

### CancelarPixRequest

CancelarPix Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdPix | integer | não | ID do lançamento PIX. O conteúdo desse campo é o código interno gerado pelo Omie ao gerar o PIX. Esse campo não é exibido na tela do Omie, mas é a chave de integração via API. É uma informação interna, utilizada apenas nas APIs. |
| cCodIntPix | string(60) | não | Código do lançamento gerado pelo integrador. |
| lDel | boolean | não | Indica se a conta a receber será excluída ao efetuar o cancelamento do PIX. Ao ser preenchida com true a conta a receber que gerou o PIX será excluída. Pode ser: false true Default: true |

### CancelarPixResponse

CancelarPix Response

### GerarPixRequest

GerarPix Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntPix | string(60) | não | Código do lançamento gerado pelo integrador. |
| nCodTitulo | integer | não | Código da Conta a Receber. |
| vValor | decimal | não | Valor do PIX. |
| nIdConta | integer | não | Código da Conta Corrente. Caso não informado, assumirá a conta omie.CASH Utilize a tag "codigo" do método "PesquisarContaCorrente" da API /api/v1/geral/contacorrente/ para obter essa informação. Essa tag não deve ser preenchida quando a tag "nCodTitulo" for informada. |
| cUrlNotif | text | não | URL de CallBack que será acionada quando o pagamento for efetuado. |
| nIdCliente | integer | não | Código do cliente. Informação utilizada para identificar o cadastro do Cliente. Utilize a tag "codigo_cliente_omie" do método "ListarClientes" da API /api/v1/geral/clientes/ para obter essa informação. Quando as tags "cIdCliente" e cCnpjCpf" não informadas, assumirá que o PIX foi realizado para um cliente consumidor padrão. Caso não exista um cliente consumidor cadastrado, o mesmo será criado automaticamente. Essa tag não deve ser preenchida quando a tag "nCodTitulo" for informada. |
| cCnpjCpf | string(20) | não | CNPJ/CPF do cliente. Informação utilizada para identificar o cadastro do Cliente. Utilize a tag "cbpj_cpf" do método "ListarClientes" da API /api/v1/geral/clientes/ para obter essa informação. Quando as tags "cIdCliente" e cCnpjCpf" não informadas, assumirá que o PIX foi realizado para um cliente consumidor padrão. Caso não exista um cliente consumidor cadastrado, o mesmo será criado automaticamente. |

### GerarPixResponse

GerarPix Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdPix | integer | não | ID do lançamento PIX. O conteúdo desse campo é o código interno gerado pelo Omie ao gerar o PIX. Esse campo não é exibido na tela do Omie, mas é a chave de integração via API. É uma informação interna, utilizada apenas nas APIs. |
| cCodIntPix | string(60) | não | Código do lançamento gerado pelo integrador. |
| nCodTitulo | integer | não | Código da Conta a Receber. |
| cUrlPix | text | não | Link para obter o PDF do QrCode do PIX. |
| cQrCode | text | não | String para a renderização do QR Code PIX. |
| cCopiaCola | text | não | Código gerado a partir do QR Code para pagamento do PIX. |
| cCodStatus | string cDescStatus text cCliente integer(4) | não | Código do Cliente pagador do PIX |

### GerarQrCodePixRequest

GerarQrCodePix Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdConta | integer | não | Código da Conta Corrente. Caso não informado, assumirá a conta omie.CASH Utilize a tag "codigo" do método "PesquisarContaCorrente" da API /api/v1/geral/contacorrente/ para obter essa informação. Essa tag não deve ser preenchida quando a tag "nCodTitulo" for informada. |

### GerarQrCodePixResponse

GerarQrCodePix Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cUrlPix | text | não | Link para obter o PDF do QrCode do PIX. |
| cQrCode | text | não | String para a renderização do QR Code PIX. |
| cCopiaCola | text | não | Código gerado a partir do QR Code para pagamento do PIX. |

### ListaPix

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdPix | integer | não | ID do lançamento PIX. O conteúdo desse campo é o código interno gerado pelo Omie ao gerar o PIX. Esse campo não é exibido na tela do Omie, mas é a chave de integração via API. É uma informação interna, utilizada apenas nas APIs. |
| cCodIntPix | string(60) | não | Código do lançamento gerado pelo integrador. |
| cCliente | integer | não | Código do Cliente pagador do PIX |
| nCodTitulo | integer | não | Código da Conta a Receber. |
| vValor | decimal | não | Valor do PIX. |
| dEmissao | text | não | Data de emissão. |
| dVencimento | text | não | Data de vencimento. |
| cUrlPix | text | não | Link para obter o PDF do QrCode do PIX. |
| cCopiaCola | text | não | Código gerado a partir do QR Code para pagamento do PIX. |
| cStatus | string(100) | não | Status do PIX. Pode ser: LIQUIDADO CANCELADO REGISTRADO |
| cInfo | cInfo | não | Informações sobre o cadastro do PIX. |

### ListaPixArray

Este parâmetro é um array do tipo ListaPix

Lista de ListaPix

### ListaStatusPix

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdPix | integer | não | ID do lançamento PIX. O conteúdo desse campo é o código interno gerado pelo Omie ao gerar o PIX. Esse campo não é exibido na tela do Omie, mas é a chave de integração via API. É uma informação interna, utilizada apenas nas APIs. |
| cCodIntPix | string(60) | não | Código do lançamento gerado pelo integrador. |
| nCodTitulo | integer | não | Código da Conta a Receber. |
| vValor | decimal | não | Valor do PIX. |
| cStatus | string(100) | não | Status do PIX. Pode ser: LIQUIDADO CANCELADO REGISTRADO |
| cEndToEnd | string(60) | não | Identificador End to End (EndToEndId) do PIX recebido. Vem vazio enquanto o PIX não for pago e pode vir vazio mesmo com o PIX liquidado, conforme o meio de recebimento. |

### ListaStatusPixArray

Este parâmetro é um array do tipo ListaStatusPix

Lista de ListaStatusPix

### ListarPixRequest

ListarPix Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer nRegPorPagina integer dEmissaoDe string(10) | não | Filtrar pela data de emissão - de. |
| dEmissaoAte | string(10) | não | Filtrar pela data de emissão - Ate. |
| cStatus | string(100) | não | Status do PIX. Pode ser: LIQUIDADO CANCELADO REGISTRADO |

### ListarPixResponse

ListarPix Response

### ListarStatusPixRequest

ListarStatusPix Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer nRegPorPagina integer dEmissaoDe string(10) | não | Filtrar pela data de emissão - de. |
| dEmissaoAte | string(10) | não | Filtrar pela data de emissão - Ate. |
| cStatus | string(100) | não | Status do PIX. Pode ser: LIQUIDADO CANCELADO REGISTRADO |

### ListarStatusPixResponse

ListarStatusPix Response

### ObterPixRequest

ObterPix Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdPix | integer | não | ID do lançamento PIX. O conteúdo desse campo é o código interno gerado pelo Omie ao gerar o PIX. Esse campo não é exibido na tela do Omie, mas é a chave de integração via API. É uma informação interna, utilizada apenas nas APIs. |
| cCodIntPix | string(60) | não | Código do lançamento gerado pelo integrador. |
| nCodTitulo | integer | não | Código da Conta a Receber. |

### ObterPixResponse

ObterPix Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdPix | integer | não | ID do lançamento PIX. O conteúdo desse campo é o código interno gerado pelo Omie ao gerar o PIX. Esse campo não é exibido na tela do Omie, mas é a chave de integração via API. É uma informação interna, utilizada apenas nas APIs. |
| cCodIntPix | string(60) | não | Código do lançamento gerado pelo integrador. |
| cCliente | integer | não | Código do Cliente pagador do PIX |
| nCodTitulo | integer | não | Código da Conta a Receber. |
| vValor | decimal | não | Valor do PIX. |
| dEmissao | text | não | Data de emissão. |
| dVencimento | text | não | Data de vencimento. |
| cUrlPix | text | não | Link para obter o PDF do QrCode do PIX. |
| cQrCode | text | não | String para a renderização do QR Code PIX. |
| cCopiaCola | text | não | Código gerado a partir do QR Code para pagamento do PIX. |
| cStatus | string(100) | não | Status do PIX. Pode ser: LIQUIDADO CANCELADO REGISTRADO |
| cInfo | cInfo | não | Informações sobre o cadastro do PIX. |

### ObterStatusPixRequest

ObterStatusPix Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdPix | integer | não | ID do lançamento PIX. O conteúdo desse campo é o código interno gerado pelo Omie ao gerar o PIX. Esse campo não é exibido na tela do Omie, mas é a chave de integração via API. É uma informação interna, utilizada apenas nas APIs. |
| cCodIntPix | string(60) | não | Código do lançamento gerado pelo integrador. |
| nCodTitulo | integer | não | Código da Conta a Receber. |

### ObterStatusPixResponse

ObterStatusPix Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdPix | integer | não | ID do lançamento PIX. O conteúdo desse campo é o código interno gerado pelo Omie ao gerar o PIX. Esse campo não é exibido na tela do Omie, mas é a chave de integração via API. É uma informação interna, utilizada apenas nas APIs. |
| cCodIntPix | string(60) | não | Código do lançamento gerado pelo integrador. |
| nCodTitulo | integer | não | Código da Conta a Receber. |
| vValor | decimal | não | Valor do PIX. |
| cStatus | string(100) | não | Status do PIX. Pode ser: LIQUIDADO CANCELADO REGISTRADO |
| cEndToEnd | string(60) | não | Identificador End to End (EndToEndId) do PIX recebido. Vem vazio enquanto o PIX não for pago e pode vir vazio mesmo com o PIX liquidado, conforme o meio de recebimento. |

### cInfo

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dInc | text | não | Data da Inclusão. No formato dd/mm/aaaa. |
| hInc | string(8) | não | Hora da Inclusão. No formato hh:mm:ss. |
| uInc | string(10) | não | Usuário da Inclusão. |
| dAlt | text | não | Data da Alteração. No formato dd/mm/aaaa. |
| hAlt | string(8) | não | Hora da Alteração. No formato hh:mm:ss. |
| uAlt | string(10) | não | Usuário da Alteração. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
