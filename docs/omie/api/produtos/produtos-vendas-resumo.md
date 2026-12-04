# Resumo — `ResumoProdutosVendas`

> Fonte: https://app.omie.com.br/api/v1/produtos/vendas-resumo/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › Pedidos de Venda
- **Descrição:** Resumo de vendas de NF-e, CT-e e Cupom Fiscal
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/vendas-resumo/`
- **Versão:** v1
- **Métodos:** `ObterResumoProdutos`

## Métodos

### ObterResumoProdutos

Obtem o resumo das vendas de produtos (Resumo de faturamento de produtos)

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ObterResumoVendasRequest | [ObterResumoVendasRequest](#obterresumovendasrequest) | ObterResumoProdutos Request |

**Retorno:** ObterResumoVendasResponse — ObterResumoProdutos Response

Exemplo de `param`:

```json
{
"dDataInicio":"30/09/2026",
"dDataFim":"30/09/2026",
"lApenasResumo": true
}
```

## Tipos

### ObterResumoVendasRequest

ObterResumoProdutos Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dDataInicio | string(10) | não | Data Inicial de Consulta. |
| dDataFim | string(10) | não | Data final de Consulta. |
| lApenasResumo | boolean | não | Exibir apenas o resumo. Quando true será retornado as estruturas: FaturamentoResumo pedidoVenda->faturarHoje propostaVenda->faturarHoje Quando false retornará todas as estruturas. Default = true. |

### ObterResumoVendasResponse

ObterResumoProdutos Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dDataInicio | string(10) | não | Data Inicial de Consulta. |
| dDataFim | string(10) | não | Data final de Consulta. |
| painelNfeVenda | painelNfeVenda | não | Exibe os totais de faturamentos de Notas Fiscais. (NF-e). |
| painelCteVenda | painelCteVenda | não | Exibe os totais de faturamentos de Conhecimentos de Transporte de saída. (CT-e). |
| painelCfeSat | painelCfeSat | não | Exibe os totais de faturamentos de Cupons Fiscais Eletrônicos. (CFe-SAT). |
| painelNfce | painelNfce | não | Exibe os totais de faturamentos de Notas Fiscais de Consumidor Eletrônica. (NFC-e). |
| painelCupom | painelCupom | não | Exibe os totais de faturamentos de Cupons Fiscais. (ECF). |
| faturamentoCupomResumo | faturamentoCupomResumo | não | Resumo do faturamento de cupons (ECF + SAT + NFC-e). |
| propostaVenda | propostaVenda | não | Exibe os totais das propostas de venda de produtos. |
| pedidoVenda | pedidoVenda | não | Exibe os totais de venda de produtos. |
| faturamentoResumo | faturamentoResumo | não | Exibe os totais de faturamentos (NF-e + NFC-e + CF-e-SAT + ECF + CT-e). |

### emAberto

Estrutura contendo os valores em aberto.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nTotal | decimal | não | Quantidade total. |
| vTotal | decimal | não | Valor total. |

### emitidasEmpresaCte

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cVisualizar | string(1) | não | Indica se o aplicativo possuí a configuração desse tipo de documento. Pode ser: S N. |
| saidaCte | saidaCte | não | Exibe os totais de faturamentos dos Conhecimentos de Transporte (CT-e) de saída. |

### emitidasEmpresaNfe

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cVisualizar | string(1) | não | Indica se o aplicativo possuí a configuração desse tipo de documento. Pode ser: S N. |
| saidaNfe | saidaNfe | não | Exibe os totais de faturamentos das Notas Fiscais (NF-e) de saída. |

### faturamentoCupomResumo

Resumo do faturamento de cupons (ECF + SAT + NFC-e).

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cVisualizar | string(1) | não | Indica se o aplicativo possuí a configuração desse tipo de documento. Pode ser: S N. |
| nFaturadas | decimal | não | Quantidade faturada. |
| vFaturadas | decimal | não | Valor faturado. |
| cIconeFat | string cCorFat string 100 nCanceladas decimal(100) | não | Quantidade cancelada. |
| vCanceladas | decimal | não | Valor cancelado. |
| cIconeCanc | string cCorCanc string 100 nPendentes decimal(100) | não | Quantidade pendente. |
| vPendentes | decimal | não | Valor pendente. |
| cIconePend | string cCorPend string 100 nContingencia decimal(100) | não | Quantidade em contigência. |
| vContingencia | decimal | não | Valor em contigência. |
| cIconeCont | string cCorCont string 100 nTotal decimal(100) | não | Quantidade total. |
| vTotal | decimal | não | Valor total. |

### faturamentoResumo

Exibe os totais de faturamentos (NF-e + NFC-e + CF-e-SAT + ECF + CT-e).

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nFaturadas | decimal | não | Quantidade faturada. |
| vFaturadas | decimal | não | Valor faturado. |
| cIconeFat | string cCorFat string 100 nCanceladas decimal(100) | não | Quantidade cancelada. |
| vCanceladas | decimal | não | Valor cancelado. |
| cIconeCanc | string cCorCanc string 100 nPendentes decimal(100) | não | Quantidade pendente. |
| vPendentes | decimal | não | Valor pendente. |
| cIconePend | string cCorPend string 100 nRejeitadas decimal(100) | não | Quantidade rejeitada. |
| vRejeitadas | decimal | não | Valor rejeitado. |
| cIconeRej | string cCorRej string 100 nTotal decimal(100) | não | Quantidade total. |
| vTotal | decimal | não | Valor total. |

### faturarHoje

Exibe os totais com o faturamento previsto para hoje.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nTotal | decimal | não | Quantidade total. |
| vTotal | decimal | não | Valor total. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### pagamentos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| vDinheiro | decimal | não | Total faturado em Dinheiro. |
| vCartao | decimal | não | Total faturado em Cartão. |
| vCheque | decimal | não | Total faturado em Cheque. |
| vAprazo | decimal | não | Total faturado a Prazo. |
| vOutros | decimal | não | Total faturado Outras formas de pagamento. |

### painelCfeSat

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nFaturadas | decimal | não | Quantidade faturada. |
| vFaturadas | decimal | não | Valor faturado. |
| nCanceladas | decimal | não | Quantidade cancelada. |
| vCanceladas | decimal | não | Valor cancelado. |
| nTotal | decimal | não | Quantidade total. |
| vTotal | decimal | não | Valor total. |

### painelCteVenda

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| emitidasEmpresaCte | emitidasEmpresaCte | não | Exibe os totais de faturamentos dos Conhecimentos de Transporte (CT-e) emitidos pela própria empresa. |

### painelCupom

Exibe os totais de faturamentos de Cupons Fiscais.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nFaturadas | decimal | não | Quantidade faturada. |
| vFaturadas | decimal | não | Valor faturado. |
| nCanceladas | decimal | não | Quantidade cancelada. |
| vCanceladas | decimal | não | Valor cancelado. |
| nTotal | decimal | não | Quantidade total. |
| vTotal | decimal | não | Valor total. |

### painelNfce

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nFaturadas | decimal | não | Quantidade faturada. |
| vFaturadas | decimal | não | Valor faturado. |
| nCanceladas | decimal | não | Quantidade cancelada. |
| vCanceladas | decimal | não | Valor cancelado. |
| nTotal | decimal | não | Quantidade total. |
| vTotal | decimal | não | Valor total. |

### painelNfeVenda

Exibe os totais de faturamentos de Notas Fiscais.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| emitidasEmpresaNfe | emitidasEmpresaNfe | não | Exibe os totais de faturamentos das Notas Fiscais (NF-e) emitidas pela própria empresa. |

### pedidoVenda

Exibe os totais de venda de produtos.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cNome | string(100) | não | Descrição da operação (Proposta / Pedido de venda). |
| cNomePlural | string(100) | não | Descrição da operação no plural (Proposta / Pedido de venda). |
| emAberto | emAberto | não | Estrutura contendo os valores em aberto. |
| cIconePed | string cCorPed string 100 faturarHoje faturarHoje(100) | não | Exibe os totais com o faturamento previsto para hoje. |
| cIconeHoje | string cCorHoje string 100 cIcone string 100 cCor string 100 nFaturadas decimal(100) | não | Quantidade faturada. |
| vFaturadas | decimal | não | Valor faturado. |
| nCanceladas | decimal | não | Quantidade cancelada. |
| vCanceladas | decimal | não | Valor cancelado. |
| nRejeitadas | decimal | não | Quantidade rejeitada. |
| vRejeitadas | decimal | não | Valor rejeitado. |

### propostaVenda

Exibe os totais das propostas de venda de produtos.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cVisualizar | string(1) | não | Indica se o aplicativo possuí a configuração desse tipo de documento. Pode ser: S N. |
| cNome | string(100) | não | Descrição da operação (Proposta / Pedido de venda). |
| cNomePlural | string(100) | não | Descrição da operação no plural (Proposta / Pedido de venda). |
| emAberto | emAberto | não | Estrutura contendo os valores em aberto. |

### saidaCte

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nFaturadas | decimal | não | Quantidade faturada. |
| vFaturadas | decimal | não | Valor faturado. |
| nCanceladas | decimal | não | Quantidade cancelada. |
| vCanceladas | decimal | não | Valor cancelado. |
| nPendentes | decimal | não | Quantidade pendente. |
| vPendentes | decimal | não | Valor pendente. |
| nTotal | decimal | não | Quantidade total. |
| vTotal | decimal | não | Valor total. |

### saidaNfe

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nFaturadas | decimal | não | Quantidade faturada. |
| vFaturadas | decimal | não | Valor faturado. |
| nCanceladas | decimal | não | Quantidade cancelada. |
| vCanceladas | decimal | não | Valor cancelado. |
| nPendentes | decimal | não | Quantidade pendente. |
| vPendentes | decimal | não | Valor pendente. |
| nRejeitadas | decimal | não | Quantidade rejeitada. |
| vRejeitadas | decimal | não | Valor rejeitado. |
| nTotal | decimal | não | Quantidade total. |
| vTotal | decimal | não | Valor total. |
