# Ordens de Produção — `OrdemProducao`

> Fonte: https://app.omie.com.br/api/v1/produtos/op/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Compras, Estoque e Produção
- **Descrição:** Cria/edita/consulta ordens de produção
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/op/`
- **Versão:** v1
- **Métodos:** `AlterarOrdemProducao`, `ConcluirOrdemProducao`, `ConsultarOrdemProducao`, `ExcluirOrdemProducao`, `IncluirOrdemProducao`, `ListarOrdemProducao`, `ReverterOrdemProducao`, `UpsertOrdemProducao`

## Métodos

### AlterarOrdemProducao

| Parâmetro | Tipo | Descrição |
|---|---|---|
| copAlterarRequest | [copAlterarRequest](#copalterarrequest) | AlterarOrdemProducao Request |

**Retorno:** copAlterarResponse — AlterarOrdemProducao Response

Exemplo de `param`:

```json
{
"identificacao":
{
"cCodIntOP": "OP0001",
"dDtPrevisao": "30/09/2026",
"nCodProduto": 0,
"nQtde": 3
}
}
```

### ConcluirOrdemProducao

| Parâmetro | Tipo | Descrição |
|---|---|---|
| copConcluirRequest | [copConcluirRequest](#copconcluirrequest) | ConcluirOrdemProducao Request |

**Retorno:** copConcluirResponse — ConcluirOrdemProducao Response

Exemplo de `param`:

```json
{
"cCodIntOP": "",
"nCodOP": 0,
"dDtConclusao": "30/09/2026",
"nQtdeProduzida": 3,
"cObsConclusao": ""
}
```

### ConsultarOrdemProducao

| Parâmetro | Tipo | Descrição |
|---|---|---|
| copConsultarRequest | [copConsultarRequest](#copconsultarrequest) | ConsultarOrdemProducao Request |

**Retorno:** copConsultarResponse — ConsultarOrdemProducao Response

Exemplo de `param`:

```json
{
"cCodIntOP": "",
"nCodOP": 0
}
```

### ExcluirOrdemProducao

| Parâmetro | Tipo | Descrição |
|---|---|---|
| copExcluirRequest | [copExcluirRequest](#copexcluirrequest) | ExcluirOrdemProducao Request |

**Retorno:** copExcluirResponse — ExcluirOrdemProducao Response

Exemplo de `param`:

```json
{
"cCodIntOP": "",
"nCodOP": 0
}
```

### IncluirOrdemProducao

| Parâmetro | Tipo | Descrição |
|---|---|---|
| copIncluirRequest | [copIncluirRequest](#copincluirrequest) | IncluirOrdemProducao Request |

**Retorno:** copIncluirResponse — IncluirOrdemProducao Response

Exemplo de `param`:

```json
{
"identificacao":
{
"cCodIntOP": "OP0001",
"dDtPrevisao": "30/09/2026",
"nCodProduto": 0,
"nQtde": 3
}
}
```

### ListarOrdemProducao

| Parâmetro | Tipo | Descrição |
|---|---|---|
| copListarRequest | [copListarRequest](#coplistarrequest) | ListarOrdemProducao Request |

**Retorno:** copListarResponse — ListarOrdemProducao Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 20,
"dDtConclusaoDe":"30/09/2026",
"dDtConclusaoAte":"30/09/2026"
}
```

### ReverterOrdemProducao

| Parâmetro | Tipo | Descrição |
|---|---|---|
| copReverterRequest | [copReverterRequest](#copreverterrequest) | ReverterOrdemProducao Request |

**Retorno:** copReverterResponse — ReverterOrdemProducao Response

Exemplo de `param`:

```json
{
"cCodIntOP": "",
"nCodOP": 0
}
```

### UpsertOrdemProducao

| Parâmetro | Tipo | Descrição |
|---|---|---|
| copUpsertRequest | [copUpsertRequest](#copupsertrequest) | UpsertOrdemProducao Request |

**Retorno:** copUpsertResponse — UpsertOrdemProducao Response

Exemplo de `param`:

```json
{
"identificacao":
{
"cCodIntOP": "OP0001",
"dDtPrevisao": "30/09/2026",
"nCodProduto": 0,
"nQtde": 3
}
}
```

## Tipos

### cadastros

Lista os cadastros encontrados.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| identificacao | identificacao infAdicionais infAdicionais observacoes observacoes outrasInf outrasInf | não | Informações de controle da ordem, preenchidas pela Omie; não são consideradas na inclusão nem na alteração. |
| itens | itensArray | não | Itens da ordem de produção. Os itens vêm da estrutura do produto e entram na ordem automaticamente. Envie aqui só os itens em que quiser definir cUtilizarDoEstoque ou o lote. Nas consultas, os itens vêm em itensDetalhes. Cada item aceita só nIdProdutoMalha, cUtilizarDoEstoque e lote_validade. A quantidade de cada item não é enviada: ela é calculada pela estrutura do produto a partir de identificacao.nQtde. |
| itensDetalhes | itensDetalhesArray | não | Detalhes dos itens da Ordem de Produção. Itens da estrutura que a ordem consome, já com a quantidade calculada. Vem apenas quando lExibirItens é true. |

### cadastrosArray

Este parâmetro é um array do tipo cadastros

Lista de cadastros

### copAlterarRequest

AlterarOrdemProducao Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| identificacao | identificacao infAdicionais infAdicionais observacoes observacoes outrasInf outrasInf | não | Informações de controle da ordem, preenchidas pela Omie; não são consideradas na inclusão nem na alteração. |
| itens | itensArray | não | Itens da ordem de produção. Os itens vêm da estrutura do produto e entram na ordem automaticamente. Envie aqui só os itens em que quiser definir cUtilizarDoEstoque ou o lote. Nas consultas, os itens vêm em itensDetalhes. Cada item aceita só nIdProdutoMalha, cUtilizarDoEstoque e lote_validade. A quantidade de cada item não é enviada: ela é calculada pela estrutura do produto a partir de identificacao.nQtde. |

### copAlterarResponse

AlterarOrdemProducao Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodOP | integer | não | Código da ordem de produção. (Gerado internamente, não é visualizado na tela). É atribuído automaticamente na inclusão e volta na resposta, por isso fica de fora do IncluirOrdemProducao. Nas demais ações identifica a ordem quando cCodIntOP não é informado. O número exibido na tela vem em cNumOP. |
| cCodIntOP | string(20) | não | Código de integração da ordem de produção. (Utilizado em títulos criados via API, não é visualizado na tela). Identificador que você define para a ordem, com até 20 caracteres. Obrigatório no IncluirOrdemProducao e precisa ser diferente dos já usados em outras ordens. Nas demais ações identifica a ordem e tem prioridade sobre nCodOP. |
| cCodStatus | string(4) | não | Código do Status. Código de retorno da operação; 0 indica sucesso. |
| cDesStatus | text | não | Descrição do Status. |

### copConcluirRequest

ConcluirOrdemProducao Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodOP | integer | não | Código da ordem de produção. (Gerado internamente, não é visualizado na tela). É atribuído automaticamente na inclusão e volta na resposta, por isso fica de fora do IncluirOrdemProducao. Nas demais ações identifica a ordem quando cCodIntOP não é informado. O número exibido na tela vem em cNumOP. |
| cCodIntOP | string(20) | não | Código de integração da ordem de produção. (Utilizado em títulos criados via API, não é visualizado na tela). Identificador que você define para a ordem, com até 20 caracteres. Obrigatório no IncluirOrdemProducao e precisa ser diferente dos já usados em outras ordens. Nas demais ações identifica a ordem e tem prioridade sobre nCodOP. |
| dDtConclusao | string(10) | não | Data de conclusão da produção. No formato dd/mm/aaaa. Até a conclusão, é a data planejada para o fim da produção; quando a ordem é concluída, recebe a dDtConclusao informada no ConcluirOrdemProducao. Obrigatória quando infAdicionais é enviado no IncluirOrdemProducao; sem infAdicionais, fica o dia seguinte à inclusão. |
| nQtdeProduzida | decimal | sim | Quantidade produzida. Precisa ser maior que zero e pode ser diferente da quantidade a produzir (nQtde). |
| cObsConclusao | text | não | Observação da ordem de produção. Observação registrada na conclusão, gravada separadamente de observacoes.cObs. |

### copConcluirResponse

ConcluirOrdemProducao Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodOP | integer | não | Código da ordem de produção. (Gerado internamente, não é visualizado na tela). É atribuído automaticamente na inclusão e volta na resposta, por isso fica de fora do IncluirOrdemProducao. Nas demais ações identifica a ordem quando cCodIntOP não é informado. O número exibido na tela vem em cNumOP. |
| cCodIntOP | string(20) | não | Código de integração da ordem de produção. (Utilizado em títulos criados via API, não é visualizado na tela). Identificador que você define para a ordem, com até 20 caracteres. Obrigatório no IncluirOrdemProducao e precisa ser diferente dos já usados em outras ordens. Nas demais ações identifica a ordem e tem prioridade sobre nCodOP. |
| cCodStatus | string(4) | não | Código do Status. Código de retorno da operação; 0 indica sucesso. |
| cDesStatus | text | não | Descrição do Status. |

### copConsultarRequest

ConsultarOrdemProducao Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodOP | integer | não | Código da ordem de produção. (Gerado internamente, não é visualizado na tela). É atribuído automaticamente na inclusão e volta na resposta, por isso fica de fora do IncluirOrdemProducao. Nas demais ações identifica a ordem quando cCodIntOP não é informado. O número exibido na tela vem em cNumOP. |
| cCodIntOP | string(20) | não | Código de integração da ordem de produção. (Utilizado em títulos criados via API, não é visualizado na tela). Identificador que você define para a ordem, com até 20 caracteres. Obrigatório no IncluirOrdemProducao e precisa ser diferente dos já usados em outras ordens. Nas demais ações identifica a ordem e tem prioridade sobre nCodOP. |

### copConsultarResponse

ConsultarOrdemProducao Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| identificacao | identificacao infAdicionais infAdicionais observacoes observacoes outrasInf outrasInf | não | Informações de controle da ordem, preenchidas pela Omie; não são consideradas na inclusão nem na alteração. |
| itens | itensArray | não | Itens da ordem de produção. Os itens vêm da estrutura do produto e entram na ordem automaticamente. Envie aqui só os itens em que quiser definir cUtilizarDoEstoque ou o lote. Nas consultas, os itens vêm em itensDetalhes. Cada item aceita só nIdProdutoMalha, cUtilizarDoEstoque e lote_validade. A quantidade de cada item não é enviada: ela é calculada pela estrutura do produto a partir de identificacao.nQtde. |
| itensDetalhes | itensDetalhesArray | não | Detalhes dos itens da Ordem de Produção. Itens da estrutura que a ordem consome, já com a quantidade calculada. Vem apenas quando lExibirItens é true. |

### copExcluirRequest

ExcluirOrdemProducao Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodOP | integer | não | Código da ordem de produção. (Gerado internamente, não é visualizado na tela). É atribuído automaticamente na inclusão e volta na resposta, por isso fica de fora do IncluirOrdemProducao. Nas demais ações identifica a ordem quando cCodIntOP não é informado. O número exibido na tela vem em cNumOP. |
| cCodIntOP | string(20) | não | Código de integração da ordem de produção. (Utilizado em títulos criados via API, não é visualizado na tela). Identificador que você define para a ordem, com até 20 caracteres. Obrigatório no IncluirOrdemProducao e precisa ser diferente dos já usados em outras ordens. Nas demais ações identifica a ordem e tem prioridade sobre nCodOP. |

### copExcluirResponse

ExcluirOrdemProducao Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodOP | integer | não | Código da ordem de produção. (Gerado internamente, não é visualizado na tela). É atribuído automaticamente na inclusão e volta na resposta, por isso fica de fora do IncluirOrdemProducao. Nas demais ações identifica a ordem quando cCodIntOP não é informado. O número exibido na tela vem em cNumOP. |
| cCodIntOP | string(20) | não | Código de integração da ordem de produção. (Utilizado em títulos criados via API, não é visualizado na tela). Identificador que você define para a ordem, com até 20 caracteres. Obrigatório no IncluirOrdemProducao e precisa ser diferente dos já usados em outras ordens. Nas demais ações identifica a ordem e tem prioridade sobre nCodOP. |
| cCodStatus | string(4) | não | Código do Status. Código de retorno da operação; 0 indica sucesso. |
| cDesStatus | text | não | Descrição do Status. |

### copIncluirRequest

IncluirOrdemProducao Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| identificacao | identificacao infAdicionais infAdicionais observacoes observacoes outrasInf outrasInf | não | Informações de controle da ordem, preenchidas pela Omie; não são consideradas na inclusão nem na alteração. |
| itens | itensArray | não | Itens da ordem de produção. Os itens vêm da estrutura do produto e entram na ordem automaticamente. Envie aqui só os itens em que quiser definir cUtilizarDoEstoque ou o lote. Nas consultas, os itens vêm em itensDetalhes. Cada item aceita só nIdProdutoMalha, cUtilizarDoEstoque e lote_validade. A quantidade de cada item não é enviada: ela é calculada pela estrutura do produto a partir de identificacao.nQtde. |

### copIncluirResponse

IncluirOrdemProducao Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodOP | integer | não | Código da ordem de produção. (Gerado internamente, não é visualizado na tela). É atribuído automaticamente na inclusão e volta na resposta, por isso fica de fora do IncluirOrdemProducao. Nas demais ações identifica a ordem quando cCodIntOP não é informado. O número exibido na tela vem em cNumOP. |
| cCodIntOP | string(20) | não | Código de integração da ordem de produção. (Utilizado em títulos criados via API, não é visualizado na tela). Identificador que você define para a ordem, com até 20 caracteres. Obrigatório no IncluirOrdemProducao e precisa ser diferente dos já usados em outras ordens. Nas demais ações identifica a ordem e tem prioridade sobre nCodOP. |
| cCodStatus | string(4) | não | Código do Status. Código de retorno da operação; 0 indica sucesso. |
| cDesStatus | text | não | Descrição do Status. |

### copListarRequest

ListarOrdemProducao Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. O limite é de 100 registros por página; valor acima de 100 ou não informado é considerado como 100. |
| apenas_importado_api | string(1) | não | Exibir apenas os registros gerados pela API Informe "N" para listar as ordens de todas as origens. |
| ordenar_por | string(100) | não | Ordem de exibição dos dados. Padrão: Código. Aceita CODIGO (padrão) ou INTEGRACAO (pelo cCodIntOP); outro valor ordena por CODIGO. |
| ordem_decrescente | string(1) | não | Se a lista será apresentada em ordem decrescente. S ou N; padrão N. |
| nCodProjeto | integer | não | Código do projeto. (Gerado internamente, não é visualizado na tela). Corresponde ao campo codigo do ListarProjetos. Opcional; o projeto precisa estar cadastrado. |
| nIdProd | integer | não | ID do produto Filtra pelo produto a produzir: o codigo_produto do ListarProdutos, o mesmo valor de nCodProduto na ordem. |
| lExibirItens | boolean | não | Exibir os itens da ordem de produção. Será retornado os detalhes dos itens da ordem de produção na tag "itensDetalhes". Default false Pode ser: false true |
| dDtConclusaoDe | string(10) | não | Data inicial da consulta de Ordem de Produção por data de conclusão. No formato dd/mm/aaaa. Considera o dia em que a conclusão foi registrada (outrasInf.dConclusao), então traz só ordens concluídas. Com este filtro, cConcluida não é considerado. |
| dDtConclusaoAte | string(10) | não | Data final da consulta de Ordem de Produção por data de conclusão. No formato dd/mm/aaaa. Considera o dia em que a conclusão foi registrada (outrasInf.dConclusao), então traz só ordens concluídas. Com este filtro, cConcluida não é considerado. |
| cConcluida | string(1) | não | Indica se a ordem de produção está concluída. S = concluída, N = em aberto. |

### copListarResponse

ListarOrdemProducao Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada |
| total_de_paginas | integer | não | Número total de páginas |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | total de registros encontrados |
| cadastros | cadastrosArray | não | Lista os cadastros encontrados. Quando nenhuma ordem atende aos filtros, a listagem é recusada em vez de trazer a lista vazia. |

### copReverterRequest

ReverterOrdemProducao Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodOP | integer | não | Código da ordem de produção. (Gerado internamente, não é visualizado na tela). É atribuído automaticamente na inclusão e volta na resposta, por isso fica de fora do IncluirOrdemProducao. Nas demais ações identifica a ordem quando cCodIntOP não é informado. O número exibido na tela vem em cNumOP. |
| cCodIntOP | string(20) | não | Código de integração da ordem de produção. (Utilizado em títulos criados via API, não é visualizado na tela). Identificador que você define para a ordem, com até 20 caracteres. Obrigatório no IncluirOrdemProducao e precisa ser diferente dos já usados em outras ordens. Nas demais ações identifica a ordem e tem prioridade sobre nCodOP. |

### copReverterResponse

ReverterOrdemProducao Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodOP | integer | não | Código da ordem de produção. (Gerado internamente, não é visualizado na tela). É atribuído automaticamente na inclusão e volta na resposta, por isso fica de fora do IncluirOrdemProducao. Nas demais ações identifica a ordem quando cCodIntOP não é informado. O número exibido na tela vem em cNumOP. |
| cCodIntOP | string(20) | não | Código de integração da ordem de produção. (Utilizado em títulos criados via API, não é visualizado na tela). Identificador que você define para a ordem, com até 20 caracteres. Obrigatório no IncluirOrdemProducao e precisa ser diferente dos já usados em outras ordens. Nas demais ações identifica a ordem e tem prioridade sobre nCodOP. |
| cCodStatus | string(4) | não | Código do Status. Código de retorno da operação; 0 indica sucesso. |
| cDesStatus | text | não | Descrição do Status. |

### copUpsertRequest

UpsertOrdemProducao Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| identificacao | identificacao infAdicionais infAdicionais observacoes observacoes outrasInf outrasInf | não | Informações de controle da ordem, preenchidas pela Omie; não são consideradas na inclusão nem na alteração. |
| itens | itensArray | não | Itens da ordem de produção. Os itens vêm da estrutura do produto e entram na ordem automaticamente. Envie aqui só os itens em que quiser definir cUtilizarDoEstoque ou o lote. Nas consultas, os itens vêm em itensDetalhes. Cada item aceita só nIdProdutoMalha, cUtilizarDoEstoque e lote_validade. A quantidade de cada item não é enviada: ela é calculada pela estrutura do produto a partir de identificacao.nQtde. |

### copUpsertResponse

UpsertOrdemProducao Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodOP | integer | não | Código da ordem de produção. (Gerado internamente, não é visualizado na tela). É atribuído automaticamente na inclusão e volta na resposta, por isso fica de fora do IncluirOrdemProducao. Nas demais ações identifica a ordem quando cCodIntOP não é informado. O número exibido na tela vem em cNumOP. |
| cCodIntOP | string(20) | não | Código de integração da ordem de produção. (Utilizado em títulos criados via API, não é visualizado na tela). Identificador que você define para a ordem, com até 20 caracteres. Obrigatório no IncluirOrdemProducao e precisa ser diferente dos já usados em outras ordens. Nas demais ações identifica a ordem e tem prioridade sobre nCodOP. |
| cCodStatus | string(4) | não | Código do Status. Código de retorno da operação; 0 indica sucesso. |
| cDesStatus | text | não | Descrição do Status. |

### identificacao

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodOP | integer | não | Código da ordem de produção. (Gerado internamente, não é visualizado na tela). É atribuído automaticamente na inclusão e volta na resposta, por isso fica de fora do IncluirOrdemProducao. Nas demais ações identifica a ordem quando cCodIntOP não é informado. O número exibido na tela vem em cNumOP. |
| cCodIntOP | string(20) | não | Código de integração da ordem de produção. (Utilizado em títulos criados via API, não é visualizado na tela). Identificador que você define para a ordem, com até 20 caracteres. Obrigatório no IncluirOrdemProducao e precisa ser diferente dos já usados em outras ordens. Nas demais ações identifica a ordem e tem prioridade sobre nCodOP. |
| cNumOP | string(15) | não | Número da ordem de produção. Número exibido na tela, no formato ano/sequência (ex. 2026/00026), atribuído automaticamente na inclusão. Fica de fora do IncluirOrdemProducao e não é usado para localizar a ordem. |
| nCodProduto | integer | não | Código do produto. (Gerado internamente, não é visualizado na tela). Corresponde ao campo codigo_produto do ListarProdutos. Para usar o código exibido na tela (campo codigo do ListarProdutos), consulte o ListarProdutos e informe aqui o codigo_produto retornado. Quando informado, tem prioridade sobre o cCodIntProd. O produto precisa ter itens na estrutura e não pode ser do tipo Kit. |
| cCodIntProd | string(60) | não | Código de Integração do Produto (Utilizado para integração via API, não aparece na tela). Código de integração do produto, campo codigo_produto_integracao do ListarProdutos. Considerado quando o nCodProduto não é informado; no IncluirOrdemProducao, informe um dos dois. Nas consultas, este campo vem vazio. |
| dDtPrevisao | string(10) | não | Data de previsão da conclusão da produção. No formato dd/mm/aaaa. Obrigatória no IncluirOrdemProducao; no AlterarOrdemProducao, se não informada, a data atual da ordem é mantida. |
| nQtde | decimal | não | Quantidade a produzir. Obrigatória e maior que zero no IncluirOrdemProducao; a quantidade de cada item é calculada a partir dela pela estrutura do produto. No AlterarOrdemProducao, se não informada, a quantidade atual é mantida; ao mudar a quantidade, os itens são recalculados e itens não pode ser enviado na mesma chamada. |
| codigo_local_estoque | integer | não | Código do Local do Estoque. Caso não informado assumirá o Local do Estoque padrão. Local onde o produto pronto dá entrada na conclusão. Sem ele, vale o local padrão de entrada de produção do cadastro do produto; se o produto não tiver esse local, a inclusão não é concluída. No AlterarOrdemProducao, é obrigatório quando lote_validade_op traz nIdLote. |
| cReservado | string(1) | não | Preencher com "S" ou "N" Default "N" Utilizado apenas nos métodos de inclusão e alteração Com S, reserva no estoque os itens da ordem; no AlterarOrdemProducao, N retira a reserva. Só tem efeito quando a reserva de estoque das ordens de produção está ativada no aplicativo; com a reserva automática ativada, a inclusão reserva os itens mesmo sem S. Nas consultas, a reserva de cada item vem em itensDetalhes. |
| lote_validade_op | lote_validade_op | não | Informações referente ao lote e validade do produto principal da Ordem de Produção. Somente um lote pode ser informado para o produto principal ? a quantidade é a própria quantidade a produzir informada na tag [nQtde]. Aceito apenas quando o produto tem controle de lote. |

### infAdicionais

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dDtInicio | string(10) | não | Data de início da produção. No formato dd/mm/aaaa. Obrigatória quando infAdicionais é enviado no IncluirOrdemProducao; sem infAdicionais, a ordem começa na data atual. |
| dDtConclusao | string(10) | não | Data de conclusão da produção. No formato dd/mm/aaaa. Até a conclusão, é a data planejada para o fim da produção; quando a ordem é concluída, recebe a dDtConclusao informada no ConcluirOrdemProducao. Obrigatória quando infAdicionais é enviado no IncluirOrdemProducao; sem infAdicionais, fica o dia seguinte à inclusão. |
| nCodProjeto | integer | não | Código do projeto. (Gerado internamente, não é visualizado na tela). Corresponde ao campo codigo do ListarProjetos. Opcional; o projeto precisa estar cadastrado. |
| cEtapa | string(2) | não | Etapa da Ordem de Produção. Código de 2 caracteres: 10, 20, 30, 40, 60 ou 80, entre as etapas ativas no aplicativo. Na inclusão sem cEtapa, a ordem começa na 10. A etapa 60 e as seguintes são alcançadas pela conclusão da ordem. Em ordem concluída, a etapa é mantida pelo AlterarOrdemProducao. |

### info

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| dInc | string(10) | não | Data da Inclusão. No formato dd/mm/aaaa. |
| hInc | string(8) | não | Hora da Inclusão. No formato hh:mm:ss. |
| uInc | string(10) | não | Usuário da Inclusão. |
| dAlt | string(10) | não | Data da Alteração. No formato dd/mm/aaaa. |
| hAlt | string(8) | não | Hora da Alteração. No formato hh:mm:ss. |
| uAlt | string(10) | não | Usuário da Alteração. |

### itens

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdProdutoMalha | integer | sim | ID do produto da malha. Código do produto que faz parte da estrutura do produto a produzir (o codigo_produto do ListarProdutos). Precisa estar nessa estrutura e não pode se repetir entre os itens. |
| cUtilizarDoEstoque | string(1) | sim | Utilizar os itens que já estão prontos no estoque deste produto Valores possíveis: S = Sim N = Não. Em item do tipo Produto em Processo ou Produto Acabado com N, lote_validade não é aceito. |
| lote_validade | lote_validadeArray | não | Informação do lote. Lotes a consumir do item, quando ele tem controle de lote; obrigatório quando o consumo de lote está no modo manual. Na inclusão, a soma de nQtdLote precisa ser igual à quantidade do item calculada pela estrutura. Com cUtilizarDoEstoque S, cada lote precisa ter saldo suficiente. |

### itensArray

Este parâmetro é um array do tipo itens

Lista de itens

### itensDetalhes

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdProdutoMalha | integer | sim | ID do produto da malha. Código do produto que faz parte da estrutura do produto a produzir (o codigo_produto do ListarProdutos). Precisa estar nessa estrutura e não pode se repetir entre os itens. |
| cUtilizarDoEstoque | string(1) | sim | Utilizar os itens que já estão prontos no estoque deste produto Valores possíveis: S = Sim N = Não. Em item do tipo Produto em Processo ou Produto Acabado com N, lote_validade não é aceito. |
| cReservado | string(1) | não | Preencher com "S" ou "N" Default "N" Utilizado apenas nos métodos de inclusão e alteração Com S, reserva no estoque os itens da ordem; no AlterarOrdemProducao, N retira a reserva. Só tem efeito quando a reserva de estoque das ordens de produção está ativada no aplicativo; com a reserva automática ativada, a inclusão reserva os itens mesmo sem S. Nas consultas, a reserva de cada item vem em itensDetalhes. |
| nQtde | decimal | não | Quantidade necessária do item. |
| codigo_local_estoque | integer | não | Código do Local do Estoque. Caso não informado assumirá o Local do Estoque padrão. Local onde o produto pronto dá entrada na conclusão. Sem ele, vale o local padrão de entrada de produção do cadastro do produto; se o produto não tiver esse local, a inclusão não é concluída. No AlterarOrdemProducao, é obrigatório quando lote_validade_op traz nIdLote. |
| cObs | text | não | Observações da ordem de produção. No AlterarOrdemProducao, se enviada vazia, a observação atual é mantida. |
| info | info | não | Informações complementares do Item. |

### itensDetalhesArray

Este parâmetro é um array do tipo itensDetalhes

Lista de itensDetalhes

### lote_validade

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdLote | integer | não | Id do lote do produto. Quando informado, vincula um lote já existente. Quando não informado, a tag [cNumLote] passa a ser obrigatória e o lote é criado no momento da conclusão da Ordem de Produção. |
| nQtdLote | decimal | não | Quantidade do lote. |

### lote_validadeArray

Este parâmetro é um array do tipo lote_validade

Lista de lote_validade

### lote_validade_op

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nIdLote | integer | não | Id do lote do produto. Quando informado, vincula um lote já existente. Quando não informado, a tag [cNumLote] passa a ser obrigatória e o lote é criado no momento da conclusão da Ordem de Produção. |
| cNumLote | string(60) | não | Número do lote do produto. Deve ser informado apenas quando a tag [nIdLote] não for informada, com isso, será criado um novo lote a partir do número informado. |
| cCodAgreg | string(20) | não | Código de agregação do lote do produto. Deve ser informado apenas quando a tag [nIdLote] não for informada. |
| dDataFab | text | não | Data de fabricação do lote. Deve ser informado apenas quando a tag [nIdLote] não for informada. Como default é utilizado a data atual. Não pode ser posterior à data atual. |
| dDataVal | text | não | Data de validade do lote. Deve ser informado apenas quando a tag [nIdLote] não for informada. Quando não informada, é calculada a partir do prazo de validade cadastrado no produto; se o produto não tiver prazo cadastrado, o preenchimento é obrigatório. Não pode ser anterior à data de fabricação. |

### observacoes

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cObs | text | não | Observações da ordem de produção. No AlterarOrdemProducao, se enviada vazia, a observação atual é mantida. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### outrasInf

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cConcluida | string(1) | não | Indica se a ordem de produção está concluída. S = concluída, N = em aberto. |
| dConclusao | string(10) | não | Data da conclusão. Dia em que a conclusão foi registrada, no formato dd/mm/aaaa. É esta a data usada pelos filtros dDtConclusaoDe e dDtConclusaoAte do ListarOrdemProducao. |
| hConclusao | string(8) | não | Hora da conclusão. |
| dInclusao | string(10) | não | Data de inclusão da oportunidade. Data de inclusão da ordem de produção, no formato dd/mm/aaaa. |
| hInclusao | string(8) | não | Hora de inclusão da oportunidade. Hora de inclusão da ordem de produção, no formato hh:mm:ss. |
| uInc | string(10) | não | Usuário da Inclusão. |
| dAlteracao | string(10) | não | Data de alteração da oportunidade. Data de alteração da ordem de produção, no formato dd/mm/aaaa. |
| hAlteracao | string(8) | não | Hora de alteração da oportunidade. Hora de alteração da ordem de produção, no formato hh:mm:ss. |
| uAlt | string(10) | não | Usuário da Alteração. |
