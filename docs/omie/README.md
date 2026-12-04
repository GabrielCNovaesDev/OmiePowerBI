# Omie — referência para o BI

Acervo de referência das APIs e dos Webhooks da Omie, coletado em 04/12/2026.
Serve para consulta rápida ao pensar em funcionalidades novas: o que a Omie
oferece, com que campos, com que limites, e o que o BI já usa.

| Pasta / arquivo | Conteúdo | Fonte |
|---|---|---|
| [api/README.md](api/README.md) | Índice dos **138 serviços** da API (508 métodos, 2.050 tipos), um arquivo por serviço com métodos, parâmetros, exemplos e **todos os campos** (tipo, tamanho, descrição) | https://developer.omie.com.br/service-list/ |
| [ajuda/README.md](ajuda/README.md) | Os **54 artigos** da central de ajuda "APIs e Webhooks" (conceitos, limites, erros, webhooks, exemplos), em Markdown | https://ajuda.omie.com.br/pt-BR/collections/3045828-apis-e-webhooks |
| [../webhooks-omie.md](../webhooks-omie.md) | Catálogo dos **143 webhooks**: o que cada um avisa, qual serviço da API consulta o registro e qual tabela do BI seria afetada | Lista de tópicos do portal + este acervo |
| [../mapa-endpoints.md](../mapa-endpoints.md) | Análise dos endpoints do financeiro usados no MVP | (anterior) |

Este arquivo resume o que vale para **todas** as chamadas. Os detalhes estão nas
pastas acima.

> `ajuda/` é cópia dos artigos da Omie e fica **fora do git** (`.gitignore`),
> porque o repositório é público. Para tê-la localmente, rode o
> `scrape-help.js` (seção 7). Os resumos abaixo bastam para a maioria das consultas.

---

## 1. Como a API funciona

| Item | Regra | Onde está |
|---|---|---|
| Protocolo | JSON ou SOAP, **sempre `POST`**. Sem REST e sem `GET` (GET devolve `400 Consumo indevido [GET]`). REST com Swagger está "em desenvolvimento" pela Omie | `ajuda/5412721-*` |
| Corpo JSON | `{"call": "<Método>", "app_key": "...", "app_secret": "...", "param": [{ ... }]}` com `Content-Type: application/json` | `ajuda/5412721-*` |
| URL | Uma por serviço: `https://app.omie.com.br/api/v1/<modulo>/<servico>/` (o método vai no `call`) | `api/README.md` |
| Credenciais | Uma App Key + App Secret **por aplicativo (empresa)**. Obtidas no Portal do Desenvolvedor → Aplicativos | `ajuda/499061-*` |
| Navegador | Chamada direta do browser falha por CORS (de propósito, para não expor o secret). Sempre do servidor | `ajuda/8001888-*` |
| Caracteres especiais | A Omie converte `& < > ' " \|` em entidades HTML **nos dois sentidos** (ex.: `ALFA &amp; BETA`). Decodificar ao gravar | `ajuda/5412721-*` |
| Datas | `dd/mm/aaaa`; horas `hh:mm:ss` | campos de cada serviço |
| Códigos | Cada registro tem o código Omie (`codigo_*_omie`, `nCod*`) e um código de integração opcional (`codigo_*_integracao`, `cCodInt*`) | `ajuda/8250117-*` |

### Paginação
- Máximo **100 registros por página**. Os nomes variam por serviço:
  `pagina`/`registros_por_pagina` ou `nPagina`/`nRegPorPagina`.
- A resposta traz página atual, total de páginas, registros da página e total.
- Sem filtro de data, `ListarExtrato`, `ListarMovimentos` (mf), `ListarDocumentos`
  (contador/xml) e `CuponsFiscais` devolvem **só os últimos 30 dias**.

### Listagem incremental (recomendação da Omie)
Preferir **listar em lote filtrando por data/hora de alteração** a consultar
registro por registro. Exemplos de filtros encontrados no acervo:

| Serviço | Filtros de alteração |
|---|---|
| `geral/clientes` `ListarClientes` | `filtrar_por_data_de/ate`, `filtrar_por_hora_de/ate`, `filtrar_apenas_inclusao`, `filtrar_apenas_alteracao` |
| `financas/contapagar` / `contareceber` `Listar*` | `filtrar_por_data_de/ate` + `filtrar_apenas_inclusao/alteracao` |
| `financas/pesquisartitulos` `PesquisarLancamentos` | `dDtIncDe/Ate`, `dDtAltDe/Ate`, `nCodTitulo`, `cStatus`, `cNatureza`, `nCodCC`, `nCodVendedor`, `nCodProjeto`, `cCodCateg`, `lDadosCad` |

Para achar o filtro de outro serviço: abrir o arquivo do serviço em `api/` e
procurar o tipo `*Request` do método `Listar*`/`Pesquisar*`.

---

## 2. Limites de consumo

Fonte: `ajuda/8112984-limites-de-consumo-da-api-do-omie.md`.

| Limite | Valor |
|---|---|
| Por IP | 960 requisições/min |
| Por IP + App Key + método | 240 requisições/min |
| Simultâneas por IP + App Key + método | 4 (alguns métodos: **1 por vez**, ex.: `ListarExtrato`) |
| Inclusão/alteração | Sem suporte a requisições simultâneas no mesmo registro |
| Mesmo ID consultado 2× em 60 s | Só a 1ª traz dados; as outras respondem "já realizada". Erro nesse intervalo reinicia os 60 s |
| 10 requisições com erro seguidas (IP + App Key + método) | Bloqueio de **30 min**, HTTP **425** |
| Aplicativo Trial | 60/min e **100/dia** |
| Aplicativo FIT | 60/min e **500/dia** |
| Addon de API não contratado / inativo | HTTP **406** / HTTP **204** |

Os limites são **por aplicativo**: empresas diferentes podem ser carregadas em
paralelo sem uma afetar a outra.

## 3. Erros mais comuns

Fonte: `ajuda/8001888-tratando-os-erros-de-api.md`.

| Erro | Causa / ação |
|---|---|
| HTTP 500 | Parâmetro mal formado **ou** instabilidade da Omie → tentar de novo com espera |
| Too Many Requests | Rate limit → backoff |
| HTTP 425 | Bloqueio de 30 min por erros seguidos → parar aquele método/App Key |
| `Invalid JSON Object` / `SyntaxError` | JSON quebrado |
| "número máximo de caracteres para [tag]" | Campo maior que o tamanho da doc (ver tamanho em `api/`) |
| "já cadastrado para o código de integração" | Código de integração repetido |
| "não cadastrado para o número/código [x]" | Código consultado não existe (ou foi excluído) |
| `PROTO_BYEBYE` | Instabilidade; a operação pode ter sido **parcial** → acionar suporte |

Boas práticas da Omie (`ajuda/12607801-*`): retry com backoff, controle de
consumo, 100 por página, listagem incremental, campo de App Secret mascarado na
tela de credenciais, e **não lançar financeiro direto quando existe documento de
origem** (pedido/OS/contrato geram o título ao faturar) — relevante para entender
de onde vêm os títulos (`id_origem`/`cOrigem`).

---

## 4. Webhooks

Fontes: `ajuda/5412754-utilizando-os-webhooks-no-omie.md`,
`ajuda/9565655-caracteristicas-e-recomendacoes-dos-webhooks.md`,
`ajuda/9566807-removendo-um-webhook.md`,
`ajuda/7201974-consultando-o-historico-das-apis-e-webhooks.md`.
Catálogo completo dos eventos: [../webhooks-omie.md](../webhooks-omie.md).

### Configuração
- No **Portal do Desenvolvedor → Aplicativos → (aplicativo) → "Adicionar novo
  webhook"**: informa a URL e marca os tópicos desejados (dá para escolher
  tópico a tópico). Exige perfil **Administrador** no aplicativo.
- Ao salvar, a Omie manda uma **notificação de teste** para a URL.
- A configuração só vale para **sessões novas** do Omie (usuários precisam recarregar).
- Remover: editar o webhook → "Remover esse webhook".
- Por aplicativo: cada empresa (App Key) tem a própria configuração.

### Entrega
| Item | Fila principal | Dead Letter Queue (DLQ) |
|---|---|---|
| Timeout da resposta | 7 s | até 20 s |
| Tentativas | 3 | durante até 5 dias |
| Intervalo | 1 a 4 s | 1 a cada 10 min |

- Eventos agrupados por **aplicativo + URL** e enviados em **ordem (FIFO)**.
- Sucesso = qualquer HTTP **2xx**. Outro código ou timeout = nova tentativa.
- **Enquanto um evento falha, os seguintes do mesmo grupo ficam parados.** Um
  endpoint lento ou com erro atrasa todos os eventos daquela empresa.
- Trocar a URL não redireciona a fila represada: os eventos antigos continuam
  tentando a URL antiga até esgotar as tentativas.
- Recomendação da Omie: **responder 2xx o mais rápido possível, guardar o evento
  e processar depois.**

### Histórico (logs)
Portal do Desenvolvedor → Aplicativos → (aplicativo) → **"Exibir logs de
integração"**: duas abas, "Requisições de API" e "Webhooks". A aba Webhooks
mostra data, **ID da mensagem**, **tópico**, duração, resultado e, em
"+ detalhes", o **corpo enviado** e a resposta recebida. É o lugar para ver o
formato real do payload de cada tópico (a Omie não publica o formato em página
pública).

### O que não está documentado publicamente
- Estrutura exata do corpo (campos de `event` por tópico, nome do campo do
  tópico, se vem App Key). Ver nos logs acima.
- Assinatura/HMAC do corpo: nenhum artigo menciona.
- Comportamento em importações em massa.

---

## 5. Módulos da API × o que o BI usa hoje

O ETL (`src/omie/catalog.js`) usa 13 métodos de 13 serviços, todos de Geral e
Finanças. O resto está disponível para funcionalidades novas.

| Módulo | Serviços | Usados pelo BI hoje | Exemplos do que mais existe |
|---|---|---|---|
| Geral | 19 | empresas, categorias, departamentos, parcelas, clientes | projetos, vendedores (em Vendas), tags, anexos, cidades |
| Finanças | 18 | contacorrente, extrato, pesquisartitulos, caixa, resumo, bancos, dre, origemlancamento | contapagar/contareceber (listagem incremental), `mf` (movimentos unificados), boleto, Pix, tipos de documento, finalidade de transferência |
| CRM | 22 | — | contas, contatos, oportunidades (+ resumo), tarefas, fases, status, motivos, vendedores do CRM |
| Vendas e NF-e | 33 | — | pedidos de venda, faturamento, etapas, NF-e (`nfconsultar`, `dfedocs`), cupom fiscal/NFC-e/SAT, CT-e, remessas, tabela de preços, vendedores, resumo de vendas |
| Serviços e NFS-e | 22 | — | ordens de serviço, contratos (+ faturamento e lotes), NFS-e, cadastro de serviços, resumo de serviços |
| Compras, Estoque e Produção | 36 | — | produtos, famílias, pedidos de compra, requisições, nota de entrada, recebimento de NF-e, posição/movimentos/ajustes de estoque, locais, ordens de produção, estrutura (BOM), impostos (NCM, CFOP, CST) |
| Painel do Contador | 2 | — | XML dos documentos fiscais, resumo contábil |

Serviços com "resumo" prontos (úteis para cards/indicadores sem montar do zero):
`financas/resumo`, `produtos/vendas-resumo`, `produtos/compras-resumo`,
`servicos/resumo`, `crm/oportunidades-resumo`, `crm/tarefas-resumo`,
`estoque/resumo`, `contador/resumo`.

---

## 6. Como usar este acervo ao pensar numa funcionalidade

1. Ver na seção 5 qual módulo tem o dado e abrir o serviço em `api/`.
2. No arquivo do serviço: método `Listar*`/`Pesquisar*` (carga), `Consultar*`
   (um registro), e os tipos `*Request` (filtros) e `*Response`/cadastro
   (campos que chegam). Os tamanhos dos campos viram o tipo da coluna no banco.
3. Conferir limites especiais (seção 2) e se há listagem incremental (seção 1).
4. Ver em [../webhooks-omie.md](../webhooks-omie.md) se existe evento para
   manter o dado atualizado sem recarga.
5. Ver em `ajuda/` se há artigo de exemplo do processo (pedido, NF-e, baixa,
   boleto, Pix etc.).

## 7. Atualizar o acervo

Os scrapers ficam em `scripts/omie-docs/` (Node 18+, sem dependências). O HTML
baixado vai para uma pasta temporária, que funciona como cache.

```powershell
$raw = "$env:TEMP\omie-raw"; New-Item -ItemType Directory -Force $raw | Out-Null
curl.exe -sL https://developer.omie.com.br/service-list/ -o "$raw\services.html"
node scripts/omie-docs/scrape-api.js $raw docs/omie/api
node scripts/omie-docs/scrape-help.js $raw docs/omie/ajuda
```

Apague a pasta `$raw` antes para forçar o download de tudo de novo. As imagens
dos artigos não são baixadas (os links do CDN da Omie expiram).
