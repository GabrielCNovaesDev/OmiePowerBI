# Cenário de Impostos — `CenariosImpostos`

> Fonte: https://app.omie.com.br/api/v1/geral/cenarios/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › Cadastros Auxiliares
- **Descrição:** Lista os Cenários de Impostos
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/cenarios/`
- **Versão:** v1
- **Métodos:** `ListarCenarios`, `ListarImpostosCenario`

## Métodos

### ListarCenarios

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cenariosListarRequest | [cenariosListarRequest](#cenarioslistarrequest) | ListarCenarios Request |

**Retorno:** cenariosListarResponse — ListarCenarios Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 20,
"cNome": ""
}
```

### ListarImpostosCenario

| Parâmetro | Tipo | Descrição |
|---|---|---|
| cenariosImpostosListarRequest | [cenariosImpostosListarRequest](#cenariosimpostoslistarrequest) | ListarImpostosCenario Request |

**Retorno:** cenariosImpostosListarResponse — ListarImpostosCenario Response

Exemplo de `param`:

```json
{
"codigo_cliente_integracao": "CLI00001",
"consumo_final": "N",
"codigo_produto_integracao": "PRD00001",
"codigo_cenario": 152055
}
```

## Tipos

### cenariosEncontrados

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigo | integer | não | Código do Cenário de Impostos. É o valor a informar em codigo_cenario no ListarImpostosCenario. |
| cNome | string(50) | não | Nome do Cenário de Impostos. |
| padrao | boolean | não | Indica se o Cenário de Impostos é padrão. Quando o cenário não é informado na consulta de impostos, o cenário padrão tem preferência na escolha automática. |
| industria | string(1) | não | Indica se o cenário se aplica a Indústria. Na escolha automática do cenário, só entram os cenários marcados para o tipo de atividade do cliente. |
| comercioVarejista | string(1) | não | Indica se o Cenário de Impostos se aplica ao Comércio (Varejista). Na escolha automática do cenário, só entram os cenários marcados para o tipo de atividade do cliente. |
| comercioAtacadista | boolean | não | Indica se o Cenário de Impostos se aplica ao Comércio (Atacadista). Na escolha automática do cenário, só entram os cenários marcados para o tipo de atividade do cliente. |
| prestadorServico | boolean | não | Indica se o Cenário de Impostos se aplica a Prestação de Serviço. Na escolha automática do cenário, só entram os cenários marcados para o tipo de atividade do cliente. |
| construcaoCivil | boolean | não | Indica se o Cenário de Impostos se aplica a Construção Civil. Na escolha automática do cenário, só entram os cenários marcados para o tipo de atividade do cliente. |
| inativo | string(1) | não | Indica se o cenário está inativo [S/N]. Cenário inativo nunca é escolhido automaticamente. |
| dInc | string(10) | não | Data de Inclusão. |
| hInc | string(8) | não | Hora de inclusão. |
| uInc | string(10) | não | Código do usuário que realizou a inclusão. |
| dAlt | string(10) | não | Data de alteração. |
| hAlt | string(8) | não | Hora de alteração. |
| uAlt | string(10) | não | Código do usuário que realizou a alteração. |

### cenariosEncontradosArray

Este parâmetro é um array do tipo cenariosEncontrados

Lista de cenariosEncontrados

### cenariosImpostosListarRequest

ListarImpostosCenario Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_cliente_omie | integer | não | Código interno de identificação do cliente. Vem do cadastro do cliente, qualquer que tenha sido o código usado na busca. |
| codigo_cliente_integracao | string(60) | não | Código de Integração par ao cliente. Vem do cadastro do cliente, qualquer que tenha sido o código usado na busca. |
| consumo_final | string(1) | não | Indicação se a operação é uma venda para consumo final. Devolve o valor enviado em consumo_final. |
| codigo | string(60) | não | É o código do produto que é exibido na tela do Omie. Ele pode ser alterado a qualquer momento. Vem do cadastro do produto, qualquer que tenha sido o código usado na busca. |
| codigo_produto | integer | não | (Código interno utilizado apenas na API). Esse código não aparece na tela do Omie. Utilize esse código para identificar um produto via API, para obter uma melhor performance. Vem do cadastro do produto, qualquer que tenha sido o código usado na busca. |
| codigo_produto_integracao | string(60) | não | Código de integração do produto. (Utilizado para integração via API) Esse código não aparece na tela do Omie. Vem do cadastro do produto, qualquer que tenha sido o código usado na busca. |
| codigo_cenario | integer | não | Código do Cenário de Impostos. Cenário usado no cálculo: o informado ou o escolhido automaticamente. |

### cenariosImpostosListarResponse

ListarImpostosCenario Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_empresa | integer | não | Código interno identificador da Empresa. |
| codigo_cenario | integer | não | Código do Cenário de Impostos. Cenário usado no cálculo: o informado ou o escolhido automaticamente. |
| codigo_cliente_omie | integer | não | Código interno de identificação do cliente. Vem do cadastro do cliente, qualquer que tenha sido o código usado na busca. |
| codigo_cliente_integracao | string(60) | não | Código de Integração par ao cliente. Vem do cadastro do cliente, qualquer que tenha sido o código usado na busca. |
| codigo_produto | integer | não | (Código interno utilizado apenas na API). Esse código não aparece na tela do Omie. Utilize esse código para identificar um produto via API, para obter uma melhor performance. Vem do cadastro do produto, qualquer que tenha sido o código usado na busca. |
| codigo_produto_integracao | string(60) | não | Código de integração do produto. (Utilizado para integração via API) Esse código não aparece na tela do Omie. Vem do cadastro do produto, qualquer que tenha sido o código usado na busca. |
| codigo | string(60) | não | É o código do produto que é exibido na tela do Omie. Ele pode ser alterado a qualquer momento. Vem do cadastro do produto, qualquer que tenha sido o código usado na busca. |
| ncm | string(13) | não | NCM do produto utilizado na pesquisa. |
| consumo_final | string(1) | não | Indicação se a operação é uma venda para consumo final. Devolve o valor enviado em consumo_final. |
| uf_cliente | string(2) | não | Estado onde o cliente está localizado. Vem do cadastro do cliente; cliente sem UF é recusado. |
| uf_empresa | string(2) | não | Estado onde a Empresa está localizada. Vem do cadastro da empresa; empresa sem UF é recusada. |
| cnae_cliente | string(7) | não | CNAE do cliente. |
| contribuinte_cliente | string(1) | não | Indicativo se o cliente é contribuinte. |
| impostos | impostos | não | Impostos do cenário fiscal para o produto e cliente. Pode vir vazio quando não é possível obter as regras do cenário para o produto e o cliente. |

### cenariosListarRequest

ListarCenarios Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Página retornada. |
| nRegPorPagina | integer | não | Registros por página, até 100. Padrão 100; valor acima de 100 passa a 100. |
| cNome | string(50) | não | Nome do Cenário de Impostos. |

### cenariosListarResponse

ListarCenarios Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer | não | Página retornada. |
| nTotPaginas | integer | não | Total de páginas para o filtro informado. |
| nRegistros | integer | não | Quantidade de cenários nesta página. |
| nTotRegistros | integer | não | Total de cenários que atendem ao filtro. |
| cenariosEncontrados | cenariosEncontradosArray | não | Lista de Cenários de Impostos encontrados. |

### impostos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cfop | string(10) | não | CFOP - Código Fiscal da Operação Fiscal configurado. Vem vazio quando o CFOP do cenário não é de venda, remessa, industrialização ou transferência. |
| inf_adicional_item | text | não | Informação adicional para o item no documento fiscal. Pode juntar os textos de várias regras do cenário, separados por quebra de linha. |
| inf_adicional_nf | text | não | Informação adicional para o documento fiscal. Pode juntar os textos de várias regras do cenário, separados por quebra de linha. |
| nao_gera_conta_receb | string(1) | não | Indica que não deve gerar conta a receber para o item. |
| nao_mov_estoque | string(1) | não | Indica que não deve movimentar estoque. |
| cst_icms | string(2) | não | Código da Situação Tributária para o ICMS. |
| modalidade_bc_icms | string(1) | não | Modalidade da base de cálculo para o ICMS. |
| reducao_bc_icms | decimal | não | Redução da base de cálculo de ICMS. |
| aliquota_icms | decimal | não | Alíquota de ICMS. |
| perc_diferimento_icms | decimal | não | Percentual de Diferimento de ICMS. |
| motivo_desoneracao_icms | string(2) | não | Motivo da Desoneração do ICMS. |
| perc_fcp_icms | decimal | não | Percentual para o Fundo de Combate a Pobreza para o ICMS. |
| csosn | string(3) | não | CSOSN - Código da Situação da Operação do Simples Nacional. |
| aliquota_icms_simples | decimal | não | Alíquota para cálculo do crédito do ICMS por empresa do Simples Nacional. |
| modalidade_bc_st | string(1) | não | Modalidade de cálculo para a base do ICMS-ST. |
| margem_st | decimal | não | Margem de Valor Agregado para base de cálculo do ICMS-ST. Vem 0 na venda a consumidor final quando zera_mva_cf é S. |
| aliquota_st | decimal | não | Alíquota do ICMS-ST. |
| aliquota_icms_op | decimal | não | Alíquota do ICMS da operacação própria, para cálculo do ICMS-ST. |
| carga_media_mt | decimal | não | Carga média para cálculo do ICMS-ST. |
| reducao_bc_st | decimal | não | Redução da base de cálculo do ICMS-ST. |
| zera_mva_cf | string(1) | não | Indica que deve zerar o MVA na venda para consumo final. Com S e consumo_final igual a S, margem_st vem 0. |
| id_pauta_icms | integer | não | Código identificador do cadastro da pauta de ICMS. A pauta não se aplica na venda a consumidor final; nesse caso vem 0. |
| valor_pauta_icms | decimal | não | Valor da Pauta do ICMS-ST. A pauta não se aplica na venda a consumidor final; nesse caso vem 0. |
| perc_fcp_st | decimal | não | Percentual para o Fundo de Combate a Pobreza relativa ao ICMS-ST. |
| al_icms_interes_destino | decimal | não | Alíquota para o ICMS interestadual para o estado de destino. |
| al_icms_interestadual | decimal | não | Alíquota do ICMS próprio utilizada para o cálculo do ICMS interestadual. |
| al_icms_interes_fcp | decimal | não | Alíquota para o fundo de combate a pobreza para o estado destino relativo ao ICMS Interestadual. |
| al_icms_interes_partilha | decimal | não | Percentual de partilha do ICMS Interestadual. |
| cst_ipi | string(2) | não | Código da Situação Tributária para o IPI. |
| tipo_calculo_ipi | string(1) | não | Tipo de cálculo para o IPI. |
| reducao_bc_ipi | decimal | não | Redução de base de cálculo para o IPI. |
| aliquota_ipi | decimal | não | Alíquota do IPI. |
| valor_trib_ipi | decimal | não | Valor tributável de IPI por unidade. |
| enq_ipi | string(3) | não | Enquadramento do IPI. |
| cst_pis | string(2) | não | Código da Situação Tributária do PIS. |
| tipo_calculo_pis | string(1) | não | Tipo do Cálculo do PIS. |
| reducao_bc_pis | decimal | não | Redução de base de cálculo do PIS. |
| aliquota_pis | decimal | não | Alíquota de PIS. |
| valor_trib_pis | decimal | não | Valor tributável de PIS por unidade. |
| margem_pis_st | decimal | não | Margem de cálculo para PIS-ST. |
| aliquota_pis_st | decimal | não | Alíquota de PIS-ST. |
| tipo_calculo_pis_st | string(1) | não | Tipo de Cálculo para o PIS-ST. |
| valor_trib_pis_st | decimal | não | Valor tributado de PIS-ST por unidade. |
| cst_cofins | string(2) | não | Código da Situação Tributária da COFINS. |
| tipo_calculo_cofins | string(1) | não | Tipo do cálculo de COFINS. |
| reducao_bc_cofins | decimal | não | Percentual de Redução de base de cálculo para COFINS. |
| aliquota_cofins | decimal | não | Alíquota para o cálculo de COFINS. |
| valor_trib_cofins | decimal | não | Valor tributado de COFINS por unidade. |
| margem_cofins_st | decimal | não | Margem de Valor agregado para o cálculo do COFINS-ST. |
| aliquota_cofins_st | decimal | não | Alíquota para o cálculo de COFINS-ST. |
| tipo_calculo_cofins_st | string(1) | não | Tipo de cálculo para o COFINS-ST. |
| valor_trib_cofins_st | decimal | não | Valor tributário de COFINS-ST por unidade. |
| cst_ibs_cbs | string(3) | não | Código de Situação Tributária do IBS e CBS. |
| class_trib | string(6) | não | Código de Classificação Tributária (cClassTrib) do IBS e CBS. |
| aliquota_ibs_uf | decimal | não | Alíquota do IBS de competência das UF. |
| perc_dif_ibs_uf | decimal | não | Percentual do Diferimento - IBS UF. |
| perc_red_ibs_uf | decimal | não | Percentual da redução de alíquota do cClassTrib - IBS UF. |
| aliquota_ibs_mu | decimal | não | Alíquota do IBS de competência do Município. |
| perc_dif_ibs_mu | decimal | não | Percentual do diferimento - UBS Município. Percentual do diferimento do IBS de competência do Município. |
| perc_red_ibs_mu | decimal | não | Percentual da redução de alíquota do cClassTrib - IBS Município. |
| aliquota_cbs | decimal | não | Alíquota da CBS. |
| perc_dif_cbs | decimal | não | Percentual do diferimento - CBS. |
| perc_red_cbs | decimal | não | Percentual da redução de alíquota do cClassTrib - CBS. |
| cst_reg_ibs_cst | string(3) | não | Código da Situação Tributária Regular do IBS e CBS. |
| class_trib_reg | string(6) | não | Código de Classificação Tributária Regular do IBS e CBS. |
| aliquota_reg_ibs_uf | decimal | não | Valor da alíquota Regular do IBS da UF. |
| aliquota_reg_ibs_mu | decimal | não | Valor da alíquota Regular do IBS do Município. |
| aliquota_reg_cbs | decimal | não | Valor da alíquota Regular da CBS. |
| tipo_cred_prez | string(1) | não | Tipo de classificação para o cálculo do crédito presumido na Zona Franca de Manaus (Art. 450). |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
