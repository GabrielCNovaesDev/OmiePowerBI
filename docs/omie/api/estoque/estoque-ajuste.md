# Ajustes de Estoque — `AjusteEstoque`

> Fonte: https://app.omie.com.br/api/v1/estoque/ajuste/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Compras, Estoque e Produção › Estoque
- **Descrição:** Cria/exclui movimentações do estoque
- **Endpoint:** `POST https://app.omie.com.br/api/v1/estoque/ajuste/`
- **Versão:** v1
- **Métodos:** `AlterarEstoqueMinimo`, `ExcluirAjusteEstoque`, `IncluirAjusteEstoque`, `ListarAjusteEstoque`

## Métodos

### AlterarEstoqueMinimo

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ajusteestoque_alterarestoqueminimo_request | [ajusteestoque_alterarestoqueminimo_request](#ajusteestoque_alterarestoqueminimo_request) | AlterarEstoqueMinimo Request |

**Retorno:** ajusteestoque_alterarestoqueminimo_response — AlterarEstoqueMinimo Response

Exemplo de `param`:

```json
{
"codigo_local_estoque": 0,
"id_prod": 16487740,
"cod_int": "",
"quan_min": "15"
}
```

### ExcluirAjusteEstoque

Excluir um Movimento de Ajuste de Estoque.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ajusteestoque_excluirajusteestoque_request | [ajusteestoque_excluirajusteestoque_request](#ajusteestoque_excluirajusteestoque_request) | ExcluirAjusteEstoque Request |

**Retorno:** ajusteestoque_excluirajusteestoque_response — ExcluirAjusteEstoque Response

Exemplo de `param`:

```json
{
"id_ajuste": 0
}
```

### IncluirAjusteEstoque

Incluir um Ajuste de Estoque.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ajusteestoque_incluirajusteestoque_request | [ajusteestoque_incluirajusteestoque_request](#ajusteestoque_incluirajusteestoque_request) | IncluirAjusteEstoque Request |

**Retorno:** ajusteestoque_incluirajusteestoque_response — IncluirAjusteEstoque Response

Exemplo de `param`:

```json
{
"codigo_local_estoque": 0,
"id_prod": 16487740,
"data": "30/09/2026",
"quan": "15",
"obs": "Ajuste feito pela ferramenta de Teste de API (30082)",
"origem": "AJU",
"tipo": "SLD",
"motivo": "INV",
"valor": 10
}
```

### ListarAjusteEstoque

Listar os ajuste de estoque.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ajusteestoque_listarajusteestoque_request | [ajusteestoque_listarajusteestoque_request](#ajusteestoque_listarajusteestoque_request) | ListarAjusteEstoque Request |

**Retorno:** ajusteestoque_listarajusteestoque_response — ListarAjusteEstoque Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 100,
"apenas_importado_api": "N"
}
```

## Tipos

### ajuste_estoque_lista

Lista dos ajustes de estoque encontrados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| id_ajuste | integer | não | Código do ajuste; use-o no ExcluirAjusteEstoque. |
| cod_int_ajuste | string(60) | não | Código de integração do ajuste de estoque. O valor informado em cod_int_ajuste na inclusão; vem vazio quando não foi informado. |
| codigo_local_estoque | integer | não | Código do local do estoque. |
| id_prod | integer | não | Código do produto. |
| data | string(10) | não | Data do ajuste. |
| obs | text | não | Observação do movimento de estoque. |
| id_local_ds | integer | não | Código do local de estoque de destino, preenchido nas transferências. |
| quantidade | decimal | não | Quantidade do movimento. |
| valor | decimal | não | Valor do Movimento. |
| tipo | string(3) | não | Tipo do Ajuste de Estoque. Pode ser: ENT - Efetua uma entrada no estoque. SAI - Efetua uma saída no estoque. SLD - Efetua um ajuste do estoque. |
| origem | string(3) | não | Origem do Movimento de Estoque. Pode ser: AJU - Ajuste manual de estoque. PDV - Ajuste realizado pelo PDV. |
| motivo | string(3) | não | Motivo do ajuste. Pode ser: Entrada: INV - Ajuste por Inventário. OPE - Integração com Ordem de Produção - Entrada. PDV - Integração com PDV. INI - Ajuste por Inventário (Estoque Inicial). Saída: INV - Ajuste por Inventário. PER - Baixa por Perda ou Quebra. OPS - Integração com Ordem de Produção - Saída. PDV - Integração com PDV. Ajuste saldo estoque: INV - Ajuste por Inventário. INI - Ajuste por Inventário (Estoque Inicial). CMC - Ajuste do Valor do CMC. PDV - Integração com PDV. Transferência entre locais: TPQ - Transferência por Perda ou Quebra. TRF - Transferência entre Locais de Estoque. |
| bloqueado | string(1) | não | Indica se o ajuste está bloqueado (S/N). |
| imp_api | string(1) | não | Indica se o ajuste foi incluído pela API (S/N). |

### ajuste_estoque_listaArray

Este parâmetro é um array do tipo ajuste_estoque_lista

Lista de ajuste_estoque_lista

### ajusteestoque_alterarestoqueminimo_request

AlterarEstoqueMinimo Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_local_estoque | integer | não | Código do local do estoque. |
| cod_int | string(20) | não | Código de Integração do Produto. Preencha esse campo apenas se não tiver preenchido o campo "id_prod". É o codigo_produto_integracao do cadastro do produto (geral/produtos). |
| id_prod | integer | não | Código do produto. |
| quan_min | decimal | não | Novo valor para quantidade mínima no estoque. |

### ajusteestoque_alterarestoqueminimo_response

AlterarEstoqueMinimo Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_status | text | não | Código do Status de Resposta do Movimento de Estoque. |
| descricao_status | text | não | Descrição do Status de Resposta do Movimento de Ajuste de Estoque. |

### ajusteestoque_excluirajusteestoque_request

ExcluirAjusteEstoque Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| id_ajuste | integer | não | Código do ajuste; use-o no ExcluirAjusteEstoque. |

### ajusteestoque_excluirajusteestoque_response

ExcluirAjusteEstoque Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_status | text | não | Código do Status de Resposta do Movimento de Estoque. |
| descricao_status | text | não | Descrição do Status de Resposta do Movimento de Ajuste de Estoque. |
| id_movest | integer | não | ID do Movimento de Ajuste de Estoque (Original). |
| id_ajuste | integer | não | Código do ajuste; use-o no ExcluirAjusteEstoque. |

### ajusteestoque_incluirajusteestoque_request

IncluirAjusteEstoque Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_local_estoque | integer | não | Código do local do estoque. |
| id_prod | integer | não | Código do produto. |
| cod_int | string(20) | não | Código de Integração do Produto. Preencha esse campo apenas se não tiver preenchido o campo "id_prod". É o codigo_produto_integracao do cadastro do produto (geral/produtos). |
| cod_int_ajuste | string(60) | não | Código de integração do ajuste de estoque. O valor informado em cod_int_ajuste na inclusão; vem vazio quando não foi informado. |
| data | string(10) | não | Data do ajuste. |
| tipo | text | sim | Tipo do Ajuste de Estoque. Pode ser: ENT - Efetua uma entrada no estoque. SAI - Efetua uma saída no estoque. SLD - Efetua um ajuste do estoque. TRF - Efetua uma transferência entre locais de estoque. Em SLD, o saldo passa a ser a quantidade informada em quan. |
| quan | decimal | não | Quantidade do Movimento. Em SLD, é o saldo final desejado; em ENT, SAI e TRF, é a quantidade movimentada. |
| valor | decimal | não | Valor do Movimento. |
| obs | text | não | Observação do Movimento de Estoque. |
| origem | string(3) | não | Origem do Movimento de Estoque. Pode ser: AJU - Ajuste manual de estoque. PDV - Ajuste realizado pelo PDV. |
| motivo | string(3) | não | Motivo do ajuste. Pode ser: Entrada: INV - Ajuste por Inventário. OPE - Integração com Ordem de Produção - Entrada. PDV - Integração com PDV. INI - Ajuste por Inventário (Estoque Inicial). Saída: INV - Ajuste por Inventário. PER - Baixa por Perda ou Quebra. OPS - Integração com Ordem de Produção - Saída. PDV - Integração com PDV. Ajuste saldo estoque: INV - Ajuste por Inventário. INI - Ajuste por Inventário (Estoque Inicial). CMC - Ajuste do Valor do CMC. PDV - Integração com PDV. Transferência entre locais: TPQ - Transferência por Perda ou Quebra. TRF - Transferência entre Locais de Estoque. |
| codigo_local_estoque_destino | integer | não | Obrigatório quando utilizar Tipo = "TRF" Código do local de estoque destino para a transferência. Precisa ser diferente de codigo_local_estoque. |
| lote_validade | lote_validadeArray | não | Informações referente ao lote e validade do produto. Obrigatório preenchimento para produtos que possuem controle de lote quando a tag [tipo] for 'ENT' (entrada) ou 'TRF' (transferência). Na saída (tipo = 'SAI'), o preenchimento é opcional quando o método de consumo do lote está configurado como FEFO, FIFO ou LIFO: nesse caso os lotes são consumidos automaticamente conforme o método. Continua obrigatório quando o método de consumo é Manual ou não está configurado. |
| empresa | integer | não | Código da empresa. DEPRECATED. Não é necessário informar esse campo. |

### ajusteestoque_incluirajusteestoque_response

IncluirAjusteEstoque Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_status | text | não | Código do Status de Resposta do Movimento de Estoque. |
| descricao_status | text | não | Descrição do Status de Resposta do Movimento de Ajuste de Estoque. |
| id_movest | integer | não | ID do Movimento de Ajuste de Estoque (Original). |
| id_ajuste | integer | não | Código do ajuste; use-o no ExcluirAjusteEstoque. |

### ajusteestoque_listarajusteestoque_request

ListarAjusteEstoque Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Página devolvida. |
| registros_por_pagina | integer | não | Registros por página; o máximo é 100. |
| ordenar_por | string(100) | não | Ordenar o resultado da página por: DATA_MOVIMENTO LOCAL_ESTOQUE PRODUTO. Padrão: DATA_MOVIMENTO. |
| cod_int_ajuste | string(60) | não | Código de integração do ajuste de estoque. O valor informado em cod_int_ajuste na inclusão; vem vazio quando não foi informado. |
| codigo_local_estoque | integer | não | Código do local do estoque. |
| id_prod | integer | não | Código do produto. |
| tipo | string(3) | não | Tipo do Ajuste de Estoque. Pode ser: ENT - Efetua uma entrada no estoque. SAI - Efetua uma saída no estoque. SLD - Efetua um ajuste do estoque. |
| origem | string(3) | não | Origem do Movimento de Estoque. Pode ser: AJU - Ajuste manual de estoque. PDV - Ajuste realizado pelo PDV. |
| motivo | string(3) | não | Motivo do ajuste. Pode ser: Entrada: INV - Ajuste por Inventário. OPE - Integração com Ordem de Produção - Entrada. PDV - Integração com PDV. INI - Ajuste por Inventário (Estoque Inicial). Saída: INV - Ajuste por Inventário. PER - Baixa por Perda ou Quebra. OPS - Integração com Ordem de Produção - Saída. PDV - Integração com PDV. Ajuste saldo estoque: INV - Ajuste por Inventário. INI - Ajuste por Inventário (Estoque Inicial). CMC - Ajuste do Valor do CMC. PDV - Integração com PDV. Transferência entre locais: TPQ - Transferência por Perda ou Quebra. TRF - Transferência entre Locais de Estoque. |
| data_movimento_de | string(10) | não | Data do Movimento inicio. Formato dd/mm/aaaa. |
| data_movimento_ate | string(10) | não | Data movimento final. Formato dd/mm/aaaa. |
| apenas_importado_api | string(1) | não | Preencher com "S" ou "N". Informe "N" para listar todos os ajustes. |

### ajusteestoque_listarajusteestoque_response

ListarAjusteEstoque Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Página devolvida. |
| total_de_paginas | integer | não | Total de páginas. |
| registros | integer | não | Registros nesta página. |
| total_de_registros | integer | não | Total de registros encontrados. |
| ajuste_estoque_lista | ajuste_estoque_listaArray | não | Lista dos ajustes de estoque encontrados. |

### lote_validade

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdLote | integer | não | Id do lote do produto. Obrigatório quando o produto possui controle de lote e a tag [tipo] for diferente de 'ENT' (entrada). |
| nQtdLote | decimal | não | Informe aqui a quantidade do lote para o produto. |
| cNumLote | string(60) | não | Número do lote do produto. Deve ser informado apenas quando a tag [tipo] for 'ENT' (entrada) e a tag [nIdLote] não for informada, com isso, será criado um novo lote a partir do número informado. |
| cCodAgreg | string(20) | não | Código de agregação do lote do produto. Deve ser informado apenas quando a tag [tipo] for 'ENT' (entrada) e a tag [nIdLote] não for informada. |
| dDataFab | text | não | Data de fabricação do lote. Deve ser informado apenas quando a tag [tipo] for 'ENT' (entrada) e a tag [nIdLote] não for informada. Como default é utilizado a data atual. Formato dd/mm/aaaa. |
| dDataVal | text | não | Data de validade do lote. Deve ser informado apenas quando a tag [tipo] for 'ENT' (entrada) e a tag [nIdLote] não for informada, situação em que o preenchimento é obrigatório. Formato dd/mm/aaaa. |

### lote_validadeArray

Este parâmetro é um array do tipo lote_validade

Lista de lote_validade

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
