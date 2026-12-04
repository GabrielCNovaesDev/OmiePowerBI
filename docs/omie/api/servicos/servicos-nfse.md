# Consultas — `NFSe`

> Fonte: https://app.omie.com.br/api/v1/servicos/nfse/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Serviços e NFS-e › NFS-e
- **Descrição:** Listagem de NFS-e emitidas
- **Endpoint:** `POST https://app.omie.com.br/api/v1/servicos/nfse/`
- **Versão:** v1
- **Métodos:** `ListarNFSEs`

## Métodos

### ListarNFSEs

Lista de NFS-es.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| nfse_listarnfses_request | [nfse_listarnfses_request](#nfse_listarnfses_request) | ListarNFSEs Request |

**Retorno:** nfse_listarnfses_response — ListarNFSEs Response

Exemplo de `param`:

```json
{
"nPagina": 1,
"nRegPorPagina": 20
}
```

## Tipos

### Adicionais

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodigoCategoria | string(20) | não | Código do Categoria. |
| nCodigoCC | integer | não | Código da Conta Corrente. |
| nCodigoProjeto | integer | não | Código do Projeto. |
| nCodigoVendedor | integer | não | Código do Vendedor. |
| nIdDestinatario | integer | não | ID Cliente para o Destinatário |

### Alteracao

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cDataAlteracao | string(10) | não | Data da alteração. |
| cHoraAlteracao | string(8) | não | Hora de alteração. |
| cUsuarioAlteracao | string(10) | não | Usuário que realizou a alteração. |

### Cabecalho

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nNumeroNFSe | string(20) | não | Número da NFS-e emitida. |
| cSerieNFSe | string(10) | não | Série da NFS-e emitida. |
| nValorNFSe | decimal | não | Valor da NFS-e |
| cStatusNFSe | string(1) | não | Status da NFS-e. Pode ser: "C"-Cancelada. "F"-Faturada. "N"-Não faturada. |
| cCodigoVerifNFSe | string(50) | não | Código de Verificação da NFS-e. |
| nCodNF | integer | não | Código da Nota Fiscal gerada. (Gerado Internamente, não é exibido na tela) |
| nChaveNFe | string(44) | não | Chave da NF-e. (para emissões em Brasilia-DF). |
| cAmbienteNFSe | string(1) | não | Ambiente da NFS-e. Pode Ser: H-Homologação P-Produção. |
| cCidadeEmissor | string(40) | não | Cidade do Emissor da NFS-e. |
| cCNPJEmissor | string(20) | não | CNPJ do Emissor. |
| cIMEmissor | string(20) | não | Inscrição Municipal do Emissor. |
| cCNPJDestinatario | string(20) | não | CNPJ do Destinatário. |
| cCPFDestinatario | string(20) | não | CPF do destinatário. |
| cIMDestinatario | string(20) | não | Inscrição Municipal do destinatário. |
| nCodigoCliente | integer | não | Código do Cliente (destinatário da NFS-e). |
| cRazaoDestinatario | string(60) | não | Razão Social ou Nome Completo do destinatário da NFS-e. |
| cRazaoEmissor | string(60) | não | Razão Social ou Nome Completo do emissor da NFS-e. |
| cCodMunEmissor | string(7) | não | Código do Município da cidade do emissor. |
| cCodMunDestinatario | string(7) | não | Código do Município da cidade do destinatário. |

### Cancelamento

Dados do Cancelamento.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cDataCancelamento | string(10) | não | Data da inclusão. |
| cHoraCancelamento | string(8) | não | Hora de inclusão. |
| cUsuarioCancelamento | string(10) | não | Usuário que realizou a inclusão. |
| cMotivoCancelamento | text | não | Motivo do cancelamento da NFS-e. |

### Categorias

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodigoCategoria | string(20) | não | Código do Categoria. |
| nPercentualDistribuicao | decimal | não | Percentual da distribuição. |
| nValorDistribuicao | decimal | não | Valor da distribuição. |
| nValorFixo | string(1) | não | Indica que o valor foi fixado na distribuição (S/N). |

### CategoriasArray

Este parâmetro é um array do tipo Categorias

Lista de Categorias

### Departamentos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodigoDepartamento | string(40) | não | Código do Departamento. |
| nPercentualDistribuicao | decimal | não | Percentual da distribuição. |
| nValorDistribuicao | decimal | não | Valor da distribuição. |
| nValorFixo | string(1) | não | Indica que o valor foi fixado na distribuição (S/N). |

### DepartamentosArray

Este parâmetro é um array do tipo Departamentos

Lista de Departamentos

### Emissao

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cDataEmissao | string(10) | não | Data da emissão. |
| cHoraEmissao | string(8) | não | Hora de emissão. |
| cUsuarioEmissao | string(10) | não | Usuário que realizou a emissão. |

### IBPT

Dados do IBPT.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| CodigoNBS | string(9) | não | Código NBS. |
| nValorEstadualIBPT | decimal | não | Valor do IBPT - Estadual. |
| nValorFederalIBPT | decimal | não | Valor do IBPT - Federal. |
| nValorMunicipalIBPT | decimal | não | Valor do IBPT - Municipal. |
| nAliqEstadualIBPT | decimal | não | Alíquota do IBPT - Estadual. |
| nAliqFederalIBPT | decimal | não | Alíquota do IBPT - Federal. |
| nAliqMunicipalIBPT | decimal | não | Alíquota do IBPT - Municipal. |
| cFonteIBPT | string(34) | não | Fonte do IBPT. |
| cChaveIBPT | string(6) | não | Chave do IBPT. |

### Inclusao

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cDataInclusao | string(10) | não | Data da inclusão. |
| cHoraInclusao | string(8) | não | Hora de inclusão. |
| cUsuarioInclusao | string(10) | não | Usuário que realizou a inclusão. |

### ListaServicos

Listas de itens da Nota Fiscal.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| CidadePrestacao | string(40) | não | Cidade da Prestação de Serviços. |
| CodigoLC116 | string(10) | não | Código da LC116. |
| CodigoServico | string(20) | não | Código do Serviço no município. |
| cCodigoObra | string(15) | não | Código da Obra. |
| cCodigoART | string(20) | não | Código ART. |
| cCodigoEncapsulamento | string(15) | não | Código do encapsulamento. |
| nQuantidade | decimal nValorUnitario decimal nValorServico decimal nValorTotal decimal nValorOutrasDespesas decimal nDescontoValor decimal nAliquotaISS decimal nValorISS decimal cRetISS string nAliquotaIR decimal nValorIR decimal cRetIR string 1 nAliquotaPIS decimal nValorPIS decimal cRetPIS string 1 nAliquotaCOFINS decimal nValorCOFINS decimal cRetCOFINS string 1 nAliquotaCSLL decimal nValorCSLL decimal cRetCSLL string 1 nAliquotaINSS decimal nValorINSS decimal cRetINSS string 1 cDescricao text(1) | não | Descrição do serviço. |
| nValorCbs | decimal | não | Valor da CBS. |
| nAliqCBS | decimal | não | Alíquota da CBS. |
| nAliqIbsUf | decimal | não | Alíquota do IBS de competência das UF |
| nAliqIbsMun | decimal | não | Alíquota do IBS de competência do Município. |
| cClassTrib | string(6) | não | Código de Classificação Tributária do IBS e CBS |
| cCST | string(3) | não | Código da Situação Tributária do IBS e CBS |
| nValorIbsMun | decimal | não | Valor do IBS de competência do Município |
| nValorIbsUf | decimal | não | Valor do IBS de competência da UF |
| nPercReducaoIbsUf | decimal | não | Percentual redução IBS estadual |
| nPercReducaoIbsMun | decimal | não | Percentual redução IBS municipal |
| nPercReducaoCbs | decimal | não | Percentual redução CBS. |
| nBaseIbsCbs | decimal | não | Valor da Base de Calculo do IBS e CBS |

### ListaServicosArray

Este parâmetro é um array do tipo ListaServicos

Lista de ListaServicos

### OrdemServico

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nCodigoOS | integer | não | Código da Ordem de Serviço. |
| nNumeroOS | string(15) | não | Número da Ordem de Serviço. |
| nValorOS | decimal | não | Valor da Ordem de Serviço. |
| nCodigoContrato | integer | não | Código do Contrato. |
| cNumeroContrato | string(20) | não | Número do Contrato |
| cPedidoCliente | string(30) | não | Número do Pedido do Cliente. |
| Departamentos | DepartamentosArray | não | Distribuição por Departamentos. |
| Categorias | CategoriasArray | não | Distribuição por Categorias. |

### RPS

Dados da RPS

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nNumeroLote | integer | não | Número do Lote da RPS. |
| nStatusLote | string(3) | não | Status do Lote da RPS. |
| nNumeroRPS | string(10) | não | Número da RPS. |
| cStatusRPS | string(3) | não | Status da RPS. |
| cSerieRPS | string(10) | não | Série da RPS. |
| cProtocoloRPS | string(50) | não | Número do Protocolo do RPS. |
| cDataRPS | string(10) | não | Data da RPS. |

### Servicos

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| CidadePrestacao | string(40) | não | Cidade da Prestação de Serviços. |
| CodigoLC116 | string(10) | não | Código da LC116. |
| CodigoServico | string(20) | não | Código do Serviço no município. |
| cCodigoObra | string(15) | não | Código da Obra. |
| cCodigoART | string(20) | não | Código ART. |
| cCodigoEncapsulamento | string(15) | não | Código do encapsulamento. |
| nQuantidade | decimal nValorUnitario decimal nValorServico decimal nValorTotal decimal nValorOutrasDespesas decimal nDescontoValor decimal nAliquotaISS decimal nValorISS decimal cRetISS string nAliquotaIR decimal nValorIR decimal cRetIR string 1 nAliquotaPIS decimal nValorPIS decimal cRetPIS string 1 nAliquotaCOFINS decimal nValorCOFINS decimal cRetCOFINS string 1 nAliquotaCSLL decimal nValorCSLL decimal cRetCSLL string 1 nAliquotaINSS decimal nValorINSS decimal cRetINSS string 1 cDescricao text(1) | não | Descrição do serviço. |
| nValorCbs | decimal | não | Valor da CBS. |
| nAliqCBS | decimal | não | Alíquota da CBS. |
| nAliqIbsUf | decimal | não | Alíquota do IBS de competência das UF |
| nAliqIbsMun | decimal | não | Alíquota do IBS de competência do Município. |
| cClassTrib | string(6) | não | Código de Classificação Tributária do IBS e CBS |
| cCST | string(3) | não | Código da Situação Tributária do IBS e CBS |
| nValorIbsMun | decimal | não | Valor do IBS de competência do Município |
| nValorIbsUf | decimal | não | Valor do IBS de competência da UF |
| nPercReducaoIbsUf | decimal | não | Percentual redução IBS estadual |
| nPercReducaoIbsMun | decimal | não | Percentual redução IBS municipal |
| nPercReducaoCbs | decimal | não | Percentual redução CBS. |
| nBaseIbsCbs | decimal | não | Valor da Base de Calculo do IBS e CBS |

### Valores

Valores da NFS-e

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nValorTotalServicos | decimal | não | Valor Total dos serviços. |
| nValorBaseCalculo | decimal | não | Valor da Base de Cálculo. |
| nValorDeducao | decimal | não | Valor da Dedução. |
| cIssRetido | string(1) | não | Indica que o valor do ISS será retido pelo tomador do serviço |
| nValorISS | decimal nAliquotaISS decimal nValorPIS decimal nValorCOFINS decimal nValorIR decimal nValorINSS decimal nValorCSLL decimal nValorLiquido decimal | não | Valor líquido da Nota Fiscal. |
| nBaseIbsCbs | decimal | não | Valor da Base de Calculo do IBS e CBS |
| nValorCbs | decimal | não | Valor da CBS. |
| nValorIbsMun | decimal | não | Valor do IBS de competência do Município |
| nValorIbsUf | decimal | não | Valor do IBS de competência da UF |

### nfseEncontradas

Lista de NF-es encontradas.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| Cabecalho | Cabecalho | não | Cabeçalho da NFS-e. |
| OrdemServico | OrdemServico | não | Dados da Ordem de Serviço. |
| RPS | RPS | não | Dados da RPS |
| Adicionais | Adicionais | não | Informações adicionais. |
| Servicos | Servicos | não | Dados dos Serviços. Utilizar "ListaServicos" para ter acesso a todos os itens da NFS-e. DEPRECATED |
| Valores | Valores | não | Valores da NFS-e |
| IBPT | IBPT | não | Dados do IBPT. |
| Inclusao | Inclusao | não | Dados da Inclusão |
| Alteracao | Alteracao | não | Dados da Alteração |
| Emissao | Emissao | não | Dados da emissão |
| Cancelamento | Cancelamento | não | Dados do Cancelamento. |
| ListaServicos | ListaServicosArray | não | Listas de itens da Nota Fiscal. |

### nfseEncontradasArray

Este parâmetro é um array do tipo nfseEncontradas

Lista de nfseEncontradas

### nfse_listarnfses_request

ListarNFSEs Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer nRegPorPagina integer dEmiInicial string(10) | não | Data de emissão inicial. |
| hEmiInicial | string(8) | não | Hora de emissão inicial. |
| dEmiFinal | string(10) | não | Data de emissão final. |
| hEmiFinal | string(8) | não | Hora de emissão final. |
| nNumeroNFSe | string(20) | não | Número da NFS-e emitida. |
| cSerieNFSe | string(10) | não | Série da NFS-e emitida. |
| cCodigoVerifNFSe | string(50) | não | Código de Verificação da NFS-e. |
| nCodNF | integer | não | Código da Nota Fiscal gerada. (Gerado Internamente, não é exibido na tela) |
| nChaveNFe | string(44) | não | Chave da NF-e. (para emissões em Brasilia-DF). |
| cAmbienteNFSe | string(1) | não | Ambiente da NFS-e. Pode Ser: H-Homologação P-Produção. |
| nCodigoCliente | integer | não | Código do Cliente (destinatário da NFS-e). |
| cCodigoCategoria | string(20) | não | Código do Categoria. |
| nCodigoCC | integer | não | Código da Conta Corrente. |
| nCodigoProjeto | integer | não | Código do Projeto. |
| nCodigoVendedor | integer | não | Código do Vendedor. |
| nCodigoOS | integer | não | Código da Ordem de Serviço. |
| nNumeroOS | string(15) | não | Número da Ordem de Serviço. |
| nCodigoContrato | integer | não | Código do Contrato. |
| cNumeroContrato | string(20) | não | Número do Contrato |
| cStatusNFSe | string(1) | não | Status da NFS-e. Pode ser: "C"-Cancelada. "F"-Faturada. "N"-Não faturada. |
| cExibirDepartamentos | string(1) | não | Listar os departamentos da Ordem de Serviço (S/N). |
| cExibirDescricao | string(1) | não | Exibir descrição do Serviço (S/N). |

### nfse_listarnfses_response

ListarNFSEs Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| nPagina | integer nTotPaginas integer nRegistros integer nTotRegistros integer nfseEncontradas nfseEncontradasArray | não | Lista de NF-es encontradas. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
