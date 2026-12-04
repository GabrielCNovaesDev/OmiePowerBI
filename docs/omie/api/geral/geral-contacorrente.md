# Contas Correntes — `ContaCorrenteCadastro`

> Fonte: https://app.omie.com.br/api/v1/geral/contacorrente/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Finanças
- **Descrição:** Cria/edita/consulta o cadastro de contas correntes
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/contacorrente/`
- **Versão:** v1
- **Métodos:** `AlterarContaCorrente`, `ConsultarContaCorrente`, `ExcluirContaCorrente`, `IncluirContaCorrente`, `ListarContasCorrentes`, `ListarResumoContasCorrentes`, `PesquisarContaCorrente`, `UpsertContaCorrente`, `UpsertContaCorrentePorLote`

## Métodos

### AlterarContaCorrente

Altera a Conta Corrente

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ListarContasCorrentes | [ListarContasCorrentes](#listarcontascorrentes) | Lista de contas correntes. |

**Retorno:** fin_conta_corrente_cadastro_response — UpsertContaCorrente Response

Exemplo de `param`:

```json
{
"cCodCCInt": "MyCC0001",
"tipo_conta_corrente": "CX",
"codigo_banco": "999",
"descricao": "Caixinha",
"saldo_inicial": 0
}
```

### ConsultarContaCorrente

Realiza a consulta de uma conta corrente

| Parâmetro | Tipo | Descrição |
|---|---|---|
| fin_conta_corrente_chave | [fin_conta_corrente_chave](#fin_conta_corrente_chave) | ConsultarContaCorrente Request |

**Retorno:** ListarContasCorrentes — Lista de contas correntes.

Exemplo de `param`:

```json
{
"nCodCC": 0,
"cCodCCInt": ""
}
```

### ExcluirContaCorrente

Excluir a Conta Corrente

| Parâmetro | Tipo | Descrição |
|---|---|---|
| fin_conta_corrente_chave | [fin_conta_corrente_chave](#fin_conta_corrente_chave) | ConsultarContaCorrente Request |

**Retorno:** fin_conta_corrente_cadastro_response — UpsertContaCorrente Response

Exemplo de `param`:

```json
{
"nCodCC": 0,
"cCodCCInt": ""
}
```

### IncluirContaCorrente

Inclui uma conta corrente

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ListarContasCorrentes | [ListarContasCorrentes](#listarcontascorrentes) | Lista de contas correntes. |

**Retorno:** fin_conta_corrente_cadastro_response — UpsertContaCorrente Response

Exemplo de `param`:

```json
{
"cCodCCInt": "MyCC0001",
"tipo_conta_corrente": "CX",
"codigo_banco": "999",
"descricao": "Caixinha",
"saldo_inicial": 0
}
```

### ListarContasCorrentes

Listar Contas Correntes

| Parâmetro | Tipo | Descrição |
|---|---|---|
| fin_conta_corrente_listar_request | [fin_conta_corrente_listar_request](#fin_conta_corrente_listar_request) | ListarContasCorrentes Request |

**Retorno:** fin_conta_corrente_listar_response — ListarContasCorrentes Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 100,
"apenas_importado_api": "N"
}
```

### ListarResumoContasCorrentes

Listar resumida de Contas correntes.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| fin_conta_corrente_resumo_request | [fin_conta_corrente_resumo_request](#fin_conta_corrente_resumo_request) | ListarResumoContasCorrentes Request |

**Retorno:** fin_conta_corrente_resumo_response — ListarResumoContasCorrentes Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 100,
"apenas_importado_api": "N"
}
```

### PesquisarContaCorrente

DEPRECATED

| Parâmetro | Tipo | Descrição |
|---|---|---|
| fin_conta_corrente_pesquisar | [fin_conta_corrente_pesquisar](#fin_conta_corrente_pesquisar) | PesquisarContaCorrente Request |

**Retorno:** fin_conta_corrente_pesquisar_resposta — PesquisarContaCorrente Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 100,
"apenas_importado_api": "N"
}
```

### UpsertContaCorrente

Upsert da Conta Corrente

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ListarContasCorrentes | [ListarContasCorrentes](#listarcontascorrentes) | Lista de contas correntes. |

**Retorno:** fin_conta_corrente_cadastro_response — UpsertContaCorrente Response

Exemplo de `param`:

```json
{
"cCodCCInt": "MyCC0001",
"tipo_conta_corrente": "CX",
"codigo_banco": "999",
"descricao": "Caixinha",
"saldo_inicial": 0
}
```

### UpsertContaCorrentePorLote

Upsert por lote de Conta Corrente

| Parâmetro | Tipo | Descrição |
|---|---|---|
| fin_conta_corrente_lote_request | [fin_conta_corrente_lote_request](#fin_conta_corrente_lote_request) | UpsertContaCorrentePorLote Request |

**Retorno:** fin_conta_corrente_lote_response — UpsertContaCorrentePorLote Response

Exemplo de `param`:

```json
{
"lote": 1,
"fin_conta_corrente_cadastro": [
{
"cCodCCInt": "MyCC0001",
"tipo_conta_corrente": "CX",
"codigo_banco": "999",
"descricao": "Caixinha",
"saldo_inicial": 0
}
]
}
```

## Tipos

### ListarContasCorrentes

Lista de contas correntes.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCC | integer | não | Código da conta corrente no Omie. |
| cCodCCInt | string(20) | não | Código de Integração do Parceiro. |
| tipo_conta_corrente | string(2) | não | Código da conta corrente no Omie. Pode ser: AC - Administradora de Cartões AD - Adiantamento CA - Conta Aplicação CC - Conta Corrente CE - Conta Empréstimo CG - Conta Garantida CN - Crediário / Carnê CP - Conta Poupança CR - Cartão de Crédito CV - Carteira Virtual CX - Caixinha MT - Mútuo PG - Conta de Pagamento |
| codigo_banco | string(3) | não | Código do banco. Pode ser: 001 - Banco do Brasil 003 - Banco da Amazônia 004 - Banco do Nordeste 017 - BNY Mellon Banco S.A. 021 - Banestes 025 - Alfa 029 - Banerj 033 - Santander 037 - Banpará 041 - Banrisul 047 - Banese 069 - Banco Crefisa S.A. 070 - BRB - Banco de Brasília 077 - Banco Inter 082 - Banco Topázio 083 - China Brasil 084 - Uniprime Norte do Paraná 085 - Ailos (Cecred) 089 - Credisan 090 - Unicred 091 - Unicred Central do Rio Grande do Sul 093 - PoloCred 094 - Finaxis 095 - Confidence 096 - Banco BM&F Bovespa 097 - CrediSIS 099 - Uniprime 102 - XP Investimentos 104 - Caixa Econômica Federal 121 - Agiplan 124 - Woori Bank 125 - Brasil Plural 128 - Braza Bank 132 - ICBC do Brasil 133 - Cresol 136 - Centrais Unicreds 147 - Rico 151 - Nossa Caixa 177 - SC Guide 197 - Stone 208 - BTG Pactual 212 - Original 213 - ARBI 218 - Banco Bonsucesso 224 - Fibra 233 - Banco Cifra 237 - Bradesco 243 - Banco Máxima 246 - Banco ABC Brasil 250 - BCV - Banco de Crédito e Varejo 254 - ParanáBanco 260 - Nubank 274 - BMP Money Plus 278 - Geração Futuro 279 - Primacredi 280 - LiftBank 290 - PagBank (PagSeguro) 301 - BPP Instituição de Pagamento 318 - Banco BMG 320 - BIC Banco Industrial e Comercial 323 - Mercado Pago 329 - QI Tech 336 - C6 Bank 341 - Itaú Unibanco 354 - Necton 364 - Gerencianet 376 - J. P. Morgan 389 - Banco Mercantil do Brasil 399 - HSBC Bank 422 - Safra 453 - Banco Rural S.A. 456 - Banco de Tokyo 464 - Banco Sumitomo Mitsui Brasileiro 473 - Caixa Geral 487 - Deutsche Bank 505 - Credit Suisse 600 - Banco Luso Brasileiro 604 - Banco Industrial do Brasil 609 - Crebit 610 - Lucree 611 - Banco Paulista 612 - Banco Guanabara 613 - Omni Soluções Financeiras 623 - Banco Panamericano S.A. 630 - Omie.CASH 633 - Rendimento 634 - Banco Triângulo S.A. 637 - Sofisa 643 - Pine 644 - Wall Securitizadora 646 - Wirecard 647 - B-Link Securitizadora 648 - Servicoop 649 - Select Administradora de Bens 650 - SuperGet 653 - Indusval 654 - Banco Renner 655 - Votorantim 656 - DLM Invista 657 - UnionPay 658 - Zoop 659 - Flash Benefícios 660 - Warren 661 - AvecPay 662 - WabiPay 663 - WabiPay 664 - Credit Partners 665 - Millennium Bcp 666 - Porto Seguro 667 - Fidussia 668 - Silicon Valley Bank 669 - ArgosBank 670 - Brasil Cash 671 - Metal Credit Securitizadora 672 - FacilitaPay 673 - Ceape 674 - CBH - Compagnie Bancaire Helvetique 675 - One7 676 - Griffin Capital S/A 677 - Midas Securitizadora 678 - PeixePay 679 - InfinitePay 680 - Lado Serviços de Cobrança 681 - Rodolfo Factoring 682 - CR Factoring 683 - Ben Benefícios 684 - Loggi 685 - BRDE 686 - Cotação 687 - Olist 688 - Amazon 689 - Investcamp 690 - SulBrasil 691 - Seven Investimentos 692 - Lotus 693 - Grupo Multiplica 694 - Trevys Fidic 696 - Valori Bank 697 - Evo Pagamentos 698 - Direct Cred 699 - EngagED 700 - Finpet 707 - Banco Daycoval 712 - Ourinvest 719 - Banif 735 - Neon / Pottencial 741 - Banco Ribeirão Preto 743 - Banco Semear 745 - Citibank S.A. 746 - Banco Modal 747 - Rabobank International Brasil 748 - Sicredi 752 - BNP Paribas 755 - Bank of America Merrill Lynch 756 - Sicoob 772 - Gol Securitizadora 773 - Centerin Fomento 774 - Sals-Fac Factoring 775 - Social Bank 776 - Conta Simples 777 - Credicard 778 - Credicard 779 - Banricard 780 - Akirede 781 - Adiq 782 - A55 |
| descricao | string(40) | não | Descrição da conta corrente. |
| codigo_agencia | string(10) | não | Código da Agência |
| numero_conta_corrente | string(25) | não | Número da Conta Corrente |
| saldo_inicial | decimal | não | Saldo Inicial da Conta Corrente |
| saldo_data | string(10) | não | Data do Saldo Inicial da Conta Corrente |
| valor_limite | decimal | não | Valor do Limite do Crédito |
| nao_fluxo | string(1) | não | Não exibir no Fluxo de Caixa |
| nao_resumo | string(1) | não | Não exibir no Resumo de Finanças |
| observacao | text | não | Observação |
| cobr_sn | string(1) | não | Indica se realiza Cobrança Bancária para a conta corrente [S/N] |
| per_juros | decimal | não | Percentual de Juros ao Mês |
| per_multa | decimal | não | Percentual de Multa |
| bol_instr1 | string(80) | não | Mensagem de Instrução do Boleto - Linha 1 |
| bol_instr2 | string(80) | não | Mensagem de Instrução do Boleto - Linha 2 |
| bol_instr3 | string(80) | não | Mensagem de Instrução do Boleto - Linha 3 |
| bol_instr4 | string(80) | não | Mensagem de Instrução do Boleto - Linha 4 |
| bol_sn | string(1) | não | Indica se emite Boletos de Cobrança [S/N] |
| pix_sn | string(1) | não | Indica se emite PIX [S/N] |
| cnab_esp | string(2) | não | Espécie padrão para a Remessa de Cobrança |
| cobr_esp | string(3) | não | Espécie padrão para o Boleto de Cobrança |
| dias_rcomp | integer | não | Dias para Compensação dos Recebimentos |
| modalidade | string(3) | não | Modalidade da Cobrança |
| cancinstr | string(3) | não | Código de Instrução de Cancelamento, Baixa ou Devolução |
| pdv_enviar | string(1) | não | Utiliza a Conta Corrente no OmiePDV |
| pdv_sincr_analitica | string(1) | não | Sincronização Analítica para a Conta Corrente (Venda a Venda) |
| pdv_dias_venc | integer | não | Dias para Vencimento |
| pdv_num_parcelas | integer | não | Número de Parcelas |
| pdv_tipo_tef | integer | não | Tipo de TEF: 1-Nenhum 3-Paygo X-SITEF |
| pdv_cod_adm | integer | não | Código da Adminstradora de Cartão |
| pdv_limite_pacelas | integer | não | Limite máximo de parcelas |
| pdv_taxa_loja | decimal | não | Taxa de Juros da Loja |
| pdv_taxa_adm | decimal | não | Taxa da operadora |
| pdv_categoria | string(20) | não | Código da Categoria para o PDV. |
| pdv_bandeira | string(70) | não | Bandeira do Cartão. Utilize a tag "cCodigo" do método "ListarBandeira" da API /api/v1/geral/bandeiracartao/ para obter essa informação. |
| cCnpjInstFinanc | string(20) | não | CNPJ da instituição financeira. |
| cTipoCartao | string(1) | não | Tipo de Cartão para Administradoras de Cartão. Pode ser: 0 - Débito e Crédito. 1 - Débito. 2 - Crédito. |
| cEstabelecimento | string(70) | não | Indica o código do estabelecimento. |
| nome_gerente | string(40) | não | Nome do Gerente da Conta Corrente. |
| ddd | string(5) | não | DDD do Telefone de Contato do Gerente da Agência |
| telefone | string(15) | não | Telefone de Contato do Gerente da Agência |
| email | string(200) | não | E-mail do Gerente da Conta Corrente |
| endereco | string(50) | não | Endereço da Agência |
| numero | string(5) | não | Número do Endereço |
| bairro | string(60) | não | Bairro |
| complemento | string(15) | não | Complemento do Número do Endereço |
| estado | string(2) | não | Estado da Agência |
| cidade | string(40) | não | Cidade da Agência |
| cep | string(9) | não | CEP da Agência |
| codigo_pais | string(4) | não | Código do País |
| data_inc | string(10) | não | Data de Inclusão |
| hora_inc | string(8) | não | Hora de Inclusão |
| user_inc | string(10) | não | Usuário da Inclusão |
| data_alt | string(10) | não | Data de alteração |
| hora_alt | string(8) | não | Hora de Alteração |
| user_alt | string(10) | não | Usuário de Alteração |
| importado_api | string(1) | não | Registro importado pela API |
| bloqueado | string(1) | não | Registro Bloqueado pela API |
| inativo | string(1) | não | Indica se o cadastro da conta corrente está inativo (S/N). |

### ListarContasCorrentesArray

Este parâmetro é um array do tipo ListarContasCorrentes

Lista de ListarContasCorrentes

### conta_corrente_lista

Lista de contas correntes

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCC | integer | não | Código da conta corrente no Omie. |
| cCodCCInt | string(20) | não | Código de Integração do Parceiro. |
| descricao | string(40) | não | Descrição da conta corrente. |
| codigo_banco | string(3) | não | Código do banco. Pode ser: 001 - Banco do Brasil 003 - Banco da Amazônia 004 - Banco do Nordeste 017 - BNY Mellon Banco S.A. 021 - Banestes 025 - Alfa 029 - Banerj 033 - Santander 037 - Banpará 041 - Banrisul 047 - Banese 069 - Banco Crefisa S.A. 070 - BRB - Banco de Brasília 077 - Banco Inter 082 - Banco Topázio 083 - China Brasil 084 - Uniprime Norte do Paraná 085 - Ailos (Cecred) 089 - Credisan 090 - Unicred 091 - Unicred Central do Rio Grande do Sul 093 - PoloCred 094 - Finaxis 095 - Confidence 096 - Banco BM&F Bovespa 097 - CrediSIS 099 - Uniprime 102 - XP Investimentos 104 - Caixa Econômica Federal 121 - Agiplan 124 - Woori Bank 125 - Brasil Plural 128 - Braza Bank 132 - ICBC do Brasil 133 - Cresol 136 - Centrais Unicreds 147 - Rico 151 - Nossa Caixa 177 - SC Guide 197 - Stone 208 - BTG Pactual 212 - Original 213 - ARBI 218 - Banco Bonsucesso 224 - Fibra 233 - Banco Cifra 237 - Bradesco 243 - Banco Máxima 246 - Banco ABC Brasil 250 - BCV - Banco de Crédito e Varejo 254 - ParanáBanco 260 - Nubank 274 - BMP Money Plus 278 - Geração Futuro 279 - Primacredi 280 - LiftBank 290 - PagBank (PagSeguro) 301 - BPP Instituição de Pagamento 318 - Banco BMG 320 - BIC Banco Industrial e Comercial 323 - Mercado Pago 329 - QI Tech 336 - C6 Bank 341 - Itaú Unibanco 354 - Necton 364 - Gerencianet 376 - J. P. Morgan 389 - Banco Mercantil do Brasil 399 - HSBC Bank 422 - Safra 453 - Banco Rural S.A. 456 - Banco de Tokyo 464 - Banco Sumitomo Mitsui Brasileiro 473 - Caixa Geral 487 - Deutsche Bank 505 - Credit Suisse 600 - Banco Luso Brasileiro 604 - Banco Industrial do Brasil 609 - Crebit 610 - Lucree 611 - Banco Paulista 612 - Banco Guanabara 613 - Omni Soluções Financeiras 623 - Banco Panamericano S.A. 630 - Omie.CASH 633 - Rendimento 634 - Banco Triângulo S.A. 637 - Sofisa 643 - Pine 644 - Wall Securitizadora 646 - Wirecard 647 - B-Link Securitizadora 648 - Servicoop 649 - Select Administradora de Bens 650 - SuperGet 653 - Indusval 654 - Banco Renner 655 - Votorantim 656 - DLM Invista 657 - UnionPay 658 - Zoop 659 - Flash Benefícios 660 - Warren 661 - AvecPay 662 - WabiPay 663 - WabiPay 664 - Credit Partners 665 - Millennium Bcp 666 - Porto Seguro 667 - Fidussia 668 - Silicon Valley Bank 669 - ArgosBank 670 - Brasil Cash 671 - Metal Credit Securitizadora 672 - FacilitaPay 673 - Ceape 674 - CBH - Compagnie Bancaire Helvetique 675 - One7 676 - Griffin Capital S/A 677 - Midas Securitizadora 678 - PeixePay 679 - InfinitePay 680 - Lado Serviços de Cobrança 681 - Rodolfo Factoring 682 - CR Factoring 683 - Ben Benefícios 684 - Loggi 685 - BRDE 686 - Cotação 687 - Olist 688 - Amazon 689 - Investcamp 690 - SulBrasil 691 - Seven Investimentos 692 - Lotus 693 - Grupo Multiplica 694 - Trevys Fidic 696 - Valori Bank 697 - Evo Pagamentos 698 - Direct Cred 699 - EngagED 700 - Finpet 707 - Banco Daycoval 712 - Ourinvest 719 - Banif 735 - Neon / Pottencial 741 - Banco Ribeirão Preto 743 - Banco Semear 745 - Citibank S.A. 746 - Banco Modal 747 - Rabobank International Brasil 748 - Sicredi 752 - BNP Paribas 755 - Bank of America Merrill Lynch 756 - Sicoob 772 - Gol Securitizadora 773 - Centerin Fomento 774 - Sals-Fac Factoring 775 - Social Bank 776 - Conta Simples 777 - Credicard 778 - Credicard 779 - Banricard 780 - Akirede 781 - Adiq 782 - A55 |
| codigo_agencia | string(10) | não | Código da Agência |
| conta_corrente | string(25) | não | Número da conta corrente. |
| nome_gerente | string(40) | não | Nome do Gerente da Conta Corrente. |
| tipo | string(2) | não | Tipo da Conta Corrente. Pode ser: AC - Administradora de Cartões AD - Adiantamento CA - Conta Aplicação CC - Conta Corrente CE - Conta Empréstimo CG - Conta Garantida CN - Crediário / Carnê CP - Conta Poupança CR - Cartão de Crédito CV - Carteira Virtual CX - Caixinha MT - Mútuo PG - Conta de Pagamento |
| tipo_comunicacao | text cSincrAnalitica string(1) | não | Sincroniza os Movimentos de Forma Análitica para o PDV |
| nTpTef | integer | não | Tipo de TEF |
| nTaxaAdm | decimal | não | Taxa da Administradora de Cartões |
| nDiasVenc | integer | não | Dias para vencimento |
| nNumParc | integer | não | Número máximo de parcelas do Cartão de Credito |
| nCodAdm | integer | não | Código da Administradora de Cartões |
| cUtilPDV | string(1) | não | Utiliza a Conta Corrente no OmiePDV |
| cCategoria | string(20) | não | Código da Categoria para o PDV. |
| cModalidade | string saldo_inicial decimal(3) | não | Saldo Inicial da Conta Corrente |
| saldo_data | string(10) | não | Data do Saldo Inicial da Conta Corrente |
| valor_limite | decimal | não | Valor do Limite do Crédito |
| cTipoCartao | string(1) | não | Tipo de Cartão para Administradoras de Cartão. Pode ser: 0 - Débito e Crédito. 1 - Débito. 2 - Crédito. |

### conta_corrente_listaArray

Este parâmetro é um array do tipo conta_corrente_lista

Lista de conta_corrente_lista

### fin_conta_corrente_cadastro

Lista de Contas Correntes

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCC | integer | não | Código da conta corrente no Omie. |
| cCodCCInt | string(20) | não | Código de Integração do Parceiro. |
| tipo_conta_corrente | string(2) | não | Código da conta corrente no Omie. Pode ser: AC - Administradora de Cartões AD - Adiantamento CA - Conta Aplicação CC - Conta Corrente CE - Conta Empréstimo CG - Conta Garantida CN - Crediário / Carnê CP - Conta Poupança CR - Cartão de Crédito CV - Carteira Virtual CX - Caixinha MT - Mútuo PG - Conta de Pagamento |
| codigo_banco | string(3) | não | Código do banco. Pode ser: 001 - Banco do Brasil 003 - Banco da Amazônia 004 - Banco do Nordeste 017 - BNY Mellon Banco S.A. 021 - Banestes 025 - Alfa 029 - Banerj 033 - Santander 037 - Banpará 041 - Banrisul 047 - Banese 069 - Banco Crefisa S.A. 070 - BRB - Banco de Brasília 077 - Banco Inter 082 - Banco Topázio 083 - China Brasil 084 - Uniprime Norte do Paraná 085 - Ailos (Cecred) 089 - Credisan 090 - Unicred 091 - Unicred Central do Rio Grande do Sul 093 - PoloCred 094 - Finaxis 095 - Confidence 096 - Banco BM&F Bovespa 097 - CrediSIS 099 - Uniprime 102 - XP Investimentos 104 - Caixa Econômica Federal 121 - Agiplan 124 - Woori Bank 125 - Brasil Plural 128 - Braza Bank 132 - ICBC do Brasil 133 - Cresol 136 - Centrais Unicreds 147 - Rico 151 - Nossa Caixa 177 - SC Guide 197 - Stone 208 - BTG Pactual 212 - Original 213 - ARBI 218 - Banco Bonsucesso 224 - Fibra 233 - Banco Cifra 237 - Bradesco 243 - Banco Máxima 246 - Banco ABC Brasil 250 - BCV - Banco de Crédito e Varejo 254 - ParanáBanco 260 - Nubank 274 - BMP Money Plus 278 - Geração Futuro 279 - Primacredi 280 - LiftBank 290 - PagBank (PagSeguro) 301 - BPP Instituição de Pagamento 318 - Banco BMG 320 - BIC Banco Industrial e Comercial 323 - Mercado Pago 329 - QI Tech 336 - C6 Bank 341 - Itaú Unibanco 354 - Necton 364 - Gerencianet 376 - J. P. Morgan 389 - Banco Mercantil do Brasil 399 - HSBC Bank 422 - Safra 453 - Banco Rural S.A. 456 - Banco de Tokyo 464 - Banco Sumitomo Mitsui Brasileiro 473 - Caixa Geral 487 - Deutsche Bank 505 - Credit Suisse 600 - Banco Luso Brasileiro 604 - Banco Industrial do Brasil 609 - Crebit 610 - Lucree 611 - Banco Paulista 612 - Banco Guanabara 613 - Omni Soluções Financeiras 623 - Banco Panamericano S.A. 630 - Omie.CASH 633 - Rendimento 634 - Banco Triângulo S.A. 637 - Sofisa 643 - Pine 644 - Wall Securitizadora 646 - Wirecard 647 - B-Link Securitizadora 648 - Servicoop 649 - Select Administradora de Bens 650 - SuperGet 653 - Indusval 654 - Banco Renner 655 - Votorantim 656 - DLM Invista 657 - UnionPay 658 - Zoop 659 - Flash Benefícios 660 - Warren 661 - AvecPay 662 - WabiPay 663 - WabiPay 664 - Credit Partners 665 - Millennium Bcp 666 - Porto Seguro 667 - Fidussia 668 - Silicon Valley Bank 669 - ArgosBank 670 - Brasil Cash 671 - Metal Credit Securitizadora 672 - FacilitaPay 673 - Ceape 674 - CBH - Compagnie Bancaire Helvetique 675 - One7 676 - Griffin Capital S/A 677 - Midas Securitizadora 678 - PeixePay 679 - InfinitePay 680 - Lado Serviços de Cobrança 681 - Rodolfo Factoring 682 - CR Factoring 683 - Ben Benefícios 684 - Loggi 685 - BRDE 686 - Cotação 687 - Olist 688 - Amazon 689 - Investcamp 690 - SulBrasil 691 - Seven Investimentos 692 - Lotus 693 - Grupo Multiplica 694 - Trevys Fidic 696 - Valori Bank 697 - Evo Pagamentos 698 - Direct Cred 699 - EngagED 700 - Finpet 707 - Banco Daycoval 712 - Ourinvest 719 - Banif 735 - Neon / Pottencial 741 - Banco Ribeirão Preto 743 - Banco Semear 745 - Citibank S.A. 746 - Banco Modal 747 - Rabobank International Brasil 748 - Sicredi 752 - BNP Paribas 755 - Bank of America Merrill Lynch 756 - Sicoob 772 - Gol Securitizadora 773 - Centerin Fomento 774 - Sals-Fac Factoring 775 - Social Bank 776 - Conta Simples 777 - Credicard 778 - Credicard 779 - Banricard 780 - Akirede 781 - Adiq 782 - A55 |
| descricao | string(40) | não | Descrição da conta corrente. |
| codigo_agencia | string(10) | não | Código da Agência |
| numero_conta_corrente | string(25) | não | Número da Conta Corrente |
| saldo_inicial | decimal | não | Saldo Inicial da Conta Corrente |
| saldo_data | string(10) | não | Data do Saldo Inicial da Conta Corrente |
| valor_limite | decimal | não | Valor do Limite do Crédito |
| nao_fluxo | string(1) | não | Não exibir no Fluxo de Caixa |
| nao_resumo | string(1) | não | Não exibir no Resumo de Finanças |
| observacao | text | não | Observação |
| cobr_sn | string(1) | não | Indica se realiza Cobrança Bancária para a conta corrente [S/N] |
| per_juros | decimal | não | Percentual de Juros ao Mês |
| per_multa | decimal | não | Percentual de Multa |
| bol_instr1 | string(80) | não | Mensagem de Instrução do Boleto - Linha 1 |
| bol_instr2 | string(80) | não | Mensagem de Instrução do Boleto - Linha 2 |
| bol_instr3 | string(80) | não | Mensagem de Instrução do Boleto - Linha 3 |
| bol_instr4 | string(80) | não | Mensagem de Instrução do Boleto - Linha 4 |
| bol_sn | string(1) | não | Indica se emite Boletos de Cobrança [S/N] |
| pix_sn | string(1) | não | Indica se emite PIX [S/N] |
| cnab_esp | string(2) | não | Espécie padrão para a Remessa de Cobrança |
| cobr_esp | string(3) | não | Espécie padrão para o Boleto de Cobrança |
| dias_rcomp | integer | não | Dias para Compensação dos Recebimentos |
| modalidade | string(3) | não | Modalidade da Cobrança |
| cancinstr | string(3) | não | Código de Instrução de Cancelamento, Baixa ou Devolução |
| pdv_enviar | string(1) | não | Utiliza a Conta Corrente no OmiePDV |
| pdv_sincr_analitica | string(1) | não | Sincronização Analítica para a Conta Corrente (Venda a Venda) |
| pdv_dias_venc | integer | não | Dias para Vencimento |
| pdv_num_parcelas | integer | não | Número de Parcelas |
| pdv_tipo_tef | integer | não | Tipo de TEF: 1-Nenhum 3-Paygo X-SITEF |
| pdv_cod_adm | integer | não | Código da Adminstradora de Cartão |
| pdv_limite_pacelas | integer | não | Limite máximo de parcelas |
| pdv_taxa_loja | decimal | não | Taxa de Juros da Loja |
| pdv_taxa_adm | decimal | não | Taxa da operadora |
| pdv_categoria | string(20) | não | Código da Categoria para o PDV. |
| pdv_bandeira | string(70) | não | Bandeira do Cartão. Utilize a tag "cCodigo" do método "ListarBandeira" da API /api/v1/geral/bandeiracartao/ para obter essa informação. |
| cCnpjInstFinanc | string(20) | não | CNPJ da instituição financeira. |
| cTipoCartao | string(1) | não | Tipo de Cartão para Administradoras de Cartão. Pode ser: 0 - Débito e Crédito. 1 - Débito. 2 - Crédito. |
| cEstabelecimento | string(70) | não | Indica o código do estabelecimento. |
| nome_gerente | string(40) | não | Nome do Gerente da Conta Corrente. |
| ddd | string(5) | não | DDD do Telefone de Contato do Gerente da Agência |
| telefone | string(15) | não | Telefone de Contato do Gerente da Agência |
| email | string(200) | não | E-mail do Gerente da Conta Corrente |
| endereco | string(50) | não | Endereço da Agência |
| numero | string(5) | não | Número do Endereço |
| bairro | string(60) | não | Bairro |
| complemento | string(15) | não | Complemento do Número do Endereço |
| estado | string(2) | não | Estado da Agência |
| cidade | string(40) | não | Cidade da Agência |
| cep | string(9) | não | CEP da Agência |
| codigo_pais | string(4) | não | Código do País |
| data_inc | string(10) | não | Data de Inclusão |
| hora_inc | string(8) | não | Hora de Inclusão |
| user_inc | string(10) | não | Usuário da Inclusão |
| data_alt | string(10) | não | Data de alteração |
| hora_alt | string(8) | não | Hora de Alteração |
| user_alt | string(10) | não | Usuário de Alteração |
| importado_api | string(1) | não | Registro importado pela API |
| bloqueado | string(1) | não | Registro Bloqueado pela API |
| inativo | string(1) | não | Indica se o cadastro da conta corrente está inativo (S/N). |

### fin_conta_corrente_cadastroArray

Este parâmetro é um array do tipo fin_conta_corrente_cadastro

Lista de fin_conta_corrente_cadastro

### fin_conta_corrente_cadastro_response

UpsertContaCorrente Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCC | integer | não | Código da conta corrente no Omie. |
| cCodCCInt | string(20) | não | Código de Integração do Parceiro. |
| cCodStatus | string(4) | não | Código do status |
| cDesStatus | text | não | Descrição do Status |

### fin_conta_corrente_chave

ConsultarContaCorrente Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCC | integer | não | Código da conta corrente no Omie. |
| cCodCCInt | string(20) | não | Código de Integração do Parceiro. |

### fin_conta_corrente_listar_request

ListarContasCorrentes Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | integer codigo_integracao string pagina integer registros_por_pagina integer apenas_importado_api string 1 ordenar_por string 100 ordem_descrescente string 1 filtrar_por_data_de string 10 filtrar_por_data_ate string 10 filtrar_apenas_inclusao string 1 filtrar_apenas_alteracao string 1 filtrar_apenas_ativo string 1(20) | não | Filtrar apenas contas correntes ativas |
| filtrar_por_descricao | string(100) | não | Filtrar apenas contas correntes por descrição |

### fin_conta_corrente_listar_response

ListarContasCorrentes Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer total_de_paginas integer registros integer total_de_registros integer ListarContasCorrentes ListarContasCorrentesArray | não | Lista de contas correntes. |

### fin_conta_corrente_lote_request

UpsertContaCorrentePorLote Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| lote | integer | não | Número do Lote |
| fin_conta_corrente_cadastro | fin_conta_corrente_cadastroArray | não | Lista de Contas Correntes |

### fin_conta_corrente_lote_response

UpsertContaCorrentePorLote Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| lote | integer | não | Número do Lote |
| cCodStatus | string(4) | não | Código do status |
| cDesStatus | text | não | Descrição do Status |

### fin_conta_corrente_pesquisar

PesquisarContaCorrente Request

### fin_conta_corrente_pesquisar_resposta

PesquisarContaCorrente Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer total_de_paginas integer registros integer total_de_registros integer conta_corrente_lista conta_corrente_listaArray | não | Lista de contas correntes |

### fin_conta_corrente_resumo_request

ListarResumoContasCorrentes Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | integer codigo_integracao string pagina integer registros_por_pagina integer apenas_importado_api string 1 ordenar_por string 100 ordem_descrescente string 1 filtrar_por_data_de string 10 filtrar_por_data_ate string 10 filtrar_apenas_inclusao string 1 filtrar_apenas_alteracao string 1 filtrar_apenas_ativo string 1(20) | não | Filtrar apenas contas correntes ativas |

### fin_conta_corrente_resumo_response

ListarResumoContasCorrentes Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer total_de_paginas integer registros integer total_de_registros integer conta_corrente_lista conta_corrente_listaArray | não | Lista de contas correntes |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
