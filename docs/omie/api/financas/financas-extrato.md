# Extrato de Conta Corrente — `ExtratoContaCorrente`

> Fonte: https://app.omie.com.br/api/v1/financas/extrato/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Finanças
- **Descrição:** Listagem do extrato de conta corrente
- **Endpoint:** `POST https://app.omie.com.br/api/v1/financas/extrato/`
- **Versão:** v1
- **Métodos:** `ListarExtrato`

## Métodos

### ListarExtrato

Listagem do Extrato

| Parâmetro | Tipo | Descrição |
|---|---|---|
| extratocontacorrente_listarextrato_request | [extratocontacorrente_listarextrato_request](#extratocontacorrente_listarextrato_request) | ListarExtrato Request |

**Retorno:** extratocontacorrente_listarextrato_response — ListarExtrato Response

Exemplo de `param`:

```json
{
"nCodCC": 0,
"cCodIntCC": "",
"dPeriodoInicial": "",
"dPeriodoFinal": ""
}
```

## Tipos

### extratocontacorrente_listarextrato_request

ListarExtrato Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCC | integer | não | Código da Conta Corrente. |
| cCodIntCC | string(20) | não | Código de Integração da Conta Corrente. |
| dPeriodoInicial | string(10) | não | Período Inicial. Preecher no formato DD/MM/AAAA. |
| dPeriodoFinal | string(10) | não | Período final. Preecher no formato DD/MM/AAAA. |
| cExibirApenasSaldo | string(1) | não | Exibe apenas os saldos da Conta Corrente. |

### extratocontacorrente_listarextrato_response

ListarExtrato Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodCC | integer | não | Código da Conta Corrente. |
| cCodIntCC | string(20) | não | Código de Integração da Conta Corrente. |
| nCodAgencia | string(10) | não | Código da Agência. |
| nCodBanco | string(3) | não | Código do Banco. |
| nNumConta | string(25) | não | Número da Conta Corrente. |
| cDescricao | string(40) | não | Descrição da Conta Corrente. |
| cCodTipo | string(2) | não | Código do Tipo da Conta Corrente. |
| cDesTipo | string(80) | não | Descrição do Tipo da Conta Corrente. |
| cFluxoCaixa | string(1) | não | Conta Corrente é visível no Fluxo de Caixa (S/N). |
| cResumoExecutivo | string(1) | não | Conta Corrente é visível no Resumo Executivo (S/N). |
| dPeriodoInicial | string(10) | não | Período Inicial. Preecher no formato DD/MM/AAAA. |
| dPeriodoFinal | string(10) | não | Período final. Preecher no formato DD/MM/AAAA. |
| nSaldoAnterior | decimal | não | Saldo Anterior Realizado. |
| nSaldoAnteriorPrevisto | decimal | não | Saldo Anterior Previsto. |
| nSaldoAtual | decimal | não | Saldo Atual Realizado disponível para hoje. |
| nSaldoAtualPrevisto | decimal | não | Saldo Atual Previsto. |
| nSaldoConciliado | decimal | não | Saldo Conciliado até o momento. |
| nSaldoProvisorio | decimal | não | Saldo provisório para hoje. |
| nLimiteCreditoTotal | decimal | não | Limite de Crédito Total. |
| nSaldoDisponivel | decimal | não | Saldo Disponível para hoje. |
| listaMovimentos | listaMovimentosArray | não | Lista de movimentos do período. |

### listaMovimentos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodLancamento | integer | não | Código do Lançamento. |
| nCodLancRelac | integer | não | Código do Lançamento original relacionado (quando houver parcelamento) |
| cSituacao | string(40) | não | Situação do lançamento. |
| dDataLancamento | string(10) | não | Data do lançamento. |
| cDesCliente | string(100) | não | Cliente ou Fornecedor (Nome Fantasia). |
| cTipoDocumento | string(50) | não | Tipo de Documento. |
| cNumero | string(20) | não | Número do Documento. |
| nValorDocumento | decimal | não | Valor do documento. |
| nSaldo | decimal | não | Saldo realizado em R$. |
| nSaldoPrev | decimal | não | Saldo Previsto R$. |
| cCodCategoria | string(20) | não | Código da Categoria. |
| cDesCategoria | string(350) | não | Descrição da Categoria. |
| cDocumentoFiscal | string(20) | não | Número do Documento Fiscal (Nota Fiscal, Cupom Fiscal, CT-e, etc) |
| cParcela | string(7) | não | Número da parcela. |
| cNossoNumero | string(30) | não | Nosso Número. |
| cOrigem | string(50) | não | Origem do lançamento. |
| cVendedor | string(70) | não | Nome do Vendedor. |
| cProjeto | string(70) | não | Descrição do Projeto. |
| nCodCliente | integer | não | Cliente ou Fornecedor (Código) |
| cRazCliente | string(60) | não | Cliente ou Fornecedor (Razão Social) |
| cDocCliente | string(20) | não | Cliente ou Fornecedor (CNPJ/CPF) |
| cObservacoes | text | não | Observações. |
| cDataInclusao | string(10) | não | Data de Inclusão. |
| cHoraInclusao | string(8) | não | Hora de Inclusão. |
| cNatureza | string(1) | não | Natureza da operação. |
| cBloqueado | string(1) | não | Lançamento bloqueado (S/N). |
| dDataConciliacao | string(10) | não | Data da conciliação. |

### listaMovimentosArray

Este parâmetro é um array do tipo listaMovimentos

Lista de listaMovimentos

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
