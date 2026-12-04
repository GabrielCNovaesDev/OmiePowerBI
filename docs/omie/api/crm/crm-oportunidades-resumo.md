# Oportunidades - Resumo — `ResumoOportunidades`

> Fonte: https://app.omie.com.br/api/v1/crm/oportunidades-resumo/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** CRM
- **Descrição:** Resumo de Oportunidades
- **Endpoint:** `POST https://app.omie.com.br/api/v1/crm/oportunidades-resumo/`
- **Versão:** v1
- **Métodos:** `ObterListaOp`, `ObterResumoOp`

## Métodos

### ObterListaOp

Lista de Oportunidades.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| resumooportunidades_obterlistaop_request | [resumooportunidades_obterlistaop_request](#resumooportunidades_obterlistaop_request) | ObterListaOp Request |

**Retorno:** resumooportunidades_obterlistaop_response — ObterListaOp Response

Exemplo de `param`:

```json
{
"cMesAno": "04/2022",
"cTemperatura": "em-processo"
}
```

### ObterResumoOp

Resumo das oportunidades.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| resumooportunidades_obterresumoop_request | [resumooportunidades_obterresumoop_request](#resumooportunidades_obterresumoop_request) | ObterResumoOp Request |

**Retorno:** resumooportunidades_obterresumoop_response — ObterResumoOp Response

Exemplo de `param`:

```json
{
"nIdVendedor":0,
"nIdParceiro":0,
"cMesAno":"02/2022",
"lApenasResumo": true
}
```

## Tipos

### ObterListaOpRequest

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cMesAno | text | não | Mes e ano. (MM/AAAA). Default mês atual. Preenchimento opcional. |
| cTemperatura | text | não | Informe a temperatura da Oportundiade. Pode ser: em-processo boas-chances comprometido conquistado Preenchimento obrigatório. |

### funilOportunidades

Funil de oportunidades.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| mesAtual | mesAtual | não | Resumo total mês atual. |
| proximoMes | proximoMes | não | Resumo total próximo mês. |
| mesesSeguintes | mesesSeguintes | não | Resumo total próximos meses. |

### listaDetalhesOp

Lista de oportunidades.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdOportunidade | integer | não | ID da Oportunidade. |
| cDescricao | string(100) | não | Descrição da Oportunidade. |
| nIdConta | integer | não | Id da Conta. |
| cNomeConta | string(100) | não | Nome da Conta. |
| nIdContato | integer | não | ID do Contato. |
| cNomeContato | string(100) | não | Nome do Contato. |
| nIdVendedor | integer | não | Código do usuário / vendedor. |
| cNomeVendedor | string(100) | não | Nome do vendedor. |
| cNomeSolucao | string(100) | não | Nome da Solução. |
| nTemperatura | integer | não | Temperatura da Oportunidade. (°C) |
| cSituacao | string(100) | não | Situação da Oportunidade. Indica se a Oportunidade está como Previsão,Atrasada ou Concluída. |
| cIcone | string cCor string 100 vTicket decimal(100) | não | Valor do Ticket Calculado da Oportunidade. |
| nQtdeTarefas | integer | não | Indica o número de tarefas da oportunidade. |

### listaDetalhesOpArray

Este parâmetro é um array do tipo listaDetalhesOp

Lista de listaDetalhesOp

### mesAtual

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nEmProcesso | decimal | não | Quantidade em processo. |
| nBoasChances | decimal | não | Quantidade boas chances. |
| nComprometido | decimal | não | Quantidade comprometido. |
| nConquistado | decimal | não | Quantidade conquistado. |
| vEmProcesso | decimal | não | Valor em processo. |
| vBoasChances | decimal | não | Valor boas chances. |
| vComprometido | decimal | não | Valor comprometido. |
| vConquistado | decimal | não | Valor conquistado. |

### mesesSeguintes

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nEmProcesso | decimal | não | Quantidade em processo. |
| nBoasChances | decimal | não | Quantidade boas chances. |
| nComprometido | decimal | não | Quantidade comprometido. |
| vEmProcesso | decimal | não | Valor em processo. |
| vBoasChances | decimal | não | Valor boas chances. |
| vComprometido | decimal | não | Valor comprometido. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### proximoMes

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nEmProcesso | decimal | não | Quantidade em processo. |
| nBoasChances | decimal | não | Quantidade boas chances. |
| nComprometido | decimal | não | Quantidade comprometido. |
| vEmProcesso | decimal | não | Valor em processo. |
| vBoasChances | decimal | não | Valor boas chances. |
| vComprometido | decimal | não | Valor comprometido. |

### resumooportunidades_obterlistaop_request

ObterListaOp Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cMesAno | text | não | Mes e ano. (MM/AAAA). |
| cTemperatura | text | sim | Informe a temperatura da Oportunidade. Pode ser: em-processo boas-chances comprometido conquistado |

### resumooportunidades_obterlistaop_response

ObterListaOp Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| listaDetalhesOp | listaDetalhesOpArray | não | Lista de oportunidades. |

### resumooportunidades_obterresumoop_request

ObterResumoOp Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdVendedor | integer | não | Código do usuário / vendedor. |
| nIdParceiro | integer | não | Código do parceiro ou equipe. |
| cMesAno | text | não | Mes e ano. (MM/AAAA). |
| lApenasResumo | boolean | não | Exibir apenas o resumo. Quando true será retornado as estruturas: funilOportunidades->mesAtual saudePipeline Quando false retornará todas as estruturas. Default = true |

### resumooportunidades_obterresumoop_response

ObterResumoOp Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdVendedor | integer | não | Código do usuário / vendedor. |
| nIdParceiro | integer | não | Código do parceiro ou equipe. |
| cMesAno | text | não | Mes e ano. (MM/AAAA). |
| funilOportunidades | funilOportunidades | não | Funil de oportunidades. |
| saudePipeline | saudePipeline | não | Saúde do pipeline. |

### saudePipeline

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| vMeta | decimal | não | Valor meta. |
| vConquistado | decimal | não | Valor conquistado. |
| nConquistado | decimal | não | Quantidade conquistado. |
| vNecessario | decimal | não | Valor necessário. |
| vARealizar | decimal | não | Valor a realizar. |
| pExistente | decimal | não | Percentual existente. |
| nSaude | decimal | não | Valor saúde. |
| nIndicador | decimal | não | Indicador do status do pipeline. Pode ser de 0 até 300. |
| nMultiplicador | decimal | não | Multiplicador da meta. |
| cStatus | string(10) | não | Status da saúde do pipeline. Pode ser: Se <= 100 = CRÍTICO Se entre 100 e 200 = ACEITÁVEL Se maior que 200 = EXCELENTE |
