# Clientes, Fornecedores, Transportadoras, etc — `ClientesCadastro`

> Fonte: https://app.omie.com.br/api/v1/geral/clientes/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Geral
- **Descrição:** Cria/edita/consulta o cadastro de clientes, fornecedores, transportadoras, etc
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/clientes/`
- **Versão:** v1
- **Métodos:** `AlterarCliente`, `AlterarSituacaoCliente`, `AssociarCodIntCliente`, `ConsultarCliente`, `ExcluirCliente`, `IncluirCliente`, `IncluirClientesPorLote`, `ListarClientes`, `ListarClientesResumido`, `UpsertCliente`, `UpsertClienteCpfCnpj`, `UpsertClientesPorLote`

## Métodos

### AlterarCliente

Altera os dados do cliente

| Parâmetro | Tipo | Descrição |
|---|---|---|
| clientes_cadastro | [clientes_cadastro](#clientes_cadastro) | Cadastro reduzido de produtos Lista de cadastros de clientes ou fornecedores: na listagem, os cadastros da página; nas operações por lote, os clientes a gravar, cada um com as mesmas regras do cadastro individual. |

**Retorno:** clientes_status — AssociarCodIntCliente Response

Exemplo de `param`:

```json
{
"codigo_cliente_integracao": "CodigoInterno0001",
"email": "primeiro@ccliente.com.br",
"razao_social": "Primeiro Cliente  Ltda Me",
"nome_fantasia": "Primeiro Cliente"
}
```

### AlterarSituacaoCliente

Ativa ou inativa o cadastro de um cliente ou fornecedor.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| clientescadastro_alterarsituacaocliente_request | [clientescadastro_alterarsituacaocliente_request](#clientescadastro_alterarsituacaocliente_request) | AlterarSituacaoCliente Request |

**Retorno:** clientescadastro_alterarsituacaocliente_response — AlterarSituacaoCliente Response

Exemplo de `param`:

```json
{
"codigo_cliente_omie": 0,
"inativo": "N"
}
```

### AssociarCodIntCliente

| Parâmetro | Tipo | Descrição |
|---|---|---|
| clientes_cadastro_chave | [clientes_cadastro_chave](#clientes_cadastro_chave) | AssociarCodIntCliente Request |

**Retorno:** clientes_status — AssociarCodIntCliente Response

Exemplo de `param`:

```json
{
"codigo_cliente_omie": 0,
"codigo_cliente_integracao": ""
}
```

### ConsultarCliente

Consulta os dados de um cliente

| Parâmetro | Tipo | Descrição |
|---|---|---|
| clientes_cadastro_chave | [clientes_cadastro_chave](#clientes_cadastro_chave) | AssociarCodIntCliente Request |

**Retorno:** clientes_cadastro

Exemplo de `param`:

```json
{
"codigo_cliente_omie": 0,
"codigo_cliente_integracao": ""
}
```

### ExcluirCliente

Exclui um cliente da base de dados.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| clientes_cadastro_chave | [clientes_cadastro_chave](#clientes_cadastro_chave) | AssociarCodIntCliente Request |

**Retorno:** clientes_status — AssociarCodIntCliente Response

Exemplo de `param`:

```json
{
"codigo_cliente_omie": 0,
"codigo_cliente_integracao": ""
}
```

### IncluirCliente

Inclui um novo cliente ou fornecedor

| Parâmetro | Tipo | Descrição |
|---|---|---|
| clientes_cadastro | [clientes_cadastro](#clientes_cadastro) | Cadastro reduzido de produtos Lista de cadastros de clientes ou fornecedores: na listagem, os cadastros da página; nas operações por lote, os clientes a gravar, cada um com as mesmas regras do cadastro individual. |

**Retorno:** clientes_status — AssociarCodIntCliente Response

Exemplo de `param`:

```json
{
"codigo_cliente_integracao": "CodigoInterno0001",
"email": "primeiro@ccliente.com.br",
"razao_social": "Primeiro Cliente  Ltda Me",
"nome_fantasia": "Primeiro Cliente"
}
```

### IncluirClientesPorLote

DEPRECATED

| Parâmetro | Tipo | Descrição |
|---|---|---|
| clientes_lote_request | [clientes_lote_request](#clientes_lote_request) | UpsertClientesPorLote Request |

**Retorno:** clientes_lote_response — UpsertClientesPorLote Response

Exemplo de `param`:

```json
{
"clientes_cadastro": [
{
"codigo_cliente_integracao": "CodigoInterno0001",
"email": "primeiro@cliente.com.br",
"nome_fantasia": "Primeiro Cliente",
"razao_social": "Primeiro Cliente  Ltda Me"
},
{
"codigo_cliente_integracao": "CodigoInterno0002",
"email": "segundo@cliente.com.br",
"nome_fantasia": "Segundo Cliente",
"razao_social": "Segundo Cliente  Ltda Me"
}
],
"lote": 1
}
```

### ListarClientes

Lista os clientes cadastrados

| Parâmetro | Tipo | Descrição |
|---|---|---|
| clientes_list_request | [clientes_list_request](#clientes_list_request) | ListarClientesResumido Request |

**Retorno:** clientes_listfull_response — ListarClientes Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 50,
"apenas_importado_api": "N"
}
```

### ListarClientesResumido

Realiza pesquisa dos clientes

| Parâmetro | Tipo | Descrição |
|---|---|---|
| clientes_list_request | [clientes_list_request](#clientes_list_request) | ListarClientesResumido Request |

**Retorno:** clientes_list_response — ListarClientesResumido Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 50,
"apenas_importado_api": "N"
}
```

### UpsertCliente

| Parâmetro | Tipo | Descrição |
|---|---|---|
| clientes_cadastro | [clientes_cadastro](#clientes_cadastro) | Cadastro reduzido de produtos Lista de cadastros de clientes ou fornecedores: na listagem, os cadastros da página; nas operações por lote, os clientes a gravar, cada um com as mesmas regras do cadastro individual. |

**Retorno:** clientes_status — AssociarCodIntCliente Response

Exemplo de `param`:

```json
{
"codigo_cliente_integracao": "CodigoInterno0001",
"email": "primeiro@ccliente.com.br",
"razao_social": "Primeiro Cliente  Ltda Me",
"nome_fantasia": "Primeiro Cliente"
}
```

### UpsertClienteCpfCnpj

| Parâmetro | Tipo | Descrição |
|---|---|---|
| clientes_cadastro | [clientes_cadastro](#clientes_cadastro) | Cadastro reduzido de produtos Lista de cadastros de clientes ou fornecedores: na listagem, os cadastros da página; nas operações por lote, os clientes a gravar, cada um com as mesmas regras do cadastro individual. |

**Retorno:** clientes_status — AssociarCodIntCliente Response

Exemplo de `param`:

```json
{
"cnpj_cpf": "80.716.929/0001-50",
"email": "primeiro@ccliente.com.br",
"razao_social": "Primeiro Cliente  Ltda Me",
"nome_fantasia": "Primeiro Cliente"
}
```

### UpsertClientesPorLote

DEPRECATED

| Parâmetro | Tipo | Descrição |
|---|---|---|
| clientes_lote_request | [clientes_lote_request](#clientes_lote_request) | UpsertClientesPorLote Request |

**Retorno:** clientes_lote_response — UpsertClientesPorLote Response

Exemplo de `param`:

```json
{
"clientes_cadastro": [
{
"codigo_cliente_integracao": "CodigoInterno0001",
"email": "primeiro@cliente.com.br",
"nome_fantasia": "Primeiro Cliente",
"razao_social": "Primeiro Cliente  Ltda Me"
},
{
"codigo_cliente_integracao": "CodigoInterno0002",
"email": "segundo@cliente.com.br",
"nome_fantasia": "Segundo Cliente",
"razao_social": "Segundo Cliente  Ltda Me"
}
],
"lote": 1
}
```

## Tipos

### caracteristicas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| campo | string(30) | não | Nome da característica. Caso não encontre a característica um novo cadastro será adicionado. Obrigatório em "IncluirCliente" e "IncluirClientesPorLote"; opcional nas demais operações que reutilizam esta estrutura, como "AlterarCliente" e "UpsertCliente". Em todas as operações, cada item enviado precisa trazer campo; item sem ele é recusado. O nome é comparado sem diferenciar maiúsculas nem acentos. |
| conteudo | string(60) | não | Conteúdo da característica. Caso o valor desse campo não seja informado a característica será excluída para o cliente ou fornecedor Obrigatório em "IncluirCliente" e "IncluirClientesPorLote"; nas demais operações que reutilizam esta estrutura (ex.: "AlterarCliente"), omitir este campo é o comportamento válido para excluir a característica, conforme descrito acima. Quando a característica tem uma lista de valores definida, conteudo precisa ser um desses valores. |

### caracteristicasArray

Este parâmetro é um array do tipo caracteristicas

Lista de caracteristicas

### clientesFiltro

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_cliente_omie | integer | não | Código de cliente ou fornecedor. Não envie esta tag: o cliente é localizado pelo cnpj_cpf e a chamada que a traz é recusada. |
| codigo_cliente_integracao | string(60) | não | Código de integração com sistemas legados. Não envie esta tag: a chamada que a traz é recusada. Quando o cliente é incluído, o código vira "C" seguido do código do cliente. |
| cnpj_cpf | string(20) | não | CNPJ ou CPF. Na gravação, aceita só os dígitos ou com máscara: o sistema formata e confere o dígito verificador. Com 11 dígitos o cadastro é pessoa física; nos demais casos, jurídica. |
| razao_social | string(60) | não | Razão social. Na alteração, enviado vazio mantém a razão social gravada. |
| nome_fantasia | string(100) | não | Nome fantasia. Na alteração, enviado vazio mantém o nome gravado. |
| endereco | string(60) | não | Endereço. |
| bairro | string(60) | não | Bairro. |
| cidade | string(40) | não | Código da cidade. Recebe o código IBGE ou o NOME da cidade. Com o nome, informe também estado ou use o formato "CIDADE (UF)". Cidade que não existe no cadastro de cidades é recusada. É ignorada quando estado é "EX". |
| estado | string(2) | não | Sigla do estado. "EX" identifica cliente do exterior: na gravação, codigo_pais passa a ser obrigatório e cidade é ignorada. Sem estado, a UF é tirada de cidade quando ela vem no formato "CIDADE (UF)". UF inexistente é recusada. Ao alterar um cadastro para "EX", o CPF/CNPJ, o CEP e a cidade gravados são apagados. |
| cep | string(10) | não | CEP. Aceita com ou sem máscara e precisa de ao menos 7 dígitos. |
| contato | string(100) | não | Nome para contato. |
| email | string(500) | não | E-mail. |
| homepage | string(100) | não | Website. |
| inscricao_municipal | string(20) | não | Inscrição municipal. |
| inscricao_estadual | string(20) | não | Inscrição estadual. |
| inscricao_suframa | string(20) | não | Inscrição Suframa. |
| pessoa_fisica | string(1) | não | Pessoa Física (S/N)? (Deprecated) Na gravação é ignorado: o tipo de pessoa vem do tamanho de cnpj_cpf. Na consulta, mostra o tipo calculado. |
| optante_simples_nacional | string(1) | não | Optante do Simples Nacional (S/N)? Enviado vazio, grava "N". |
| inativo | string(1) | não | Inativo (S/N)? Ignorado nesta operação: o envio não ativa nem inativa o cadastro. Para mudar a situação, use AlterarSituacaoCliente. |
| tags | tagsArray | não | Tags do cliente ou fornecedor. Lista de objetos {"tag": "..."}. No cadastro, fica no nível principal; no filtro da listagem, dentro de clientesFiltro. |

### clientesPorCodigo

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_cliente_omie | integer | não | Código de cliente ou fornecedor. Não envie esta tag: o cliente é localizado pelo cnpj_cpf e a chamada que a traz é recusada. |
| codigo_cliente_integracao | string(60) | não | Código de integração com sistemas legados. Não envie esta tag: a chamada que a traz é recusada. Quando o cliente é incluído, o código vira "C" seguido do código do cliente. |

### clientesPorCodigoArray

Este parâmetro é um array do tipo clientesPorCodigo

Lista de clientesPorCodigo

### clientes_cadastro

Cadastro reduzido de produtos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_cliente_omie | integer | não | Código de cliente ou fornecedor. Não envie esta tag: o cliente é localizado pelo cnpj_cpf e a chamada que a traz é recusada. |
| codigo_cliente_integracao | string(60) | não | Código de integração com sistemas legados. Não envie esta tag: a chamada que a traz é recusada. Quando o cliente é incluído, o código vira "C" seguido do código do cliente. |
| razao_social | string(60) | não | Razão social. Na alteração, enviado vazio mantém a razão social gravada. |
| cnpj_cpf | string(20) | não | CNPJ ou CPF. Na gravação, aceita só os dígitos ou com máscara: o sistema formata e confere o dígito verificador. Com 11 dígitos o cadastro é pessoa física; nos demais casos, jurídica. |
| nome_fantasia | string(100) | não | Nome fantasia. Na alteração, enviado vazio mantém o nome gravado. |
| telefone1_ddd | string(5) | não | DDD do telefone. |
| telefone1_numero | string(15) | não | Telefone para contato. |
| contato | string(100) | não | Nome para contato. |
| endereco | string(60) | não | Endereço. |
| endereco_numero | string(60) | não | Número do endereço. |
| bairro | string(60) | não | Bairro. |
| complemento | string(60) | não | Complemento do endereço. |
| estado | string(2) | não | Sigla do estado. "EX" identifica cliente do exterior: na gravação, codigo_pais passa a ser obrigatório e cidade é ignorada. Sem estado, a UF é tirada de cidade quando ela vem no formato "CIDADE (UF)". UF inexistente é recusada. Ao alterar um cadastro para "EX", o CPF/CNPJ, o CEP e a cidade gravados são apagados. |
| cidade | string(40) | não | Código da cidade. Recebe o código IBGE ou o NOME da cidade. Com o nome, informe também estado ou use o formato "CIDADE (UF)". Cidade que não existe no cadastro de cidades é recusada. É ignorada quando estado é "EX". |
| cep | string(10) | não | CEP. Aceita com ou sem máscara e precisa de ao menos 7 dígitos. |
| codigo_pais | string(4) | não | Código do país. Aceita o código numérico, a sigla de 2 ou 3 letras ou o nome. Enviado vazio, mantém o país gravado. |
| separar_endereco | string(1) | não | Separar endereço (S/N)? Com "S", o sistema separa o número e o complemento escritos dentro de endereco e grava cada um em endereco_numero e complemento. Padrão "N". |
| pesquisar_cep | string(1) | não | Pesquisar CEP (S/N)? Quando igual a S o sistema irá preencher os campos do endereço que estiverem vazios (logradouro, bairro e cidade) conforme os dados do CEP Só atua quando endereco não é enviado, e então exige cep e endereco_numero preenchidos. Sem eles, ou com CEP não encontrado, a chamada é recusada. Também preenche estado quando vazio. |
| telefone2_ddd | string(5) | não | DDD do telefone 2. |
| telefone2_numero | string(15) | não | Número do telefone 2. |
| fax_ddd | string(5) | não | DDD do fax. |
| fax_numero | string(15) | não | Número do fax. |
| email | string(500) | não | E-mail. |
| homepage | string(100) | não | Website. |
| inscricao_estadual | string(20) | não | Inscrição estadual. |
| inscricao_municipal | string(20) | não | Inscrição municipal. |
| inscricao_suframa | string(20) | não | Inscrição Suframa. |
| optante_simples_nacional | string(1) | não | Optante do Simples Nacional (S/N)? Enviado vazio, grava "N". |
| tipo_atividade | string(1) | não | Tipo da atividade. Código do tipo de atividade (ListarTipoAtiv), por exemplo "0" Industrial, "1" Comercial (varejista), "2" Prestação de serviços. Código fora da tabela, ou enviado vazio, é recusado. É o que escolhe o cenário de impostos do cliente (o cenário se aplica por tipo de atividade): preencha sempre no cadastro de cliente. |
| cnae | string(7) | não | Código do CNAE. Aceita com ou sem pontuação; código fora da tabela CNAE é recusado. |
| produtor_rural | string(1) | não | Produtor Rural (S/N)? |
| contribuinte | string(1) | não | Contribuinte (S/N)? "S" grava o cadastro como contribuinte e "N" como não contribuinte. Sem este campo e com inscricao_estadual "ISENTO", o cadastro fica sem nenhuma das duas indicações. |
| observacao | text | não | Observações internas. |
| obs_detalhadas | text | não | Observações detalhadas. |
| recomendacao_atraso | string(2) | não | Código da instrução de protesto. |
| tags | tagsArray | não | Tags do cliente ou fornecedor. Lista de objetos {"tag": "..."}. No cadastro, fica no nível principal; no filtro da listagem, dentro de clientesFiltro. |
| pessoa_fisica | string(1) | não | Pessoa Física (S/N)? (Deprecated) Na gravação é ignorado: o tipo de pessoa vem do tamanho de cnpj_cpf. Na consulta, mostra o tipo calculado. |
| exterior | string(1) | não | Tomador de serviço localizado no exterior (S/N)? Na gravação é ignorado: o cadastro é do exterior quando estado é "EX". Na consulta, "S" indica cliente do exterior. |
| logradouro | string(6) | não | DEPRECATED |
| importado_api | string(1) | não | DEPRECATED Ignorado: todo cadastro incluído pela API fica marcado como importado (info.cImpAPI). |
| bloqueado | string(1) | não | DEPRECATED |
| cidade_ibge | string(7) | não | Código do IBGE para a cidade. Usado só quando cidade não vem preenchida: o sistema troca o código pela cidade correspondente. |
| valor_limite_credito | decimal | não | Valor do limite de crédito total. Valor maior que zero liga o controle de limite de crédito do cliente; 0 desliga. |
| bloquear_faturamento | string(1) | não | Bloquear o faturamento para o cliente (S/N). |
| recomendacoes | recomendacoes | não | Recomendações do cliente. Grupo próprio: numero_parcelas, codigo_vendedor, email_fatura, gerar_boletos, codigo_transportadora e tipo_assinante vão dentro de recomendacoes, não no nível principal. recomendacao_atraso fica fora do grupo. |
| enderecoEntrega | enderecoEntrega | não | Dados do endereço de entrega. Grupo próprio: os campos ent* vão dentro de enderecoEntrega, não no nível principal. Só os campos enviados são gravados. |
| nif | string(100) | não | NIF - Número de Identificação Fiscal. |
| documento_exterior | string(20) | não | Documento no exterior para clientes estrangeiros. Validado como identificação de estrangeiro da NF-e; valor fora do padrão é recusado. |
| inativo | string(1) | não | Inativo (S/N)? Ignorado nesta operação: o envio não ativa nem inativa o cadastro. Para mudar a situação, use AlterarSituacaoCliente. |
| dadosBancarios | dadosBancarios | não | Dados bancários do cliente. Contém codigo_banco, agencia, conta_corrente, doc_titular, nome_titular, transf_padrao e cChavePix. A chave PIX vai em cChavePix, dentro deste grupo. |
| caracteristicas | caracteristicasArray | não | Características do cliente ou fornecedor. Lista de objetos com campo e conteudo. Só as características enviadas são incluídas, alteradas ou excluídas; as demais do cadastro ficam como estão. A mesma característica não pode vir duas vezes. Na listagem, vem só com exibir_caracteristicas "S". |
| enviar_anexos | string(1) | não | Enviar anexos por e-mail (S/N)? Esta função só poderá ser utilizada se o Portal Omie estiver ativo. Com o Portal Omie inativo, o valor enviado é ignorado. |
| info | info | não | Informações sobre o cadastro do cliente. Preenchido pelo sistema; quando enviado na inclusão ou na alteração, é ignorado. |
| bloquear_exclusao | string(1) | não | Bloqueia a exclusão do registro (S/N)? Na alteração, enviado vazio mantém o valor gravado. |

### clientes_cadastroArray

Este parâmetro é um array do tipo clientes_cadastro

Lista de clientes_cadastro

### clientes_cadastro_chave

AssociarCodIntCliente Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_cliente_omie | integer | não | Código de cliente ou fornecedor. Não envie esta tag: o cliente é localizado pelo cnpj_cpf e a chamada que a traz é recusada. |
| codigo_cliente_integracao | string(60) | não | Código de integração com sistemas legados. Não envie esta tag: a chamada que a traz é recusada. Quando o cliente é incluído, o código vira "C" seguido do código do cliente. |

### clientes_cadastro_resumido

Cadastro reduzido de clientes.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_cliente | integer | não | Código do cliente - gerado pelo Omie. É o mesmo valor de codigo_cliente_omie nas demais operações. |
| codigo_cliente_integracao | string(60) | não | Código de integração com sistemas legados. Não envie esta tag: a chamada que a traz é recusada. Quando o cliente é incluído, o código vira "C" seguido do código do cliente. |
| razao_social | string(60) | não | Razão social. Na alteração, enviado vazio mantém a razão social gravada. |
| nome_fantasia | string(100) | não | Nome fantasia. Na alteração, enviado vazio mantém o nome gravado. |
| cnpj_cpf | string(20) | não | CNPJ ou CPF. Na gravação, aceita só os dígitos ou com máscara: o sistema formata e confere o dígito verificador. Com 11 dígitos o cadastro é pessoa física; nos demais casos, jurídica. |

### clientes_cadastro_resumidoArray

Este parâmetro é um array do tipo clientes_cadastro_resumido

Lista de clientes_cadastro_resumido

### clientes_list_request

ListarClientesResumido Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 100; acima disso, ou sem envio, vale 100. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API "S" traz só os cadastros incluídos pela API. |
| ordenar_por | string(100) | não | DEPRECATED Ignorado: a lista vem sempre ordenada pelo código do cliente. |
| ordem_decrescente | string(1) | não | DEPRECATED Continua valendo: "S" devolve a lista em ordem decrescente do código do cliente. |
| filtrar_por_data_de | string(10) | não | Filtrar os registros a partir de uma data. No formato dd/mm/aaaa. Sem filtrar_por_data_ate, o período termina hoje (ou na própria data, se ela for futura). |
| filtrar_por_data_ate | string(10) | não | Filtrar os registros até uma data. No formato dd/mm/aaaa. Sem filtrar_por_data_de, o período começa hoje (ou na própria data final, se ela já passou). |
| filtrar_por_hora_de | string(8) | não | Filtro por hora a apartir de. No formato hh:mm:ss. Só vale junto com filtrar_por_data_de/ate; hora inválida é desconsiderada. |
| filtrar_por_hora_ate | string(8) | não | Filtro por hora até. No formato hh:mm:ss. Só vale junto com filtrar_por_data_de/ate; hora inválida é desconsiderada. |
| filtrar_apenas_inclusao | string(1) | não | Filtrar apenas os registros incluídos. Com "S", o período vale só para a data de inclusão. Sem esta tag e sem filtrar_apenas_alteracao, o período considera a inclusão ou a alteração. |
| filtrar_apenas_alteracao | string(1) | não | Filtrar apenas os registros alterados. Com "S", o período vale só para a data de alteração. |
| clientesFiltro | clientesFiltro | não | Filtros da listagem. Os campos vão dentro de clientesFiltro, não no nível principal. Só codigo_cliente_omie, codigo_cliente_integracao, cnpj_cpf, razao_social, nome_fantasia, inativo e tags restringem o resultado. Filtros informados juntos se somam: o cadastro precisa atender a todos. |
| clientesPorCodigo | clientesPorCodigoArray | não | Lista de códigos para filtro de clientes. Traz os cadastros cujo código esteja na lista. Cada item precisa de codigo_cliente_omie ou de codigo_cliente_integracao. Se a lista misturar os dois tipos, o cadastro precisa constar nas duas relações. |
| exibir_caracteristicas | string(1) | não | Exibe as caracteristicas do cliente. Ignorado nesta listagem resumida. |
| exibir_obs | string(1) | não | Exibir as observações do cliente (S/N). Preencher com "S" ou "N". Default "N" Ignorado nesta listagem resumida. |
| ordem_descrescente | string(1) | não | DEPRECATED Ignorado; para inverter a ordem, use ordem_decrescente. |

### clientes_list_response

ListarClientesResumido Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| total_de_paginas | integer | não | Número total de páginas |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | total de registros encontrados |
| clientes_cadastro_resumido | clientes_cadastro_resumidoArray | não | Cadastro reduzido de clientes. |

### clientes_listfull_response

ListarClientes Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| total_de_paginas | integer | não | Número total de páginas |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | total de registros encontrados |
| clientes_cadastro | clientes_cadastroArray | não | Cadastro reduzido de produtos Lista de cadastros de clientes ou fornecedores: na listagem, os cadastros da página; nas operações por lote, os clientes a gravar, cada um com as mesmas regras do cadastro individual. |

### clientes_lote_request

UpsertClientesPorLote Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| lote | integer | não | Número do Lote. Número livre que identifica o lote; volta na resposta. Sem envio, vale 0. |
| clientes_cadastro | clientes_cadastroArray | não | Cadastro reduzido de produtos Lista de cadastros de clientes ou fornecedores: na listagem, os cadastros da página; nas operações por lote, os clientes a gravar, cada um com as mesmas regras do cadastro individual. |

### clientes_lote_response

UpsertClientesPorLote Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| lote | integer | não | Número do Lote. Número livre que identifica o lote; volta na resposta. Sem envio, vale 0. |
| codigo_status | string(4) | não | "0" quando a operação foi concluída. |

### clientes_status

AssociarCodIntCliente Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_cliente_omie | integer | não | Código de cliente ou fornecedor. Não envie esta tag: o cliente é localizado pelo cnpj_cpf e a chamada que a traz é recusada. |
| codigo_cliente_integracao | string(60) | não | Código de integração com sistemas legados. Não envie esta tag: a chamada que a traz é recusada. Quando o cliente é incluído, o código vira "C" seguido do código do cliente. |
| codigo_status | string(4) | não | "0" quando a operação foi concluída. |

### clientescadastro_alterarsituacaocliente_request

AlterarSituacaoCliente Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_cliente_omie | integer | não | Código de cliente ou fornecedor. Não envie esta tag: o cliente é localizado pelo cnpj_cpf e a chamada que a traz é recusada. |
| codigo_cliente_integracao | string(60) | não | Código de integração com sistemas legados. Não envie esta tag: a chamada que a traz é recusada. Quando o cliente é incluído, o código vira "C" seguido do código do cliente. |
| inativo | string(1) | não | Inativo (S/N)? Ignorado nesta operação: o envio não ativa nem inativa o cadastro. Para mudar a situação, use AlterarSituacaoCliente. |

### clientescadastro_alterarsituacaocliente_response

AlterarSituacaoCliente Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_cliente_omie | integer | não | Código de cliente ou fornecedor. Não envie esta tag: o cliente é localizado pelo cnpj_cpf e a chamada que a traz é recusada. |
| codigo_cliente_integracao | string(60) | não | Código de integração com sistemas legados. Não envie esta tag: a chamada que a traz é recusada. Quando o cliente é incluído, o código vira "C" seguido do código do cliente. |
| inativo | string(1) | não | Inativo (S/N)? Ignorado nesta operação: o envio não ativa nem inativa o cadastro. Para mudar a situação, use AlterarSituacaoCliente. |
| codigo_status | string(4) | não | "0" quando a operação foi concluída. |

### dadosBancarios

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_banco | string(3) | não | Código do banco. Fica dentro de dadosBancarios. Código de 3 dígitos da instituição financeira (ex.: "001"); código fora da lista de instituições é recusado. |
| agencia | string(10) | não | Agência Fica dentro de dadosBancarios. |
| conta_corrente | string(25) | não | Número da conta corrente. Fica dentro de dadosBancarios. |
| doc_titular | string(20) | não | CNPJ ou CPF do titular. Fica dentro de dadosBancarios. O sistema aplica a máscara; o dígito verificador não é conferido. |
| nome_titular | string(60) | não | Nome do titular. Fica dentro de dadosBancarios. |
| transf_padrao | string(1) | não | Definir transferência como forma de pagamento padrão? |
| cChavePix | string(60) | não | Chave PIX. Fica dentro de dadosBancarios (dadosBancarios.cChavePix). |

### enderecoEntrega

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| entRazaoSocial | string(60) | não | Nome ou razão social |
| entCnpjCpf | string(20) | não | CNPJ ou CPF do recebedor. O sistema aplica a máscara; o dígito verificador não é conferido. |
| entEndereco | string(60) | não | Endereço. |
| entNumero | string(60) | não | Número do endereço. |
| entComplemento | string(60) | não | Complemento do endereço. |
| entBairro | string(60) | não | Bairro. |
| entCEP | string(9) | não | CEP. Precisa de ao menos 7 dígitos, com ou sem máscara. Não envie a tag vazia: ela também é recusada. |
| entEstado | string(2) | não | Estado. UF inexistente é recusada. |
| entCidade | string(40) | não | Cidade. Aceita o código IBGE, "CIDADE (UF)" ou o nome com entEstado preenchido. Cidade que não existe no cadastro de cidades é recusada. |
| entSepararEndereco | string(1) | não | Separar endereço. Valores possível S ou N, sendo N o padrão. Quando igual S separa do endereço o número o e complemento, caso existirem. |
| entTelefone | string(15) | não | Telefone. |
| entIE | string(14) | não | Inscrição estadual. |

### info

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dInc | string(10) | não | Data da inclusão. No formato dd/mm/aaaa. |
| hInc | string(8) | não | Hora da inclusão. No formato hh:mm:ss. |
| uInc | string(10) | não | Usuário da inclusão. |
| dAlt | string(10) | não | Data da alteração. No formato dd/mm/aaaa. |
| hAlt | string(8) | não | Hora da alteração. No formato hh:mm:ss. |
| uAlt | string(10) | não | Usuário da alteração. |
| cImpAPI | string(1) | não | Importado pela API (S/N). "S" quando o cadastro foi incluído pela API. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### recomendacoes

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| numero_parcelas | string(3) | não | Número de parcelas padrão para as vendas. Código de uma condição de parcelamento cadastrada (ListarParcelas), por exemplo "000" para à vista. Código inexistente é recusado. |
| codigo_vendedor | integer | não | Código do vendedor padrão. Código de um vendedor cadastrado (ListarVendedores); código inexistente é recusado. 0 deixa sem vendedor. |
| email_fatura | string(200) | não | Enviar a NF-e e boleto para outro e-mail? Informe o endereço de e-mail (não "S"/"N") para onde enviar a NF-e e o boleto. |
| gerar_boletos | string(1) | não | Gerar boletos ao emitir NF-e? Aceita "S" ou "N"; enviado vazio grava "N". |
| codigo_transportadora | integer | não | Código da transportadora padrão. codigo_cliente_omie do cadastro da transportadora, que precisa existir e estar ativo; senão é recusado. |
| tipo_assinante | string(1) | não | Tipo de assinante utilizado para notas fiscais via única (modelo 21 e 22). Aceita de "1" a "6"; outro valor é recusado. |

### tags

Tags do cliente ou fornecedor.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| tag | text | não | Nome da tag. Na gravação, as tags enviadas se somam às que o cadastro já tem (nenhuma é removida), e tag vazia ou com mais de 50 caracteres é descartada. No filtro da listagem, traz os cadastros com ao menos uma das tags informadas. |

### tagsArray

Este parâmetro é um array do tipo tags

Lista de tags
