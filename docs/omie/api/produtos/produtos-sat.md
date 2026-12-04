# Importar CFe-Sat — `sat`

> Fonte: https://app.omie.com.br/api/v1/produtos/sat/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Vendas e NF-e › Cupom Fiscal
- **Descrição:** Importação de XML de CFe-Sat
- **Endpoint:** `POST https://app.omie.com.br/api/v1/produtos/sat/`
- **Versão:** v1
- **Métodos:** `ImportarCfeSat`

## Métodos

### ImportarCfeSat

Importa o XML de um CF-e SAT.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| ImportarSatRequest | [ImportarSatRequest](#importarsatrequest) | ImportarCfeSat Request |

**Retorno:** ImportarSatResponse — ImportarCfeSat Response

Exemplo de `param`:

```json
{
"emiNome": "SeuPDV",
"emiVersao": "1.01.02",
"emiId": "PDV01",
"chNFe": "",
"satXml": "",
"satMd5": "",
"cAcaoCliente": "INCLUIR",
"idCliente": 0,
"idVendedor": 0,
"idProjeto": 0,
"idLocalEstoque": 0,
"cNaoMovEstoque": "N",
"cNaoGerarTitulo": "N",
"cIncluirProduto": "N"
}
```

## Tipos

### ImportarSatRequest

ImportarCfeSat Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| emiNome | string(20) | sim | Nome do aplicativo emissor do cupom fiscal. O aplicativo deve ser previamente cadastrado. Para isso entre em contato com a nosso suporte. |
| emiVersao | string(20) | sim | Versão do aplicativo emissor do cupom fiscal. |
| emiId | string(20) | sim | Identificação do computador onde o aplicativo emissor do cupom fiscal está instalado. É o código do PDV. Exemplos: "01", "20", "55". |
| chNFe | string(44) | sim | Chave de Acesso do CF-e-SAT. |
| satXml | text | sim | XML do Cupom Fiscal enviado. Preechimento obrigatório. Antes de enviar, converta os seus seguintes caracteres: & para & > para > . |
| satMd5 | string(32) | sim | MD5 do arquivo XML enviado em "satXml". |
| cAcaoCliente | string(15) | não | Ação a ser executada com relação a tag idCliente. Pode ser: - CONSUMIDOR: assumirá que a venda foi realizada para um cliente consumidor padrão. Caso não exista um cliente consumidor cadastrado, o mesmo será criado automaticamente. - ERRO (padrão): Exigirá a definição de um idCliente válido. - INCLUIR: Com base nos dados do XML irá fazer a inclusão de um novo cliente. |
| idCliente | integer | não | Código do cliente. - Se no XML não houver informações do cliente assumirá que a venda foi realizada para um cliente consumidor padrão. Caso não exista um cliente consumidor cadastrado, o mesmo será criado automaticamente. - Se no XML houver informações do cliente, seus dados serão consultados no Omie com base no CPF/CNPJ, caso não seja encontrado a tag cAcaoCliente será avaliada. Possível valores para tag cAcaoCliente: - CONSUMIDOR: assumirá que a venda foi realizada para um cliente consumidor padrão. Caso não exista um cliente consumidor cadastrado, o mesmo será criado automaticamente. - ERRO (padrão): Exigirá a definição de um idCliente válido. - INCLUIR: Com base nos dados do XML irá fazer a inclusão de um novo cliente. |
| idVendedor | integer | não | Código do vendedor. Quando não informado, será criado um vendedor padrão para o emissor de cupom fiscal. |
| idProjeto | integer | não | Código do projeto. Quando não informado, será criado um projeto padrão para o emissor de cupom fiscal. |
| idLocalEstoque | integer | não | Código do Local do Estoque. Caso não informado assumirá o Local de Estoque padrão. |
| cNaoMovEstoque | string(1) | não | Indica que os items do Cupom Fiscal não devem movimentar o estoque. Valores possíveis: S - Sim N - Não. |
| cNaoGerarTitulo | string(1) | não | Indica que a parcela não deve gerar um título no financeiro. Valores possíveis: S - Sim N - Não. |
| cIncluirProduto | string(1) | não | Indica se na inclusão do cupom os produtos não existentes devem ser incluídos automaticamente. Possíveis valores: S - Sim N - Não (padrão). |

### ImportarSatResponse

ImportarCfeSat Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| idImportacao | integer | não | ID da Importação. |
| idCupom | integer | não | Identificação do cupom fiscal. |
| idLote | integer | não | Identificação do lote do cupom fiscal. |
| cCodStatus | string(4) | não | Código do status de processamento do cupom fiscal. Se retornar 0 indica que o cupom foi processado com sucesso. Se retornar um valor maior que zero indica o código do erro gerado. |
| cDesStatus | text | não | Descrição do status de processamento. Caso ocorra erro, retorna a descrição do erro gerado. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
