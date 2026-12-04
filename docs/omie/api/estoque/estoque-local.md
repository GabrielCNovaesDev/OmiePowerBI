# Locais de Estoque — `LocalEstoque`

> Fonte: https://app.omie.com.br/api/v1/estoque/local/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Compras, Estoque e Produção › Estoque
- **Descrição:** Listagem dos Locais de Estoque
- **Endpoint:** `POST https://app.omie.com.br/api/v1/estoque/local/`
- **Versão:** v1
- **Métodos:** `AlterarLocalEstoque`, `AlterarSituacaoLocalEstoque`, `ExcluirLocalEstoque`, `IncluirLocalEstoque`, `ListarLocaisEstoque`

## Métodos

### AlterarLocalEstoque

Alterar local de Estoque.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| localestoque_alterarlocalestoque_request | [localestoque_alterarlocalestoque_request](#localestoque_alterarlocalestoque_request) | AlterarLocalEstoque Request |

**Retorno:** localestoque_alterarlocalestoque_response — AlterarLocalEstoque Response

Exemplo de `param`:

```json
{
"codigo": "L0",
"descricao": "descrição de teste",
"tipo": "1",
"dispOrdemProducao": "N",
"codigo_cliente": 0,
"dispConsumoOP": "N",
"dispRemessa": "N",
"dispVenda": "N"
}
```

### AlterarSituacaoLocalEstoque

Ativa ou inativa um local de estoque.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| localestoque_alterarsituacaolocalestoque_request | [localestoque_alterarsituacaolocalestoque_request](#localestoque_alterarsituacaolocalestoque_request) | AlterarSituacaoLocalEstoque Request |

**Retorno:** localestoque_alterarsituacaolocalestoque_response — AlterarSituacaoLocalEstoque Response

Exemplo de `param`:

```json
{
"codigo_local_estoque": 0,
"inativo": "S"
}
```

### ExcluirLocalEstoque

Exclui um local de estoque.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| localestoque_excluirlocalestoque_request | [localestoque_excluirlocalestoque_request](#localestoque_excluirlocalestoque_request) | ExcluirLocalEstoque Request |

**Retorno:** localestoque_excluirlocalestoque_response — ExcluirLocalEstoque Response

Exemplo de `param`:

```json
{
"codigo_local_estoque": 0
}
```

### IncluirLocalEstoque

Adiciona um local de estoque.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| localestoque_incluirlocalestoque_request | [localestoque_incluirlocalestoque_request](#localestoque_incluirlocalestoque_request) | IncluirLocalEstoque Request |

**Retorno:** localestoque_incluirlocalestoque_response — IncluirLocalEstoque Response

Exemplo de `param`:

```json
{
"codigo": "L0",
"descricao": "descrição de teste",
"tipo": "1",
"dispOrdemProducao": "N",
"dispConsumoOP": "N",
"dispRemessa": "N",
"dispVenda": "N",
"consiSugeCompra":"N"
}
```

### ListarLocaisEstoque

Lista os Locais de Estoque encontrados.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| localestoque_listarlocaisestoque_request | [localestoque_listarlocaisestoque_request](#localestoque_listarlocaisestoque_request) | ListarLocaisEstoque Request |

**Retorno:** localestoque_listarlocaisestoque_response — ListarLocaisEstoque Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 20
}
```

## Tipos

### IncluirLocalRequest

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(50) | não | Código do local |
| descricao | string(250) | não | Descrição do Local |
| tipo | string(1) | não | tipo |
| consiSugeCompra | string(1) | não | Considerar este Local de Estoque na Sugestão de Compra (S/N). default "S" |
| codigo_cliente | integer | não | codigo do cliente |
| dispOrdemProducao | string(1) | não | Disponível para ordem de produção |
| dispConsumoOP | string(1) | não | Disponível para consumo |
| dispRemessa | string(1) | não | Disponível para remessa |
| dispVenda | string(1) | não | Disponível Venda |

### incluirLocalResponse

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_local_estoque | integer | não | Código do Local do Estoque. |
| codigo | string(50) | não | Código do local |
| cCodStatus | string(4) | não | Código de Status |
| cDesStatus | text | não | Descrição do Status |

### locaisEncontrados

Lista de Locais de Estoque encontrados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_local_estoque | integer | não | Código do Local do Estoque. Utilize esse ID para identificar os locais do estoque que serão utilizados nas demais APIs. |
| codigo | string(50) | não | Código do Local do Estoque. Conforme informado na tela de cadastro do Local do Estoque. Para identificação do Local do Estoque via API utilize o campo "codigo_local_estoque". |
| descricao | string(250) | não | Descrição do Local de Estoque. |
| tipo | string(1) | não | Tipo de Local de Estoque. Pode ser: 1 - Estoque próprio da Empresa 2 - Estoque próprio da Empresa em poder de terceiros 3 - Estoque de terceiros em poder da Empresa. |
| padrao | string(1) | não | Indica se o Local do Estoque é padrão (S/N). |
| inativo | string(1) | não | Indica se o Local do Estoque está inativo (S/N). |
| codigo_cliente | integer | não | Código do cliente/fornecedor. |
| dispOrdemProducao | string(1) | não | Indica se o Local do Estoque está disponível para Ordem de Produção (S/N). |
| dispConsumoOP | string(1) | não | Indica se o Local do Estoque está disponível para consumo da Ordem de Produção (S/N). |
| dispRemessa | string(1) | não | Indica se o Local do Estoque está disponível para Remessa (S/N). |
| dispVenda | string(1) | não | Indica se o Local do Estoque está disponível para Venda (S/N). |
| dInc | text | não | Data de Inclusão. |
| hInc | string(8) | não | Hora de inclusão. |
| uInc | string(10) | não | Código do usuário que realizou a inclusão. |
| dAlt | string(8) | não | Data de alteração. |
| hAlt | string(8) | não | Hora de alteração. |
| uAlt | string(10) | não | Código do usuário que realizou a alteração. |

### locaisEncontradosArray

Este parâmetro é um array do tipo locaisEncontrados

Lista de locaisEncontrados

### localestoque_alterarlocalestoque_request

AlterarLocalEstoque Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_local_estoque | integer | não | Código do Local do Estoque. Utilize esse ID para identificar os locais do estoque que serão utilizados nas demais APIs. |
| codigo | string(50) | não | Código do Local do Estoque. Conforme informado na tela de cadastro do Local do Estoque. Para identificação do Local do Estoque via API utilize o campo "codigo_local_estoque". |
| descricao | string(250) | não | Descrição do Local de Estoque. |
| tipo | string(1) | não | Tipo de Local de Estoque. Pode ser: 1 - Estoque próprio da Empresa 2 - Estoque próprio da Empresa em poder de terceiros 3 - Estoque de terceiros em poder da Empresa. |
| consiSugeCompra | string(1) | não | Indica se o Local de Estoque deve ser considerado na sugestão de compra. |
| codigo_cliente | integer | não | Código do cliente/fornecedor. |
| dispOrdemProducao | string(1) | não | Indica se o Local do Estoque está disponível para Ordem de Produção (S/N). |
| dispConsumoOP | string(1) | não | Indica se o Local do Estoque está disponível para consumo da Ordem de Produção (S/N). |
| dispRemessa | string(1) | não | Indica se o Local do Estoque está disponível para Remessa (S/N). |
| dispVenda | string(1) | não | Indica se o Local do Estoque está disponível para Venda (S/N). |

### localestoque_alterarlocalestoque_response

AlterarLocalEstoque Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_local_estoque | integer | não | Código do Local do Estoque. Utilize esse ID para identificar os locais do estoque que serão utilizados nas demais APIs. |
| cCodStatus | string(4) | não | Código de Status. |
| cDesStatus | text | não | Descrição do Status. |

### localestoque_alterarsituacaolocalestoque_request

AlterarSituacaoLocalEstoque Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_local_estoque | integer | não | Código do Local do Estoque. Utilize esse ID para identificar os locais do estoque que serão utilizados nas demais APIs. |
| inativo | string(1) | não | Indica se o Local do Estoque está inativo (S/N). |

### localestoque_alterarsituacaolocalestoque_response

AlterarSituacaoLocalEstoque Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_local_estoque | integer | não | Código do Local do Estoque. Utilize esse ID para identificar os locais do estoque que serão utilizados nas demais APIs. |
| cCodStatus | string(4) | não | Código de Status. |
| cDesStatus | text | não | Descrição do Status. |

### localestoque_excluirlocalestoque_request

ExcluirLocalEstoque Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_local_estoque | integer | não | Código do Local do Estoque. Utilize esse ID para identificar os locais do estoque que serão utilizados nas demais APIs. |

### localestoque_excluirlocalestoque_response

ExcluirLocalEstoque Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_local_estoque | integer | não | Código do Local do Estoque. Utilize esse ID para identificar os locais do estoque que serão utilizados nas demais APIs. |
| cCodStatus | string(4) | não | Código de Status. |
| cDesStatus | text | não | Descrição do Status. |

### localestoque_incluirlocalestoque_request

IncluirLocalEstoque Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(50) | não | Código do Local do Estoque. Conforme informado na tela de cadastro do Local do Estoque. Para identificação do Local do Estoque via API utilize o campo "codigo_local_estoque". |
| descricao | string(250) | não | Descrição do Local de Estoque. |
| tipo | string(1) | não | Tipo de Local de Estoque. Pode ser: 1 - Estoque próprio da Empresa 2 - Estoque próprio da Empresa em poder de terceiros 3 - Estoque de terceiros em poder da Empresa. |
| consiSugeCompra | string(1) | não | Indica se o Local de Estoque deve ser considerado na sugestão de compra. |
| codigo_cliente | integer | não | Código do cliente/fornecedor. |
| dispOrdemProducao | string(1) | não | Indica se o Local do Estoque está disponível para Ordem de Produção (S/N). |
| dispConsumoOP | string(1) | não | Indica se o Local do Estoque está disponível para consumo da Ordem de Produção (S/N). |
| dispRemessa | string(1) | não | Indica se o Local do Estoque está disponível para Remessa (S/N). |
| dispVenda | string(1) | não | Indica se o Local do Estoque está disponível para Venda (S/N). |

### localestoque_incluirlocalestoque_response

IncluirLocalEstoque Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_local_estoque | integer | não | Código do Local do Estoque. Utilize esse ID para identificar os locais do estoque que serão utilizados nas demais APIs. |
| codigo | string(50) | não | Código do Local do Estoque. Conforme informado na tela de cadastro do Local do Estoque. Para identificação do Local do Estoque via API utilize o campo "codigo_local_estoque". |
| cCodStatus | string(4) | não | Código de Status. |
| cDesStatus | text | não | Descrição do Status. |

### localestoque_listarlocaisestoque_request

ListarLocaisEstoque Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer nRegPorPagina integer filtrar_por_data_de string(10) | não | Filtrar os registros a partir de uma data. Formato: "dd/mm/aaaa". |
| filtrar_por_hora_de | string(8) | não | Filtrar a partir da hora. Formato: "hh:mm:ss". |
| filtrar_por_data_ate | string(10) | não | Filtrar os registros até uma data. Formato: "dd/mm/aaaa". |
| filtrar_por_hora_ate | string(8) | não | Filtrar até a hora. Formato: "hh:mm:ss". |
| filtrar_apenas_inclusao | string(1) | não | Filtrar apenas os registros incluídos (S/N). Preencher com "S" ou "N". |
| filtrar_apenas_alteracao | string(1) | não | Filtrar apenas os registros alterados (S/N). Preencher com "S" ou "N". |

### localestoque_listarlocaisestoque_response

ListarLocaisEstoque Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer nTotPaginas integer nRegistros integer nTotRegistros integer locaisEncontrados locaisEncontradosArray | não | Lista de Locais de Estoque encontrados. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
