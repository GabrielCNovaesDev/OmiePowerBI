# Resumo — `ResumoProdutosCompras`

> Fonte: https://app.omie.com.br/api/v1/produtos/compras-resumo/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Compras, Estoque e Produção
- **Descrição:** Resumo de compras
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/compras-resumo/`
- **Versão:** v1
- **Métodos:** `ObterResumoCompras`

## Métodos

### ObterResumoCompras

Obtem o resumo das compras de produtos.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ObterResumoComprasRequest | [ObterResumoComprasRequest](#obterresumocomprasrequest) | ObterResumoCompras Request |

**Retorno:** ObterResumoComprasResponse — ObterResumoCompras Response

Exemplo de `param`:

```json
{
"dDataInicio":"30/09/2026",
"dDataFim":"30/09/2026"
}
```

## Tipos

### ObterResumoComprasRequest

ObterResumoCompras Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dDataInicio | string(10) | não | Data Inicial de Consulta. |
| dDataFim | string(10) | não | Data final de Consulta. |

### ObterResumoComprasResponse

ObterResumoCompras Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dDataInicio | string(10) | não | Data Inicial de Consulta. |
| dDataFim | string(10) | não | Data final de Consulta. |
| painelNfeCompra | painelNfeCompra | não | Exibe os totais de faturamentos de Notas Fiscais de entrada. (NF-e). |
| painelCteCompra | painelCteCompra | não | Exibe os totais de faturamentos de Conhecimentos de Transporte de entrada. (CT-e). |
| requisicaoCompra | requisicaoCompra | não | Exibe os totais das Requisições de Compras. |
| pedidoCompra | pedidoCompra | não | Exibe os totais dos Pedidos de Compras. |
| faturamentoResumo | faturamentoResumo | não | Exibe os totais de faturamentos (NF-e + Pedido de Compra). |

### compras

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nTotal | decimal | não | Quantidade total. |
| vTotal | decimal | não | Valor total. |

### emAberto

Estrutura contendo os valores em aberto.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nTotal | decimal | não | Quantidade total. |
| vTotal | decimal | não | Valor total. |

### emitidasEmpresaCte

Exibe os totais de faturamentos dos Conhecimentos de Transporte (CT-e) emitidos pelo fornecedor.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| entradaCte | entradaCte | não | Exibe os totais de faturamentos dos Conhecimentos de Transporte (CT-e) de entrada. |

### emitidasFornecedorNfe

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| entradaNfe | entradaNfe | não | Exibe os totais de faturamentos das Notas Fiscais (NF-e) de entrada. |

### entradaCte

Exibe os totais de faturamentos dos Conhecimentos de Transporte (CT-e) de entrada.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nFaturadas | decimal | não | Quantidade faturada. |
| vFaturadas | decimal | não | Valor faturado. |
| nCanceladas | decimal | não | Quantidade cancelada. |
| vCanceladas | decimal | não | Valor cancelado. |
| nTotal | decimal | não | Quantidade total. |
| vTotal | decimal | não | Valor total. |

### entradaNfe

Exibe os totais de faturamentos das Notas Fiscais (NF-e) de entrada.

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

### etapa1

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nTotal | decimal | não | Quantidade total. |
| cEtapa | text | não | Descrição dada à etapa. |

### etapa2

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nTotal | decimal | não | Quantidade total. |
| cEtapa | text | não | Descrição dada à etapa. |

### etapa3

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nTotal | decimal | não | Quantidade total. |
| cEtapa | text | não | Descrição dada à etapa. |

### etapa4

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nTotal | decimal | não | Quantidade total. |
| cEtapa | text | não | Descrição dada à etapa. |

### etapa5

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nTotal | decimal | não | Quantidade total. |
| cEtapa | text | não | Descrição dada à etapa. |

### etapa6

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nTotal | decimal | não | Quantidade total. |
| cEtapa | text | não | Descrição dada à etapa. |

### faturamentoResumo

Exibe os totais de faturamentos (NF-e + Pedido de Compra).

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

### ordemProducao

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| etapa1 | etapa1 | não | Primeira etapa do fluxo de Ordem de Produção. |
| etapa2 | etapa2 | não | Segunda etapa do fluxo de Ordem de Produção. |
| etapa3 | etapa3 | não | Terceira etapa do fluxo de Ordem de Produção. |
| etapa4 | etapa4 | não | Quarta etapa do fluxo de Ordem de Produção. |
| etapa5 | etapa5 | não | Quinta etapa do fluxo de Ordem de Produção. |
| etapa6 | etapa6 | não | Sexta etapa do fluxo de Ordem de Produção. |
| cVisualizar | string(1) | não | Indica se o aplicativo possuí a configuração desse tipo de documento. Pode ser: S N. |

### painelCteCompra

Exibe os totais de faturamentos de Conhecimentos de Transporte de entrada.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| emitidasEmpresaCte | emitidasEmpresaCte | não | Exibe os totais de faturamentos dos Conhecimentos de Transporte (CT-e) emitidos pelo fornecedor. |
| cVisualizar | string(1) | não | Indica se o aplicativo possuí a configuração desse tipo de documento. Pode ser: S N. |

### painelNfeCompra

Exibe os totais de faturamentos de Notas Fiscais de entrada.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| emitidasFornecedorNfe | emitidasFornecedorNfe | não | Exibe os totais de faturamentos das Notas Fiscais (NF-e) emitidas pelo própria fornecedor. |
| cVisualizar | string(1) | não | Indica se o aplicativo possuí a configuração desse tipo de documento. Pode ser: S N. |

### pedidoCompra

Exibe os totais dos Pedidos de Compras.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| emAberto | emAberto | não | Estrutura contendo os valores em aberto. |
| cIconePed | string cCorPed string 100 recebido recebido(100) | não | Exibe os totais dos pedidos de compras recebidos. |
| cIconeFat | string cCorFat string 100 cIcone string 100 cCor string 100 faturarHoje faturarHoje compras compras cCorCompras string 100 cCorEmAprov string 100 cIconeCompras string 100 cIconeEmAprov string 100 cVisualizar string 1(100) | não | Indica se o aplicativo possuí a configuração desse tipo de documento. Pode ser: S N. |

### recebido

Exibe os totais dos pedidos de compras recebidos.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nTotal | decimal | não | Quantidade total. |
| vTotal | decimal | não | Valor total. |

### requisicaoCompra

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| emAberto | emAberto | não | Estrutura contendo os valores em aberto. |
