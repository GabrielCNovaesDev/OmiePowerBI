# Bancos — `BancosCadastro`

> Fonte: https://app.omie.com.br/api/v1/geral/bancos/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Finanças › Cadastros Auxiliares
- **Descrição:** Lista o cadastro de instituições bancárias
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/bancos/`
- **Versão:** v1
- **Métodos:** `ConsultarBanco`, `ListarBancos`

## Métodos

### ConsultarBanco

| Parâmetro | Tipo | Descrição |
|---|---|---|
| fin_bancos_cadastro_chave | [fin_bancos_cadastro_chave](#fin_bancos_cadastro_chave) | ConsultarBanco Request |

**Retorno:** fin_banco_cadastro

Exemplo de `param`:

```json
{
"codigo": ""
}
```

### ListarBancos

Exibe uma lista com os banco cadastrados.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| fin_bancos_list_request | [fin_bancos_list_request](#fin_bancos_list_request) | ListarBancos Request |

**Retorno:** fin_bancos_list_response — ListarBancos Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 100
}
```

## Tipos

### fin_banco_cadastro

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(3) | não | Código do Banco / Instituição Financeira |
| cnab_altve | string(1) | não | CNAB - Permite a Alteração do Vencimento da Cobrança Esta API não preenche este campo. |
| cnab_altvl | string(1) | não | CNAB - Permite a Alteração do Valor da Cobrança Esta API não preenche este campo. |
| cnab_cob | string(1) | não | CNAB - Remessa de Cobrança [S/N] Esta API não preenche este campo. |
| cnab_pag | string(1) | não | CNAB - Remessa de Pagamento [S/N] Esta API não preenche este campo. |
| crawler_sn | string(1) | não | Crawler - Possui integração automática com o Crawler [S/N] Esta API não preenche este campo. |
| cwr_cobrem | string(1) | não | Crawler - Possui remessa do CNAB de Cobrança pelo Crawler [S/N] Esta API não preenche este campo. |
| cwr_cobret | string(1) | não | Crawler - Possui retorno do CNAB de Cobrança pelo Crawler [S/N] Esta API não preenche este campo. |
| cwr_pagrem | string(1) | não | Crawler - Possui remessa do CNAB de Pagamentos pelo Crawler [S/N] Esta API não preenche este campo. |
| cwr_pagret | string(1) | não | Crawler - Possui retorno do CNAB de Pagamentos pelo Crawler [S/N] Esta API não preenche este campo. |
| cwr_extr | string(1) | não | Crawler - Possui retorno do Extrato da Conta Corrente pelo Crawler [S/N] Esta API não preenche este campo. |
| obank_sn | string(1) | não | Possui integração automática com banco via API [S/N] Esta API não preenche este campo. |
| obank_cobr | string(1) | não | Possui integração dos boletos de cobrança via API [S/N] Esta API não preenche este campo. |
| obank_extr | string(1) | não | Possui integração dos extratos bancários via API [S/N] Esta API não preenche este campo. |
| obank_pagt | string(1) | não | Possui integração dos pagamentos via API [S/N] Esta API não preenche este campo. |
| obank_pix | string(1) | não | Possui integração do PIX via API [S/N] Esta API não preenche este campo. |
| cod_compen | string(3) | não | Código da Instituição Bancária para Compensação Esta API não preenche este campo. |
| cod_ispb | string(8) | não | Código Identificador do Sistema de Pagamento Brasileiro Esta API não preenche este campo. |
| descond_sn | string(1) | não | Possui Desconto Condicional [S/N] Esta API não preenche este campo. |
| descond_qt | integer | não | Quantidade de Descontos Condicionais permitidos para o Banco Esta API não preenche este campo. |
| entf_cnpj | string(18) | não | CNPJ da instituição financeira de pagamento. Esta API não preenche este campo. |
| nome | string(40) | não | Nome do Banco |
| tipo | string(2) | não | Tipo da Conta Corrente (CB Conta Bancária, CX Caixinha, CV Carteira Virtual ou AC Administradora de Cartões) |

### fin_banco_cadastroArray

Este parâmetro é um array do tipo fin_banco_cadastro

Lista de fin_banco_cadastro

### fin_bancos_cadastro_chave

ConsultarBanco Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(3) | não | Código do Banco / Instituição Financeira |

### fin_bancos_list_request

ListarBancos Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. O limite é de 100 registros por página; valor acima de 100 ou não informado é considerado como 100. |
| tipo | string(2) | não | Tipo da Conta Corrente (CB Conta Bancária, CX Caixinha, CV Carteira Virtual ou AC Administradora de Cartões) |
| nome | string(40) | não | Nome do Banco |
| apenas_importado_api | string(1) | não | DEPRECATED Informe "N" para listar todos os bancos. |
| ordenar_por | string(100) | não | DEPRECATED Não altera a listagem, que vem sempre em ordem de codigo. |
| ordem_descrescente | string(1) | não | DEPRECATED Não altera a listagem, que vem sempre em ordem de codigo. |

### fin_bancos_list_response

ListarBancos Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| total_de_paginas | integer | não | Número total de páginas |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | total de registros encontrados |
| fin_banco_cadastro | fin_banco_cadastroArray | não | Cadastro de bancos / instituições financeiras. Em ordem de codigo. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
