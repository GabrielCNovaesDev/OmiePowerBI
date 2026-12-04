# Produtos — `ProdutosCadastro`

> Fonte: https://app.omie.com.br/api/v1/geral/produtos/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › Produtos
- **Descrição:** Cria/edita/consulta produtos
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/produtos/`
- **Versão:** v1
- **Métodos:** `AlterarProduto`, `AlterarSituacaoProduto`, `AssociarCodIntProduto`, `ConsultarProduto`, `ExcluirProduto`, `IncluirProduto`, `IncluirProdutosPorLote`, `ListarProdutos`, `ListarProdutosResumido`, `UpsertProduto`, `UpsertProdutosPorLote`

## Métodos

### AlterarProduto

| Parâmetro | Tipo | Descrição |
|---|---|---|
| produto_servico_cadastro | [produto_servico_cadastro](#produto_servico_cadastro) | Cadastro completo de produtos |

**Retorno:** produto_servico_status — AssociarCodIntProduto Response

Exemplo de `param`:

```json
{
"codigo_produto_integracao": "1790774103",
"codigo": "teste0001",
"descricao": "Produto de teste",
"unidade":"UN"
}
```

### AlterarSituacaoProduto

Ativa ou inativa o cadastro de um produto.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| produtoscadastro_alterarsituacaoproduto_request | [produtoscadastro_alterarsituacaoproduto_request](#produtoscadastro_alterarsituacaoproduto_request) | AlterarSituacaoProduto Request |

**Retorno:** produtoscadastro_alterarsituacaoproduto_response — AlterarSituacaoProduto Response

Exemplo de `param`:

```json
{
"codigo_produto": 0,
"codigo_produto_integracao": "",
"codigo": "",
"inativo": "N"
}
```

### AssociarCodIntProduto

| Parâmetro | Tipo | Descrição |
|---|---|---|
| produto_servico_cadastro_chave | [produto_servico_cadastro_chave](#produto_servico_cadastro_chave) | AssociarCodIntProduto Request |

**Retorno:** produto_servico_status — AssociarCodIntProduto Response

Exemplo de `param`:

```json
{
"codigo_produto": 0,
"codigo_produto_integracao": ""
}
```

### ConsultarProduto

Consulta um produto.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| produto_servico_cadastro_chave | [produto_servico_cadastro_chave](#produto_servico_cadastro_chave) | AssociarCodIntProduto Request |

**Retorno:** produto_servico_cadastro — Cadastro completo de produtos

Exemplo de `param`:

```json
{
"codigo_produto": 0,
"codigo_produto_integracao": "",
"codigo": ""
}
```

### ExcluirProduto

Exclui um produto

| Parâmetro | Tipo | Descrição |
|---|---|---|
| produto_servico_cadastro_chave | [produto_servico_cadastro_chave](#produto_servico_cadastro_chave) | AssociarCodIntProduto Request |

**Retorno:** produto_servico_status — AssociarCodIntProduto Response

Exemplo de `param`:

```json
{
"codigo_produto": 0,
"codigo_produto_integracao": "",
"codigo": ""
}
```

### IncluirProduto

Incluir um produto.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| produto_servico_cadastro | [produto_servico_cadastro](#produto_servico_cadastro) | Cadastro completo de produtos |

**Retorno:** produto_servico_status — AssociarCodIntProduto Response

Exemplo de `param`:

```json
{
"codigo_produto_integracao": "1790774103",
"codigo": "teste0001",
"descricao": "Produto de teste",
"unidade":"UN"
}
```

### IncluirProdutosPorLote

DEPRECATED

| Parâmetro | Tipo | Descrição |
|---|---|---|
| produto_servico_lote_request | [produto_servico_lote_request](#produto_servico_lote_request) | UpsertProdutosPorLote Request |

**Retorno:** produto_servico_lote_response — UpsertProdutosPorLote Response

Exemplo de `param`:

```json
{
"lote":123,
"produto_servico_cadastro": [
{
"codigo_produto_integracao": "1628097039",
"codigo": "teste1235",
"descricao": "Produto de teste",
"unidade": "UN",
"ncm": "9504.50.00"
},
{
"codigo_produto_integracao": "1628097040",
"codigo": "teste1234",
"descricao": "Produto de teste",
"unidade": "UN",
"ncm": "9504.50.00"
}
]
}
```

### ListarProdutos

Lista completa do Cadastro de Produtos

| Parâmetro | Tipo | Descrição |
|---|---|---|
| produto_servico_list_request | [produto_servico_list_request](#produto_servico_list_request) | ListarProdutosResumido Request |

**Retorno:** produto_servico_listfull_response — ListarProdutos Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 50,
"apenas_importado_api": "N",
"filtrar_apenas_omiepdv": "N"
}
```

### ListarProdutosResumido

Lista os produtos cadastrados

| Parâmetro | Tipo | Descrição |
|---|---|---|
| produto_servico_list_request | [produto_servico_list_request](#produto_servico_list_request) | ListarProdutosResumido Request |

**Retorno:** produto_servico_list_response — ListarProdutosResumido Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 50,
"apenas_importado_api": "N",
"filtrar_apenas_omiepdv": "N"
}
```

### UpsertProduto

| Parâmetro | Tipo | Descrição |
|---|---|---|
| produto_servico_cadastro | [produto_servico_cadastro](#produto_servico_cadastro) | Cadastro completo de produtos |

**Retorno:** produto_servico_status — AssociarCodIntProduto Response

Exemplo de `param`:

```json
{
"codigo_produto_integracao": "1790774103",
"codigo": "teste0001",
"descricao": "Produto de teste",
"unidade":"UN"
}
```

### UpsertProdutosPorLote

DEPRECATED

| Parâmetro | Tipo | Descrição |
|---|---|---|
| produto_servico_lote_request | [produto_servico_lote_request](#produto_servico_lote_request) | UpsertProdutosPorLote Request |

**Retorno:** produto_servico_lote_response — UpsertProdutosPorLote Response

Exemplo de `param`:

```json
{
"lote":123,
"produto_servico_cadastro": [
{
"codigo_produto_integracao": "1628097039",
"codigo": "teste1235",
"descricao": "Produto de teste 1235",
"unidade": "UN",
"ncm": "9504.50.00"
},
{
"codigo_produto_integracao": "1628097040",
"codigo": "teste1234",
"descricao": "Produto de teste 1234",
"unidade": "UN",
"ncm": "9504.50.00"
}
]
}
```

## Tipos

### armamento

Detalhamento especifco para cadastro de armamentos.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| serie_cano | string(15) | não | Número de série do cano |
| descr_arma | string(256) | não | Descrição completa da arma |
| serie_arma | string(15) | não | Número de série da arma |
| tipo_arma | string(1) | não | Indicador do tipo de arma de fogo Aceita "0" ou "1". Na inclusão, é obrigatório quando o grupo armamento é enviado. |

### caracteristicas

lista de caracteristicas do produto.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCaract | integer | não | Código da característica de produto. (Interno, utilizado apenas na integração via API, não é exibido na tela). O conteúdo desse campo é o código interno da característica do produto gerado pelo Omie. Corresponde ao nCodCaract do CaracteristicasCadastro. |
| cCodIntCaract | string(20) | não | Código de integração da característica do produto. (Interno, utilizado apenas na Integração via API, não aparece na tela). Utilize esse campo para informar o código da característica utilizado no seu aplicativo quando incluir uma característica no Omie. Assim, poderá utilizar esse campo para resgatar as informações da característica desejada. Caso informe esse campo, não informe a tag nCodCaract. Caso isso aconteça, o conteúdo dessa tag será desconsiderada. |
| cNomeCaract | string(30) | não | Nome da característica. |
| cConteudo | string(60) | não | Conteúdo da característica. |
| cExibirItemNF | string(1) | não | Exibir esta característica no item da NF-e emitida (S/N). |
| cExibirItemPedido | string(1) | não | Exibir esta característica no item do Pedido, Remessa ou Devolução (S/N). |
| cExibirOrdemProd | string(1) | não | Exibe esta característica na Ordem de Produção e Mapa de Custo (S/N). |

### caracteristicasArray

Este parâmetro é um array do tipo caracteristicas

Lista de caracteristicas

### combustivel

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_anp | string(9) | não | Código de Produto da ANP. |
| descr_anp | string(95) | não | Descrição do Produto conforme ANP. |
| percent_glp | decimal | não | Percentual de GLP Derivado do Petróleo. Valor de 0 a 100. |
| percent_gas_nac | decimal | não | Percentual de Gás Natural Nacional. Valor de 0 a 100. |
| percent_gas_imp | decimal | não | Percentual de Gás Natural Importado. Valor de 0 a 100. |
| valor_part | decimal | não | Valor de partida |

### componentes_kit

Componetes do KIT.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_componente | integer | não | Identificação do componente do KIT, deve ser utilizado para Alterar e Excluir o componente. Não deve ser informado na inclusão. Esse código não aparece na tela do Omie. |
| codigo_produto_componente | integer | não | Código do produto componente. (Código interno utilizado apenas na API). Esse código não aparece na tela do Omie. |
| quantidade_componente | decimal | não | Quantidade do componente. |
| valor_unitario_componente | decimal | não | Valor unitário do componente. |
| local_estoque_componente | integer | não | Local estoque do componente. Corresponde ao codigo_local_estoque do LocalEstoque. |

### componentes_kitArray

Este parâmetro é um array do tipo componentes_kit

Lista de componentes_kit

### dadosIbpt

Dados do IBPT.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| aliqFederal | decimal | não | Carga tributária federal para os produtos nacionais. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. |
| aliqEstadual | decimal | não | Carga tributária estadual. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. |
| aliqMunicipal | decimal | não | Carga tributária municipal. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. |
| fonte | string(34) | não | Fonte do IBPT. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. |
| chave | string(6) | não | Número da versão do arquivo do IBPT. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. |
| versao | string(6) | não | Versão da Tabela IBPT. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. |
| valido_de | string(10) | não | Tabela do IBPT válilda a partir da data. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. |
| valido_ate | string(10) | não | Tabela do IBPT valida até a data. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. |

### imagens

Lista de imagens do produto.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| url_imagem | text | não | URL da Imagem do produto. Na inclusão e na alteração, informe uma URL pública: o arquivo é baixado e gravado no produto. Só na alteração, "excluir-todas" apaga as imagens atuais. |

### imagensArray

Este parâmetro é um array do tipo imagens

Lista de imagens

### info

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dInc | string(10) | não | Data da Inclusão. No formato dd/mm/aaaa. Não deve ser informado na Inclusão/Alteração. |
| hInc | string(8) | não | Hora da Inclusão. No formato hh:mm:ss. Não deve ser informado na Inclusão/Alteração. |
| uInc | string(10) | não | Usuário da Inclusão. Não deve ser informado na Inclusão/Alteração. |
| dAlt | string(10) | não | Data da Alteração. No formato dd/mm/aaaa. Não deve ser informado na Inclusão/Alteração. |
| hAlt | string(8) | não | Hora da Alteração. No formato hh:mm:ss. Não deve ser informado na Inclusão/Alteração. |
| uAlt | string(10) | não | Usuário da Alteração. Não deve ser informado na Inclusão/Alteração. |
| cImpAPI | string(1) | não | Importado pela API (S/N). Não deve ser informado na Inclusão/Alteração. Para saber se o produto foi incluído pela API, use importado_api. |

### medicamento

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cod_anvisa | string(13) | não | Código de produto Anvisa 6, 11 ou 13 caracteres. |
| preco_max_cons | decimal | não | Preço máximo consumidor |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### produto_servico_cadastro

Cadastro completo de produtos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_produto | integer | não | Código do produto. É o ID do produto e será utilizado apenas nas APIs como chave principal para localizar um produto. Quando um produto for incluído via API, você receberá um ID para esse novo produto. Recomendamos que você guarde essa informação no aplicativo que estiver integrando. Esse campo não deve ser informado na inclusão de produtos. Essa informação não será exibida nas telas do Omie. |
| codigo_produto_integracao | string(60) | não | Código de integração do produto. É o código do produto no aplicativo que você está integrando ao Omie. É utilizado basicamente na Inclusão de Produtos via API, para evitar duplicidade de cadastros. Quando um produto for incluído via API, você receberá um ID para esse novo produto. Recomendamos que você guarde essa informação no aplicativo que estiver integrando. O preenchimento desse campo é obrigatório na inclusão de produtos. Essa informação não será exibida nas telas do Omie. |
| codigo | string(60) | não | Código do Produto. É um código único que identifica o produto no Omie. Se você tem um código SKU (Stock Keeping Unit = Unidade de Manutenção de Estoque) é aqui que ele deve ser informado, pois é essa informação que será exibida na tela do Omie. Não recomendamos que ele seja utilizado como chave para integração, pois pode ser modificado pelo usuário a qualquer momento. No lugar deste campo, utilize o ID do produto, que você encontra na tag "codigo_produto". |
| descricao | string(120) | não | Descrição do produto. |
| unidade | string(6) | não | Código da Unidade. Informe um código de unidade cadastrado (ex.: UN, KG, CX, PC, LT). A lista completa vem em ListarUnidades (UnidadesCadastro). |
| ncm | string(13) | não | Código da Nomenclatura Comum do Mercosul (NCM). Pode ser enviado só com números (8 ou 10 dígitos). É gravado com pontos, no formato 9999.99.99. |
| ean | string(14) | não | Código EAN (GTIN - Global Trade Item Number). |
| valor_unitario | decimal | não | Preço Unitário de Venda. |
| codigo_familia | integer | não | Código da Familia do Produto. Corresponde ao campo codigo do FamiliasCadastro. Para informar a família pela chave de integração, use codInt_familia. |
| tipoItem | string(2) | não | Código do Tipo do Item para o SPED. Pode ser: 00 - Mercadoria para Revenda 01 - Matéria Prima 02 - Embalagem 03 - Produto em Processo 04 - Produto Acabado 05 - Subproduto 06 - Produto Intermediário 07 - Material de Uso e Consumo 08 - Ativo Imobilizado 09 - Serviços 10 - Outros Insumos 99 - Outras Também aceita KT - Kit. |
| produto_variacao | string(1) | não | Indica se o Produto Possui Variações. (S/N) . |
| produto_lote | string(1) | não | Indica se o produto possui lote. (S/N) . |
| variacao | string(1) | não | Indica se o Produto é uma variação de produto. (S/N) . No método ListarProdutos, esse campo só será exibido se a tag 'exibir_info_variacoes' for enviada como 'S'. |
| id_produto_variacao | integer | não | Código interno do produto variação que deu origem a variação. Campo disponível apenas para consulta. No método ListarProdutos, esse campo só será exibido se a tag 'exibir_info_variacoes' for enviada como 'S'. Corresponde ao codigo_produto do produto principal da variação. |
| recomendacoes_fiscais | recomendacoes_fiscais | não | Recomendações Fiscais. Contém origem_mercadoria, id_preco_tabelado, id_cest, cupom_fiscal, market_place, indicador_escala e cnpj_fabricante. Na inclusão e na alteração, informe esses campos dentro deste grupo. |
| peso_liq | decimal | não | Peso Líquido (Kg). Localizado na aba "Informações Adicionais" |
| peso_bruto | decimal | não | Peso Bruto (Kg). Localizado na aba "Informações Adicionais" |
| altura | decimal | não | Altura (centimentos). Localizado na aba "Informações Adicionais" |
| largura | decimal | não | Largura (centimetros) Localizado na aba "Informações Adicionais" |
| profundidade | decimal | não | Profundidade (centimetros). Localizado na aba "Informações Adicionais" |
| marca | string(60) | não | Marca. Localizado na aba "Informações Adicionais" |
| modelo | string(60) | não | Modelo. Localizado na aba "Informações Adicionais" |
| dias_garantia | integer | não | Dias de Garantia. Localizado na aba "Informações Adicionais" |
| dias_crossdocking | integer | não | Dias de Crossdocking. Localizado na aba "Informações Adicionais" |
| descr_detalhada | text | não | Descrição Detalhada para o Produto. Use "\|" para quebra de linha; nas consultas, as quebras voltam como "\|". No ListarProdutos, só vem preenchido com exibir_obs = "S". |
| obs_internas | text | não | Observações Internas. (ficam registradas apenas no cadastro do produto). Use "\|" para quebra de linha; nas consultas, as quebras voltam como "\|". No ListarProdutos, só vem preenchido com exibir_obs = "S". |
| imagens | imagensArray | não | Lista de imagens do produto. Até 6 imagens por produto. Na alteração, cada URL enviada substitui a imagem da mesma posição. |
| videos | videosArray | não | Lista de videos do produto. Mantido por compatibilidade: as operações desta API não gravam nem devolvem vídeos. |
| caracteristicas | caracteristicasArray | não | lista de caracteristicas do produto. Para gravar características no produto, use IncluirCaractProduto ou AlterarCaractProduto (ProdutosCaracteristicas). O ConsultarProduto devolve sempre; o ListarProdutos devolve com exibir_caracteristicas = "S". No ListarProdutos, o grupo também filtra os produtos por nCodCaract, cCodIntCaract ou cNomeCaract, com cConteudo opcional. |
| tabelas_preco | tabelas_precoArray | não | Lista de tabelas de preço. O ListarProdutos devolve com exibir_tabelas_preco = "S", e só traz tabelas ativas. Para incluir o produto numa tabela ou mudar o preço dele, use a API TabelaPrecos (AlterarPrecoItem). |
| info | info | não | Informações complemetares do cadastro do produto. |
| exibir_descricao_nfe | string(1) | não | Indica se a Descrição Detalhada deve ser exibida nas Informações Adicionais do Item da NF-e (S/N). |
| exibir_descricao_pedido | string(1) | não | Indica se a Descrição Detalhada deve ser exibida na impressão do Pedido (S/N). |
| medicamento | medicamento | não | Detalhamento específico para cadastro de medicamentos Obrigatório o preenchimento no caso de medicamentos e produtos farmacêuticos Nas consultas, o grupo volta quando cod_anvisa está preenchido. |
| combustivel | combustivel | não | Detalhamento específico para cadastro de combustíveis. Nas consultas, o grupo volta quando codigo_anp está preenchido. |
| veiculo | veiculo | não | Detalhamento específico para cadastro de veículos Nas consultas, o grupo volta quando chassi está preenchido. |
| armamento | armamento | não | Detalhamento especifco para cadastro de armamentos. Descrição completa da arma, de modo a permitir sua perfeita identificação. Nas consultas, o grupo volta quando serie_arma está preenchido. |
| cst_icms | string(2) | não | Código da Situação Tributária do ICMS. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. Utiliza o Cenário de Impostos Padrão. Vem preenchido no ListarProdutos com filtrar_apenas_omiepdv = "S". Com Cenário de Impostos, empresa fora do Simples Nacional recebe cst_icms e empresa do Simples recebe csosn_icms. |
| modalidade_icms | string(1) | não | Modalidade da Base de Cálculo do ICMS. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. Utiliza o Cenário de Impostos Padrão. Vem preenchido no ListarProdutos com filtrar_apenas_omiepdv = "S". |
| csosn_icms | string(3) | não | Código da Situação Tributária para Simples Nacional. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. Utiliza o Cenário de Impostos Padrão. Vem preenchido no ListarProdutos com filtrar_apenas_omiepdv = "S". Com Cenário de Impostos, empresa fora do Simples Nacional recebe cst_icms e empresa do Simples recebe csosn_icms. |
| aliquota_icms | decimal | não | Alíquota de ICMS. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. Utiliza o Cenário de Impostos Padrão. Vem preenchido no ListarProdutos com filtrar_apenas_omiepdv = "S". Valores especiais: 0 = isento, 97 = não tributado, 99 = substituição tributária. |
| red_base_icms | decimal | não | Percentual de redução de base do ICMS. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. Utiliza o Cenário de Impostos Padrão. Vem preenchido no ListarProdutos com filtrar_apenas_omiepdv = "S". |
| motivo_deson_icms | string(2) | não | Motivo da desoneração do ICMS. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. Utiliza o Cenário de Impostos Padrão. Vem preenchido no ListarProdutos com filtrar_apenas_omiepdv = "S". |
| per_icms_fcp | decimal | não | Percentual do Fundo de Combate a Pobreza do ICMS. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. Utiliza o Cenário de Impostos Padrão. Vem preenchido no ListarProdutos com filtrar_apenas_omiepdv = "S". |
| codigo_beneficio | string(20) | não | Código do Beneficio Fiscal. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. Utiliza o Cenário de Impostos Padrão. Vem preenchido no ListarProdutos com filtrar_apenas_omiepdv = "S". |
| cst_pis | string(2) | não | Código da Situação Tributária do PIS. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. Utiliza o Cenário de Impostos Padrão. Vem preenchido no ListarProdutos com filtrar_apenas_omiepdv = "S". |
| aliquota_pis | decimal | não | Alíquota do PIS. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. Utiliza o Cenário de Impostos Padrão. Vem preenchido no ListarProdutos com filtrar_apenas_omiepdv = "S". |
| red_base_pis | decimal | não | Percentual de redução de base do PIS. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. Utiliza o Cenário de Impostos Padrão. Vem preenchido no ListarProdutos com filtrar_apenas_omiepdv = "S". |
| cst_cofins | string(2) | não | Código da Situação Tributária do COFINS. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. Utiliza o Cenário de Impostos Padrão. Vem preenchido no ListarProdutos com filtrar_apenas_omiepdv = "S". |
| aliquota_cofins | decimal | não | Alíquota do COFINS. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. Utiliza o Cenário de Impostos Padrão. Vem preenchido no ListarProdutos com filtrar_apenas_omiepdv = "S". |
| red_base_cofins | decimal | não | Percentual de redução de base do COFINS. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. Utiliza o Cenário de Impostos Padrão. Vem preenchido no ListarProdutos com filtrar_apenas_omiepdv = "S". |
| cfop | string(10) | não | CFOP do Produto. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. Utiliza o Cenário de Impostos Padrão. Vem preenchido no ListarProdutos com filtrar_apenas_omiepdv = "S". |
| dadosIbpt | dadosIbpt | não | Dados do IBPT. Não deve ser informado na Inclusão/Alteração. |
| codInt_familia | string(20) | não | Código de Integração da Familia do Produto. |
| descricao_familia | string(50) | não | Descrição da Familia do Produto. Não deve ser informado na Inclusão/Alteração. |
| bloqueado | string(1) | não | Indica se o registro está bloqueado (S/N). Na alteração, envie sempre o valor desejado ("S" para manter o produto bloqueado). |
| bloquear_exclusao | string(1) | não | Indica se a exclusão do registro está bloqueada (S/N). |
| importado_api | string(1) | não | Indica se o registro foi incluído via API (S/N). Não deve ser informado na Inclusão/Alteração. Fica "S" em todo produto incluído por esta API. É o campo usado pelo filtro apenas_importado_api do ListarProdutos. |
| inativo | string(1) | não | Indica se o cadastro do produto está inativo (S/N). Não deve ser informado na Inclusão/Alteração. |
| componentes_kit | componentes_kitArray | não | Componetes do KIT. O ConsultarProduto devolve o grupo quando o produto é kit; o ListarProdutos devolve com exibir_kit = "S". Para incluir, alterar ou excluir componentes, use AlterarComponentesKit (ProdutosKit). |
| lead_time | integer | não | Lead Time médio de ressuprimento em dias. Valor de 0 a 9999. |
| aliquota_ibpt | decimal | não | DEPRECATED. Sempre devolvido com 0. A carga tributária vem em dadosIbpt (aliqFederal, aliqEstadual, aliqMunicipal). |
| cest | string(9) | não | DEPRECATED. |
| quantidade_estoque | decimal | não | DEPRECATED. Sempre devolvido com 0. Para o saldo, use PosicaoEstoque (ConsultaEstoque). |
| estoque_minimo | decimal | não | DEPRECATED. Sempre devolvido com 0. Para definir o mínimo, use AlterarEstoqueMinimo (AjusteEstoque). |
| origem_imposto | string(10) | não | Origem do Imposto "NCM" ou "PRD" Esse campo não deve ser informado na inclusão ou alteração. Finalidade: Indicar se a regra de imposto utilizada pelos PDV"s foi originada de uma configuração pelo NCM ou por uma configuração específica para o produto. |
| cst_ibs_cbs | string(3) | não | Código de Situação Tributária do IBS e CBS. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. Utiliza o Cenário de Impostos Padrão. Vem preenchido no ListarProdutos com filtrar_apenas_omiepdv = "S". |
| class_trib | string(6) | não | Código de Classificação Tributária do IBS e CBS. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. Utiliza o Cenário de Impostos Padrão. Vem preenchido no ListarProdutos com filtrar_apenas_omiepdv = "S". |
| aliquota_ibs_uf | decimal | não | Alíquota do IBS de competência das UF. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. Utiliza o Cenário de Impostos Padrão. Vem preenchido no ListarProdutos com filtrar_apenas_omiepdv = "S". |
| aliquota_ibs_mun | decimal | não | Alíquota do IBS de competência do Município. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. Utiliza o Cenário de Impostos Padrão. Vem preenchido no ListarProdutos com filtrar_apenas_omiepdv = "S". |
| perc_reducao_ibs_uf | decimal | não | Percentual da redução de alíquota do IBS UF. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. Utiliza o Cenário de Impostos Padrão. Vem preenchido no ListarProdutos com filtrar_apenas_omiepdv = "S". |
| perc_reducao_ibs_mun | decimal | não | Percentual da redução de alíquota IBS UF. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. Utiliza o Cenário de Impostos Padrão. Vem preenchido no ListarProdutos com filtrar_apenas_omiepdv = "S". Vem com o mesmo valor de perc_reducao_ibs_uf. |
| aliquota_cbs | decimal | não | Alíquota da CBS. Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. Utiliza o Cenário de Impostos Padrão. Vem preenchido no ListarProdutos com filtrar_apenas_omiepdv = "S". |
| perc_reducao_cbs | decimal | não | Percentual da redução de alíquota da CBS Não deve ser informado na Inclusão/Alteração. Informação retornada apenas para consultas do PDV. Utiliza o Cenário de Impostos Padrão. Vem preenchido no ListarProdutos com filtrar_apenas_omiepdv = "S". |
| dias_validade_lote | integer | não | Dias de validade do lote, contados da data de fabricação: com ele, a validade do lote é calculada sozinha nas entradas. De 0 a 9999, só para produto com controle de lote (produto_lote = S); desligar o lote zera. |

### produto_servico_cadastroArray

Este parâmetro é um array do tipo produto_servico_cadastro

Lista de produto_servico_cadastro

### produto_servico_cadastro_chave

AssociarCodIntProduto Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_produto | integer | não | Código do produto. É o ID do produto e será utilizado apenas nas APIs como chave principal para localizar um produto. Quando um produto for incluído via API, você receberá um ID para esse novo produto. Recomendamos que você guarde essa informação no aplicativo que estiver integrando. Esse campo não deve ser informado na inclusão de produtos. Essa informação não será exibida nas telas do Omie. |
| codigo_produto_integracao | string(60) | não | Código de integração do produto. É o código do produto no aplicativo que você está integrando ao Omie. É utilizado basicamente na Inclusão de Produtos via API, para evitar duplicidade de cadastros. Quando um produto for incluído via API, você receberá um ID para esse novo produto. Recomendamos que você guarde essa informação no aplicativo que estiver integrando. O preenchimento desse campo é obrigatório na inclusão de produtos. Essa informação não será exibida nas telas do Omie. |
| codigo | string(60) | não | Código do Produto. É um código único que identifica o produto no Omie. Se você tem um código SKU (Stock Keeping Unit = Unidade de Manutenção de Estoque) é aqui que ele deve ser informado, pois é essa informação que será exibida na tela do Omie. Não recomendamos que ele seja utilizado como chave para integração, pois pode ser modificado pelo usuário a qualquer momento. No lugar deste campo, utilize o ID do produto, que você encontra na tag "codigo_produto". |

### produto_servico_list_request

ListarProdutosResumido Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. Máximo 100; acima disso, ou sem valor, vale 100. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API. Preencher com "S" ou "N". |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. A lista sai sempre na ordem do codigo_produto. Para inverter, use ordem_decrescente = "S". |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente (S/N). Preencher com "S" ou "N". |
| filtrar_por_data_de | string(10) | não | Filtrar os registros a partir de uma data. Formato: "dd/mm/aaaa" Sem filtrar_apenas_inclusao ou filtrar_apenas_alteracao = "S", o período é comparado com a data da última alteração (info.dAlt); a inclusão também grava essa data. Basta informar uma das datas: só com data_de, o período vai até hoje; só com data_ate (passada), filtra só aquele dia. |
| filtrar_por_hora_de | string(8) | não | Filtrar a partir da hora. Formato: "hh:mm:ss" Usado junto com filtrar_por_data_de e filtrar_por_data_ate. |
| filtrar_por_data_ate | string(10) | não | Filtrar os registros até uma data. Formato: "dd/mm/aaaa" Sem filtrar_apenas_inclusao ou filtrar_apenas_alteracao = "S", o período é comparado com a data da última alteração (info.dAlt); a inclusão também grava essa data. Basta informar uma das datas: só com data_de, o período vai até hoje; só com data_ate (passada), filtra só aquele dia. |
| filtrar_por_hora_ate | string(8) | não | Filtrar até a hora. Formato: "hh:mm:ss" Usado junto com filtrar_por_data_de e filtrar_por_data_ate. |
| filtrar_apenas_inclusao | string(1) | não | Filtrar apenas os registros incluídos (S/N). Preencher com "S" ou "N". Usado com filtrar_por_data_de/ate: com "S", o período é comparado com a data de inclusão (info.dInc). |
| filtrar_apenas_alteracao | string(1) | não | Filtrar apenas os registros alterados (S/N). Preencher com "S" ou "N". Usado com filtrar_por_data_de/ate: com "S", o período é comparado com a data de alteração (info.dAlt). |
| filtrar_apenas_omiepdv | string(1) | não | Filtrar apenas produtos marcados para venda via PDV. ATENÇÃO: Todos os PDVs integrados devem preencher esse campo com "S". O preenchimento desse campo é obrigatório e o seu padrão é "S". Quando preenchido como "S" filtra apenas o produtos que tenham configuração de impostos definidas para o PDV. Preencher com "S" ou "N". Sem o campo, vale "S". Para o catálogo inteiro, envie "N". Com "S", só uma chamada por vez roda no aplicativo; espere a resposta antes de pedir a próxima página. |
| filtrar_apenas_familia | string(50) | não | Filtrar por ID da Familia de Produto. Corresponde ao codigo_familia do produto. |
| filtrar_apenas_tipo | string(2) | não | Código do Tipo do Item para o SPED. Pode ser: 00 - Mercadoria para Revenda 01 - Matéria Prima 02 - Embalagem 03 - Produto em Processo 04 - Produto Acabado 05 - Subproduto 06 - Produto Intermediário 07 - Material de Uso e Consumo 08 - Ativo Imobilizado 09 - Serviços 10 - Outros Insumos 99 - Outras Também aceita KT - Kit. |
| filtrar_apenas_descricao | string(200) | não | Filtro pela descrição do produto. Para filtrar utilize: "TEXTO" - Para pesquisa exata. "TEXTO%" - Para pesquisa começando com. "%TEXTO" - Para pesquisa terminando com. "%TEXTO%" - Para pesquisa contendo. Mínimo de 3 caracteres. Não diferencia maiúsculas de minúsculas. |
| filtrar_apenas_marketplace | string(1) | não | Filtrar apenas produtos marcados para venda via Market Place ou e-Commerce. Preencher com "S" ou "N". Com "S", traz só produtos com recomendacoes_fiscais.market_place = "S". |
| filtrar_apenas_pdv | string(1) | não | Filtrar apenas produtos marcados para venda via Ponto de Venda (PDV). Preencher com "S" ou "N". Com "S", traz só produtos com recomendacoes_fiscais.cupom_fiscal = "S". |
| exibir_caracteristicas | string(1) | não | Exibir as características do produto (S/N). Preencher com "S" ou "N". A resposta do ListarProdutosResumido traz só codigo_produto, codigo_produto_integracao, codigo, descricao e valor_unitario. Para os demais dados, use ListarProdutos. |
| exibir_tabelas_preco | string(1) | não | Exibir as tabelas de preço do produto (S/N). Preencher com "S" ou "N". A resposta do ListarProdutosResumido traz só codigo_produto, codigo_produto_integracao, codigo, descricao e valor_unitario. Para os demais dados, use ListarProdutos. |
| caracteristicas | caracteristicasArray | não | lista de caracteristicas do produto. Para gravar características no produto, use IncluirCaractProduto ou AlterarCaractProduto (ProdutosCaracteristicas). O ConsultarProduto devolve sempre; o ListarProdutos devolve com exibir_caracteristicas = "S". No ListarProdutos, o grupo também filtra os produtos por nCodCaract, cCodIntCaract ou cNomeCaract, com cConteudo opcional. |
| produtosPorCodigo | produtosPorCodigoArray | não | Filtro por código do produto. Envie um item por produto e use o mesmo tipo de código (codigo_produto, codigo_produto_integracao ou codigo) em todos os itens: códigos de tipos diferentes precisam bater no mesmo produto. |
| inativo | string(1) | não | Indica se o cadastro do produto está inativo (S/N). Não deve ser informado na Inclusão/Alteração. |
| ncm | string(13) | não | Código da Nomenclatura Comum do Mercosul (NCM). Pode ser enviado só com números (8 ou 10 dígitos). É gravado com pontos, no formato 9999.99.99. |
| ean | string(14) | não | Código EAN (GTIN - Global Trade Item Number). |
| ordem_descrescente | string(1) | não | DEPRECATED. Use ordem_decrescente. |
| exibir_obs | string(1) | não | Exibir as observações do produto (S/N). Preencher com "S" ou "N". A resposta do ListarProdutosResumido traz só codigo_produto, codigo_produto_integracao, codigo, descricao e valor_unitario. Para os demais dados, use ListarProdutos. |
| exibir_kit | string(1) | não | Exibir os componentes do KIT (S/N). Preencher com "S" ou "N". A resposta do ListarProdutosResumido traz só codigo_produto, codigo_produto_integracao, codigo, descricao e valor_unitario. Para os demais dados, use ListarProdutos. |
| exibir_info_variacoes | string(1) | não | Opcional. Indica se deve retornar informações sobre as variações de produto. Preencher com S/N. Disponível apenas para o método ListarProdutos. |

### produto_servico_list_response

ListarProdutosResumido Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| total_de_paginas | integer | não | Número total de páginas |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | total de registros encontrados |
| produto_servico_resumido | produto_servico_resumidoArray | não | Cadastro reduzido de produtos |

### produto_servico_listfull_response

ListarProdutos Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| total_de_paginas | integer | não | Número total de páginas |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | total de registros encontrados |
| produto_servico_cadastro | produto_servico_cadastroArray | não | Cadastro completo de produtos |

### produto_servico_lote_request

UpsertProdutosPorLote Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| lote | integer | não | Número do lote |
| produto_servico_cadastro | produto_servico_cadastroArray | não | Cadastro completo de produtos |

### produto_servico_lote_response

UpsertProdutosPorLote Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| lote | integer | não | Número do lote |
| codigo_status | string(4) | não | Código do resultado; "0" indica que a operação foi concluída. |
| descricao_status | text | não | Mensagem do resultado da operação. |

### produto_servico_resumido

Cadastro reduzido de produtos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_produto | integer | não | Código do produto. É o ID do produto e será utilizado apenas nas APIs como chave principal para localizar um produto. Quando um produto for incluído via API, você receberá um ID para esse novo produto. Recomendamos que você guarde essa informação no aplicativo que estiver integrando. Esse campo não deve ser informado na inclusão de produtos. Essa informação não será exibida nas telas do Omie. |
| codigo_produto_integracao | string(60) | não | Código de integração do produto. É o código do produto no aplicativo que você está integrando ao Omie. É utilizado basicamente na Inclusão de Produtos via API, para evitar duplicidade de cadastros. Quando um produto for incluído via API, você receberá um ID para esse novo produto. Recomendamos que você guarde essa informação no aplicativo que estiver integrando. O preenchimento desse campo é obrigatório na inclusão de produtos. Essa informação não será exibida nas telas do Omie. |
| codigo | string(60) | não | Código do Produto. É um código único que identifica o produto no Omie. Se você tem um código SKU (Stock Keeping Unit = Unidade de Manutenção de Estoque) é aqui que ele deve ser informado, pois é essa informação que será exibida na tela do Omie. Não recomendamos que ele seja utilizado como chave para integração, pois pode ser modificado pelo usuário a qualquer momento. No lugar deste campo, utilize o ID do produto, que você encontra na tag "codigo_produto". |
| descricao | string(120) | não | Descrição do produto. |
| valor_unitario | decimal | não | Preço Unitário de Venda. |

### produto_servico_resumidoArray

Este parâmetro é um array do tipo produto_servico_resumido

Lista de produto_servico_resumido

### produto_servico_status

AssociarCodIntProduto Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_produto | integer | não | Código do produto. É o ID do produto e será utilizado apenas nas APIs como chave principal para localizar um produto. Quando um produto for incluído via API, você receberá um ID para esse novo produto. Recomendamos que você guarde essa informação no aplicativo que estiver integrando. Esse campo não deve ser informado na inclusão de produtos. Essa informação não será exibida nas telas do Omie. |
| codigo_produto_integracao | string(60) | não | Código de integração do produto. É o código do produto no aplicativo que você está integrando ao Omie. É utilizado basicamente na Inclusão de Produtos via API, para evitar duplicidade de cadastros. Quando um produto for incluído via API, você receberá um ID para esse novo produto. Recomendamos que você guarde essa informação no aplicativo que estiver integrando. O preenchimento desse campo é obrigatório na inclusão de produtos. Essa informação não será exibida nas telas do Omie. |
| codigo_status | string(4) | não | Código do resultado; "0" indica que a operação foi concluída. |
| descricao_status | text | não | Mensagem do resultado da operação. |

### produtosPorCodigo

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_produto | integer | não | Código do produto. É o ID do produto e será utilizado apenas nas APIs como chave principal para localizar um produto. Quando um produto for incluído via API, você receberá um ID para esse novo produto. Recomendamos que você guarde essa informação no aplicativo que estiver integrando. Esse campo não deve ser informado na inclusão de produtos. Essa informação não será exibida nas telas do Omie. |
| codigo_produto_integracao | string(60) | não | Código de integração do produto. É o código do produto no aplicativo que você está integrando ao Omie. É utilizado basicamente na Inclusão de Produtos via API, para evitar duplicidade de cadastros. Quando um produto for incluído via API, você receberá um ID para esse novo produto. Recomendamos que você guarde essa informação no aplicativo que estiver integrando. O preenchimento desse campo é obrigatório na inclusão de produtos. Essa informação não será exibida nas telas do Omie. |
| codigo | string(60) | não | Código do Produto. É um código único que identifica o produto no Omie. Se você tem um código SKU (Stock Keeping Unit = Unidade de Manutenção de Estoque) é aqui que ele deve ser informado, pois é essa informação que será exibida na tela do Omie. Não recomendamos que ele seja utilizado como chave para integração, pois pode ser modificado pelo usuário a qualquer momento. No lugar deste campo, utilize o ID do produto, que você encontra na tag "codigo_produto". |

### produtosPorCodigoArray

Este parâmetro é um array do tipo produtosPorCodigo

Lista de produtosPorCodigo

### produtoscadastro_alterarsituacaoproduto_request

AlterarSituacaoProduto Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_produto | integer | não | Código do produto. É o ID do produto e será utilizado apenas nas APIs como chave principal para localizar um produto. Quando um produto for incluído via API, você receberá um ID para esse novo produto. Recomendamos que você guarde essa informação no aplicativo que estiver integrando. Esse campo não deve ser informado na inclusão de produtos. Essa informação não será exibida nas telas do Omie. |
| codigo_produto_integracao | string(60) | não | Código de integração do produto. É o código do produto no aplicativo que você está integrando ao Omie. É utilizado basicamente na Inclusão de Produtos via API, para evitar duplicidade de cadastros. Quando um produto for incluído via API, você receberá um ID para esse novo produto. Recomendamos que você guarde essa informação no aplicativo que estiver integrando. O preenchimento desse campo é obrigatório na inclusão de produtos. Essa informação não será exibida nas telas do Omie. |
| codigo | string(60) | não | Código do Produto. É um código único que identifica o produto no Omie. Se você tem um código SKU (Stock Keeping Unit = Unidade de Manutenção de Estoque) é aqui que ele deve ser informado, pois é essa informação que será exibida na tela do Omie. Não recomendamos que ele seja utilizado como chave para integração, pois pode ser modificado pelo usuário a qualquer momento. No lugar deste campo, utilize o ID do produto, que você encontra na tag "codigo_produto". |
| inativo | string(1) | não | Indica se o cadastro do produto está inativo (S/N). Não deve ser informado na Inclusão/Alteração. |

### produtoscadastro_alterarsituacaoproduto_response

AlterarSituacaoProduto Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_produto | integer | não | Código do produto. É o ID do produto e será utilizado apenas nas APIs como chave principal para localizar um produto. Quando um produto for incluído via API, você receberá um ID para esse novo produto. Recomendamos que você guarde essa informação no aplicativo que estiver integrando. Esse campo não deve ser informado na inclusão de produtos. Essa informação não será exibida nas telas do Omie. |
| codigo_produto_integracao | string(60) | não | Código de integração do produto. É o código do produto no aplicativo que você está integrando ao Omie. É utilizado basicamente na Inclusão de Produtos via API, para evitar duplicidade de cadastros. Quando um produto for incluído via API, você receberá um ID para esse novo produto. Recomendamos que você guarde essa informação no aplicativo que estiver integrando. O preenchimento desse campo é obrigatório na inclusão de produtos. Essa informação não será exibida nas telas do Omie. |
| codigo | string(60) | não | Código do Produto. É um código único que identifica o produto no Omie. Se você tem um código SKU (Stock Keeping Unit = Unidade de Manutenção de Estoque) é aqui que ele deve ser informado, pois é essa informação que será exibida na tela do Omie. Não recomendamos que ele seja utilizado como chave para integração, pois pode ser modificado pelo usuário a qualquer momento. No lugar deste campo, utilize o ID do produto, que você encontra na tag "codigo_produto". |
| inativo | string(1) | não | Indica se o cadastro do produto está inativo (S/N). Não deve ser informado na Inclusão/Alteração. |
| codigo_status | string(4) | não | Código do resultado; "0" indica que a operação foi concluída. |
| descricao_status | text | não | Mensagem do resultado da operação. |

### recomendacoes_fiscais

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| origem_mercadoria | string(1) | não | Origem da Mercadoria. Pode ser: 0 - Nacional, exceto as indicadas nos códigos 3, 4, 5 e 8 1 - Estrangeira - Importação direta, exceto a indicada no código 6 2 - Estrangeira - Adquirida no mercado interno, exceto a indicada no código 7 3 - Nacional, mercadoria ou bem com Conteúdo de Importação superior a 40% e inferior ou igual a 70 4 - Nacional, cuja produção tenha sido feita em conformidade com os processos produtivos básicos de que tratam as legislações citadas nos Ajustes 5 - Nacional, mercadoria ou bem com Conteúdo de Importação inferior ou igual a 40 6 - Estrangeira - Importação direta, sem similar nacional, constante em lista da CAMEX e gás natural 7 - Estrangeira - Adquirida no mercado interno, sem similar nacional, constante em lista da CAMEX e gás natural 8 - Nacional, mercadoria ou bem com Conteúdo de Importação superior a 70 Fica dentro de recomendacoes_fiscais (recomendacoes_fiscais.origem_mercadoria). |
| id_preco_tabelado | integer | não | ID do Preço tabelado (Pauta). |
| id_cest | string(9) | não | Código do CEST. (Código Especificador da Substituíção Tributária). Formato: 99.999.99 Precisa ser compatível com o NCM. Na alteração sem ncm, vale o NCM já gravado; enviado vazio, mantém o CEST atual. |
| cupom_fiscal | string(1) | não | Indica se o produto é comercializado via PDV. Através de emissão de Cupom Fiscal ECF, SAT ou NFC-e. Preencher com "S" ou "N". É o campo usado pelo filtro filtrar_apenas_pdv do ListarProdutos. |
| market_place | string(1) | não | Indica se o produto será comercializado via Market Place ou e-commerce (S/N) Preencher com "S" ou "N". É o campo usado pelo filtro filtrar_apenas_marketplace do ListarProdutos. |
| indicador_escala | string(1) | não | Indicador de Produção em Escala Relevante. Pode ser: "S" para Produzido em Escala Relevante. "N" para Produzido em Escala NÃO Relevante. |
| cnpj_fabricante | string(20) | não | CNPJ do Fabricante da Mercadoria. |
| codigo_atividade_simples_nacional | string(2) | não | Código de Atividade do Simples Nacional (tag cAtivSN - NT 2026.005). Pode ser: 01 - Revenda de mercadorias, venda de mercadorias industrializadas pelo contribuinte - Anexo I 02 - Operações com os demais bens materiais, sem incidência de ICMS - Anexo I 03 - Venda de mercadorias industrializadas pelo contribuinte, com industrialização incentivada na Zona Franca de Manaus - Anexo II 04 - Operações com os demais bens materiais, com industrialização incentivada na Zona Franca de Manaus, sem incidência de ICMS - Anexo II 90 - Operações não Tributáveis |

### tabelas_preco

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTabPreco | integer | não | Id da tabela de preço. Corresponde ao nCodTabPreco da TabelaPrecos. |
| cNomeTabPreco | string(50) | não | Nome da tabela de preço. |
| nValorTabPreco | decimal | não | Valor do produto na tabela de preço. |

### tabelas_precoArray

Este parâmetro é um array do tipo tabelas_preco

Lista de tabelas_preco

### veiculo

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| ano_fabr | string(4) | não | Ano de fabricação do veículo, com 4 dígitos. |
| ano_modelo | string(4) | não | Ano modelo de fabricação |
| chassi | string(17) | não | Chassi do veículo |
| cilin | string(4) | não | Cilindradas |
| cmt | string(9) | não | Capacidade máxima de tração |
| cond_veic | string(1) | não | Condição do veículo 1 - Acabado, 2 - Inacabado, 3 - Semiacabado. |
| cod_cor_veic | string(4) | não | Código da cor do veículo |
| cod_cor_den | string(2) | não | Código da cor DENATRAN Pode ser: 01 Amarelo, 02 Azul, 03 Bege, 04 Branca, 05 Cinza, 06 Dourada, 07 Grená, 08 Laranja, 09 Marrom, 10 Prata, 11 Preta, 12 Rosa, 13 Roxa, 14 Verde, 15 Vermelha, 16 Fantasia. |
| descr_cor | string(40) | não | Descrição da cor |
| dist_eixo | string(4) | não | Distância entre eixos |
| especie_veic | string(1) | não | Espécie do veículo 1 - Passageiro, 2 - Carga, 3 - Misto, 4 - Corrida, 5 - Tração, 6 - Especial. |
| lota_max | string(3) | não | Capacidade máxima de lotação |
| cod_modelo | string(6) | não | Código marca modelo |
| motor | string(21) | não | Número do motor |
| peso_bruto_veic | string(9) | não | Peso bruto |
| peso_liquido_veic | string(9) | não | Peso líquido |
| potencia | string(4) | não | Potência motor |
| serie_veic | string(9) | não | Série do veículo |
| tipo_comb | string(2) | não | Tipo de combustível Pode ser: 01 Álcool, 02 Gasolina, 03 Diesel, 04 Gasogênio, 05 Gás Metano, 06 Elétrico/Fonte Interna, 07 Elétrico/Fonte Externa, 08 Gasolina/Gás Natural Combustível, 09 Álcool/Gás Natural Combustível, 10 Diesel/Gás Natural Combustível, 11 Vide Campo Observação, 12 Álcool/Gás Natural Veicular, 13 Gasolina/Gás Natural Veicular, 14 Diesel/Gás Natural Veicular, 15 Gás Natural Veicular, 16 Álcool/Gasolina, 17 Gasolina/Álcool/GNV, 18 Gasolina/Elétrico, 19 Gasolina/Álcool/Elétrico, 20 Gás Natural Liquefeito, 21 Diesel/Elétrico, 22 Híbrido, 23 Híbrido Plug-in, 24 Elétrico, 25 Célula Combustível, 26 Híbrido/Gás Natural Veicular, 27 Etanol/Elétrico. |
| tipo_oper | string(1) | não | Tipo da operação 0 - Outros, 1 - Venda concessionária, 2 - Faturamento direto para consumidor final, 3 - Venda direta para grandes consumidores (frotista, governo e similares). |
| tipo_pintura | string(1) | não | Tipo de pintura |
| tipo_restricao | string(1) | não | Restrição 0 - Não há, 1 - Alienação fiduciária, 2 - Arrendamento mercantil, 3 - Reserva de domínio, 4 - Penhor de veículos, 9 - Outras. |
| tipo_veic | string(2) | não | Tipo de veículo de acordo com a tabela RENAVAM Pode ser: 02 Ciclomoto, 03 Motoneta, 04 Motociclo, 05 Triciclo, 06 Automóvel, 07 Microônibus, 08 Ônibus, 10 Reboque, 11 Semirreboque, 13 Caminhoneta, 14 Caminhão, 17 C. Trator, 18 TR Rodas, 19 TR Esteiras, 20 TR Mistos, 21 Quadriciclo, 22 ESP / Ônibus, 23 Misto / CAM, 24 Carga/CAM, 25 Utilitário, 26 Motor-casa. |
| cond_vin | string(1) | não | Condição do VIN R - Remarcado, N - Normal. |

### videos

Lista de videos do produto.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| url_video | text | não | URL do Video do produto. |

### videosArray

Este parâmetro é um array do tipo videos

Lista de videos
