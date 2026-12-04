# Contatos — `contatos`

> Fonte: https://app.omie.com.br/api/v1/crm/contatos/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** CRM
- **Descrição:** Cria/edita/consulta Contatos
- **Endpoint:** `POST https://app.omie.com.br/api/v1/crm/contatos/`
- **Versão:** v1
- **Métodos:** `AlterarContato`, `ConsultarContato`, `ExcluirContato`, `IncluirContato`, `ListarContatos`, `UpsertContato`, `VerificarContato`

## Métodos

### AlterarContato

Altera um Contato

| Parâmetro | Tipo | Descrição |
|---|---|---|
| contatos_alterarcontato_request | [contatos_alterarcontato_request](#contatos_alterarcontato_request) | AlterarContato Request |

**Retorno:** contatos_alterarcontato_response — AlterarContato Response

Exemplo de `param`:

```json
{
"identificacao":{
"cCodInt":"",
"cNome":"",
"cSobrenome":"",
"cCargo":"",
"dDtNasc":"",
"nCodVend":0,
"nCodConta":0
},
"endereco":{
"cEndereco":"",
"cCompl":"",
"cCEP":"",
"cBairro":"",
"cCidade":"",
"cUF":"",
"cPais":""
},
"telefone_email":{
"cDDDCel1":"",
"cNumCel1":"",
"cEmail":"",
"cWebsite":""
}
}
```

### ConsultarContato

Consulta o Contato

| Parâmetro | Tipo | Descrição |
|---|---|---|
| contatos_consultarcontato_request | [contatos_consultarcontato_request](#contatos_consultarcontato_request) | ConsultarContato Request |

**Retorno:** contatos_consultarcontato_response — ConsultarContato Response

Exemplo de `param`:

```json
{
"nCod": 1,
"cCodInt": ""
}
```

### ExcluirContato

Exclui um Contato

| Parâmetro | Tipo | Descrição |
|---|---|---|
| contatos_excluircontato_request | [contatos_excluircontato_request](#contatos_excluircontato_request) | ExcluirContato Request |

**Retorno:** contatos_excluircontato_response — ExcluirContato Response

Exemplo de `param`:

```json
{
"nCod": 0,
"cCodInt": ""
}
```

### IncluirContato

Inclui um novo Contato

| Parâmetro | Tipo | Descrição |
|---|---|---|
| contatos_incluircontato_request | [contatos_incluircontato_request](#contatos_incluircontato_request) | IncluirContato Request |

**Retorno:** contatos_incluircontato_response — IncluirContato Response

Exemplo de `param`:

```json
{
"identificacao":{
"cCodInt":"",
"cNome":"",
"cSobrenome":"",
"cCargo":"",
"dDtNasc":"",
"nCodVend":0,
"nCodConta":0
},
"endereco":{
"cEndereco":"",
"cCompl":"",
"cCEP":"",
"cBairro":"",
"cCidade":"",
"cUF":"",
"cPais":""
},
"telefone_email":{
"cDDDCel1":"",
"cNumCel1":"",
"cEmail":"",
"cWebsite":""
}
}
```

### ListarContatos

Lista os contatos do CRM.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| contatos_listarcontatos_request | [contatos_listarcontatos_request](#contatos_listarcontatos_request) | ListarContatos Request |

**Retorno:** contatos_listarcontatos_response — ListarContatos Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 50
}
```

### UpsertContato

Upsert do contato

| Parâmetro | Tipo | Descrição |
|---|---|---|
| contatos_upsertcontato_request | [contatos_upsertcontato_request](#contatos_upsertcontato_request) | UpsertContato Request |

**Retorno:** contatos_upsertcontato_response — UpsertContato Response

Exemplo de `param`:

```json
{
"identificacao":{
"cCodInt":"",
"cNome":"",
"cSobrenome":"",
"cCargo":"",
"dDtNasc":"",
"nCodVend":0,
"nCodConta":0
},
"endereco":{
"cEndereco":"",
"cCompl":"",
"cCEP":"",
"cBairro":"",
"cCidade":"",
"cUF":"",
"cPais":""
},
"telefone_email":{
"cDDDCel1":"",
"cNumCel1":"",
"cEmail":"",
"cWebsite":""
}
}
```

### VerificarContato

| Parâmetro | Tipo | Descrição |
|---|---|---|
| contatos_verificarcontato_request | [contatos_verificarcontato_request](#contatos_verificarcontato_request) | VerificarContato Request |

**Retorno:** contatos_verificarcontato_response — VerificarContato Response

Exemplo de `param`:

```json
{
"cNome": "",
"cEmail": ""
}
```

## Tipos

### cadastros

Lista os cadastros encontrados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| identificacao | identificacao endereco endereco telefone_email telefone_email cObs text | não | Observações. |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### contatos_alterarcontato_request

AlterarContato Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| identificacao | identificacao endereco endereco telefone_email telefone_email cObs text | não | Observações. |

### contatos_alterarcontato_response

AlterarContato Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCod | integer | não | Código do Contato |
| cCodInt | text | não | Código de Integração |
| cCodStatus | string(4) | não | Código do Status |
| cDesStatus | text | não | Descrição do Status |

### contatos_consultarcontato_request

ConsultarContato Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCod | integer | não | Código do Contato |
| cCodInt | text | não | Código de Integração |

### contatos_consultarcontato_response

ConsultarContato Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| identificacao | identificacao endereco endereco telefone_email telefone_email cObs text | não | Observações. |

### contatos_excluircontato_request

ExcluirContato Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCod | integer | não | Código do Contato |
| cCodInt | text | não | Código de Integração |

### contatos_excluircontato_response

ExcluirContato Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCod | integer | não | Código do Contato |
| cCodInt | text | não | Código de Integração |
| cCodStatus | string(4) | não | Código do Status |
| cDesStatus | text | não | Descrição do Status |

### contatos_incluircontato_request

IncluirContato Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| identificacao | identificacao endereco endereco telefone_email telefone_email cObs text | não | Observações. |

### contatos_incluircontato_response

IncluirContato Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCod | integer | não | Código do Contato |
| cCodInt | text | não | Código de Integração |
| cCodStatus | string(4) | não | Código do Status |
| cDesStatus | text | não | Descrição do Status |

### contatos_listarcontatos_request

ListarContatos Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |
| exibir_obs | string(1) | não | Exibir as observações do contato (S/N). Preencher com "S" ou "N". |
| filtrar_por_conta | integer | não | Filtrar os contatos pelo código da conta. Utilize a tag "nCod" do método "ListarContas" da API /api/v1/crm/contas/ para obter essa informação |

### contatos_listarcontatos_response

ListarContatos Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| total_de_paginas | integer | não | Número total de páginas |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | total de registros encontrados |
| cadastros | cadastrosArray | não | Lista os cadastros encontrados. |

### contatos_upsertcontato_request

UpsertContato Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| identificacao | identificacao endereco endereco telefone_email telefone_email cObs text | não | Observações. |

### contatos_upsertcontato_response

UpsertContato Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCod | integer | não | Código do Contato |
| cCodInt | text | não | Código de Integração |
| cCodStatus | string(4) | não | Código do Status |
| cDesStatus | text | não | Descrição do Status |

### contatos_verificarcontato_request

VerificarContato Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cNome | string(60) | não | Nome do contato |
| cEmail | string(200) | não | E-mail do contato |

### contatos_verificarcontato_response

VerificarContato Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCod | integer | não | Código do Contato |
| cCodInt | text | não | Código de Integração |
| cCodStatus | string(4) | não | Código do Status |
| cDesStatus | text | não | Descrição do Status |

### endereco

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cEndereco | string(200) | não | Endereço do contato |
| cCompl | string(200) | não | Complemento |
| cCEP | string(10) | não | CEP |
| cBairro | string(60) | não | Bairro |
| cCidade | string(50) | não | Cidade |
| cUF | string(50) | não | Estado |
| cPais | string(50) | não | País |

### identificacao

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCod | integer | não | Código do Contato |
| cCodInt | text | não | Código de Integração |
| cNome | string(60) | não | Nome do contato |
| cSobrenome | string(60) | não | Sobrenome do contato |
| cCargo | string(60) | não | Cargo |
| dDtNasc | string(10) | não | Data de Nascimento |
| nCodVend | integer | não | Código do Vendedor |
| nCodConta | integer | não | Código da Conta |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### telefone_email

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cDDDCel1 | string(5) | não | DDD do celular |
| cNumCel1 | string(15) | não | Número do Celular |
| cDDDCel2 | string(5) | não | DDD do Celular |
| cNumCel2 | string(15) | não | Número do Celular |
| cDDDTel | string(5) | não | DDD do Telefone |
| cNumTel | string(15) | não | Número do Telefone |
| cDDDFax | string(5) | não | DDD do Fax |
| cNumFax | string(15) | não | Número do Fax |
| cEmail | string(200) | não | E-mail do contato |
| cWebsite | string(100) | não | WebSite |
