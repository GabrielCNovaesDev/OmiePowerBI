# Resumo — `ResumoPainelContador`

> Fonte: https://app.omie.com.br/api/v1/contador/resumo/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Painel do Contador
- **Descrição:** Resumo do Fechamento Contábil
- **Endpoint:** `POST https://app.omie.com.br/api/v1/contador/resumo/`
- **Versão:** v1
- **Métodos:** `ObterResumoContador`

## Métodos

### ObterResumoContador

Obtem o resumo do painel do contador.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| resumopainelcontador_obterresumocontador_request | [resumopainelcontador_obterresumocontador_request](#resumopainelcontador_obterresumocontador_request) | ObterResumoContador Request |

**Retorno:** resumopainelcontador_obterresumocontador_response — ObterResumoContador Response

Exemplo de `param`:

```json
{
"dDataInicio": "",
"dDataFim": ""
}
```

## Tipos

### listaFechamentoContabil

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dDataInicio | string(10) | não | Data Inicial de Consulta. |
| dDataFim | string(10) | não | Data final de Consulta. |
| cSituacao | string(100) | não | Indica a situção do fechamento contábil. |
| cAno | string(4) | não | Ano do fechamento contábil. |
| cMes | string(2) | não | Mês do fechamento contábil. |
| cLayout | string(100) | não | Layout do sistema contábil. |
| dEmail | string(10) | não | Data do envio de e-mail do fechamento contábil. |
| dBloqueado | string(10) | não | Data de bloqueio do fechamento contábil. |
| uBloqueado | string(100) | não | Indica o usuário que realizou o bloqueio do fechameto contábil. |
| cPeriodo | string(100) | não | Período de Fechamento contábil. Pode ser: Semanal Mensal Quinzenal |

### listaFechamentoContabilArray

Este parâmetro é um array do tipo listaFechamentoContabil

Lista de listaFechamentoContabil

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### resumopainelcontador_obterresumocontador_request

ObterResumoContador Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dDataInicio | string(10) | não | Data Inicial de Consulta. |
| dDataFim | string(10) | não | Data final de Consulta. |

### resumopainelcontador_obterresumocontador_response

ObterResumoContador Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dDataInicio | string(10) | não | Data Inicial de Consulta. |
| dDataFim | string(10) | não | Data final de Consulta. |
