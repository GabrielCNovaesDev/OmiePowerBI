# API Omie — índice de serviços

Coletado em 04/12/2026 de https://developer.omie.com.br/service-list/ e das páginas de cada serviço.
Um arquivo por serviço, com métodos, parâmetros, exemplos e todos os tipos (campos, tamanhos, descrições).
Regras gerais de chamada (autenticação, paginação, limites): ver [../ajuda/README.md](../ajuda/README.md) e [../README.md](../README.md).

## Geral

Alguns cadastros no Omie são compartilhados por todos os módulos, como por exemplo clientes e fornecedores

| Serviço | Grupo | Descrição | Endpoint | Métodos |
|---|---|---|---|---|
| [Clientes, Fornecedores, Transportadoras, etc](geral/geral-clientes.md) | Principal | Cria/edita/consulta o cadastro de clientes, fornecedores, transportadoras, etc | `/api/v1/geral/clientes/` | AlterarCliente, AlterarSituacaoCliente, AssociarCodIntCliente, ConsultarCliente, ExcluirCliente, IncluirCliente, IncluirClientesPorLote, ListarClientes, ListarClientesResumido, UpsertCliente, UpsertClienteCpfCnpj, UpsertClientesPorLote |
| [Clientes - Características](geral/geral-clientescaract.md) | Principal | Cria/edita/consulta características de clientes | `/api/v1/geral/clientescaract/` | AlterarCaractCliente, ConsultarCaractCliente, ExcluirCaractCliente, ExcluirTodasCaractCliente, IncluirCaractCliente |
| [Tags](geral/geral-clientetag.md) | Principal | Cria/edita/consulta tags quem são usadas no cadastro de clientes, fornecedores, etc | `/api/v1/geral/clientetag/` | ExcluirTags, ExcluirTodas, IncluirTags, ListarTags |
| [Projetos](geral/geral-projetos.md) | Principal | Cria/edita/consulta projetos | `/api/v1/geral/projetos/` | AlterarProjeto, ConsultarProjeto, ExcluirProjeto, IncluirProjeto, ListarProjetos, UpsertProjeto |
| [Empresas](geral/geral-empresas.md) | Cadastros Auxiliares | Lista o cadastro da empresa | `/api/v1/geral/empresas/` | AlterarEmpresa, ConsultarEmpresa, ListarEmpresas |
| [Departamentos](geral/geral-departamentos.md) | Cadastros Auxiliares | Lista o cadastro de departamentos | `/api/v1/geral/departamentos/` | AlterarDepartamento, AlterarSituacaoDepartamento, ConsultarDepartamento, ExcluirDepartamento, IncluirDepartamento, ListarDepartamentos, ListarDepatartamentos |
| [Categorias](geral/geral-categorias.md) | Cadastros Auxiliares | Lista o cadastro de categorias | `/api/v1/geral/categorias/` | AlterarCategoria, AlterarGrupoCategoria, ConsultarCategoria, IncluirCategoria, IncluirGrupoCategoria, ListarCategorias |
| [Parcelas](geral/geral-parcelas.md) | Cadastros Auxiliares | Lista as parcelas cadastradas | `/api/v1/geral/parcelas/` | IncluirParcela, ListarParcelas |
| [Tipos de Atividade da Empresa](geral/geral-tpativ.md) | Cadastros Auxiliares | Lista os tipos de atividade da empresa | `/api/v1/geral/tpativ/` | ListarTipoAtiv |
| [CNAE](produtos/produtos-cnae.md) | Cadastros Auxiliares |  | `/api/v1/produtos/cnae/` | ListarCNAE |
| [Cidades](geral/geral-cidades.md) | Cadastros Auxiliares | Lista o cadastro de cidades | `/api/v1/geral/cidades/` | PesquisarCidades |
| [Países](geral/geral-paises.md) | Cadastros Auxiliares | Lista o cadastro de países | `/api/v1/geral/paises/` | ListarPaises |
| [Tipos de Anexos](geral/geral-tiposanexo.md) | Cadastros Auxiliares | Consulta Tipos de Anexos | `/api/v1/geral/tiposanexo/` | ListarTiposAnexos |
| [Documentos Anexos](geral/geral-anexo.md) | Cadastros Auxiliares | Criar/edita/consulta e exclui documentos anexos | `/api/v1/geral/anexo/` | ConsultarAnexo, ExcluirAnexo, IncluirAnexo, ListarAnexo, ObterAnexo |
| [Tipo de Entrega](geral/geral-tiposentrega.md) | Cadastros Auxiliares | Criar/edita/consulta e exclui tipo de entrega de fornecedores | `/api/v1/geral/tiposentrega/` | AlterarTipoEntrega, ConsultarTipoEntrega, ExcluirTipoEntrega, IncluirTipoEntrega, ListarTipoEntrega |
| [Tipo de Assinante](geral/geral-tipoassinante.md) | Cadastros Auxiliares | Lista os Tipos de Assinante | `/api/v1/geral/tipoassinante/` | ListarTipoAssinante |
| [Tarefas](geral/geral-tarefas.md) | Cadastros Auxiliares | Cria/consulta/lista variações dos produtos | `/api/v1/geral/tarefas/` | AlterarTarefa, ConsultarTarefa, ExcluirTarefa, IncluirTarefa, ListarTarefas, ObterCalendarioTarefas, ObterResumoTarefas, ObterTotalTarefas |
| [IBS e CBS - CST](produtos/produtos-icbscst.md) | Cadastros Auxiliares | Listagem das CSTs do IBS e CBS. | `/api/v1/produtos/icbscst/` | ListarCSTIbsCbs |
| [IBS e CBS - CSL](produtos/produtos-classtrib.md) | Cadastros Auxiliares | Listagem das classificações tributárias do IBS e CBS. | `/api/v1/produtos/classtrib/` | ListarClassTrib |
## CRM

Contas + Contatos + Oportunidades para fechar mais negócios e vender mais

| Serviço | Grupo | Descrição | Endpoint | Métodos |
|---|---|---|---|---|
| [Contas](crm/crm-contas.md) | Principal | Cria/edita/consulta Contas | `/api/v1/crm/contas/` | AlterarConta, ConsultarConta, ExcluirConta, IncluirConta, ListarContas, UpsertConta, VerificarConta |
| [Contas - Características](crm/crm-contascaract.md) | Principal | Cria/edita/consulta caracterísitcas da conta | `/api/v1/crm/contascaract/` | AlterarCaractConta, ConsultarCaractConta, ExcluirCaractConta, ExcluirTodasCaractConta, IncluirCaractConta |
| [Contatos](crm/crm-contatos.md) | Principal | Cria/edita/consulta Contatos | `/api/v1/crm/contatos/` | AlterarContato, ConsultarContato, ExcluirContato, IncluirContato, ListarContatos, UpsertContato, VerificarContato |
| [Oportunidades](crm/crm-oportunidades.md) | Principal | Cria/edita/consulta Oportunidades | `/api/v1/crm/oportunidades/` | AlterarOportunidade, ConsultarOportunidade, ExcluirOportunidade, IncluirOportunidade, ListarOportunidades, UpsertOportunidade |
| [Oportunidades - Resumo](crm/crm-oportunidades-resumo.md) | Principal | Resumo de Oportunidades | `/api/v1/crm/oportunidades-resumo/` | ObterListaOp, ObterResumoOp |
| [Tarefas](crm/crm-tarefas.md) | Principal | Cria/edita/consulta Tarefas | `/api/v1/crm/tarefas/` | AlterarTarefa, CalendarioTarefas, ConsultarTarefa, ExcluirTarefa, IncluirTarefa, ListarEmailsTarefas, ListarTarefas, UpsertTarefa |
| [Tarefas - Resumo](crm/crm-tarefas-resumo.md) | Principal | Resumo de Tarefas | `/api/v1/crm/tarefas-resumo/` | ObterDetalhesTarefa, ObterListaTarefas, ObterResumoTarefas |
| [Soluções](crm/crm-solucoes.md) | Cadastros Auxiliares | Lista das soluções ofertadas através do CRM | `/api/v1/crm/solucoes/` | AlterarSolucao, ExcluirSolucao, IncluirSolucao, ListarSolucoes |
| [Fases](crm/crm-fases.md) | Cadastros Auxiliares | Lista as fases da oportunidade | `/api/v1/crm/fases/` | AlterarFase, ListarFases |
| [Usuários](crm/crm-usuarios.md) | Cadastros Auxiliares | Lista dos usuários do CRM | `/api/v1/crm/usuarios/` | ListarUsuarios, ObterUsuarios |
| [Status](crm/crm-status.md) | Cadastros Auxiliares | Lista status possíveis de uma oportunidade | `/api/v1/crm/status/` | ListarStatus |
| [Motivos](crm/crm-motivos.md) | Cadastros Auxiliares | Lista motivos de conclusão de uma oportunidade | `/api/v1/crm/motivos/` | AlterarMotivo, ExcluirMotivo, IncluirMotivo, ListarMotivos |
| [Tipos](crm/crm-tipos.md) | Cadastros Auxiliares | Lista os tipos disponíveis de uma oportunidade | `/api/v1/crm/tipos/` | AlterarTipoOportunidade, ExcluirTipoOportunidade, IncluirTipoOportunidade, ListarTipos |
| [Parceiros](crm/crm-parceiros.md) | Cadastros Auxiliares | Lista dos parceiros e equipes | `/api/v1/crm/parceiros/` | ListarParceiros |
| [Finders](crm/crm-finders.md) | Cadastros Auxiliares | Lista dos finders cadastrados | `/api/v1/crm/finders/` | ListarFinders |
| [Origens](crm/crm-origens.md) | Cadastros Auxiliares | Lista de origens disponíveis para a oportunidade | `/api/v1/crm/origens/` | AlterarOrigem, ExcluirOrigem, IncluirOrigem, ListarOrigens |
| [Concorrentes](crm/crm-concorrentes.md) | Cadastros Auxiliares | Lista dos concorrentes cadastrados | `/api/v1/crm/concorrentes/` | AlterarConcorrente, ExcluirConcorrente, IncluirConcorrente, ListarConcorrentes |
| [Verticais](crm/crm-verticais.md) | Cadastros Auxiliares | Lista das verticais atendidas | `/api/v1/crm/verticais/` | AlterarVertical, ExcluirVertical, IncluirVertical, ListarVerticais |
| [Vendedores](crm/crm-usuarios.md) | Cadastros Auxiliares | Lista dos vendedores ativos no CRM | `/api/v1/crm/usuarios/` | ListarUsuarios, ObterUsuarios |
| [Telemarketing](crm/crm-usuarios.md) | Cadastros Auxiliares | Lista dos atendentes de telemarketing | `/api/v1/crm/usuarios/` | ListarUsuarios, ObterUsuarios |
| [Pré-Vendas](crm/crm-usuarios.md) | Cadastros Auxiliares | Lista dos usuários de pré-venda | `/api/v1/crm/usuarios/` | ListarUsuarios, ObterUsuarios |
| [Tipos de Tarefas](crm/crm-tipostarefa.md) | Cadastros Auxiliares | Criar/edita/consulta e exclui Tipos de Tarefas | `/api/v1/crm/tipostarefa/` | AlterarTipoTarefa, ConsultarTipoTarefa, ExcluirTipoTarefa, IncluirTipoTarefa, ListarTiposTarefa |
## Finanças

Extrato multi-contas + Contas a Receber + Contas a Pagar + Fluxo de Caixa

| Serviço | Grupo | Descrição | Endpoint | Métodos |
|---|---|---|---|---|
| [Contas Correntes](geral/geral-contacorrente.md) | Principal | Cria/edita/consulta o cadastro de contas correntes | `/api/v1/geral/contacorrente/` | AlterarContaCorrente, ConsultarContaCorrente, ExcluirContaCorrente, IncluirContaCorrente, ListarContasCorrentes, ListarResumoContasCorrentes, PesquisarContaCorrente, UpsertContaCorrente, UpsertContaCorrentePorLote |
| [Contas Correntes - Lançamentos](financas/financas-contacorrentelancamentos.md) | Principal | Cria/edita/consulta lançamentos na conta corrente | `/api/v1/financas/contacorrentelancamentos/` | AlterarLancCC, ConsultaLancCC, ExcluirLancCC, IncluirLancCC, ListarLancCC |
| [Contas a Pagar - Lançamentos](financas/financas-contapagar.md) | Principal | Cria/edita/consulta títulos a pagar | `/api/v1/financas/contapagar/` | AlterarContaCorrentePagamento, AlterarContaPagar, CancelarPagamento, ConsultarContaPagar, ExcluirContaPagar, IncluirContaPagar, IncluirContaPagarPorLote, LancarPagamento, ListarContasPagar, ListarPagamentosRealizados, UpsertContaPagar, UpsertContaPagarPorLote |
| [Contas a Receber - Lançamentos](financas/financas-contareceber.md) | Principal | Cria/edita/consulta títulos a receber | `/api/v1/financas/contareceber/` | AlterarContaCorrenteRecebimento, AlterarContaReceber, AlterarDistribuicaoDepartamento, CancelarContaReceber, CancelarRecebimento, ConciliarRecebimento, ConsultarContaReceber, DesconciliarRecebimento, ExcluirContaReceber, ExcluirDistribuicaoDepartamento, IncluirContaReceber, IncluirContaReceberPorLote, IncluirDistribuicaoDepartamento, LancarRecebimento, ListarContasReceber, ListarRecebimentosRealizados, UpsertContaReceber, UpsertContaReceberPorLote |
| [Contas a Receber - Boletos](financas/financas-contareceberboleto.md) | Principal | Gera/Obtém/Prorroga e Cancela Boletos de um título a receber | `/api/v1/financas/contareceberboleto/` | CancelarBoleto, GerarBoleto, ObterBoleto, ProrrogarBoleto |
| [Contas a Receber - PIX](financas/financas-pix.md) | Principal | Gera um PIX para um contas a receber do Omie.CASH | `/api/v1/financas/pix/` | CancelarPix, GerarPix, GerarQrCodePix, ListarPix, ListarStatusPix, ObterPix, ObterStatusPix |
| [Extrato de Conta Corrente](financas/financas-extrato.md) | Principal | Listagem do extrato de conta corrente | `/api/v1/financas/extrato/` | ListarExtrato |
| [Orçamento de Caixa](financas/financas-caixa.md) | Principal | Listagem do orçamento de caixa (Previsto x Realizado) | `/api/v1/financas/caixa/` | ListarOrcamentos |
| [Pesquisar Títulos](financas/financas-pesquisartitulos.md) | Principal | Lista de títulos a pagar e receber | `/api/v1/financas/pesquisartitulos/` | ObterURLBoleto, PesquisarExcluidos, PesquisarLancamentos |
| [Movimentos Financeiros](financas/financas-mf.md) | Principal | Consulta de pagamentos, baixas, lançamentos no Conta Corrente. | `/api/v1/financas/mf/` | ListarMovimentos |
| [Resumo](financas/financas-resumo.md) | Principal | Resumo de Finanças | `/api/v1/financas/resumo/` | ObterDetalhesLancamento, ObterListaEmAberto, ObterListaFinancas, ObterResumoFinancas |
| [Bancos](geral/geral-bancos.md) | Cadastros Auxiliares | Lista o cadastro de instituições bancárias | `/api/v1/geral/bancos/` | ConsultarBanco, ListarBancos |
| [Tipos de Documento](geral/geral-tiposdoc.md) | Cadastros Auxiliares | Lista os tipos de documentos | `/api/v1/geral/tiposdoc/` | ConsultarTipoDocumento, PesquisarTipoDocumento |
| [Tipos de Contas Correntes](geral/geral-tipocc.md) | Cadastros Auxiliares | Lista os tipos de contas correntes | `/api/v1/geral/tipocc/` | ListarTiposCC |
| [Contas do DRE](geral/geral-dre.md) | Cadastros Auxiliares | Lista as Contas do DRE | `/api/v1/geral/dre/` | ListarCadastroDRE |
| [Finalidade de Transferência](geral/geral-finaltransf.md) | Cadastros Auxiliares | Lista as Finalidades de Transferência do CNAB | `/api/v1/geral/finaltransf/` | ConsultarFinalTransf, ListarFinalTransf |
| [Origem do títulos](geral/geral-origemlancamento.md) | Cadastros Auxiliares | Lista as origens dos títulos | `/api/v1/geral/origemlancamento/` | ListarOrigem |
| [Bandeiras de Cartão](geral/geral-bandeiracartao.md) | Cadastros Auxiliares | Lista as Bandeiras de Cartão de débito e crédito | `/api/v1/geral/bandeiracartao/` | ListarBandeiras |
## Compras, Estoque e Produção

Gerencie suas compras, estoque e ordens de produção

| Serviço | Grupo | Descrição | Endpoint | Métodos |
|---|---|---|---|---|
| [Produtos](geral/geral-produtos.md) | Principal | Cria/edita/consulta produtos | `/api/v1/geral/produtos/` | AlterarProduto, AlterarSituacaoProduto, AssociarCodIntProduto, ConsultarProduto, ExcluirProduto, IncluirProduto, IncluirProdutosPorLote, ListarProdutos, ListarProdutosResumido, UpsertProduto, UpsertProdutosPorLote |
| [Produtos - Características](geral/geral-prodcaract.md) | Principal | Cria/edita/consulta características de um determinado produto | `/api/v1/geral/prodcaract/` | AlterarCaractProduto, ConsultarCaractProduto, ExcluirCaractProduto, IncluirCaractProduto, ListarCaractProduto |
| [Produtos - Estrutura](geral/geral-malha.md) | Principal | Consulta estrutura de um determinado produto | `/api/v1/geral/malha/` | AlterarDadosProducao, AlterarEstrutura, ConsultarDadosProducao, ConsultarEstrutura, ExcluirEstrutura, IncluirEstrutura, ListarEstruturas, ValidarConfiguracaoProducao |
| [Produtos - Kit](geral/geral-produtoskit.md) | Principal | Edita kit de produtos | `/api/v1/geral/produtoskit/` | AlterarComponentesKit |
| [Produtos - Variação](produtos/produtos-variacao.md) | Principal | Cria/consulta/lista variações dos produtos | `/api/v1/produtos/variacao/` | ConsultarVariacoes, IncluirVariacoes, ListarVariacoes |
| [Produtos - Lote](produtos/produtos-produtoslote.md) | Principal | Consulta/lista lotes dos produtos | `/api/v1/produtos/produtoslote/` | ConsultarLote, ListarLotes |
| [Requisições de Compra](produtos/produtos-requisicaocompra.md) | Principal | Cria/edita/consulta requisições de compra | `/api/v1/produtos/requisicaocompra/` | AlterarReq, ConsultarReq, ExcluirReq, IncluirReq, PesquisarReq, UpsertReq |
| [Pedidos de Compra](produtos/produtos-pedidocompra.md) | Principal | Cria/edita/consulta pedidos de compra | `/api/v1/produtos/pedidocompra/` | AlteraPedCompra, ConsultarPedCompra, EncerraPedCompra, ExcluirPedCompra, IncluirPedCompra, ListarMotivosEncerramento, PesquisarPedCompra, UpsertPedCompra |
| [Ordens de Produção](produtos/produtos-op.md) | Principal | Cria/edita/consulta ordens de produção | `/api/v1/produtos/op/` | AlterarOrdemProducao, ConcluirOrdemProducao, ConsultarOrdemProducao, ExcluirOrdemProducao, IncluirOrdemProducao, ListarOrdemProducao, ReverterOrdemProducao, UpsertOrdemProducao |
| [Nota de Entrada](produtos/produtos-notaentrada.md) | Principal | Cria/EditaConsulta Notas de Entrada | `/api/v1/produtos/notaentrada/` | AlterarNotaEnt, ConsultarNotaEnt, ExcluirNotaEnt, IncluirNotaEnt, ListarNotaEnt, StatusNotaEnt |
| [Nota de Entrada - Faturamento](produtos/produtos-notaentradafat.md) | Principal | Operações de faturamento de Notas de Entrada | `/api/v1/produtos/notaentradafat/` | CancelarNotaEnt, ConcluirNotaEnt, ConferirNotaEnt, DuplicarNotaEnt |
| [Recebimento de Nota Fiscal](produtos/produtos-recebimentonfe.md) | Principal | Edita os dados do Recebimento de uma NF-e | `/api/v1/produtos/recebimentonfe/` | AlterarEtapaRecebimento, AlterarRecebimento, AlterarRecebimentoConcluido, ConcluirRecebimento, ConsultarRecebimento, ExcluirRecebimento, ListarRecebimentos, ManifestarRecebimento, ReverterRecebimento |
| [Resumo](produtos/produtos-compras-resumo.md) | Principal | Resumo de compras | `/api/v1/produtos/compras-resumo/` | ObterResumoCompras |
| [Familias de Produto](geral/geral-familias.md) | Cadastros Auxiliares | Cria/edita/consulta famílias de produto | `/api/v1/geral/familias/` | AlterarFamilia, ConsultarFamilia, ExcluirFamilia, IncluirFamilia, PesquisarFamilias, UpsertFamilia |
| [Unidades](geral/geral-unidade.md) | Cadastros Auxiliares | Consulta unidades de medida | `/api/v1/geral/unidade/` | ListarUnidades |
| [Compradores](estoque/estoque-comprador.md) | Cadastros Auxiliares | Consulta lista de compradores cadastrados | `/api/v1/estoque/comprador/` | AlterarComprador, ExcluirComprador, IncluirComprador, ListarCompradores |
| [Produto x Fornecedor](estoque/estoque-produtofornecedor.md) | Cadastros Auxiliares | Lista relação entre produtos e fornecedores | `/api/v1/estoque/produtofornecedor/` | AlterarProdutoFornecedor, ExcluirProdutoFornecedor, IncluirProdutoFornecedor, ListarProdutoFornecedor |
| [Formas de Pagamento](produtos/produtos-formaspagcompras.md) | Cadastros Auxiliares | Lista as opções de forma de pagamento de uma compra | `/api/v1/produtos/formaspagcompras/` | ListarFormasPagCompras |
| [NCM](produtos/produtos-ncm.md) | Cadastros Auxiliares | Lista/consulta de códigos NCM (Nomenclatura Comum do Mercosul) | `/api/v1/produtos/ncm/` | ConsultarNCM, ListarNCM |
| [Cenário de Impostos](geral/geral-cenarios.md) | Cadastros Auxiliares | Lista os Cenários de Impostos | `/api/v1/geral/cenarios/` | ListarCenarios, ListarImpostosCenario |
| [CFOP](produtos/produtos-cfop.md) | Impostos |  | `/api/v1/produtos/cfop/` | ListarCFOP |
| [CNAE](produtos/produtos-cnae.md) | Impostos |  | `/api/v1/produtos/cnae/` | ListarCNAE |
| [ICMS - CST](produtos/produtos-icmscst.md) | Impostos |  | `/api/v1/produtos/icmscst/` | ListarCST |
| [ICMS - CSOSN](produtos/produtos-icmscsosn.md) | Impostos |  | `/api/v1/produtos/icmscsosn/` | ListarCSOSN |
| [ICMS - Origem da Mercadoria](produtos/produtos-icmsorigem.md) | Impostos |  | `/api/v1/produtos/icmsorigem/` | ListarOrigMerc |
| [PIS - CST](produtos/produtos-piscst.md) | Impostos |  | `/api/v1/produtos/piscst/` | ListarCstPis |
| [COFINS - CST](produtos/produtos-cofinscst.md) | Impostos |  | `/api/v1/produtos/cofinscst/` | ListarCstCofins |
| [IPI - CST](produtos/produtos-ipicst.md) | Impostos |  | `/api/v1/produtos/ipicst/` | ListarCstIpi |
| [IPI - Enquadramento](produtos/produtos-ipienq.md) | Impostos |  | `/api/v1/produtos/ipienq/` | ListarEnqIpi |
| [Tipo de Cálculo](produtos/produtos-tpcalc.md) | Impostos |  | `/api/v1/produtos/tpcalc/` | ListarTpCalc |
| [CEST](produtos/produtos-cest.md) | Impostos |  | `/api/v1/produtos/cest/` | ListarCEST |
| [Ajustes de Estoque](estoque/estoque-ajuste.md) | Estoque | Cria/exclui movimentações do estoque | `/api/v1/estoque/ajuste/` | AlterarEstoqueMinimo, ExcluirAjusteEstoque, IncluirAjusteEstoque, ListarAjusteEstoque |
| [Consulta Estoque](estoque/estoque-consulta.md) | Estoque | Consulta consolidada do estoque do produto | `/api/v1/estoque/consulta/` | ConsultaSaldoProduto, ListarMovimentoEstoque, ListarPosEstoque, ListarSaldoPendente, MovimentoEstoque, PosicaoEstoque |
| [Movimento Estoque](estoque/estoque-movestoque.md) | Estoque | Lista os movimentos de estoque de entrada/saida por período | `/api/v1/estoque/movestoque/` | ConsultarPrevisao, ListarMovimentos |
| [Locais de Estoque](estoque/estoque-local.md) | Estoque | Listagem dos Locais de Estoque | `/api/v1/estoque/local/` | AlterarLocalEstoque, AlterarSituacaoLocalEstoque, ExcluirLocalEstoque, IncluirLocalEstoque, ListarLocaisEstoque |
| [Resumo do Estoque](estoque/estoque-resumo.md) | Estoque | Resumo do Estoque de um produto | `/api/v1/estoque/resumo/` | ObterEstoqueProduto |
## Vendas e NF-e

Venda + Faturamento + Emissão de NF-e

| Serviço | Grupo | Descrição | Endpoint | Métodos |
|---|---|---|---|---|
| [Pedidos de Venda - Resumido](produtos/produtos-pedidovenda.md) | Pedidos de Venda | Adiciona pedidos e itens de venda de produto | `/api/v1/produtos/pedidovenda/` | AdicionarPedido, AlterarItemPedido, ExcluirItemPedido, ExcluirItensPedido, IncluirItemPedido, TotalizarPedido |
| [Pedidos de Venda](produtos/produtos-pedido.md) | Pedidos de Venda | Cria/edita/consulta pedidos e orçamentos | `/api/v1/produtos/pedido/` | AlterarPedFaturado, AlterarPedidoVenda, ConsultarPedido, DevolverPedido, ExcluirPedido, IncluirPedido, ListarPedidos, SimularImpostos, StatusPedido, TrocarEtapaPedido |
| [Pedidos de Venda - Faturamento](produtos/produtos-pedidovendafat.md) | Pedidos de Venda | Operações de faturamento de pedido | `/api/v1/produtos/pedidovendafat/` | AssociarCodIntPedidoVenda, CancelarPedidoVenda, DuplicarPedidoVenda, FaturarPedidoVenda, ObterPedidosVenda, ValidarPedidoVenda |
| [Pedidos de Venda - Etapas](produtos/produtos-pedidoetapas.md) | Pedidos de Venda | Consulta das etapas de pedido | `/api/v1/produtos/pedidoetapas/` | ListarEtapasPedido |
| [CT-e / CT-e OS](produtos/produtos-cte.md) | Pedidos de Venda | Adiciona/Cancela Conhecimento de Transporte | `/api/v1/produtos/cte/` | AlterarCte, AverbacaoCTe, CancelarCTe, CartaCorrecaoCTe, ExcluirCTe, ExcluirFaturaCTe, FaturarCTe, FaturarLoteCTe, ImportarCTe, ListarNFeTransp, StatusFatura |
| [Remessa de Produtos](produtos/produtos-remessa.md) | Pedidos de Venda | Cria/edita uma NF de remessa de produto | `/api/v1/produtos/remessa/` | AlterarRemessa, ConsultarRemessa, DevolverRemessa, IncluirRemessa, ListarRemessas, StatusRemessa |
| [Remessa de Produtos - Faturamento](produtos/produtos-remessafat.md) | Pedidos de Venda | Operações de faturamento da Remessa | `/api/v1/produtos/remessafat/` | CancelarRemessa, ConcluirRemessa, ConferirRemessa, DuplicarRemessa |
| [Devolução de venda - Faturamento](produtos/produtos-devolucaovendafaturamento.md) | Pedidos de Venda | Operações de faturamento da devolução de venda | `/api/v1/produtos/devolucaovendafaturamento/` | FaturarDevolucaoVenda, StatusDevolucaoVenda |
| [Resumo](produtos/produtos-vendas-resumo.md) | Pedidos de Venda | Resumo de vendas de NF-e, CT-e e Cupom Fiscal | `/api/v1/produtos/vendas-resumo/` | ObterResumoProdutos |
| [Obter Documentos](produtos/produtos-dfedocs.md) | Pedidos de Venda | Disponibiliza PDF e XML de documentos fiscais (NF-e, NFC-e, CT-e, etc) | `/api/v1/produtos/dfedocs/` | ObterCTe, ObterCupom, ObterDanfeSimp, ObterNfe, ObterPedVenda |
| [Produtos](geral/geral-produtos.md) | Produtos | Cria/edita/consulta produtos | `/api/v1/geral/produtos/` | AlterarProduto, AlterarSituacaoProduto, AssociarCodIntProduto, ConsultarProduto, ExcluirProduto, IncluirProduto, IncluirProdutosPorLote, ListarProdutos, ListarProdutosResumido, UpsertProduto, UpsertProdutosPorLote |
| [Produtos - Características](geral/geral-prodcaract.md) | Produtos | Cria/edita/consulta características de um determinado produto | `/api/v1/geral/prodcaract/` | AlterarCaractProduto, ConsultarCaractProduto, ExcluirCaractProduto, IncluirCaractProduto, ListarCaractProduto |
| [Produtos - Kit](geral/geral-produtoskit.md) | Produtos | Edita kit de produtos | `/api/v1/geral/produtoskit/` | AlterarComponentesKit |
| [Produtos - Variação](produtos/produtos-variacao.md) | Produtos | Cria/consulta/lista variações dos produtos | `/api/v1/produtos/variacao/` | ConsultarVariacoes, IncluirVariacoes, ListarVariacoes |
| [Produtos - Lote](produtos/produtos-produtoslote.md) | Produtos | Consulta/lista lotes dos produtos | `/api/v1/produtos/produtoslote/` | ConsultarLote, ListarLotes |
| [Adicionar](produtos/produtos-cupomfiscalincluir.md) | Cupom Fiscal | Adicionar cupom fiscal/NFC-e/CF-e SAT | `/api/v1/produtos/cupomfiscalincluir/` | FecharCaixa, IncluirCfeSat, IncluirCupom, IncluirNfce, IncluirRps, InutilizarNfce |
| [Cancelar ou excluir](produtos/produtos-cupomfiscal.md) | Cupom Fiscal | Cancelar/excluir/inutilizar cupons fiscais | `/api/v1/produtos/cupomfiscal/` | CancelarCupom, CancelarNFCE, CancelarSAT, DevolverCupom, ExcluirCupom, ExcluirCuponsPorNumero, ExcluirLote, ListarCupons, ObterProximoLote |
| [Consultar](produtos/produtos-cupomfiscalconsultar.md) | Cupom Fiscal | Consultas de Cupom Fiscal | `/api/v1/produtos/cupomfiscalconsultar/` | CuponsFiscais, CuponsItens, CuponsPagamentos |
| [Importar NFC-e](produtos/produtos-nfce.md) | Cupom Fiscal | Importação de XML de NFC-e | `/api/v1/produtos/nfce/` | ImportarNFCe |
| [Importar CFe-Sat](produtos/produtos-sat.md) | Cupom Fiscal | Importação de XML de CFe-Sat | `/api/v1/produtos/sat/` | ImportarCfeSat |
| [Vendedores](geral/geral-vendedores.md) | Cadastros Auxiliares | Cria/edita/consulta o cadastro de vendedores | `/api/v1/geral/vendedores/` | AlterarVendedor, ConsultarVendedor, ExcluirVendedor, IncluirVendedor, ListarVendedores, UpsertVendedor |
| [Formas de Pagamento](produtos/produtos-formaspagvendas.md) | Cadastros Auxiliares | Lista as formas de pagamento de um pedido de venda | `/api/v1/produtos/formaspagvendas/` | ListarFormasPagVendas |
| [Tabela de Preços](produtos/produtos-tabelaprecos.md) | Cadastros Auxiliares | Cria/edita/consulta tabelas de preço usadas no pedido de venda | `/api/v1/produtos/tabelaprecos/` | AlterarPrecoItem, AlterarTabelaPreco, AtivarTabelaPreco, AtualizarProdutos, ConsultarTabelaPreco, ExcluirTabelaPreco, IncluirTabelaPreco, ListarTabelaItens, ListarTabelasPreco, SuspenderTabelaPreco |
| [Características de produtos](geral/geral-caracteristicas.md) | Cadastros Auxiliares | Cria/edita/consulta características que serão usadas nos produtos | `/api/v1/geral/caracteristicas/` | AlterarCaracteristica, ConsultarCaracteristica, ExcluirCaracteristica, IncluirCaracteristica, ListarCaracteristicas |
| [NCM](produtos/produtos-ncm.md) | Cadastros Auxiliares | Lista/consulta de códigos NCM (Nomenclatura Comum do Mercosul) | `/api/v1/produtos/ncm/` | ConsultarNCM, ListarNCM |
| [Etapas de Faturamento](produtos/produtos-etapafat.md) | Cadastros Auxiliares | Lista as etapas do faturamento | `/api/v1/produtos/etapafat/` | ListarEtapasFaturamento |
| [Cenário de Impostos](geral/geral-cenarios.md) | Cadastros Auxiliares | Lista os Cenários de Impostos | `/api/v1/geral/cenarios/` | ListarCenarios, ListarImpostosCenario |
| [Meios de Pagamento](geral/geral-meiospagamento.md) | Cadastros Auxiliares | Listagem de meios de pagamentos (parcelas) | `/api/v1/geral/meiospagamento/` | ListarMeiosPagamento |
| [Origem do Pedido](geral/geral-origempedido.md) | Cadastros Auxiliares | Lista as origens de pedidos disponíveis | `/api/v1/geral/origempedido/` | ListarOrigem |
| [Motivos de Devolução](geral/geral-motivodevolucao.md) | Cadastros Auxiliares | Lista os Motivos de Devolução | `/api/v1/geral/motivodevolucao/` | ListarMotivosDevol |
| [Consultas](produtos/produtos-nfconsultar.md) | NF-e | Lista de NF-e emitidas | `/api/v1/produtos/nfconsultar/` | ConsultarNF, ListarNF |
| [Utilitários](produtos/produtos-notafiscalutil.md) | NF-e | Recupera URL da NF-e (XML), do Danfe ou do logotipo da empresa | `/api/v1/produtos/notafiscalutil/` | GetUrlDanfe, GetUrlLogo, GetUrlNotaFiscal |
| [Importar](produtos/produtos-nfe.md) | NF-e | Importação de XML de NF-e | `/api/v1/produtos/nfe/` | ExcluirNFe, ImportarCancNFe, ImportarNFe, ListarNFe |
## Serviços e NFS-e

Ordens de Serviço + Contratos + Faturamento + Emissão de NFS-e

| Serviço | Grupo | Descrição | Endpoint | Métodos |
|---|---|---|---|---|
| [Serviços](servicos/servicos-servico.md) | Principal | Cria/edita/consulta serviços prestados pela empresa | `/api/v1/servicos/servico/` | AlterarCadastroServico, AssociarCodIntServico, ConsultarCadastroServico, ExcluirCadastroServico, IncluirCadastroServico, ListarCadastroServico, UpsertCadastroServico |
| [Ordens de Serviço](servicos/servicos-os.md) | Principal | Cria/edita/consulta uma ordem de serviço | `/api/v1/servicos/os/` | AlterarOS, ConsultarOS, ExcluirOS, IncluirOS, ListarOS, StatusOS, TrocarEtapaOS |
| [Ordens de Serviço - Faturamento](servicos/servicos-osp.md) | Principal | Operações de faturamento de OS | `/api/v1/servicos/osp/` | AssociarCodIntOS, CancelarOS, DuplicarOS, FaturarOS, ObterOS, ReenviarOS, ValidarOS |
| [Ordens de Serviço - Fat. em Lote](servicos/servicos-oslote.md) | Principal | Faturamento de Ordens de Serviço em Lote | `/api/v1/servicos/oslote/` | FaturarLoteOS, ListarLoteNfse, ListarLotesOS, StatusLoteOS |
| [Contratos de Serviço](servicos/servicos-contrato.md) | Principal | Cria/edita/consulta contratos de serviço (recorrência) | `/api/v1/servicos/contrato/` | AlterarContrato, ConsultarContrato, ExcluirItem, IncluirContrato, ListarContratos, UpsertContrato |
| [Contratos de Serviço - Faturamento](servicos/servicos-contratofat.md) | Principal | Operações de faturamento do Contrato de Serviço | `/api/v1/servicos/contratofat/` | AtivarContrato, CancelarContrato, FaturarContrato, ObterContratos, ReativarContrato, SuspenderContrato, ValidarContrato |
| [Contratos de Serviço - Fat. em Lote](servicos/servicos-contratolote.md) | Principal | Faturamento de Contratos de Serviço em Lote | `/api/v1/servicos/contratolote/` | FaturarLoteContrato, ListarLotesContrato, StatusLoteContrato |
| [Resumo](servicos/servicos-resumo.md) | Principal | Resumo do Faturamento de Serviços | `/api/v1/servicos/resumo/` | ObterResumoServicos |
| [Obter Documentos](servicos/servicos-osdocs.md) | Principal | Disponibiliza PDF e XML de documentos fiscais (NFS-e, Recibo, Via Única, etc) | `/api/v1/servicos/osdocs/` | ObterDemonst, ObterNFSe, ObterOS, ObterRPS, ObterRecibo, ObterViaUnica |
| [Consultas](servicos/servicos-nfse.md) | NFS-e | Listagem de NFS-e emitidas | `/api/v1/servicos/nfse/` | ListarNFSEs |
| [Vendedores](geral/geral-vendedores.md) | Cadastros Auxiliares | Cria/edita/consulta o cadastro de vendedores | `/api/v1/geral/vendedores/` | AlterarVendedor, ConsultarVendedor, ExcluirVendedor, IncluirVendedor, ListarVendedores, UpsertVendedor |
| [Serviços no Município](servicos/servicos-listaservico.md) | Cadastros Auxiliares | Lista serviços disponíveis para o município | `/api/v1/servicos/listaservico/` | ListarServMunic |
| [Tipos de Tributação](servicos/servicos-tipotrib.md) | Cadastros Auxiliares | Lista os tipos de tributação | `/api/v1/servicos/tipotrib/` | ListarTiposTrib |
| [LC 116](servicos/servicos-lc116.md) | Cadastros Auxiliares | Lista os códigos da Lei Complementar 116 | `/api/v1/servicos/lc116/` | ListarLC116 |
| [NBS](servicos/servicos-nbs.md) | Cadastros Auxiliares | Lista os códigos de Nomenclatura Brasileira Serviços (NBS) | `/api/v1/servicos/nbs/` | ListarNBS |
| [IBPT](servicos/servicos-ibpt.md) | Cadastros Auxiliares | Lista de impostos definidos na tabela do IBPT | `/api/v1/servicos/ibpt/` | ListarProdutosIBPT, ListarServicosIBPT |
| [Formas de Pagamento](produtos/produtos-formaspagvendas.md) | Cadastros Auxiliares | Lista as formas de pagamento | `/api/v1/produtos/formaspagvendas/` | ListarFormasPagVendas |
| [Tipo de Faturamento de Contrato](servicos/servicos-contratotpfat.md) | Cadastros Auxiliares | Lista os tipos de faturamento de contratos | `/api/v1/servicos/contratotpfat/` | ListarTipoFatContrato |
| [Etapas de Faturamento](produtos/produtos-etapafat.md) | Cadastros Auxiliares | Lista as etapas do faturamento | `/api/v1/produtos/etapafat/` | ListarEtapasFaturamento |
| [Tipo de utilização](servicos/servicos-tipoutilizacao.md) | Cadastros Auxiliares | Lista os Tipos de utilização | `/api/v1/servicos/tipoutilizacao/` | ListarTipoUtilizacao |
| [Classificação do Serviço](servicos/servicos-classificacaoservico.md) | Cadastros Auxiliares | Lista as Classificações do Serviço | `/api/v1/servicos/classificacaoservico/` | ListarClassificacaoServico |
| [Indicador de Operação](servicos/servicos-indoper.md) | Cadastros Auxiliares | Listagem dos indicadores de operação (Reforma Tributária) | `/api/v1/servicos/indoper/` | ListarIndOper |
## Painel do Contador

Integrações que fazem parte do escritório contábil :)

| Serviço | Grupo | Descrição | Endpoint | Métodos |
|---|---|---|---|---|
| [Documentos Fiscais](contador/contador-xml.md) | Principal | Listagem dos XMLs de Documentos Fiscais (NF-e/NFC-e/CF-e SAT/NFS-e) | `/api/v1/contador/xml/` | ListarDocumentos |
| [Resumo](contador/contador-resumo.md) | Principal | Resumo do Fechamento Contábil | `/api/v1/contador/resumo/` | ObterResumoContador |
