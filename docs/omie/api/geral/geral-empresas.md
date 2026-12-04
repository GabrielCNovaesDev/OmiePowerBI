# Empresas — `EmpresasCadastro`

> Fonte: https://app.omie.com.br/api/v1/geral/empresas/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Geral › Cadastros Auxiliares
- **Descrição:** Lista o cadastro da empresa
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/empresas/`
- **Versão:** v1
- **Métodos:** `AlterarEmpresa`, `ConsultarEmpresa`, `ListarEmpresas`

## Métodos

### AlterarEmpresa

Altera os dados da empresa do aplicativo, com as mesmas regras da tela Dados da Minha Empresa.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| empresas_alterar | [empresas_alterar](#empresas_alterar) | AlterarEmpresa Request |

**Retorno:** empresas_alterar_response — AlterarEmpresa Response

Exemplo de `param`:

```json
{
"codigo_empresa": 0,
"nome_fantasia": "Empresa Ficticia",
"endereco": "Rua Exemplo",
"endereco_numero": "100",
"bairro": "Centro",
"cidade": "SAO PAULO (SP)",
"cep": "01001-000",
"inscricao_municipal": "12345678",
"regime_tributario": "1",
"dtabertura": "18/07/2013",
"tp_ativ": "2",
"gera_nfse": "S"
}
```

### ConsultarEmpresa

Realiza a consulta de um registro especifico

| Parâmetro | Tipo | Descrição |
|---|---|---|
| empresas_consultar | [empresas_consultar](#empresas_consultar) | ConsultarEmpresa Request |

**Retorno:** empresas_cadastro — Cadastro de Empresas

Exemplo de `param`:

```json
{
"codigo_empresa": 0
}
```

### ListarEmpresas

Lista as empresas cadastradas no Omie.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| empresas_list_request | [empresas_list_request](#empresas_list_request) | ListarEmpresas Request |

**Retorno:** empresas_list_response — ListarEmpresas Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 100,
"apenas_importado_api": "N"
}
```

## Tipos

### avisos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| mensagem | string(500) | não | Texto do aviso. |

### avisosArray

Este parâmetro é um array do tipo avisos

Lista de avisos

### empresas_alterar

AlterarEmpresa Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_empresa | integer | não | Código da Empresa |
| nome_fantasia | string(60) | não | Nome Fantasia |
| endereco | string(50) | não | Endereço da Empresa |
| endereco_numero | string(5) | não | Número do Endereço |
| complemento | string(60) | não | Complemento do Número do Endereço |
| bairro | string(60) | não | Bairro |
| cidade | string(40) | não | Código da Cidade |
| cidade_ibge | string(7) | não | Código IBGE do município (7 dígitos), no lugar de "cidade". |
| estado | string(2) | não | Estado da Empresa |
| cep | string(9) | não | CEP |
| telefone1_ddd | string(5) | não | DDD |
| telefone1_numero | string(15) | não | Telefones da Empresa |
| telefone2_ddd | string(5) | não | DDD Telefone 2 |
| telefone2_numero | string(15) | não | Telefone 2 |
| email | string(200) | não | E-mail da Empresa |
| website | string(100) | não | WebSite |
| inscricao_estadual | string(20) | não | Inscrição Estadual |
| inscricao_municipal | string(20) | não | Inscrição Municipal |
| cnae | string(10) | não | CNAE principal, subclasse com 7 dígitos (6201501 ou 6201-5/01). |
| regime_tributario | string(1) | não | Regime Tributário |
| gera_nfe | string(1) | não | Gera Nota Fiscal Eletrônica Âmbito Nacional (DANFE) [S/N] |
| gera_nfse | string(1) | não | Gera Nota Fiscal de Serviço Eletrônica para o Município [S/N] |
| razao_social | string(60) | não | Razão Social |
| cnpj | string(20) | não | CNPJ da Empresa |
| dtabertura | text | não | Data de Abertura da Empresa |
| tp_ativ | string(1) | não | Tipo da Atividade |
| gera_recibo | string(1) | não | Gera Recibo de Prestação de Serviço [S/N] |
| recibo_tipo | string(10) | não | Tipo (modelo) do Recibo de Prestação de Serviço |
| inscricao_suframa | string(12) | não | Inscrição no SUFRAMA, com 8 ou 9 dígitos (a máscara é tirada). Vazio apaga. |
| contato | string(100) | não | Contato |

### empresas_alterar_response

AlterarEmpresa Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_empresa | integer | não | Código da Empresa |
| codigo_status | string(10) | não | 0 quando a alteração foi aceita. |
| descricao_status | string(200) | não | Resultado da alteração. |
| campos_alterados | string(1000) | não | Tags gravadas, separadas por vírgula, incluídas as que as regras mudaram (vazio quando nada mudou). |
| avisos | avisosArray | não | O que as regras da tela mudaram ou lembram (NF-e desligada, período de testes). |

### empresas_cadastro

Cadastro de Empresas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| ct_name | string(300) | não | Certificado - Nome |
| alt_user | string(10) | não | Usuário de alteração |
| contato | string(100) | não | Contato |
| ct_tm_from | string(8) | não | Certificado - Valido até (hora) |
| ct_tm_to | string(8) | não | Certificado - Válido até (hora) |
| estab | string(1) | não | Tipo de estabelecimento = M.atriz, F.ilial ou U.nico |
| got_ativo | string(1) | não | Indica se a Empresa está ativa em algum módulo do GOT (Fiscal, Contábil, Folha) [S/N] |
| got_idmatr | integer | não | GOT - ID service da matriz |
| got_svcid | integer | não | Service ID do APP do Contador |
| dtabertura | text | não | Data de Abertura da Empresa |
| inc_user | string(10) | não | Usuário de inclusão |
| recibo_tit | string(30) | não | Título para o Recibo de Prestação de Serviço |
| mdfe_sn | string(1) | não | Gera o Manifesto de Documentos Fiscais Eletrônico [S/N] |
| nfce_sn | string(1) | não | Gera Nota Fiscal Consumidor Final (S/N) |
| nfe_off | string(1) | não | Permite desmarcar a opção de emitir NF-e na SEFAZ mesmo depois de marcada [S/N] |
| nfse_off | string(1) | não | Permite desmarcar a opção de emitir NFS-e na Prefeitura mesmo depois de marcada [S/N] |
| regapu | string(1) | não | Código do regime de apuração |
| nire | string(11) | não | Número de Identificação do Registro da Empresa (Junta Comercial) |
| recbru_12 | decimal | não | Receita Bruta em 12 Meses |
| tp_ativ | string(1) | não | Tipo da Atividade |
| proc_cert | string(1) | não | (S/N) Tem procuração para o certificado digital |
| prc_gcgcpf | string(20) | não | CNPJ ou CPF da procuração do certificado digital |
| dtnire | text | não | Data do NIRE |
| ct_eskey | string(300) | não | Certificado digital do eSocial |
| ct_espass | string(120) | não | Certificado digital do eSocial (senha) |
| ct_esvlpss | string(1) | não | Certificado digiral VALPASS |
| un_cert | string(1) | não | (S/N) Usar mesmo certificado digital |
| ct_esidkey | integer | não | ID do Arquivo do Certificado digital eSocial |
| csc_idh | string(10) | não | Identificador do Código de Segurança do Contribuinte (CSC) usado em ambiente Homologação |
| csc_idp | string(10) | não | Identificador do Código de Segurança do Contribuinte (CSC) usado em ambiente Produção |
| nfsenac_sn | string(1) | não | Gera Nota Fiscal de Serviço Eletrônica NACIONAL [S/N] |
| frete_sn | string(1) | não | Identifica que a empresa utiliza cotação de frete. |
| ctrprev_aj | string(1) | não | Parâmetro para calcular as previsões do contrato da forma correta |
| ct_esisuer | string(120) | não | Certificado Emitido por (eSocial) |
| ct_esname | string(300) | não | Certificado Digital eSocial - Nome |
| ct_essubj | string(120) | não | Certificado digital eSocial - Emitido para |
| ct_estmfrm | string(8) | não | Certificado Digital eSocial Valido até |
| ct_estmto | string(8) | não | Certificado Digital eSocial Valido até |
| ct_esdtfrm | text | não | Certificado Digital eSocial válido até |
| ct_esdtto | text | não | Certificado digital eSocial valido até |
| qualificpj | string(2) | não | Qualificação da Pessoa Jurídica. |
| viaunica | string(1) | não | Identifica que a empresa é emissora de Nota Fiscal Via Única (Modelo 06, 21 e 22) |
| vu_padrao | string(15) | não | Padrão de NFS-e utilizado para documentos Via Única (modelo 06/21/22) |
| recbr_ano | decimal | não | Receita Bruta do Ano Calendário |
| got_cert | string(1) | não | (S/N) Usar o certificado digital do escritório OneFlow |
| got_certpr | string(1) | não | (S/N) Usar o certificado digital do procurador do escritório OneFlow. |
| codigo_empresa | integer | não | Código da Empresa |
| codigo_empresa_integracao | string(20) | não | Código de Integração |
| cnpj | string(20) | não | CNPJ da Empresa |
| razao_social | string(60) | não | Razão Social |
| nome_fantasia | string(60) | não | Nome Fantasia |
| logradouro | string(6) | não | Logradouro |
| endereco | string(50) | não | Endereço da Empresa |
| endereco_numero | string(5) | não | Número do Endereço |
| complemento | string(60) | não | Complemento do Número do Endereço |
| bairro | string(60) | não | Bairro |
| cidade | string(40) | não | Código da Cidade |
| estado | string(2) | não | Estado da Empresa |
| cep | string(9) | não | CEP |
| codigo_pais | string(4) | não | Código do País |
| data_adesao_sn | string(10) | não | Data de Adesão ao Simples Nacional |
| telefone1_ddd | string(5) | não | DDD |
| telefone1_numero | string(15) | não | Telefones da Empresa |
| telefone2_ddd | string(5) | não | DDD Telefone 2 |
| telefone2_numero | string(15) | não | Telefone 2 |
| fax_ddd | string(5) | não | DDD Fax |
| fax_numero | string(15) | não | Fax da Empresa |
| email | string(200) | não | E-mail da Empresa |
| website | string(100) | não | WebSite |
| cnae | string(7) | não | Código do CNAE - Fiscal |
| cnae_municipal | string(10) | não | Código do CNAE - Municipal |
| inscricao_estadual | string(20) | não | Inscrição Estadual |
| inscricao_municipal | string(20) | não | Inscrição Municipal |
| inscricao_suframa | string(9) | não | Inscrição no SUFRAMA |
| regime_tributario | string(1) | não | Regime Tributário |
| inativa | string(1) | não | Indica que a empresa está inativa |
| gera_nfse | string(1) | não | Gera Nota Fiscal de Serviço Eletrônica para o Município [S/N] |
| optante_simples_nacional | string(1) | não | Indica que a empresa é optante pelo Simples Nacional |
| sped_codigo_incidencia_tributaria | string(1) | não | SPED PIS/COFINS - Código Indicador da Incidência Tributária no Período |
| sped_codigo_tipo_contribuicao | string(1) | não | SPED PIS/COFINS - Código indicador do Tipo de Contribuição Apurada no Período |
| sped_cpf_contador | string(20) | não | SPED - CPF do Contador Responsável pela Empresa |
| sped_crc_contador | string(18) | não | SPED - CRC do Contador Responsável pela Empresa |
| sped_usa_contabilidade_terceirizada | string(1) | não | SPED - Indica se a Empresa utiliza Contabilidade Terceirizada |
| sped_email_contador | string(200) | não | SPED - Email do Contador da Empresa |
| sped_codigo_indicador_apropriacao_credito | string(1) | não | SPED PIS/COFINS - Código Indicador de Método de Apropriação de Créditos Comuns |
| sped_codigo_tipo_atividade | string(1) | não | SPED PIS/COFINS - Código Indicador de Tipo de Atividade Preponderante |
| sped_natureza_pessoa_juridica | string(2) | não | SPED PIS/COFINS - Indicador da Natureza da Pessoa Jurídica |
| sped_codigo_criterio_escrituracao | string(1) | não | SPED PIS/COFINS - Código Indicador do Critério de Escrituração e Apuração |
| sped_junta_comercial | string(1) | não | SPED - Indica se o Local do Registro é Junta Comercial |
| sped_matriz | string(1) | não | SPED - Indica se a empresa é Matriz |
| sped_nome_contador | string(48) | não | SPED - Nome do Contador Responsável pela Empresa |
| sped_registro_junta_comercial | string(16) | não | SPED - Número do Registro da Empresa na Junta Comercial ou no Cartório |
| efd_atividade_industrial | string(1) | não | EFD - Indica se a atividade é industrial ou equiparado a indústria |
| efd_perfil_arquivo_fiscal | string(1) | não | Perfil de Apresentação do Arquivo Fiscal - EFD |
| ecd_codigo_cadastral | string(40) | não | SPED / ECD - Código cadastral na Instituição Responsável |
| ecd_codigo_instituicao_responsavel | string(2) | não | SPED / ECD - Código da Instituição Responsável pela Administração do Cadastro |
| gera_nfe | string(1) | não | Gera Nota Fiscal Eletrônica Âmbito Nacional (DANFE) [S/N] |
| inclusao_data | string(10) | não | Data de inclusão |
| inclusao_hora | string(8) | não | Hora de inclusão. |
| alteracao_data | string(10) | não | Data de alteração |
| alteracao_hora | string(8) | não | Hora de alteração |
| bloqueado | string(1) | não | Registro bloqueado pela API |
| importado_api | string(1) | não | Importado da API. |
| pdv_sincr_analitica | string(1) | não | Sincronizar Estoque de Forma Analítica (Venda a Venda) |
| dt_adesao_simpnac | string(10) | não | Data de Adesão do Simples Nacional |
| ie_st | string(20) | não | Inscrição Estadual para ST |
| recibo_ide | string(70) | não | Identificação do Profissional (contador, advogado, etc) para o Recibo de Prestação de Serviço |
| gera_recibo | string(1) | não | Gera Recibo de Prestação de Serviço [S/N] |
| recibo_tipo | string(10) | não | Tipo (modelo) do Recibo de Prestação de Serviço |
| recibo_num_vias | string(1) | não | Indica se o Recibo de Prestação de Serviço será gerado em 2 vias |
| csc_id_homologacao | string(5) | não | Identificador do Código de Segurança do Contribuinte em ambiente homologação |
| csc_homologacao | string(250) | não | Código de Segurança do Contribuinte em ambiente de homologação. Vem sempre vazio, o código não sai pela API. |
| csc_id_producao | string(5) | não | Identificador do Código de Segurança do Contribuinte em ambiente produção |
| csc_producao | string(250) | não | Código de Segurança do Contribuinte em ambiente de produção. Vem sempre vazio, o código não sai pela API. |

### empresas_cadastroArray

Este parâmetro é um array do tipo empresas_cadastro

Lista de empresas_cadastro

### empresas_consultar

ConsultarEmpresa Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_empresa | integer | não | Código da Empresa |

### empresas_list_request

ListarEmpresas Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 50. |
| apenas_importado_api | string(1) | não | DEPRECATED |
| ordenar_por | string(100) | não | DEPRECATED |
| ordem_descrescente | string(1) | não | DEPRECATED |
| filtrar_por_data_de | string(10) | não | DEPRECATED |
| filtrar_por_data_ate | string(10) | não | DEPRECATED |
| filtrar_apenas_inclusao | string(1) | não | DEPRECATED |
| filtrar_apenas_alteracao | string(1) | não | DEPRECATED |

### empresas_list_response

ListarEmpresas Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| total_de_paginas | integer | não | Número total de páginas |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | total de registros encontrados |
| empresas_cadastro | empresas_cadastroArray | não | Cadastro de Empresas |

### empresas_status

Lista de status da empresa

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_empresa_integracao | integer | não | Código da Empresa |
| codigo_empresa | string(20) | não | Código de integração da empresa |
| codigo_status | string(4) | não | Código do status do processamento. Se o retorno for '0' significa que a solicitação foi executada com sucesso. Se o retorno for maior que '0' ocorreu algum erro durante o processamento da solicitação. A tag 'cDesStatus' descreve o problema ocorrido. |
| descricao_status | text | não | Descrição do status do processamento. Essa tag explica o resultado da tag 'cCodigoStatus'. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
