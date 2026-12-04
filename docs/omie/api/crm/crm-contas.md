# Contas — `Contas`

> Fonte: https://app.omie.com.br/api/v1/crm/contas/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** CRM
- **Descrição:** Cria/edita/consulta Contas
- **Endpoint:** `POST https://app.omie.com.br/api/v1/crm/contas/`
- **Versão:** v1
- **Métodos:** `AlterarConta`, `ConsultarConta`, `ExcluirConta`, `IncluirConta`, `ListarContas`, `UpsertConta`, `VerificarConta`

## Métodos

### AlterarConta

Altera uma conta do CRM.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| contas_alterarconta_request | [contas_alterarconta_request](#contas_alterarconta_request) | AlterarConta Request |

**Retorno:** contas_alterarconta_response — AlterarConta Response

Exemplo de `param`:

```json
{
"identificacao": {
"cCodInt": "27022" ,
"cNome": "Omiexperience S/A",
"cObs": "Conta adicionada via API",
"dDtReg": "30/09/2026",
"dDtValid": "08/03/2027"
},
"endereco": {
"cEndereco": "Av. Dr. Chucri Zaidan, 1550",
"cCEP": "04583-110",
"cCidade": "SAO PAULO",
"cUF": "SP",
"cPais": "Brasil"
},
"telefone_email": {
"cDDDTel": "11",
"cNumTel": "5171-8888",
"cEmail": "ajuda@omie.com.br",
"cWebsite": "http://www.omie.com.br/"
}
}
```

### ConsultarConta

Consulta uma conta do CRM.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| contas_consultarconta_request | [contas_consultarconta_request](#contas_consultarconta_request) | ConsultarConta Request |

**Retorno:** contas_consultarconta_response — ConsultarConta Response

Exemplo de `param`:

```json
{
"cCodInt": "0004"
}
```

### ExcluirConta

Exclui uma conta do CRM.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| contas_excluirconta_request | [contas_excluirconta_request](#contas_excluirconta_request) | ExcluirConta Request |

**Retorno:** contas_excluirconta_response — ExcluirConta Response

Exemplo de `param`:

```json
{
"nCod": 0,
"cCodInt": ""
}
```

### IncluirConta

Inclui uma conta no CRM.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| contas_incluirconta_request | [contas_incluirconta_request](#contas_incluirconta_request) | IncluirConta Request |

**Retorno:** contas_incluirconta_response — IncluirConta Response

Exemplo de `param`:

```json
{
"identificacao": {
"cCodInt": "35250" ,
"cNome": "Omiexperience S/A",
"cObs": "Conta adicionada via API",
"dDtReg": "30/09/2026",
"dDtValid": "28/01/2027"
},
"endereco": {
"cEndereco": "Av. Dr. Chucri Zaidan, 1550",
"cCEP": "04583-110",
"cCidade": "SAO PAULO",
"cUF": "SP",
"cPais": "Brasil"
},
"telefone_email": {
"cDDDTel": "11",
"cNumTel": "5171-8888",
"cEmail": "ajuda@omie.com.br",
"cWebsite": "http://www.omie.com.br/"
}
}
```

### ListarContas

Lista as contas do CRM.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| contas_listarcontas_request | [contas_listarcontas_request](#contas_listarcontas_request) | ListarContas Request |

**Retorno:** contas_listarcontas_response — ListarContas Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 20
}
```

### UpsertConta

Inclui ou altera uma conta do CRM conforme a chave informada.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| contas_upsertconta_request | [contas_upsertconta_request](#contas_upsertconta_request) | UpsertConta Request |

**Retorno:** contas_upsertconta_response — UpsertConta Response

Exemplo de `param`:

```json
{
"identificacao": {
"cCodInt": "0004",
"cNome": "Omiexperience S/A",
"cObs": "Conta adicionada via API (1790776272)",
"dDtReg": "30/09/2026",
"dDtValid": "12/03/2027"
},
"endereco": {
"cEndereco": "Av. Dr. Chucri Zaidan, 1550",
"cCEP": "04583-110",
"cCidade": "SAO PAULO",
"cUF": "SP",
"cPais": "Brasil"
},
"telefone_email": {
"cDDDTel": "11",
"cNumTel": "5171-8888",
"cEmail": "ajuda@omie.com.br",
"cWebsite": "http://www.omie.com.br/"
}
}
```

### VerificarConta

Verifica se uma conta foi criada a partir do nome e e-mail.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| contas_verificarconta_request | [contas_verificarconta_request](#contas_verificarconta_request) | VerificarConta Request |

**Retorno:** contas_verificarconta_response — VerificarConta Response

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
| identificacao | identificacao | não | Identificação da conta |
| endereco | endereco | não | Endereço da conta |
| telefone_email | telefone_email | não | Informações de contato com a conta |
| informacoesAdicionais | informacoesAdicionais | não | Informações adicionais da conta |
| tags | tagsArray | não | Tags da conta |
| caracteristicas | caracteristicasArray | não | Características da conta |
| contatos | contatosArray | não | Contatos da Conta |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### caracteristicas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| campo | string(30) | não | Nome da característica. Caso não encontre a característica um novo cadastro será adicionado. |
| conteudo | string(60) | não | Conteúdo da característica. Caso o valor desse campo não seja informado a característica será excluída da conta. |

### caracteristicasArray

Este parâmetro é um array do tipo caracteristicas

Lista de caracteristicas

### contas_alterarconta_request

AlterarConta Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| identificacao | identificacao | não | Identificação da conta |
| endereco | endereco | não | Endereço da conta |
| telefone_email | telefone_email | não | Informações de contato com a conta |
| informacoesAdicionais | informacoesAdicionais | não | Informações adicionais da conta |
| tags | tagsArray | não | Tags da conta |
| caracteristicas | caracteristicasArray | não | Características da conta |
| contatos | contatosArray | não | Contatos da Conta |

### contas_alterarconta_response

AlterarConta Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCod | integer | não | Código da Conta |
| cCodInt | text | não | Código de Integração |
| cCodStatus | string(4) | não | Código do Status |
| cDesStatus | text | não | Descrição do Status |

### contas_consultarconta_request

ConsultarConta Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCod | integer | não | Código da Conta |
| cCodInt | text | não | Código de Integração |

### contas_consultarconta_response

ConsultarConta Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| identificacao | identificacao | não | Identificação da conta |
| endereco | endereco | não | Endereço da conta |
| telefone_email | telefone_email | não | Informações de contato com a conta |
| informacoesAdicionais | informacoesAdicionais | não | Informações adicionais da conta |
| tags | tagsArray | não | Tags da conta |
| caracteristicas | caracteristicasArray | não | Características da conta |
| contatos | contatosArray | não | Contatos da Conta |

### contas_excluirconta_request

ExcluirConta Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCod | integer | não | Código da Conta |
| cCodInt | text | não | Código de Integração |

### contas_excluirconta_response

ExcluirConta Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCod | integer | não | Código da Conta |
| cCodInt | text | não | Código de Integração |
| cCodStatus | string(4) | não | Código do Status |
| cDesStatus | text | não | Descrição do Status |

### contas_incluirconta_request

IncluirConta Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| identificacao | identificacao | não | Identificação da conta |
| endereco | endereco | não | Endereço da conta |
| telefone_email | telefone_email | não | Informações de contato com a conta |
| informacoesAdicionais | informacoesAdicionais | não | Informações adicionais da conta |
| tags | tagsArray | não | Tags da conta |
| caracteristicas | caracteristicasArray | não | Características da conta |
| contatos | contatosArray | não | Contatos da Conta |

### contas_incluirconta_response

IncluirConta Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCod | integer | não | Código da Conta |
| cCodInt | text | não | Código de Integração |
| cCodStatus | string(4) | não | Código do Status |
| cDesStatus | text | não | Descrição do Status |

### contas_listarcontas_request

ListarContas Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. |
| cDoc | string(30) | não | Número do Documento: CNPJ ou CPF. |

### contas_listarcontas_response

ListarContas Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| total_de_paginas | integer | não | Número total de páginas |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | total de registros encontrados |
| cadastros | cadastrosArray | não | Lista os cadastros encontrados. |

### contas_upsertconta_request

UpsertConta Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| identificacao | identificacao | não | Identificação da conta |
| endereco | endereco | não | Endereço da conta |
| telefone_email | telefone_email | não | Informações de contato com a conta |
| informacoesAdicionais | informacoesAdicionais | não | Informações adicionais da conta |
| tags | tagsArray | não | Tags da conta |
| caracteristicas | caracteristicasArray | não | Características da conta |
| contatos | contatosArray | não | Contatos da Conta |

### contas_upsertconta_response

UpsertConta Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCod | integer | não | Código da Conta |
| cCodInt | text | não | Código de Integração |
| cCodStatus | string(4) | não | Código do Status |
| cDesStatus | text | não | Descrição do Status |

### contas_verificarconta_request

VerificarConta Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cNome | string(100) | não | Nome da Conta |
| cEmail | string(200) | não | E-Mail |
| cDoc | string(30) | não | Número do Documento: CNPJ ou CPF. |

### contas_verificarconta_response

VerificarConta Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCod | integer | não | Código da Conta |
| cCodInt | text | não | Código de Integração |
| cCodStatus | string(4) | não | Código do Status |
| cDesStatus | text | não | Descrição do Status |

### contatos

Contatos da Conta

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| alt_data | string(10) | não | Data da Alteração |
| alt_hora | string(8) | não | Hora da Alteração |
| alt_user | string(10) | não | Usuário da Alteração |
| inc_data | string(10) | não | Data de Inclusão |
| inc_hora | string(8) | não | Hora de Inclusão |
| inc_user | string(10) | não | Usuário da Inclusão |
| cod_int | text | não | Código de Integração com sistemas legados. |
| bairro | string(60) | não | Bairro |
| cargo | string(60) | não | Cargo |
| ws_api | string(1) | não | Gerado da API (S/N) |
| celular1 | string(15) | não | Celular 1 |
| celular2 | string(15) | não | Celular 2 |
| cep | string(10) | não | CEP |
| cidade | string(50) | não | Cidade |
| data | string(10) | não | Data Nascimento |
| ddd_cel1 | string(5) | não | DDD Celular 1 |
| ddd_cel2 | string(5) | não | DDD Celular 2 |
| ddd_fax | string(5) | não | DDD Fax |
| ddd_tel | string(5) | não | DDD Telefone |
| email | string(200) | não | Email |
| endereco | string(200) | não | Endereço |
| endereco_c | string(200) | não | Endereço Complemento |
| fax | string(15) | não | Fax |
| id | integer | não | ID do Contato |
| id_conta | integer | não | Conta |
| id_img | integer | não | ID da Imagem |
| id_service | integer | não | SFA - ID do Serviço do Portal Aeruss |
| id_telemkt | integer | não | Telemarketing |
| id_vend | integer | não | Pertence a |
| img_padr | string(1) | não | Indica se é uma Imagem Default |
| latlng | string(50) | não | Latitude / Longitude do Endereço |
| mapaurl | text | não | Endereço URL do mapa |
| nome | string(60) | não | Nome |
| nome_compl | string(120) | não | Nome Completo do Usuário |
| observacao | text | não | Observação |
| pais | string(50) | não | País |
| sobrenome | string(60) | não | Sobrenome |
| telefone | string(15) | não | Telefone |
| trial | string(1) | não | Provisionamento Trial [S/N] |
| uf | string(50) | não | Estado/Província |
| website | string(100) | não | WebSite |

### contatosArray

Este parâmetro é um array do tipo contatos

Lista de contatos

### endereco

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cEndereco | string(200) | não | Endereço |
| cCompl | string(200) | não | Complemento do Endereço |
| cCEP | string(10) | não | CEP |
| cBairro | string(60) | não | Bairro |
| cCidade | string(50) | não | Cidade |
| cUF | string(50) | não | Estado |
| cPais | string(50) | não | País |

### identificacao

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCod | integer | não | Código da Conta |
| cCodInt | text | não | Código de Integração |
| cNome | string(100) | não | Nome da Conta |
| cNomeFantasia | string(100) | não | Nome fantasia da conta |
| cDoc | string(30) | não | Número do Documento: CNPJ ou CPF. |
| nCodVend | integer | não | Código do Vendedor |
| nCodVert | integer | não | Código da Vertical |
| nCodTelemkt | integer | não | Código do Telemarketing |
| dDtReg | string(10) | não | Data de Registro |
| dDtValid | string(10) | não | Data de Validade da Reserva |
| cObs | text | não | Observação |

### informacoesAdicionais

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nNumFunc | integer | não | Número de Funcionários |
| nFaixaFat | string(100) | não | Faixa de Faturamento |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### tags

Tags da conta

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| tag | text | não | Tag da conta |

### tagsArray

Este parâmetro é um array do tipo tags

Lista de tags

### telefone_email

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cDDDTel | string(5) | não | DDD do Telefone |
| cNumTel | string(15) | não | Número do Telefone |
| cDDDFax | string(5) | não | DDD do Fax |
| cNumFax | string(15) | não | Número do Fax |
| cEmail | string(200) | não | E-Mail |
| cWebsite | string(100) | não | Website |
