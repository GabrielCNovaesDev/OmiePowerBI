# Resumo — `ResumoServicos`

> Fonte: https://app.omie.com.br/api/v1/servicos/resumo/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Serviços e NFS-e
- **Descrição:** Resumo do Faturamento de Serviços
- **Endpoint:** `POST https://app.omie.com.br/api/v1/servicos/resumo/`
- **Versão:** v1
- **Métodos:** `ObterResumoServicos`

## Métodos

### ObterResumoServicos

| Parâmetro | Tipo | Descrição |
|---|---|---|
| resumoservicos_obterresumoservicos_request | [resumoservicos_obterresumoservicos_request](#resumoservicos_obterresumoservicos_request) | ObterResumoServicos Request |

**Retorno:** resumoservicos_obterresumoservicos_response — ObterResumoServicos Response

Exemplo de `param`:

```json
{
"dDataInicio":"30/09/2026",
"dDataFim":"30/09/2026",
"lApenasResumo": true
}
```

## Tipos

### contratoServico

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nFaturadas | decimal | não | Quantidade faturada. |
| vFaturadas | decimal | não | Valor faturado. |
| cIconeFat | string cCorFat string 100 nCanceladas decimal(100) | não | Quantidade cancelada. |
| vCanceladas | decimal | não | Valor cancelado. |
| cIconeCanc | string cCorCanc string 100 nRejeitadas decimal(100) | não | Quantidade rejeitada. |
| vRejeitadas | decimal | não | Valor rejeitado. |
| cIconeRej | string cCorRej string 100 nPendentes decimal(100) | não | Quantidade pendente. |
| vPendentes | decimal | não | Valor pendente. |
| cIconePend | string cCorPend string 100 emAberto emAberto(100) | não | Estrutura contendo os valores em aberto. |
| cIconePed | string cCorPed string 100 faturarHoje faturarHoje(100) | não | Exibe os totais com o faturamento previsto para hoje. |
| cIconeHoje | string cCorHoje string 100 cIcone string 100 cCor string 100 cVisualizar string 1(100) | não | Indica se o aplicativo possuí a configuração desse tipo de documento. Pode ser: S N |

### emAberto

Estrutura contendo os valores em aberto.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nTotal | decimal | não | Quantidade total. |
| vTotal | decimal | não | Valor total. |

### faturamentoNFSe

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cVisualizar | string(1) | não | Indica se o aplicativo possuí a configuração desse tipo de documento. Pode ser: S N |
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

### faturamentoRecibo

Exibe os totais de faturamentos de Recibos.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cVisualizar | string(1) | não | Indica se o aplicativo possuí a configuração desse tipo de documento. Pode ser: S N |
| nFaturadas | decimal | não | Quantidade faturada. |
| vFaturadas | decimal | não | Valor faturado. |
| cIconeFat | string cCorFat string 100 nCanceladas decimal(100) | não | Quantidade cancelada. |
| vCanceladas | decimal | não | Valor cancelado. |
| cIconeCanc | string cCorCanc string 100 nTotal decimal(100) | não | Quantidade total. |
| vTotal | decimal | não | Valor total. |

### faturamentoResumo

Exibe os totais de faturamentos (NFS-e + Recibos).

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

### faturamentoViaUnica

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cVisualizar | string(1) | não | Indica se o aplicativo possuí a configuração desse tipo de documento. Pode ser: S N |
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

### ordemServico

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cNome | string(100) | não | Descrição da operação ( ordem de serviço / Proposta ). |
| cNomePlural | string(100) | não | Descrição da operação no plural ( ordem de serviço / Proposta ). |
| emAberto | emAberto | não | Estrutura contendo os valores em aberto. |
| cIconePed | string cCorPed string 100 faturarHoje faturarHoje(100) | não | Exibe os totais com o faturamento previsto para hoje. |
| cIconeHoje | string cCorHoje string 100 cIcone string 100 cCor string 100 nFaturadas decimal(100) | não | Quantidade faturada. |
| vFaturadas | decimal | não | Valor faturado. |
| nCanceladas | decimal | não | Quantidade cancelada. |
| vCanceladas | decimal | não | Valor cancelado. |
| nRejeitadas | decimal | não | Quantidade rejeitada. |
| vRejeitadas | decimal | não | Valor rejeitado. |
| cVisualizar | string(1) | não | Indica se o aplicativo possuí a configuração desse tipo de documento. Pode ser: S N |

### painel

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| faturamentoResumo | faturamentoResumo | não | Exibe os totais de faturamentos (NFS-e + Recibos). |
| faturamentoNFSe | faturamentoNFSe | não | Exibe os totais de faturamentos de notas de serviço (NFS-e). |
| faturamentoRecibo | faturamentoRecibo | não | Exibe os totais de faturamentos de Recibos. |
| faturamentoViaUnica | faturamentoViaUnica | não | Exibe os totais de faturamentos de notas Via Única. |

### propostaServico

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cVisualizar | string(1) | não | Indica se o aplicativo possuí a configuração desse tipo de documento. Pode ser: S N |
| cNome | string(100) | não | Descrição da operação ( ordem de serviço / Proposta ). |
| cNomePlural | string(100) | não | Descrição da operação no plural ( ordem de serviço / Proposta ). |
| emAberto | emAberto | não | Estrutura contendo os valores em aberto. |

### resumoservicos_obterresumoservicos_request

ObterResumoServicos Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dDataInicio | string(10) | não | Data Inicial de Consulta. |
| dDataFim | string(10) | não | Data final de Consulta. |
| lApenasResumo | boolean | não | Exibir apenas o resumo. Quando true será retornado as estruturas: OrdemServico->faturarHoje ContratoServico->faturarHoje Quando false retornará todas as estruturas. Default = true |

### resumoservicos_obterresumoservicos_response

ObterResumoServicos Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dDataInicio | string(10) | não | Data Inicial de Consulta. |
| dDataFim | string(10) | não | Data final de Consulta. |
| painel | painel | não | Exibe os totais de faturamento de serviços. |
| ordemServico | ordemServico | não | Exibe os totais de Ordens de Serviço não faturadas. |
| contratoServico | contratoServico | não | Exibe os totais de Contratos de Serviço não faturados. |
| propostaServico | propostaServico | não | Exibe os totais das Propostas de Ordens de Serviço. |
