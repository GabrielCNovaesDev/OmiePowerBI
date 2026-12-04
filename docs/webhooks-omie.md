# Webhooks da Omie — catálogo

Referência de todos os **143 eventos** que a Omie pode enviar, coletada em 04/12/2026.
Para cada evento: o que ele avisa, **qual serviço da API devolve o registro** e a relação com o que o BI já carrega.
Não é plano de implementação: é a base para avaliar funcionalidades.

Como a Omie entrega (fila, tentativas, timeout, logs): [omie/README.md, seção 4](omie/README.md#4-webhooks).
Detalhe de cada serviço da API: [omie/api/README.md](omie/api/README.md).

---

## 1. Fatos que importam para o BI

| Fato | Fonte | Consequência |
|---|---|---|
| Webhook avisa só o que muda **depois** de ligado | conceito | Não substitui a carga inicial/histórica do ETL |
| Entrega FIFO por aplicativo + URL; um evento com erro **trava os seguintes** | ajuda 9565655 | Receber precisa ser rápido (2xx em < 7 s) e não pode depender de processar o evento |
| 3 tentativas na fila principal, depois DLQ por até 5 dias | ajuda 9565655 | Endpoint fora do ar por mais de 5 dias = eventos perdidos; carga completa continua necessária como conferência |
| Mesmo ID consultado 2× em 60 s só traz dados na 1ª | ajuda 8112984 | Um título alterado costuma gerar vários eventos seguidos (Alterado + Rateio.Categoria + Rateio.Departamento): agrupar antes de reconsultar |
| `ListarExtrato` aceita 1 requisição por vez por App Key | ETL atual | Eventos de conta corrente da mesma empresa precisam ser tratados em fila |
| Formato do corpo não é publicado | ajuda 7201974 | Ver o corpo real em Portal do Desenvolvedor → Aplicativos → Exibir logs de integração → Webhooks |
| Nenhum artigo cita assinatura do corpo | — | Validar origem por segredo na URL + App Key conhecida; reconsultar a API em vez de confiar no corpo |
| `Categoria` não tem evento de exclusão | lista de tópicos | Exclusão de categoria só aparece na carga completa |
| Exclusões de título têm evento (`*.Excluido`) | lista de tópicos | Hoje o BI só remove título excluído quando a varredura completa vê todos (`purgeTitulosAusentes`) |
| Configuração por aplicativo, só por Administrador, vale para sessões novas | ajuda 5412754 | Cada empresa cliente precisa ter o webhook cadastrado no próprio aplicativo |
| O cache das telas muda com `MAX(finished_at)` de `ops.sync_log` | `web/src/lib/cache-dados.ts` | Qualquer atualização por webhook precisa registrar em `ops.sync_log` para as telas refletirem |

## 2. Eventos por entidade

"No BI hoje" = a tabela já é carregada pelo ETL diário. "Uso possível" = funcionalidades que o dado permite.

### Finanças

| Entidade | Eventos | Consulta na API | No BI hoje | Uso possível |
|---|---|---|---|---|
| **Financas.ContaPagar** — Contas a pagar | Alterado, BaixaCancelada, BaixaRealizada, Excluido, Incluido, Rateio.Categoria, Rateio.Departamento | [`financas/contapagar`](omie/api/financas/financas-contapagar.md) ConsultarContaPagar<br>[`financas/pesquisartitulos`](omie/api/financas/financas-pesquisartitulos.md) PesquisarLancamentos (nCodTitulo) | sim: fato.titulo, fato.baixa, fato.titulo_rateio_* | Telas Pagar, Fluxo, FCL, DRE, Despesas/Custos; alerta de pagamento; auditoria de exclusões |
| **Financas.ContaReceber** — Contas a receber (inclui boleto) | Alterado, BaixaCancelada, BaixaRealizada, BoletoCancelado, BoletoGerado, Excluido, Incluido, Rateio.Categoria, Rateio.Departamento | [`financas/contareceber`](omie/api/financas/financas-contareceber.md) ConsultarContaReceber<br>[`financas/pesquisartitulos`](omie/api/financas/financas-pesquisartitulos.md) PesquisarLancamentos (nCodTitulo)<br>[`financas/contareceberboleto`](omie/api/financas/financas-contareceberboleto.md) ObterBoleto | sim (boleto não): fato.titulo, fato.baixa, fato.titulo_rateio_* | Telas Receber, Fluxo, FCL, DRE, Receitas; alerta de recebimento; boletos emitidos/cancelados |
| **Financas.ContaCorrente.Lancamento** — Lançamento direto em conta corrente | Alterado, Excluido, Incluido | [`financas/contacorrentelancamentos`](omie/api/financas/financas-contacorrentelancamentos.md) ConsultaLancCC<br>[`financas/extrato`](omie/api/financas/financas-extrato.md) ListarExtrato (conta × período) | sim: fato.extrato_movimento, fato.saldo_conta_corrente | Extrato, Saldo, Fluxo realizado |
| **Financas.ContaCorrente.Transferencia** — Transferência entre contas | Alterado, Excluido, Incluido | [`financas/contacorrentelancamentos`](omie/api/financas/financas-contacorrentelancamentos.md) ConsultaLancCC<br>[`financas/extrato`](omie/api/financas/financas-extrato.md) ListarExtrato (as duas contas) | sim: fato.extrato_movimento, fato.saldo_conta_corrente | Extrato e saldo; separar transferência de receita/despesa |
| **Financas.ContaCorrente** — Cadastro de conta corrente | Alterado, Excluido, Incluido | [`geral/contacorrente`](omie/api/geral/geral-contacorrente.md) ConsultarContaCorrente | sim: dim.conta_corrente | Filtro de conta, Saldo |

### Geral

| Entidade | Eventos | Consulta na API | No BI hoje | Uso possível |
|---|---|---|---|---|
| **Categoria** — Categoria (não há evento de exclusão) | Alterada, Incluida | [`geral/categorias`](omie/api/geral/geral-categorias.md) ConsultarCategoria | sim: dim.categoria (+ ops.categoria_fluxo) | Todas as telas por categoria; aviso de categoria nova sem de/para do FCL |
| **Departamento** — Departamento | Alterado, Excluido, Incluido | [`geral/departamentos`](omie/api/geral/geral-departamentos.md) ConsultarDepartamento | sim: dim.departamento | Rateio por departamento |
| **ClienteFornecedor** — Cliente / fornecedor | Alterado, Excluido, Incluido | [`geral/clientes`](omie/api/geral/geral-clientes.md) ConsultarCliente | sim: dim.cliente | Nomes, rankings, aging por cliente/fornecedor |
| **Projeto** — Projeto | Alterado, Excluido, Incluido | [`geral/projetos`](omie/api/geral/geral-projetos.md) ConsultarProjeto | não | Resultado por projeto (nome do projeto) |

### Vendas / Serviços

| Entidade | Eventos | Consulta na API | No BI hoje | Uso possível |
|---|---|---|---|---|
| **Vendedor** — Vendedor | Alterado, Excluido, Incluido | [`geral/vendedores`](omie/api/geral/geral-vendedores.md) ConsultarVendedor | não | Receita/comissão por vendedor |

### Vendas e NF-e

| Entidade | Eventos | Consulta na API | No BI hoje | Uso possível |
|---|---|---|---|---|
| **VendaProduto** — Pedido de venda de produto | Alterada, Cancelada, Devolvida, EtapaAlterada, Excluida, Faturada, Incluida | [`produtos/pedido`](omie/api/produtos/produtos-pedido.md) ConsultarPedido<br>[`produtos/pedidoetapas`](omie/api/produtos/produtos-pedidoetapas.md) ListarEtapasPedido | não | Carteira de pedidos, funil por etapa, ticket médio, previsão de faturamento |
| **NFe** — NF-e emitida | NotaAutorizada, NotaCancelada, NotaDevolucaoAutorizada | [`produtos/nfconsultar`](omie/api/produtos/produtos-nfconsultar.md) ConsultarNF<br>[`produtos/dfedocs`](omie/api/produtos/produtos-dfedocs.md) ObterNfe (XML/DANFE) | não | Faturamento do dia, impostos da DRE por competência, devoluções |
| **RemessaProduto** — Remessa de produto | Alterada, Cancelada, Devolvida, Excluida, Faturada, Incluida | [`produtos/remessa`](omie/api/produtos/produtos-remessa.md) ConsultarRemessa | não | Remessas em consignação/demonstração |
| **TabelaPrecoItem** — Item da tabela de preços | Alterado, Excluido, Incluido | [`produtos/tabelaprecos`](omie/api/produtos/produtos-tabelaprecos.md) ListarTabelaItens | não | Histórico de preço / margem |
| **TabelaPreco** — Tabela de preços | Alterada, Excluida, Incluida | [`produtos/tabelaprecos`](omie/api/produtos/produtos-tabelaprecos.md) ConsultarTabelaPreco | não | Histórico de preço / margem |
| **Frete** — Rastreio de entrega do pedido | PedidoEntregue, PedidoEnviado, SaiuParaEntrega, StatusAtualizado | [`produtos/pedido`](omie/api/produtos/produtos-pedido.md) ConsultarPedido (a confirmar: não há serviço de frete na lista) | não | Prazo de entrega, pedidos em trânsito |

### Serviços e NFS-e

| Entidade | Eventos | Consulta na API | No BI hoje | Uso possível |
|---|---|---|---|---|
| **OrdemServico** — Ordem de serviço | Alterada, Cancelada, EtapaAlterada, Excluida, Faturada, Incluida | [`servicos/os`](omie/api/servicos/servicos-os.md) ConsultarOS | não | Carteira de OS, funil por etapa, faturamento de serviços |
| **ContratoServico** — Contrato de serviço | Alterado, Ativado, Cancelado, Excluido, Faturado, Incluido, Suspenso | [`servicos/contrato`](omie/api/servicos/servicos-contrato.md) ConsultarContrato | não | Receita recorrente (MRR), churn, contratos ativos/suspensos |
| **NFSe** — NFS-e emitida | NotaAutorizada, NotaCancelada, NotaSubstituida | [`servicos/nfse`](omie/api/servicos/servicos-nfse.md) ListarNFSEs<br>[`servicos/osdocs`](omie/api/servicos/servicos-osdocs.md) ObterNFSe | não | Faturamento de serviços, ISS |
| **Servico** — Cadastro de serviço | Alterado, Excluido, Incluido | [`servicos/servico`](omie/api/servicos/servicos-servico.md) ConsultarCadastroServico | não | Receita por serviço |

### Compras, Estoque e Produção

| Entidade | Eventos | Consulta na API | No BI hoje | Uso possível |
|---|---|---|---|---|
| **Produto** — Cadastro de produto (variantes .marketplace/.pdv = canal de origem) | Alterado, Alterado.marketplace, Alterado.pdv, Excluido, Excluido.marketplace, Excluido.pdv, Incluido, Incluido.marketplace, Incluido.pdv | [`geral/produtos`](omie/api/geral/geral-produtos.md) ConsultarProduto | não | Vendas/margem por produto e família |
| **CaracteristicaProduto** — Característica do produto | Alterada, Excluida, Incluida | [`geral/prodcaract`](omie/api/geral/geral-prodcaract.md) ConsultarCaractProduto | não | Atributos para filtros de produto |
| **CompraProduto** — Pedido de compra | Alterada, Cancelada, Encerrada, EtapaAlterada, Excluida, Incluida | [`produtos/pedidocompra`](omie/api/produtos/produtos-pedidocompra.md) ConsultarPedCompra | não | Compras em aberto, previsão de pagamentos antes do título |
| **RequisicaoProduto** — Requisição de compra | Alterada, Excluida, Incluida | [`produtos/requisicaocompra`](omie/api/produtos/produtos-requisicaocompra.md) ConsultarReq | não | Demanda de compra |
| **NotaEntrada** — Nota de entrada | Alterada, Cancelada, Concluida, Excluida, Incluida | [`produtos/notaentrada`](omie/api/produtos/produtos-notaentrada.md) ConsultarNotaEnt | não | Custos de compra, créditos de impostos |
| **RecebimentoProduto** — Recebimento de NF-e de fornecedor | Alterado, Concluido, Devolvido, Excluido, Incluido, Revertido | [`produtos/recebimentonfe`](omie/api/produtos/produtos-recebimentonfe.md) ConsultarRecebimento | não | Entradas de mercadoria, prazo de fornecedor |
| **OrdemProducao** — Ordem de produção | Alterada, Concluida, Excluida, Incluida, Revertida | [`produtos/op`](omie/api/produtos/produtos-op.md) ConsultarOrdemProducao | não | Produção realizada, consumo de insumos |

### Estoque

| Entidade | Eventos | Consulta na API | No BI hoje | Uso possível |
|---|---|---|---|---|
| **Produto.MovimentacaoEstoque** — Movimento de estoque | , marketplace, pdv | [`estoque/movestoque`](omie/api/estoque/estoque-movestoque.md) ListarMovimentos<br>[`estoque/consulta`](omie/api/estoque/estoque-consulta.md) ListarMovimentoEstoque / PosicaoEstoque | não | Giro, ruptura, posição de estoque, CMC da DRE |
| **Produto.AjusteEstoque** — Ajuste manual de estoque |  | [`estoque/ajuste`](omie/api/estoque/estoque-ajuste.md) ListarAjusteEstoque | não | Perdas e ajustes de inventário |
| **LocalEstoque** — Local de estoque | Alterado, DefinidoComoPadrao, Excluido, Incluido | [`estoque/local`](omie/api/estoque/estoque-local.md) ListarLocaisEstoque | não | Estoque por local |

### CRM

| Entidade | Eventos | Consulta na API | No BI hoje | Uso possível |
|---|---|---|---|---|
| **CRM.Oportunidade** — Oportunidade | Alterado, Excluido, Faturado, Incluido, StatusAlterado | [`crm/oportunidades`](omie/api/crm/crm-oportunidades.md) ConsultarOportunidade | não | Funil de vendas, conversão, previsão de receita |
| **CRM.Conta** — Conta do CRM | Alterado, Excluido, Incluido | [`crm/contas`](omie/api/crm/crm-contas.md) ConsultarConta | não | Base de prospects |
| **CRM.Contato** — Contato do CRM | Alterado, Excluido, Incluido | [`crm/contatos`](omie/api/crm/crm-contatos.md) ConsultarContato | não | — |
| **CRM.Tarefa** — Tarefa do CRM | Alterada, Excluida, Incluida | [`crm/tarefas`](omie/api/crm/crm-tarefas.md) ConsultarTarefa | não | Atividade comercial |

## 3. Lista completa

143 tópicos, na ordem da lista da Omie.

| Tópico | Entidade | Ação | Consulta na API |
|---|---|---|---|
| `CaracteristicaProduto.Alterada` | Característica do produto | Alterada | ConsultarCaractProduto (`geral/prodcaract`) |
| `CaracteristicaProduto.Excluida` | Característica do produto | Excluida | ConsultarCaractProduto (`geral/prodcaract`) |
| `CaracteristicaProduto.Incluida` | Característica do produto | Incluida | ConsultarCaractProduto (`geral/prodcaract`) |
| `Categoria.Alterada` | Categoria (não há evento de exclusão) | Alterada | ConsultarCategoria (`geral/categorias`) |
| `Categoria.Incluida` | Categoria (não há evento de exclusão) | Incluida | ConsultarCategoria (`geral/categorias`) |
| `ClienteFornecedor.Alterado` | Cliente / fornecedor | Alterado | ConsultarCliente (`geral/clientes`) |
| `ClienteFornecedor.Excluido` | Cliente / fornecedor | Excluido | ConsultarCliente (`geral/clientes`) |
| `ClienteFornecedor.Incluido` | Cliente / fornecedor | Incluido | ConsultarCliente (`geral/clientes`) |
| `CompraProduto.Alterada` | Pedido de compra | Alterada | ConsultarPedCompra (`produtos/pedidocompra`) |
| `CompraProduto.Cancelada` | Pedido de compra | Cancelada | ConsultarPedCompra (`produtos/pedidocompra`) |
| `CompraProduto.Encerrada` | Pedido de compra | Encerrada | ConsultarPedCompra (`produtos/pedidocompra`) |
| `CompraProduto.EtapaAlterada` | Pedido de compra | EtapaAlterada | ConsultarPedCompra (`produtos/pedidocompra`) |
| `CompraProduto.Excluida` | Pedido de compra | Excluida | ConsultarPedCompra (`produtos/pedidocompra`) |
| `CompraProduto.Incluida` | Pedido de compra | Incluida | ConsultarPedCompra (`produtos/pedidocompra`) |
| `ContratoServico.Alterado` | Contrato de serviço | Alterado | ConsultarContrato (`servicos/contrato`) |
| `ContratoServico.Ativado` | Contrato de serviço | Ativado | ConsultarContrato (`servicos/contrato`) |
| `ContratoServico.Cancelado` | Contrato de serviço | Cancelado | ConsultarContrato (`servicos/contrato`) |
| `ContratoServico.Excluido` | Contrato de serviço | Excluido | ConsultarContrato (`servicos/contrato`) |
| `ContratoServico.Faturado` | Contrato de serviço | Faturado | ConsultarContrato (`servicos/contrato`) |
| `ContratoServico.Incluido` | Contrato de serviço | Incluido | ConsultarContrato (`servicos/contrato`) |
| `ContratoServico.Suspenso` | Contrato de serviço | Suspenso | ConsultarContrato (`servicos/contrato`) |
| `CRM.Conta.Alterado` | Conta do CRM | Alterado | ConsultarConta (`crm/contas`) |
| `CRM.Conta.Excluido` | Conta do CRM | Excluido | ConsultarConta (`crm/contas`) |
| `CRM.Conta.Incluido` | Conta do CRM | Incluido | ConsultarConta (`crm/contas`) |
| `CRM.Contato.Alterado` | Contato do CRM | Alterado | ConsultarContato (`crm/contatos`) |
| `CRM.Contato.Excluido` | Contato do CRM | Excluido | ConsultarContato (`crm/contatos`) |
| `CRM.Contato.Incluido` | Contato do CRM | Incluido | ConsultarContato (`crm/contatos`) |
| `CRM.Oportunidade.Alterado` | Oportunidade | Alterado | ConsultarOportunidade (`crm/oportunidades`) |
| `CRM.Oportunidade.Excluido` | Oportunidade | Excluido | ConsultarOportunidade (`crm/oportunidades`) |
| `CRM.Oportunidade.Faturado` | Oportunidade | Faturado | ConsultarOportunidade (`crm/oportunidades`) |
| `CRM.Oportunidade.Incluido` | Oportunidade | Incluido | ConsultarOportunidade (`crm/oportunidades`) |
| `CRM.Oportunidade.StatusAlterado` | Oportunidade | StatusAlterado | ConsultarOportunidade (`crm/oportunidades`) |
| `CRM.Tarefa.Alterada` | Tarefa do CRM | Alterada | ConsultarTarefa (`crm/tarefas`) |
| `CRM.Tarefa.Excluida` | Tarefa do CRM | Excluida | ConsultarTarefa (`crm/tarefas`) |
| `CRM.Tarefa.Incluida` | Tarefa do CRM | Incluida | ConsultarTarefa (`crm/tarefas`) |
| `Departamento.Alterado` | Departamento | Alterado | ConsultarDepartamento (`geral/departamentos`) |
| `Departamento.Excluido` | Departamento | Excluido | ConsultarDepartamento (`geral/departamentos`) |
| `Departamento.Incluido` | Departamento | Incluido | ConsultarDepartamento (`geral/departamentos`) |
| `Financas.ContaCorrente.Alterado` | Cadastro de conta corrente | Alterado | ConsultarContaCorrente (`geral/contacorrente`) |
| `Financas.ContaCorrente.Excluido` | Cadastro de conta corrente | Excluido | ConsultarContaCorrente (`geral/contacorrente`) |
| `Financas.ContaCorrente.Incluido` | Cadastro de conta corrente | Incluido | ConsultarContaCorrente (`geral/contacorrente`) |
| `Financas.ContaCorrente.Lancamento.Alterado` | Lançamento direto em conta corrente | Alterado | ConsultaLancCC (`financas/contacorrentelancamentos`) |
| `Financas.ContaCorrente.Lancamento.Excluido` | Lançamento direto em conta corrente | Excluido | ConsultaLancCC (`financas/contacorrentelancamentos`) |
| `Financas.ContaCorrente.Lancamento.Incluido` | Lançamento direto em conta corrente | Incluido | ConsultaLancCC (`financas/contacorrentelancamentos`) |
| `Financas.ContaCorrente.Transferencia.Alterado` | Transferência entre contas | Alterado | ConsultaLancCC (`financas/contacorrentelancamentos`) |
| `Financas.ContaCorrente.Transferencia.Excluido` | Transferência entre contas | Excluido | ConsultaLancCC (`financas/contacorrentelancamentos`) |
| `Financas.ContaCorrente.Transferencia.Incluido` | Transferência entre contas | Incluido | ConsultaLancCC (`financas/contacorrentelancamentos`) |
| `Financas.ContaPagar.Alterado` | Contas a pagar | Alterado | ConsultarContaPagar (`financas/contapagar`) |
| `Financas.ContaPagar.BaixaCancelada` | Contas a pagar | BaixaCancelada | ConsultarContaPagar (`financas/contapagar`) |
| `Financas.ContaPagar.BaixaRealizada` | Contas a pagar | BaixaRealizada | ConsultarContaPagar (`financas/contapagar`) |
| `Financas.ContaPagar.Excluido` | Contas a pagar | Excluido | ConsultarContaPagar (`financas/contapagar`) |
| `Financas.ContaPagar.Incluido` | Contas a pagar | Incluido | ConsultarContaPagar (`financas/contapagar`) |
| `Financas.ContaPagar.Rateio.Categoria` | Contas a pagar | Rateio.Categoria | ConsultarContaPagar (`financas/contapagar`) |
| `Financas.ContaPagar.Rateio.Departamento` | Contas a pagar | Rateio.Departamento | ConsultarContaPagar (`financas/contapagar`) |
| `Financas.ContaReceber.Alterado` | Contas a receber (inclui boleto) | Alterado | ConsultarContaReceber (`financas/contareceber`) |
| `Financas.ContaReceber.BaixaCancelada` | Contas a receber (inclui boleto) | BaixaCancelada | ConsultarContaReceber (`financas/contareceber`) |
| `Financas.ContaReceber.BaixaRealizada` | Contas a receber (inclui boleto) | BaixaRealizada | ConsultarContaReceber (`financas/contareceber`) |
| `Financas.ContaReceber.BoletoCancelado` | Contas a receber (inclui boleto) | BoletoCancelado | ConsultarContaReceber (`financas/contareceber`) |
| `Financas.ContaReceber.BoletoGerado` | Contas a receber (inclui boleto) | BoletoGerado | ConsultarContaReceber (`financas/contareceber`) |
| `Financas.ContaReceber.Excluido` | Contas a receber (inclui boleto) | Excluido | ConsultarContaReceber (`financas/contareceber`) |
| `Financas.ContaReceber.Incluido` | Contas a receber (inclui boleto) | Incluido | ConsultarContaReceber (`financas/contareceber`) |
| `Financas.ContaReceber.Rateio.Categoria` | Contas a receber (inclui boleto) | Rateio.Categoria | ConsultarContaReceber (`financas/contareceber`) |
| `Financas.ContaReceber.Rateio.Departamento` | Contas a receber (inclui boleto) | Rateio.Departamento | ConsultarContaReceber (`financas/contareceber`) |
| `Frete.PedidoEntregue` | Rastreio de entrega do pedido | PedidoEntregue | ConsultarPedido (a confirmar: não há serviço de frete na lista) (`produtos/pedido`) |
| `Frete.PedidoEnviado` | Rastreio de entrega do pedido | PedidoEnviado | ConsultarPedido (a confirmar: não há serviço de frete na lista) (`produtos/pedido`) |
| `Frete.SaiuParaEntrega` | Rastreio de entrega do pedido | SaiuParaEntrega | ConsultarPedido (a confirmar: não há serviço de frete na lista) (`produtos/pedido`) |
| `Frete.StatusAtualizado` | Rastreio de entrega do pedido | StatusAtualizado | ConsultarPedido (a confirmar: não há serviço de frete na lista) (`produtos/pedido`) |
| `LocalEstoque.Alterado` | Local de estoque | Alterado | ListarLocaisEstoque (`estoque/local`) |
| `LocalEstoque.DefinidoComoPadrao` | Local de estoque | DefinidoComoPadrao | ListarLocaisEstoque (`estoque/local`) |
| `LocalEstoque.Excluido` | Local de estoque | Excluido | ListarLocaisEstoque (`estoque/local`) |
| `LocalEstoque.Incluido` | Local de estoque | Incluido | ListarLocaisEstoque (`estoque/local`) |
| `NFe.NotaAutorizada` | NF-e emitida | NotaAutorizada | ConsultarNF (`produtos/nfconsultar`) |
| `NFe.NotaCancelada` | NF-e emitida | NotaCancelada | ConsultarNF (`produtos/nfconsultar`) |
| `NFe.NotaDevolucaoAutorizada` | NF-e emitida | NotaDevolucaoAutorizada | ConsultarNF (`produtos/nfconsultar`) |
| `NFSe.NotaAutorizada` | NFS-e emitida | NotaAutorizada | ListarNFSEs (`servicos/nfse`) |
| `NFSe.NotaCancelada` | NFS-e emitida | NotaCancelada | ListarNFSEs (`servicos/nfse`) |
| `NFSe.NotaSubstituida` | NFS-e emitida | NotaSubstituida | ListarNFSEs (`servicos/nfse`) |
| `NotaEntrada.Alterada` | Nota de entrada | Alterada | ConsultarNotaEnt (`produtos/notaentrada`) |
| `NotaEntrada.Cancelada` | Nota de entrada | Cancelada | ConsultarNotaEnt (`produtos/notaentrada`) |
| `NotaEntrada.Concluida` | Nota de entrada | Concluida | ConsultarNotaEnt (`produtos/notaentrada`) |
| `NotaEntrada.Excluida` | Nota de entrada | Excluida | ConsultarNotaEnt (`produtos/notaentrada`) |
| `NotaEntrada.Incluida` | Nota de entrada | Incluida | ConsultarNotaEnt (`produtos/notaentrada`) |
| `OrdemProducao.Alterada` | Ordem de produção | Alterada | ConsultarOrdemProducao (`produtos/op`) |
| `OrdemProducao.Concluida` | Ordem de produção | Concluida | ConsultarOrdemProducao (`produtos/op`) |
| `OrdemProducao.Excluida` | Ordem de produção | Excluida | ConsultarOrdemProducao (`produtos/op`) |
| `OrdemProducao.Incluida` | Ordem de produção | Incluida | ConsultarOrdemProducao (`produtos/op`) |
| `OrdemProducao.Revertida` | Ordem de produção | Revertida | ConsultarOrdemProducao (`produtos/op`) |
| `OrdemServico.Alterada` | Ordem de serviço | Alterada | ConsultarOS (`servicos/os`) |
| `OrdemServico.Cancelada` | Ordem de serviço | Cancelada | ConsultarOS (`servicos/os`) |
| `OrdemServico.EtapaAlterada` | Ordem de serviço | EtapaAlterada | ConsultarOS (`servicos/os`) |
| `OrdemServico.Excluida` | Ordem de serviço | Excluida | ConsultarOS (`servicos/os`) |
| `OrdemServico.Faturada` | Ordem de serviço | Faturada | ConsultarOS (`servicos/os`) |
| `OrdemServico.Incluida` | Ordem de serviço | Incluida | ConsultarOS (`servicos/os`) |
| `Produto.AjusteEstoque` | Ajuste manual de estoque |  | ListarAjusteEstoque (`estoque/ajuste`) |
| `Produto.Alterado` | Cadastro de produto (variantes .marketplace/.pdv = canal de origem) | Alterado | ConsultarProduto (`geral/produtos`) |
| `Produto.Alterado.marketplace` | Cadastro de produto (variantes .marketplace/.pdv = canal de origem) | Alterado.marketplace | ConsultarProduto (`geral/produtos`) |
| `Produto.Alterado.pdv` | Cadastro de produto (variantes .marketplace/.pdv = canal de origem) | Alterado.pdv | ConsultarProduto (`geral/produtos`) |
| `Produto.Excluido` | Cadastro de produto (variantes .marketplace/.pdv = canal de origem) | Excluido | ConsultarProduto (`geral/produtos`) |
| `Produto.Excluido.marketplace` | Cadastro de produto (variantes .marketplace/.pdv = canal de origem) | Excluido.marketplace | ConsultarProduto (`geral/produtos`) |
| `Produto.Excluido.pdv` | Cadastro de produto (variantes .marketplace/.pdv = canal de origem) | Excluido.pdv | ConsultarProduto (`geral/produtos`) |
| `Produto.Incluido` | Cadastro de produto (variantes .marketplace/.pdv = canal de origem) | Incluido | ConsultarProduto (`geral/produtos`) |
| `Produto.Incluido.marketplace` | Cadastro de produto (variantes .marketplace/.pdv = canal de origem) | Incluido.marketplace | ConsultarProduto (`geral/produtos`) |
| `Produto.Incluido.pdv` | Cadastro de produto (variantes .marketplace/.pdv = canal de origem) | Incluido.pdv | ConsultarProduto (`geral/produtos`) |
| `Produto.MovimentacaoEstoque` | Movimento de estoque |  | ListarMovimentos (`estoque/movestoque`) |
| `Produto.MovimentacaoEstoque.marketplace` | Movimento de estoque | marketplace | ListarMovimentos (`estoque/movestoque`) |
| `Produto.MovimentacaoEstoque.pdv` | Movimento de estoque | pdv | ListarMovimentos (`estoque/movestoque`) |
| `Projeto.Alterado` | Projeto | Alterado | ConsultarProjeto (`geral/projetos`) |
| `Projeto.Excluido` | Projeto | Excluido | ConsultarProjeto (`geral/projetos`) |
| `Projeto.Incluido` | Projeto | Incluido | ConsultarProjeto (`geral/projetos`) |
| `RecebimentoProduto.Alterado` | Recebimento de NF-e de fornecedor | Alterado | ConsultarRecebimento (`produtos/recebimentonfe`) |
| `RecebimentoProduto.Concluido` | Recebimento de NF-e de fornecedor | Concluido | ConsultarRecebimento (`produtos/recebimentonfe`) |
| `RecebimentoProduto.Devolvido` | Recebimento de NF-e de fornecedor | Devolvido | ConsultarRecebimento (`produtos/recebimentonfe`) |
| `RecebimentoProduto.Excluido` | Recebimento de NF-e de fornecedor | Excluido | ConsultarRecebimento (`produtos/recebimentonfe`) |
| `RecebimentoProduto.Incluido` | Recebimento de NF-e de fornecedor | Incluido | ConsultarRecebimento (`produtos/recebimentonfe`) |
| `RecebimentoProduto.Revertido` | Recebimento de NF-e de fornecedor | Revertido | ConsultarRecebimento (`produtos/recebimentonfe`) |
| `RemessaProduto.Alterada` | Remessa de produto | Alterada | ConsultarRemessa (`produtos/remessa`) |
| `RemessaProduto.Cancelada` | Remessa de produto | Cancelada | ConsultarRemessa (`produtos/remessa`) |
| `RemessaProduto.Devolvida` | Remessa de produto | Devolvida | ConsultarRemessa (`produtos/remessa`) |
| `RemessaProduto.Excluida` | Remessa de produto | Excluida | ConsultarRemessa (`produtos/remessa`) |
| `RemessaProduto.Faturada` | Remessa de produto | Faturada | ConsultarRemessa (`produtos/remessa`) |
| `RemessaProduto.Incluida` | Remessa de produto | Incluida | ConsultarRemessa (`produtos/remessa`) |
| `RequisicaoProduto.Alterada` | Requisição de compra | Alterada | ConsultarReq (`produtos/requisicaocompra`) |
| `RequisicaoProduto.Excluida` | Requisição de compra | Excluida | ConsultarReq (`produtos/requisicaocompra`) |
| `RequisicaoProduto.Incluida` | Requisição de compra | Incluida | ConsultarReq (`produtos/requisicaocompra`) |
| `Servico.Alterado` | Cadastro de serviço | Alterado | ConsultarCadastroServico (`servicos/servico`) |
| `Servico.Excluido` | Cadastro de serviço | Excluido | ConsultarCadastroServico (`servicos/servico`) |
| `Servico.Incluido` | Cadastro de serviço | Incluido | ConsultarCadastroServico (`servicos/servico`) |
| `TabelaPreco.Alterada` | Tabela de preços | Alterada | ConsultarTabelaPreco (`produtos/tabelaprecos`) |
| `TabelaPreco.Excluida` | Tabela de preços | Excluida | ConsultarTabelaPreco (`produtos/tabelaprecos`) |
| `TabelaPreco.Incluida` | Tabela de preços | Incluida | ConsultarTabelaPreco (`produtos/tabelaprecos`) |
| `TabelaPrecoItem.Alterado` | Item da tabela de preços | Alterado | ListarTabelaItens (`produtos/tabelaprecos`) |
| `TabelaPrecoItem.Excluido` | Item da tabela de preços | Excluido | ListarTabelaItens (`produtos/tabelaprecos`) |
| `TabelaPrecoItem.Incluido` | Item da tabela de preços | Incluido | ListarTabelaItens (`produtos/tabelaprecos`) |
| `VendaProduto.Alterada` | Pedido de venda de produto | Alterada | ConsultarPedido (`produtos/pedido`) |
| `VendaProduto.Cancelada` | Pedido de venda de produto | Cancelada | ConsultarPedido (`produtos/pedido`) |
| `VendaProduto.Devolvida` | Pedido de venda de produto | Devolvida | ConsultarPedido (`produtos/pedido`) |
| `VendaProduto.EtapaAlterada` | Pedido de venda de produto | EtapaAlterada | ConsultarPedido (`produtos/pedido`) |
| `VendaProduto.Excluida` | Pedido de venda de produto | Excluida | ConsultarPedido (`produtos/pedido`) |
| `VendaProduto.Faturada` | Pedido de venda de produto | Faturada | ConsultarPedido (`produtos/pedido`) |
| `VendaProduto.Incluida` | Pedido de venda de produto | Incluida | ConsultarPedido (`produtos/pedido`) |
| `Vendedor.Alterado` | Vendedor | Alterado | ConsultarVendedor (`geral/vendedores`) |
| `Vendedor.Excluido` | Vendedor | Excluido | ConsultarVendedor (`geral/vendedores`) |
| `Vendedor.Incluido` | Vendedor | Incluido | ConsultarVendedor (`geral/vendedores`) |
