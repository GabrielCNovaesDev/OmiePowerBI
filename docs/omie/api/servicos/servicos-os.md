# Ordens de Serviço — `OrdemServico`

> Fonte: https://app.omie.com.br/api/v1/servicos/os/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Serviços e NFS-e
- **Descrição:** Cria/edita/consulta uma ordem de serviço
- **Endpoint:** `POST https://app.omie.com.br/api/v1/servicos/os/`
- **Versão:** v1
- **Métodos:** `AlterarOS`, `ConsultarOS`, `ExcluirOS`, `IncluirOS`, `ListarOS`, `StatusOS`, `TrocarEtapaOS`

## Métodos

### AlterarOS

| Parâmetro | Tipo | Descrição |
|---|---|---|
| osCadastro | [osCadastro](#oscadastro) | ConsultarOS Response |

**Retorno:** osStatus — ExcluirOS Response

Exemplo de `param`:

```json
{
"Cabecalho": {
"nCodOS": "1790776458",
"cCodParc": "999",
"cEtapa": "20",
"dDtPrevisao": "30/09/2026",
"nCodCli": 2485994,
"nQtdeParc": 7
},
"Departamentos": [],
"Email": {
"cEnvBoleto": "N",
"cEnvLink": "N",
"cEnviarPara": "teste@omie.com.br"
},
"InformacoesAdicionais": {
"cCidPrestServ": "SAO PAULO (SP)",
"cCodCateg": "1.01.02",
"cDadosAdicNF": "OS incluida via API de teste 72628",
"nCodCC": 11850365
},
"ServicosPrestados": [
{
"cCodServLC116": "7.07",
"cCodServMun": "01015",
"cDadosAdicItem": "Serviços prestados",
"cDescServ": "Serviço prestado 001",
"cRetemISS": "N",
"cTribServ": "01",
"impostos": {
"cRetemIRRF": "S",
"cRetemPIS": "S",
"nAliqCOFINS": 0,
"nAliqCSLL": 0,
"nAliqIRRF": 15,
"nAliqISS": 3,
"nAliqPIS": 4.5
},
"nQtde": 3,
"nValUnit": 1000
},
{
"impostos": {
"cRetemIRRF": "S",
"cRetemPIS": "S",
"nAliqIRRF": 15,
"nAliqISS": 3,
"nAliqPIS": 4.5
},
"nCodServico": 2342423,
"nQtde": 12,
"nValUnit": 35
}
]
}
```

### ConsultarOS

| Parâmetro | Tipo | Descrição |
|---|---|---|
| osChave | [osChave](#oschave) | ConsultarOS Request |

**Retorno:** osCadastro — ConsultarOS Response

Exemplo de `param`:

```json
{
"cCodIntOS": "",
"nCodOS": 0,
"cNumOS": ""
}
```

### ExcluirOS

| Parâmetro | Tipo | Descrição |
|---|---|---|
| osChave | [osChave](#oschave) | ConsultarOS Request |

**Retorno:** osStatus — ExcluirOS Response

Exemplo de `param`:

```json
{
"cCodIntOS": "",
"nCodOS": 0,
"cNumOS": ""
}
```

### IncluirOS

| Parâmetro | Tipo | Descrição |
|---|---|---|
| osCadastro | [osCadastro](#oscadastro) | ConsultarOS Response |

**Retorno:** osStatus — ExcluirOS Response

Exemplo de `param`:

```json
{
"Cabecalho": {
"cCodIntOS": "1790776458",
"cCodParc": "999",
"cEtapa": "20",
"dDtPrevisao": "30/09/2026",
"nCodCli": 2485994,
"nQtdeParc": 7
},
"Caracteristicas": [
{
"cNome": "Tipo de atendimento",
"cConteudo": "Presencial"
}
],
"Departamentos": [],
"Email": {
"cEnvBoleto": "N",
"cEnvLink": "N",
"cEnviarPara": "teste@omie.com.br"
},
"InformacoesAdicionais": {
"cCidPrestServ": "SAO PAULO (SP)",
"cCodCateg": "1.01.02",
"cDadosAdicNF": "OS incluida via API de teste 79056",
"nCodCC": 11850365
},
"ServicosPrestados": [
{
"cCodServLC116": "7.07",
"cCodServMun": "01015",
"cDadosAdicItem": "Serviços prestados",
"cDescServ": "Serviço prestado 001",
"cRetemISS": "N",
"cTribServ": "01",
"impostos": {
"cRetemIRRF": "S",
"cRetemPIS": "S",
"nAliqCOFINS": 0,
"nAliqCSLL": 0,
"nAliqIRRF": 15,
"nAliqISS": 3,
"nAliqPIS": 4.5,
"cCstPIS": "01",
"nAliqApuPIS": 1.65,
"cCstCOFINS": "01",
"nAliqApuCOFINS": 7.6
},
"nQtde": 3,
"nValUnit": 1000
},
{
"impostos": {
"cRetemIRRF": "S",
"cRetemPIS": "S",
"nAliqIRRF": 15,
"nAliqISS": 3,
"nAliqPIS": 4.5
},
"nCodServico": 2342423,
"nQtde": 12,
"nValUnit": 35
}
]
}
```

### ListarOS

| Parâmetro | Tipo | Descrição |
|---|---|---|
| osListarRequest | [osListarRequest](#oslistarrequest) | ListarOS Request |

**Retorno:** osListarResponse — ListarOS Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 50,
"apenas_importado_api": "N"
}
```

### StatusOS

| Parâmetro | Tipo | Descrição |
|---|---|---|
| osStatusRequest | [osStatusRequest](#osstatusrequest) | StatusOS Request |

**Retorno:** osStatusResponse — StatusOS Response

Exemplo de `param`:

```json
{
"cCodIntOS": "",
"nCodOS": 0
}
```

### TrocarEtapaOS

| Parâmetro | Tipo | Descrição |
|---|---|---|
| osTrocarEtapaRequest | [osTrocarEtapaRequest](#ostrocaretaparequest) | TrocarEtapaOS Request |

**Retorno:** osTrocarEtapaResponse — TrocarEtapaOS Response

Exemplo de `param`:

```json
{
"cCodIntOS": "",
"nCodOS": 0,
"cNumOS": "",
"cEtapa": ""
}
```

## Tipos

### Cabecalho

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntOS | string(60) | não | Código de Integração da OS. Obrigatório na inclusão. |
| nCodOS | integer | não | Código da Ordem de Serviço |
| cNumOS | string(15) | não | Número da Ordem de Serviço (Conforme visualizada em tela pelo cliente) |
| cCodIntCli | string(60) | não | Código de Integração do Cliente |
| nCodCli | integer | não | Código do Cliente |
| dDtPrevisao | string(10) | não | Data de Previsão |
| cEtapa | string(2) | não | Código da etapa do processo, sendo: 10 - Primeira coluna 20 - Segunda coluna 30 - Terceira coluna 40 - Quarta coluna 50 - Faturar |
| nCodVend | integer | não | Código do Vendedor |
| nQtdeParc | integer | não | Quantidade de Parcelas |
| cCodParc | string(3) | não | Código da parcela/Condição de pagamento. Utilize a tag "nCodigo" do método "ListarFormasPagVendas" da API /api/v1/produtos/formaspagvendas/ para obter essa informação. O código "999" é o único que permite uma definição de forma de pagamento customizada. Caso você escolha essa opção, deve também informar a tag "qtde_parcelas" e a estrutura "lista_parcelas". Alguns dos valores disponíveis são: "000" - A Vista "A03" - Para 3 dias "A05" - Para 5 dias "A07" - Para 7 dias "A08" - Para 8 dias "A09" - Para 9 dias "A10" - Para 10 dias "A13" - Para 13 dias "A14" - Para 14 dias "A15" - Para 15 dias "A17" - Para 17 dias "A20" - Para 20 dias "A21" - Para 21 dias "A25" - Para 25 dias "A26" - Para 26 dias "A28" - Para 28 dias "A35" - Para 35 dias "A36" - Para 36 dias "A40" - Para 40 dias "A42" - Para 42 dias "A45" - Para 45 dias "A50" - Para 50 dias "A56" - Para 56 dias "A60" - Para 60 dias "A70" - Para 70 dias "A75" - Para 75 dias "A90" - Para 90 dias "A98" - Para 98 dias "B20" - Para 120 dias "001" - 1 Parcela (para 30 dias) "002" - 2 Parcelas "003" - 3 Parcelas "004" - 4 Parcelas "005" - 5 Parcelas "006" - 6 Parcelas "007" - 7 Parcelas "010" - 10 Parcelas "012" - 12 Parcelas "024" - 24 Parcelas "036" - 36 Parcelas "048" - 48 Parcelas "S01" - 30/60 "S02" - 45/60 "S03" - 21/28/35 "S04" - 21/28/35/42 "S05" - 28/35/42 "S06" - 28/35/42/49 "S07" - 30/45/60/75/90 "S08" - 25/56 "S09" - 30/45 "S10" - 28/56 "S11" - 10/30/60 "S12" - 15/30/60 "S13" - 28/35 "S14" - 7/14/21 "S15" - 10/30/60/90 "S16" - 60/90/120 "S17" - 45/60/90 "S18" - 30/60/90 "S19" - 14/21 "S20" - 7/14 "S21" - 14/21/28 "S22" - 45/75 "S23" - 30/45/60 "S24" - 3/20/40 "S25" - 30/60/90/120 "S26" - 21/28 "S27" - a Vista/15 "S28" - a Vista/30 "S29" - a Vista/30/60 "S30" - a Vista/30/60/90 "S31" - a Vista/30/60/90/120/150 "S41" - 28/42/56 "S32" - 15/45/75 "S33" - 14/28/42 "S34" - 14/21/28/35/42 "S35" - 30/42/54/66/78/90 "S36" - 14/21/28/35 "S37" - 28/42 "S38" - 30/45/60 "S39" - 35/42/49/56 "S40" - 28/42/56/70 "S42" - 30/40/50/60 "S43" - 30/50/70/90 "S44" - 14/28 "S45" - 45/60/75/90 "S46" - a Vista/30/60/90/120 "S47" - a vista/20/40/60 "S48" - 21/42 "S49" - 15/30/45 "S50" - 14/42 "S51" - 21/35 "S52" - 28/56/84 "S53" - 28/42/56/70/84 "S54" - a Vista/30/45 "S55" - 21/45 "S56" - a Vista/28 "S57" - a Vista/60/90 "S58" - 35/45/55 "S59" - 28/35/42/56 "S60" - 30/45/60/75 "S61" - 28/35/42/49/56 "S62" - 40/70/100 "S63" - 42/56 "S64" - a Vista/28/35 "S65" - 35/42 "S66" - 20/40 "S67" - a Vista/28/35/42 |
| cDescParc | string(30) | não | Descrição da parcela. Utilizado apenas para retorno do método "ConsultarOS". |
| nValorTotal | decimal | não | Valor total da Ordem de Serviço. Não deve ser informado na inclusão ou alteração. Campo calculado automaticamente. |
| nValorTotalImpRet | decimal | não | Valor Total de Impostos Retidos |
| nCodCtr | integer | não | Código do Contrato. Ao informar esse campo será incluído ao contrato uma Ordem de Serviço adicional. Utilizado somente na Inclusão/Alteração. Utilize a tag "nCodCtr" do método "ListarContrato" da API /api/v1/servicos/contrato/ para obter essa informação |

### Caracteristicas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cConteudo | string(7000) | não | Conteúdo da Característica. Para característica com valores pré-definidos, informe um dos valores cadastrados (sem diferenciar maiúsculas). Obrigatório (vazio é recusado, inclusive no AlterarOS). No AlterarOS, as características não enviadas não são alteradas. |
| cNome | string(70) | não | Nome da característica, como cadastrado nas características da Ordem de Serviço. Usado para identificar a característica quando "nIdCampo" não for informado (sem diferenciar maiúsculas). |
| nIdCampo | integer | não | Id do campo característica. Retornado no ConsultarOS e no ListarOS (com "cExibirCaracteristicas" igual a "S"). |
| nIdCaracteristica | integer | não | ID da Característica na OS. Somente retorno: é gerado na inclusão e ignorado na requisição. |

### CaracteristicasArray

Este parâmetro é um array do tipo Caracteristicas

Lista de Caracteristicas

### Configuracoes

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cServicoSemCodFiscal | text | não | Indica se o serviço não precisa de código municipal (sim/não) |

### DeducoesIss

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cFormaDeducao | string(1) | não | Tipo de dedução. Informe 'P' para Percentual ou 'V' para Valor. |
| nPercDeducao | decimal | não | Percentual de dedução. |
| nValorDeducao | decimal | não | Valor das deduções do item. Utilizado apenas nos métodos de Consulta/Listagem. |
| cTipoDeduducao | string(1) | não | Tipo da Dedução. Informe '1' para Materiais ou 2 para Sub-Empreitada |
| cNFReferencia | string(20) | não | Nota Fiscal de Referência. |
| cCnpjFornecedor | string(20) | não | CPF ou CNPJ do Fornecedor |
| nValorTotNfRef | decimal | não | Valor total NF de Referência |
| nQuantMateriais | decimal | não | Quantidade de Material |
| cDescMateriais | string(100) | não | Descrição do material. |

### DeducoesIssArray

Este parâmetro é um array do tipo DeducoesIss

Lista de DeducoesIss

### Departamentos

Dados da Aba "Departamentos" do Pedido de Venda.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodDepto | string(40) | não | ID do Departamento. Informação localizada na Aba "Departamentos" do Pedido de Venda. Utilize a tag "codigo" do método "ListarDepatartamentos" da API /api/v1/geral/departamentos/ para obter essa informação. |
| nPerc | decimal | não | Percentual de Rateio. Informação localizada na Aba "Departamentos" do Pedido de Venda. |
| nValor | decimal | não | Valor do Rateio. Informação localizada na Aba "Departamentos" do Pedido de Venda. |
| nValorFixo | string(1) | não | Indica que o valor foi fixado na distribuição do rateio. Informar "S" ou "N". Informação localizada na Aba "Departamentos" do Pedido de Venda. |

### DepartamentosArray

Este parâmetro é um array do tipo Departamentos

Lista de Departamentos

### DetalhesNfse

Detalhes da NFSE.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| Eventos | Eventos | não | Evento na Nfse. |
| cCidIncidencia | string(40) | não | Cidade da Incidência do ISS (aba "Prestação de Serviço" da OS). Aceita o mesmo formato de cCidPrestServ: "NOME DA CIDADE (UF)" ou o código IBGE com 7 dígitos. Quando não informada, cada layout de NFS-e usa a regra própria (em geral, a cidade da prestação). |

### Email

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cEnvRecibo | string(1) | não | Enviar um recibo de prestação de serviços (ao invés da NFS-e) |
| cEnvLink | string(1) | não | Enviar ao Cliente e-mail com o link do site da prefeitura para consultar a NFSe emitida. |
| cEnvBoleto | string(1) | não | Enviar ao cliente e-mail com os Boletos de Cobrança gerados pelo faturamento. É permitido somente o preenchimento de uma das tags "cEnvPix" ou "cEnvBoleto". |
| cEnvPix | string(1) | não | Enviar ao cliente e-mail com o PIX de Cobrança gerado pelo faturamento. É permitido somente o preenchimento de uma das tags "cEnvPix" ou "cEnvBoleto". |
| cEnviarPara | text | não | Utilizar os seguintes endereços de e-mail |
| cEnvViaUnica | string(1) | não | Enviar ao cliente Via Única (Notas Fiscais Modelos 21 e 22). Pode ser: S - Sim N - Não |

### Eventos

Evento na Nfse.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCidadeEvento | string(40) | não | Código da Cidade da Prestação de Serviços. |
| cCodPaisEvento | string(4) | não | Código do país do evento. |
| cEndExtEvento | string(255) | não | Endereço no Exterior do evento. A tag [cExtEvento] precisa ser preenchida como "S". |
| cBairroEvento | string(60) | não | Bairro do Evento. |
| cCepEvento | string(10) | não | CEP do Evento. |
| cEndEvento | string(60) | não | Endereço do envento. |
| cNumEndEvento | string(10) | não | Número do endereço do evento. |
| cUfEvento | string(2) | não | Estado do evento. |
| dDtIniEvento | text | não | Data de Início do Evento. |
| dDtFimEvento | text | não | Data Final do Evento. |
| cNomeEvento | string(60) | não | Nome do evento. |
| cComplEvento | string(40) | não | Completo do endereço do evento. |
| cCodAtivEvento | string(30) | não | Código de Atividade do evento. |
| cExtEvento | string(1) | não | Evento no Exterior S/N. |
| cCidadeExtEvento | string(60) | não | Cidade do evento no exterior. A tag [cExtEvento] precisa ser preenchida como "S". |

### InfoCadastro

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCancelada | string(1) | não | Ordem de Serviço cancelada? |
| cFaturada | string(1) | não | Ordem de Serviço faturada com sucesso? |
| cAmbiente | string(1) | não | Ambiente de emissão da NFS-e. Pode ser: H - Homologação P - Produção |
| dDtInc | string(10) | não | Data de Inclusão da Ordem de Serviço |
| cHrInc | string(8) | não | Hora de inclusão da Ordem de Serviço |
| uInc | string(10) | não | Usuário da Inclusão. Não deve ser informado na Inclusão/Alteração. |
| dDtAlt | string(10) | não | Data de Alteração da Ordem de Serviço |
| cHrAlt | string(8) | não | Hora de Alteração da Ordem de Serviço |
| uAlt | string(10) | não | Usuário da Alteração. Não deve ser informado na Inclusão/Alteração. |
| dDtFat | string(10) | não | Data de Faturamento |
| cHrFat | string(8) | não | Hora do Faturamento |
| dDtCanc | string(10) | não | Data de Cancelamento |
| cHrCanc | string(8) | não | Hora do Cancelamento |
| cOrigem | string(3) | não | Origem da Ordem de Serviço |

### InformacoesAdicionais

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodCateg | string(20) | não | Categoria |
| nCodCC | integer | não | Código da Conta Corrente |
| cNumPedido | string(30) | não | Número do Pedido do Cliente |
| cNumContrato | string(20) | não | Número do Contrato de Venda |
| cContato | string(100) | não | Contato |
| cDadosAdicNF | text | não | Dados Adicionais da Nota Fiscal |
| cCodObra | string(15) | não | Código da Obra |
| cCodART | string(20) | não | Código ART |
| nCodProj | integer | não | Código do Projeto |
| cCidPrestServ | string(40) | não | Cidade da Prestação do Serviço |
| dDataRps | string(10) | não | Data da RPS |
| cNumRecibo | string(10) | não | Número do Recibo gerado. (Gerado automaticamente. Se informado na inclusão será ignorado). |
| cUsoConsumo | string(1) | não | Uso e consumo pessoal. |
| nIdDestinatario | integer | não | ID Cliente para o Destinatário. |
| DetalhesNfse | DetalhesNfse | não | Detalhes da NFSE. |

### ListaRpsNfse

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nLote | integer | não | Número do Lote de Envio da RPS |
| cStatusLote | string(3) | não | Código do status do lote enviado para a prefeitura. Pode ser: 001 - Aguardando envio para a prefeitura. 002 - Enviado para a prefeitura, aguardando processamento. 003 - Processado com erro. 004 - Processado com sucesso. 005 - Cancelado com sucesso. |
| cProtocolo | string(50) | não | Número do protocolo do envio do lote. |
| nRps | string(10) | não | Número do Recibo Provisório de Serviços (RPS). |
| cStatusRps | string(3) | não | Código do status da RPS. Pode ser: 001 - Aguardando envio para a prefeitura. 002 - Enviado para a prefeitura, aguardando processamento. 003 - Processado com erro. 004 - Processado com sucesso. 005 - Cancelado com sucesso. |
| nNfse | string(20) | não | Número da NFS-e gerada. |
| cCodVerif | string(50) | não | Código de Verificação da NFS-e gerada. |
| cCNPJ | string(14) | não | CNPJ do Prestador |
| cInscrMunicipal | integer | não | Inscrição Municipal do Prestador |
| mensagens | mensagensArray | não | Mensagens de comunicação com a Prefeitura |
| xml_distr | text | não | XML de distribuição da NF-e |
| danfe | text | não | Link para o DANFE da NF-e gerada. |
| cUrlNfse | text | não | Link para obter a NFS-e na prefeitura. |
| cUrlPdfDemo | text | não | Link para obter o PDF do Demonstrativo da NFS-e. |
| cUrlPdfDest | text | não | Link para obter o PDF da nota do Destinatário. |
| cUrlRps | text | não | Link para obter a RPS. |

### ListaRpsNfseArray

Este parâmetro é um array do tipo ListaRpsNfse

Lista de ListaRpsNfse

### Observacoes

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cObsOS | text | não | Observações da Ordem de Serviço. (Essas informação não serão exibidas na Nota Fiscal). |

### Parcelas

Permite que o parcelamento seja realizado de forma manual.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nParcela | integer | sim | Número da Parcela. Ex.: 1 para indicar a parcela 1, 2 para indicar a parcela 2. |
| dDtVenc | string(10) | não | Data de Vencimento da parcela. Ex: 01/02/2016 |
| nValor | decimal | não | Valor do Rateio. Informação localizada na Aba "Departamentos" do Pedido de Venda. |
| nPercentual | decimal | não | Percentual do valor da parcela. |
| nDias | integer | não | Número de dias até o vencimento. O preenchimento deste campo não é obrigatório. Ex: 28 para vencimento para 28 dias. |
| tipo_documento | string(5) | não | Tipo de Documento. Informação localizada na Aba "Parcelas" da Ordem de Serviço. Pode ser: 13S 13o. Salário 99999 Outros ACO Acordo ACOB Acordo - Boleto ACOT Acordo - Transferência ADI Adiantamento ANT Antecipação APL Aplicação APO Apólice APOR Aporte ASS Assinatura BIL Bilhete BOL Boleto BOLV Boleto à Vista BONUS Bonus CAP Capitalização CART Carteira CF Cupom Fiscal CHD Cheque Devolvido CHP Cheque Pré CHQ Cheque CHT Cheque de Terceiros CNT Crédito em Conta COB Cobrança COM Comissão CON Convênios CONC Cobrança de Concessionária COND Condicional CONS Consignado CONSO Consórcio CRC Cartão de Crédito CRD Cartão de Débito CRE Crediário CRP Cartão Pré-Pago CRT Cartão CRTO Cartório CTE CT-e CTR Contrato CUSJ Custos Judiciais DACTE DACTE DAE DAE DAJE DAJE DAM DAM DANFE DANFE DAR DAR DARE DARE DARJ DARJ DARM DARM DAS DAS DDA DDA DEB Débito em Conta DEBA Débito Automático DEP Depósito DEV Devolução DFE Documento Fiscal Equivalente DIN Dinheiro DLC Distribuição de Lucros DNF Documento não fiscal DNFSE DANFSE DOA Doação DOC DOC DPVAT DPVAT DRF DARF DUA DUA DUAM DUAM DUP Duplicata EMP Empréstimo ENC Encargos ETAR Estorno de Tarifa FAT Fatura FER Férias FIA Fiado FIN Financiamento FPGT Folha de Pagamento GAR Garantia GARE GARE GNRE GNRE GPS GPS GRCS GRCS GRCSU GRCSU GRF Guia de Recolhimento do FGTS GRU GRU GUIA Guia de Recolhimento HOL Holerite IMP Imposto INV Invoice IPTU IPTU IPVA IPVA JUROS Juros Limite MED Medição MULTA Multas MUTUO Mútuo NC Nota de Crédito ND Nota de Débito NF Nota Fiscal NF3E Nota Fiscal de Energia Elétrica Eletrônica NFA Nota Fiscal de Abastecimento NFC Nota Fiscal de Consumidor NFCE Nota Fiscal de Consumidor Eletrônica NFD Nota Fiscal de Devolução NFE Nota Fiscal Eletrônica NFEE Nota Fiscal Energia Elétrica NFS Nota Fiscal de Serviço NFST Nota Fiscal de Telecomunicações NFSTM Nota Fiscal de Serviço Tomado PDD PDD PED Pedido PEN Pensão Alimentícia PER Permuta PIX Pix PROF Proforma Invoice PROL Pro-Labore PROT Protesto PROV Provisão REC Recibo REE Reembolso REND Rendimentos RES Resgate RET Rescisão Trabalhista RPA RPA SAN Sangria SAQ Saque SUP Suprimento TAR Tarifa TED TED TFE Taxa de Fiscalização de Estabelecimentos TIC Ticket TID Título Descontado TRA Transferência TRAV Transferência à Vista TRLAV Licenciamento TX Taxa VIST A Vista VOU Voucher WSITE Website Listagem completa disponível na API: /api/v1/ger |
| meio_pagamento | string(100) | não | Meio de Pagamento - Utilizado apenas para emissão de NFS-e (campo "tPag" do XML). Esse campo indica como a parcela da nota será paga. Informação localizada na Aba "Parcelas" da Ordem de Serviço. Caso informado na estrutura "informacoes_adicionais" grava o valor como padrão para todas as parcelas geradas na integração que não tiverem esse campo preenchido a partir da estrutura "parcela". Pode ser: 01 Dinheiro 02 Cheque 03 Cartão de Crédito 04 Cartão de Débito 05 Crédito Loja 10 Vale Alimentação 11 Vale Refeição 12 Vale Presente 13 Vale Combustível 15 Boleto Bancário 16 Depósito Bancário 17 Pagamento Instantâneo (PIX) 18 Transferência bancária, Carteira Digital 19 Programa de fidelidade, Cashback, Crédito Virtual. 90 Sem Pagamento 99 Outros Listagem completa disponível na API: /api/v1/geral/meiospagamento/ |
| nsu | string(100) | não | Número Sequencial Único NSU - Para identificar vendas por cartões ou TransactionID TID - Para identificar vendas de comercio eletrônico. |
| nao_gerar_boleto | string(1) | não | Não gerar boleto para esta parcela ao emitir a nota fiscal. Informe "S" para não gerar o boleto. O padrão é "N". Informação localizada na Aba "Parcelas" da Ordem de Serviço. |
| parcela_adiantamento | string(1) | não | Está é uma parcela de Adiantamento do Cliente. Informe "S" para indicar que é uma parcela de adiantamento. O padrão é "N". Informação localizada na Aba "Parcelas" da Ordem de Serviço. |
| categoria_adiantamento | string(20) | não | Código da Categoria para o Adiantamento. Será utilizada na conta a receber que representa o adiantamento desta parcela. Informação localizada na Aba "Parcelas" da Ordem de Serviço. |
| conta_corrente_adiantamento | integer | não | Conta Corrente de Adiantamento. Informação localizada na Aba "Parcelas" da Ordem de Serviço. |

### ParcelasArray

Este parâmetro é um array do tipo Parcelas

Lista de Parcelas

### ServicosPrestados

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodServico | integer | não | Código Interno do Serviço conforme cadastrado na tabela de serviços. Caso preenchido, irá assumir as informações do cadastro de serviço. Se não for preenchido, assumirá os valores informados na API. |
| cCodIntServico | string(60) | não | Código de Integração do Serviço conforme cadastrado na tabela de serviços. Caso preenchido, irá assumir as informações do cadastro de serviço. Se não for preenchido, assumirá os valores informados na API. |
| cTribServ | string(2) | não | Tipo de Tributação dos Serviços. Caso tenha informado a tag "nCodServico" o preenchimento passa a ser opcional e irá assumir o valor informado no cadastro do respectivo serviço. Valores pode variar de acordo com o município. Verifique a legislação da sua cidade para obter os tipos de tributação disponíveis. |
| cCodServMun | string(20) | não | Código do Serviço Municipal ou CNAE. Caso tenha informado a tag "nCodServico" o preenchimento passa a ser opcional e irá assumir o valor informado no cadastro do respectivo serviço. Valores pode variar de acordo com o município. Verifique a legislação da sua cidade para obter os códigos de serviço disponíveis. |
| cCodServLC116 | string(20) | não | Código do Serviço conforme Lei Complementar (LC 116). Caso tenha informado a tag "nCodServico" o preenchimento passa a ser opcional e irá assumir o valor informado no cadastro do respectivo serviço. Tabela única para todos os municípios. |
| nQtde | decimal | não | Quantidade de serviços. |
| nValUnit | decimal | não | Valor Unitário do serviço. Caso tenha informado a tag "nCodServico" o preenchimento passa a ser opcional e irá assumir o valor informado no cadastro do respectivo serviço. |
| cTpDesconto | string(1) | não | Tipo de Desconto. Pode ser: P - Percentual V - Valor |
| nValorDesconto | decimal | não | Valor do Desconto. |
| nAliqDesconto | decimal | não | Aliquota do Desconto. |
| nValorOutrasRetencoes | decimal | não | Valor de Outras Retenções. (Disponível apenas para cidades que oferecem esse recurso.) |
| nValorAcrescimos | decimal | não | Valor de Acréscimos e taxas. (Disponível apenas para cidades que oferecem esse recurso.) |
| cDescServ | text | não | Descrição dos Serviços. Caso tenha informado a tag "nCodServico" o preenchimento passa a ser opcional e irá assumir o valor informado no cadastro do respectivo serviço. |
| cRetemISS | string(1) | não | Retem ISS (S/N) |
| cDadosAdicItem | text | não | Dados adicionais do Item. |
| cNbs | string(9) | não | Código da Nomenclatura Brasileira de Serviços (NBS). Caso tenha informado a tag "nCodServico" irá assumir o valor informado no cadastro do respectivo serviço. |
| impostos | impostos | não | Dados do impostos do serviço. |
| DeducoesIss | DeducoesIssArray | não | Informe aqui as Deduções para o ISS. |
| cNaoGerarFinanceiro | string(1) | não | Não gerar conta a receber para este item. Informar "S" para não gerar movimento financeiro. Informar "N" para gerar movimento financeiro. |
| cCodCategItem | string(20) | não | Código da Categoria. |
| nSeqItem | integer | não | Sequencia do Item Deve ser preenchido com uma sequencia de 1 a 199. |
| nIdItem | integer | não | ID do Item da Ordem de Serviço. Não deve ser informado na inclusão. Pode ser informado na alteração para identificar o item. |
| cAcaoItem | string(1) | não | Ação a ser realizada na alteração do item. Pode ser: "A" - Alterar o item (padrão). "E" - Excluir o item. "I" - Incluir o item na alteração. |
| viaUnica | viaUnica | não | Informações referente ao serviço de NF modelo 21 ou 22. |
| cReembolso | string(1) | não | Identificação se o item é despesa reembolsável. |
| cCodigo | string(20) | não | Código do serviço. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. |

### ServicosPrestadosArray

Este parâmetro é um array do tipo ServicosPrestados

Lista de ServicosPrestados

### Tarefas

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodTarefa | integer | não | Código único da tarefa. |
| cCodIntTarefa | string cDescricao string 10(20) | não | Descrição da tarefa. |
| dData | text hHora string nCodDoc integer(5) | não | Id do documento vinculado a tarefa. Esse campo varia conforme a origem da tarefa. Ele permite vincular a tarefa a um documento específico, seja ele relacionado a uma oportunidade, contas a pagar, contas a receber, entre outros. Exemplo: Se a origem da tarefa for "pedido-compra", esse campo reflete o código do pedido de compra. Se a origem da tarefa for "contas-receber", esse campo reflete o código da conta a receber. |
| nCodUserAtb | integer | não | Código do usuário atribuído. |

### TarefasArray

Este parâmetro é um array do tipo Tarefas

Lista de Tarefas

### despesaReembolsavel

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodReemb | integer | não | ID do Reembolso. (Código interno utilizado apenas na API, utilizado somente na Alteração e Exclusão). Esse código não aparece na tela do Omie. Utilize esse código para identificar a despesa via API. |
| cAcaoReemb | string(1) | não | Pode ser: "A" - Alterar a despesa. "E" - Excluir a despesa. "I" - Incluir a despesa na alteração. |
| cDescReemb | string(200) | não | Descrição da despesa. |
| nValorReemb | decimal | não | Valor da despesa. |
| dDataReemb | string(10) | não | Data da despesa. |

### despesaReembolsavelArray

Este parâmetro é um array do tipo despesaReembolsavel

Lista de despesaReembolsavel

### despesasReembolsaveis

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodCategReemb | string(20) | não | Código da categoria para reembolso |
| despesaReembolsavel | despesaReembolsavelArray | não | Despesa reembolsável |

### filtrar_por_codigo

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodOS | integer | não | Código da Ordem de Serviço |
| cCodIntOS | string(60) | não | Código de Integração da OS. Obrigatório na inclusão. |

### filtrar_por_codigoArray

Este parâmetro é um array do tipo filtrar_por_codigo

Lista de filtrar_por_codigo

### impostos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cFixarISS | string(1) | não | Indica se o imposto foi alterado pelo usuário ou informado via importação de planilha ou API. Esse campo é preenchido automaticamente pelo Omie e não deve ser informado na inclusão/alteração. |
| nAliqISS | decimal | não | Alíquota de ISS. |
| nBaseISS | decimal | não | Base de Cálculo do ISS. Esse campo é calculado automaticamente pelo Omie e não deve ser informado na inclusão/alteração. |
| nTotDeducao | decimal | não | Valor de Dedução da Base de Cálculo. Por padrão, esse campo afeta a Base de Cálculo do ISS. Para atender a condições legais acordadas para cada munícipio pode afetar as Bases de Cálculos dos Impostos Federais também. Consulte a legislação do seu município. |
| nValorDeducao | decimal | não | Valor das deduções do item. Utilizado apenas nos métodos de Consulta/Listagem. |
| nValorISS | decimal | não | Valor do ISS. Esse campo é calculado automaticamente pelo Omie e não deve ser informado na inclusão/alteração. |
| cUtilizaValorImposto | string(1) | não | Indica se o valor informado para os Impostos Federais deverá ser mantido ao invés de ser recalculado a partir da alíquota. Assim: Caso seja informado "N", indica que valor do imposto deve ser calculado a partir da alíquota e base de cálculo. Caso seja informado "S", indica que o valor do imposto será mantido e a alíquota será recalculada a partir do valor do imposto e base de cálculo. |
| cFixarIRRF | string(1) | não | Indica se o imposto foi alterado pelo usuário ou informado via importação de planilha ou API. Esse campo é preenchido automaticamente pelo Omie e não deve ser informado na inclusão/alteração. |
| nAliqIRRF | decimal | não | Alíquota de IRRF. Para o cálculo do imposto o preenchimento é obrigatório caso a tag [cUtilizaValorImposto] seja diferente de "S". Lembre-se também de indicar se o imposto deve ser retido ou não na tag correspondente. |
| nValorIRRF | decimal | não | Valor do IRRF. Esse campo é calculado automaticamente pelo Omie e não deve ser informado na inclusão/alteração caso a tag [cUtilizarValorImposto] seja diferente de "S". Caso a tag [cUtilizarValorImposto] seja preenchida com "S", indicará que o valor informado deve ser preservado e que a respectiva alíquota deve ser calculada ao invés do valor do imposto. Nesse caso, o alíquota informada na tag correspondente será desprezada. |
| nValorDeducaoIRRF | decimal | não | Valor da dedução da base do IR. |
| cRetemIRRF | string(1) | não | Retém IRRF (S/N). Indica se o imposto deve ser retido ou não. |
| cFixarPIS | string(1) | não | Indica se o imposto foi alterado pelo usuário ou informado via importação de planilha ou API. Esse campo é preenchido automaticamente pelo Omie e não deve ser informado na inclusão/alteração. |
| nAliqPIS | decimal | não | Alíquota de PIS. Para o cálculo do imposto o preenchimento é obrigatório caso a tag [cUtilizaValorImposto] seja diferente de "S". Lembre-se também de indicar se o imposto deve ser retido ou não na tag correspondente. |
| nValorPIS | decimal | não | Valor do PIS. Esse campo é calculado automaticamente pelo Omie e não deve ser informado na inclusão/alteração caso a tag [cUtilizarValorImposto] seja diferente de "S". Caso a tag [cUtilizarValorImposto] seja preenchida com "S", indicará que o valor informado deve ser preservado e que a respectiva alíquota deve ser calculada ao invés do valor do imposto. Nesse caso, o alíquota informada na tag correspondente será desprezada. |
| cRetemPIS | string(1) | não | Retém PIS (S/N). Indica se o imposto deve ser retido ou não. |
| cFixarCOFINS | string(1) | não | Indica se o imposto foi alterado pelo usuário ou informado via importação de planilha ou API. Esse campo é preenchido automaticamente pelo Omie e não deve ser informado na inclusão/alteração. |
| nAliqCOFINS | decimal | não | Alíquota de COFINS. Para o cálculo do imposto o preenchimento é obrigatório caso a tag [cUtilizaValorImposto] seja diferente de "S". Lembre-se também de indicar se o imposto deve ser retido ou não na tag correspondente. |
| nValorCOFINS | decimal | não | Valor do COFINS. Esse campo é calculado automaticamente pelo Omie e não deve ser informado na inclusão/alteração caso a tag [cUtilizarValorImposto] seja diferente de "S". Caso a tag [cUtilizarValorImposto] seja preenchida com "S", indicará que o valor informado deve ser preservado e que a respectiva alíquota deve ser calculada ao invés do valor do imposto. Nesse caso, o alíquota informada na tag correspondente será desprezada. |
| cRetemCOFINS | string(1) | não | Retém COFINS (S/N). Indica se o imposto deve ser retido ou não. |
| cFixarCSLL | string(1) | não | Indica se o imposto foi alterado pelo usuário ou informado via importação de planilha ou API. Esse campo é preenchido automaticamente pelo Omie e não deve ser informado na inclusão/alteração. |
| nAliqCSLL | decimal | não | Alíquota de CSLL. Para o cálculo do imposto o preenchimento é obrigatório caso a tag [cUtilizaValorImposto] seja diferente de "S". Lembre-se também de indicar se o imposto deve ser retido ou não na tag correspondente. |
| nValorCSLL | decimal | não | Valor de CSLL. Esse campo é calculado automaticamente pelo Omie e não deve ser informado na inclusão/alteração caso a tag [cUtilizarValorImposto] seja diferente de "S". Caso a tag [cUtilizarValorImposto] seja preenchida com "S", indicará que o valor informado deve ser preservado e que a respectiva alíquota deve ser calculada ao invés do valor do imposto. Nesse caso, o alíquota informada na tag correspondente será desprezada. |
| cRetemCSLL | string(1) | não | Retém CSLL (S/N). Indica se o imposto deve ser retido ou não. |
| cFixarINSS | string(1) | não | Indica se o imposto foi alterado pelo usuário ou informado via importação de planilha ou API. Esse campo é preenchido automaticamente pelo Omie e não deve ser informado na inclusão/alteração. |
| nAliqINSS | decimal | não | Alíquota de INSS. Para o cálculo do imposto o preenchimento é obrigatório caso a tag [cUtilizaValorImposto] seja diferente de "S". Lembre-se também de indicar se o imposto deve ser retido ou não na tag correspondente. |
| nValorINSS | decimal | não | Valor de INSS. Esse campo é calculado automaticamente pelo Omie e não deve ser informado na inclusão/alteração caso a tag [cUtilizarValorImposto] seja diferente de "S". Caso a tag [cUtilizarValorImposto] seja preenchida com "S", indicará que o valor informado deve ser preservado e que a respectiva alíquota deve ser calculada ao invés do valor do imposto. Nesse caso, o alíquota informada na tag correspondente será desprezada. |
| cRetemINSS | string(1) | não | Retém INSS (S/N). Indica se o imposto deve ser retido ou não. |
| nAliqRedBaseINSS | decimal | não | Percentual de Redução da Base de Cálculo do INSS. |
| nAliqRedBaseCOFINS | decimal | não | Percentual de Redução da Base de Cálculo do COFINS. |
| nAliqRedBasePIS | decimal | não | Percentual de Redução da Base de Cálculo do PIS. |
| lDeduzISS | boolean | não | Deduz o ISS da Base de Cálculo de PIS e COFINS |
| cCST | string(3) | não | Código da Situação Tributária IBS/CBS. Caso não preenchido para um novo item nos métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço ou configuração padrão da reforma tributária no Omie. |
| cClassTrib | string(6) | não | Código de Classificação Tributária. Caso não preenchido para um novo item nos métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço ou configuração padrão da reforma tributária no Omie. |
| nAliqIbsUf | decimal | não | Alíquota do IBS estadual. Caso não preenchido para um novo item nos métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço ou configuração padrão da reforma tributária no Omie. |
| nAliqIbsMun | decimal | não | Alíquota do IBS Municipal. Caso não preenchido para um novo item nos métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço ou configuração padrão da reforma tributária no Omie. |
| nPercReducaoIbsUf | decimal | não | Percentual redução IBS estadual. Caso não preenchido para um novo item nos métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço ou configuração padrão da reforma tributária no Omie. |
| nPercReducaoIbsMun | decimal | não | Percentual redução IBS municipal. Caso não preenchido para um novo item nos métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço ou configuração padrão da reforma tributária no Omie. |
| nAliqCbs | decimal | não | Alíquota da CBS Caso não preenchido para um novo item nos métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço ou configuração padrão da reforma tributária no Omie. |
| nPercReducaoCbs | decimal | não | Percentual redução CBS. Caso não preenchido para um novo item nos métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço ou configuração padrão da reforma tributária no Omie. |
| cIndOPer | string(6) | não | Código Indicador de Operação. Caso não preenchido para um novo item nos métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço ou configuração padrão da reforma tributária no Omie. |
| nValorIbsUf | decimal | não | Valor do IBS Estadual. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço no Omie. |
| nValorIbsMun | decimal | não | Valor do IBS Municipal. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço no Omie. |
| nValorCbs | decimal | não | Valor da CBS. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço no Omie. |
| cManCbs | string(1) | não | Indica que houve alteração manual da alíquota de CBS. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço no Omie. |
| cManIbsMun | string(1) | não | Indica que houve alteração manual da alíquota de IBS Municipal. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço no Omie. |
| cManIbsUf | string(1) | não | Indica que houve alteração manual da alíquota de IBS Estadual. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço no Omie. |
| nBaseCalcIbsCbs | decimal | não | Valor da Base de Calculo do IBS e CBS. Não deve ser informado na Inclusão/Alteração. Campo disponível apenas para consulta. Para os métodos de inclusão e alteração, esse campo será preenchido conforme o cadastro do serviço no Omie. |
| nAliqFederalIBPT | decimal | não | Alíquota da Carga Tribut. Aproximada Federal. |
| nAliqEstadualIBPT | decimal | não | Alíquota da Carga Tribut. Aproximada Estadual. |
| nAliqMunicipalIBPT | decimal | não | Alíquota da Carga Tribut. Aproximada Municipal. |
| cCstPIS | string(2) | não | Código da Situação Tributária (CST) do PIS para a apuração própria. Caso tenha informado a tag "nCodServico" o preenchimento passa a ser opcional e irá assumir o valor informado no cadastro do respectivo serviço. |
| nAliqApuPIS | decimal | não | Alíquota de apuração do PIS (de 0 a 20). O valor apurado é calculado sobre a base de cálculo do ISS. Alíquota maior que zero exige o CST do PIS no item (tag "cCstPIS" ou cadastro do serviço informado em "nCodServico"). Se não for informada, assume a do cadastro do serviço (inclusão ou troca de serviço) ou mantém a já gravada no item. |
| cCstCOFINS | string(2) | não | Código da Situação Tributária (CST) do COFINS para a apuração própria. Caso tenha informado a tag "nCodServico" o preenchimento passa a ser opcional e irá assumir o valor informado no cadastro do respectivo serviço. |
| nAliqApuCOFINS | decimal | não | Alíquota de apuração do COFINS (de 0 a 20). O valor apurado é calculado sobre a base de cálculo do ISS. Alíquota maior que zero exige o CST do COFINS no item (tag "cCstCOFINS" ou cadastro do serviço informado em "nCodServico"). Se não for informada, assume a do cadastro do serviço (inclusão ou troca de serviço) ou mantém a já gravada no item. |

### listaOS

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdPed | integer | não | Código do Pedido de Venda |
| cNumPedido | string(15) | não | Número do Pedido de Venda |

### listaOSArray

Este parâmetro é um array do tipo listaOS

Lista de listaOS

### lote_validade

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdLote | integer | não | Id do Lote do produto. Obrigatório quando o produto possui controle de lote e o método do consumo do lote está definido como 'Manual' nas configurações.. |
| nQtdLote | decimal | não | Informe aqui a quantidade do Lote para o produto. É obrigatório quando o produto possui controle de lote e o método do consumo do lote está definido como 'Manual' nas configurações. |

### lote_validadeArray

Este parâmetro é um array do tipo lote_validade

Lista de lote_validade

### mensagens

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodigo | text | não | Código da mensagem de Erro/Aviso |
| cDescricao | text | não | Descrição da mensagem de erro/aviso. |
| cCorrecao | text | não | Correção da descrição de mensagem de erro/aviso. |
| cSituacao | string(10) | não | Situação da mensagem. Pode ser: ERRO ALERTA SUCESSO Esse campo só é retornado quando a tag "lMsg" enviada na request é true. |
| cAnexo | string(1) | não | Indica se a mensagem tem algum anexo (S/N). Esse campo só é retornado quando a tag "lMsg" enviada na request é true. |
| cUsuario | string(800) | não | Usuário vinculado a mensagem. Esse campo só é retornado quando a tag "lMsg" enviada na request é true. |
| dData | string(10) | não | Data da mensagem. Esse campo só é retornado quando a tag "lMsg" enviada na request é true. |
| hHora | string(8) | não | Hora da mensagem. Esse campo só é retornado quando a tag "lMsg" enviada na request é true. |

### mensagensArray

Este parâmetro é um array do tipo mensagens

Lista de mensagens

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### osCadastro

ConsultarOS Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| Cabecalho | Cabecalho | não | Cabeçalho da Ordem de Serviço |
| InformacoesAdicionais | InformacoesAdicionais Email Email Departamentos DepartamentosArray | não | Dados da Aba "Departamentos" do Pedido de Venda. |
| ServicosPrestados | ServicosPrestadosArray | não | Item da Ordem serviço |
| Parcelas | ParcelasArray | não | Permite que o parcelamento seja realizado de forma manual. |
| Observacoes | Observacoes InfoCadastro InfoCadastro | não | Informações do cadastro da Ordem de Serviço. |
| despesasReembolsaveis | despesasReembolsaveis | não | Despesas reembolsáveis. |
| produtosUtilizados | produtosUtilizados | não | Produtos Utilizados na Ordem de Serviço. |
| Tarefas | TarefasArray | não | Lista com as tarefas relacionadas a ordem de serviço. Retornado apenas no método de consulta e quando preenchida a tag "cIncluirTarefas" como "S". |
| Caracteristicas | CaracteristicasArray | não | Características da Ordem de Serviço (as mesmas da aba Características da tela da OS). Na inclusão e na alteração, identifique a característica por "nIdCampo" ou por "cNome" e informe o "cConteudo". Cada característica pode aparecer uma vez por OS. |
| Configuracoes | Configuracoes | não | Configurações para criação da Ordem de Serviço |

### osCadastroArray

Este parâmetro é um array do tipo osCadastro

Lista de osCadastro

### osChave

ConsultarOS Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntOS | string(60) | não | Código de Integração da OS. Obrigatório na inclusão. |
| nCodOS | integer | não | Código da Ordem de Serviço |
| cNumOS | string(15) | não | Número da Ordem de Serviço (Conforme visualizada em tela pelo cliente) |
| despesasReembolsaveis | despesasReembolsaveis | não | Despesas reembolsáveis. |
| cIncluirTarefas | string(1) | não | Indica se deve incluir as tarefas vinculadas a ordem de serviço no retorno (S/N). Como default é "N". Deve ser utilizado apenas no método de consulta. |

### osListarRequest

ListarOS Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer registros_por_pagina integer apenas_importado_api string ordenar_por string 100(1) | não | Ordem de exibição dos dados. Padrão: Código. |
| ordem_decrescente | string(1) | não | Ordem Crescente ou Decrescente. |
| filtrar_por_data_de | string(10) | não | Data de inclusão e/ou alteração inicial. |
| filtrar_por_data_ate | string(10) | não | Data de inclusão e/ou alteração final. |
| filtrar_apenas_inclusao | string filtrar_apenas_alteracao string 1 filtrar_por_codigo filtrar_por_codigoArray(1) | não | Lista de códigos de Ordem de Serviço. |
| filtrar_por_status | string(1) | não | Status da OS: F-Faturada N-Não faturada C-Cancelada |
| filtrar_por_etapa | string(2) | não | Etapa da Ordem de Serviço. |
| filtrar_por_cliente | integer | não | Filtra pelo ID do cliente. |
| filtrar_por_data_previsao_de | string(10) | não | Data de previsão inicial |
| filtrar_por_data_previsao_ate | string(10) | não | Data de previsão final. |
| filtrar_por_data_faturamento_de | string(10) | não | Data de faturamento inicial. |
| filtrar_por_data_faturamento_ate | string(10) | não | Data de faturamento final. |
| filtrar_por_data_cancelamento_de | string(10) | não | Data de cancelamento inicial. |
| filtrar_por_data_cancelamento_ate | string(10) | não | Data de cancelamento final. |
| ordem_descrescente | string(1) | não | Descontinuado. |
| cExibirDespesas | string(1) | não | Exibir as despesas reembolsáveis (S/N). Preencher com "S" ou "N". |
| cExibirProdutos | string(1) | não | Exibir os produtos utilizados (S/N). Preencher com "S" ou "N". |
| cTipoFat | string(3) | não | Tipo de faturamento: Pode ser: REC - Recibo NFS - NFS-e VUF - Via única não autorizada VUA - Via única autorizada |
| cExibirCaracteristicas | string(1) | não | Exibir as características (S/N). Preencher com "S" ou "N". |

### osListarResponse

ListarOS Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer total_de_paginas integer registros integer total_de_registros integer osCadastro osCadastroArray | não | ConsultarOS Response |

### osObterRequest

ObterOS Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cEtapa | string(2) | sim | Código da Etapa. Valores possíveis: |

### osObterResponse

ObterOS Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cEtapa | string(2) | sim | Código da Etapa. Valores possíveis: |

### osStatus

ExcluirOS Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntOS | string(60) | não | Código de Integração da OS. Obrigatório na inclusão. |
| nCodOS | integer | não | Código da Ordem de Serviço |
| cNumOS | string(15) | não | Número da Ordem de Serviço (Conforme visualizada em tela pelo cliente) |
| cCodStatus | string(4) | não | Código do Status |
| cDescStatus | text | não | Descrição do Status |

### osStatusRequest

StatusOS Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntOS | string(60) | não | Código de Integração da OS. Obrigatório na inclusão. |
| nCodOS | integer | não | Código da Ordem de Serviço |
| lPdfDemo | boolean | não | Exibir a Url do PDF do Demonstrativo da NFS-e. Pode ser: true false O padrão é false. |
| lPdfDest | boolean | não | Exibir a Url do PDF do Destinatário da NFS-e. Pode ser: true false O padrão é false. |
| lRps | boolean | não | Exibir a Url da RPS. Pode ser: true false O padrão é false. |
| lPdfRecibo | boolean | não | Exibir a Url do Recibo. Pode ser: true false O padrão é false. |
| lMsg | boolean | não | Retornar todas mensagens de comunicação com a prefeitura (S/N). Quando preenchido com "N" ou não preenchido, vamos devolver apenas as mensagens com erro. Quando preenchido com "S", vamos devolver todas as mensagens de comunicação com a prefeitura. O padrão é "N". |

### osStatusResponse

StatusOS Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodIntOS | string(60) | não | Código de Integração da OS. Obrigatório na inclusão. |
| nCodOS | integer | não | Código da Ordem de Serviço |
| cNumOS | string(15) | não | Número da Ordem de Serviço (Conforme visualizada em tela pelo cliente) |
| cNumContrato | string(20) | não | Número do Contrato de Venda |
| cNumRecibo | string(10) | não | Número do Recibo gerado. (Gerado automaticamente. Se informado na inclusão será ignorado). |
| cNumPedido | string(30) | não | Número do Pedido do Cliente |
| cEtapa | string(2) | não | Código da etapa do processo, sendo: 10 - Primeira coluna 20 - Segunda coluna 30 - Terceira coluna 40 - Quarta coluna 50 - Faturar |
| cCancelada | string(1) | não | Ordem de Serviço cancelada? |
| cFaturada | string(1) | não | Ordem de Serviço faturada com sucesso? |
| cAmbiente | string(1) | não | Ambiente de emissão da NFS-e. Pode ser: H - Homologação P - Produção |
| dDtInc | string(10) | não | Data de Inclusão da Ordem de Serviço |
| cHrInc | string(8) | não | Hora de inclusão da Ordem de Serviço |
| dDtAlt | string(10) | não | Data de Alteração da Ordem de Serviço |
| cHrAlt | string(8) | não | Hora de Alteração da Ordem de Serviço |
| dDtFat | string(10) | não | Data de Faturamento |
| cHrFat | string(8) | não | Hora do Faturamento |
| dDtCanc | string(10) | não | Data de Cancelamento |
| cHrCanc | string(8) | não | Hora do Cancelamento |
| nValorTot | decimal | não | Valor da Ordem de Serviço |
| cUrlPdfRecibo | text | não | Link para obter o PDF do Recibo. |
| ListaRpsNfse | ListaRpsNfseArray | não | Lista de RPS geradas para a Ordem de Serviço |

### osTrocarEtapaRequest

TrocarEtapaOS Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodOS | integer | não | Código da Ordem de Serviço |
| cCodIntOS | string(60) | não | Código de Integração da OS. Obrigatório na inclusão. |
| cNumOS | string(15) | não | Número da Ordem de Serviço (Conforme visualizada em tela pelo cliente) |
| cEtapa | string(2) | não | Código da etapa do processo, sendo: 10 - Primeira coluna 20 - Segunda coluna 30 - Terceira coluna 40 - Quarta coluna 50 - Faturar |

### osTrocarEtapaResponse

TrocarEtapaOS Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodOS | integer | não | Código da Ordem de Serviço |
| cCodIntOS | string(60) | não | Código de Integração da OS. Obrigatório na inclusão. |
| cNumOS | string(15) | não | Número da Ordem de Serviço (Conforme visualizada em tela pelo cliente) |
| codigo_status | string(4) | não | Código do Status do Pedido de Venda. |
| descricao_status | text | não | Descrição do status |

### produtoUtilizado

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdItemPU | integer | não | (Código interno utilizado apenas na API). Não informar na inclusão. Esse código não aparece na tela do Omie. |
| cAcaoItemPU | string(1) | não | Pode ser: "A" - Alterar o item. "E" - Excluir o item. "I" - Incluir o item na alteração. |
| nCodProdutoPU | integer | não | Código interno do produto. (utilizado apenas na API). Esse código não aparece na tela do Omie. |
| nQtdePU | decimal | não | Quantidade. |
| codigo_local_estoque | integer | não | Código do Local do Estoque. |
| lote_validade | lote_validadeArray | não | Informações referentes ao lote e validade do produto. A tag só deve ser informada se o produto possuir controle de lote e se a intenção é informar os lotes "manualmente" por API. |
| nValUnitPU | decimal | não | Valor unitário do produto. Quando não informado na inclusão do item, assume o preço de venda do cadastro do produto. Na alteração do item, quando não informado, mantém o valor atual. |
| nValTotPU | decimal | não | Valor total do produto. Calculado automaticamente a partir da quantidade, do valor unitário e do desconto do item. Não é necessário informar. |

### produtoUtilizadoArray

Este parâmetro é um array do tipo produtoUtilizado

Lista de produtoUtilizado

### produtosUtilizados

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cAcaoProdUtilizados | string(3) | não | Pode ser: REM - Será gerado uma remessa dos produtos para o cliente. EST - Será gerado uma saída de estoque. PED - Será gerado um pedido de venda. Obrigatório na inclusão. |
| cCodCategRem | string(20) | não | Código da Categoria da Remessa ou Pedido de Venda. Obrigatório quando usar cAcaoFaturamento como 'REM' ou 'PED' |
| produtoUtilizado | produtoUtilizadoArray | não | Produtos utilizados no serviço. |

### viaUnica

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cModeloNF | string(2) | não | Indica qual modelo de NF será emitida para o serviço. Obrigatório quando a tag cEnvViaUnica for igual a "S". Pode ser: 21 - Nota Fiscal de Serviço de Comunicação 22 - Nota Fiscal de Serviço de Telecomunicação |
| cCFOP | string(10) | não | Código CFOP para NF Via Única (Modelos 21 e 22). Obrigatório quando a tag cEnvViaUnica for igual a "S". Utilize a tag "nCodigo" do método "ListarCFOP" da API /api/v1/produtos/cfop/ para obter essa informação. |
| cClassifServico | string(4) | não | Código da Classificação para NF Via Única (Modelos 21 e 22). Obrigatório quando a tag cEnvViaUnica for igual a "S". Utilize a tag "cCodigo" do método "ListarClassificacaoServico" da API /api/v1/servicos/classificacaoservico/ para obter essa informação. |
| cTipoReceita | string(1) | não | Indicador do Tipo de Receita para NF Via Única (Modelos 21 e 22). Obrigatório quando a tag cEnvViaUnica for igual a "S". Pode ser: 0 - Receita própria - serviços prestados 1 - Receita própria - cobrança de débitos 2 - Receita própria - venda de mercadorias 3 - Receita própria - venda de serviço pré-pago 4 - Outras receitas próprias 5 - Receitas de terceiros (co-faturamento) 9 - Outras receitas de terceiros |
| cTipoUtilizacao | string(1) | não | Código do tipo de utilização para NF Via Única (Modelos 21 e 22). Obrigatório quando a tag cEnvViaUnica for igual a "S". Utilize a tag "cCodigo" do método "ListarTipoUtilizacao" da API /api/v1/servicos/tipoutilizacao/ para obter essa informação. |
