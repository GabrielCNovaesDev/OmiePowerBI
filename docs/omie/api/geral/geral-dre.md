# Contas do DRE — `DreCadastro`

> Fonte: https://app.omie.com.br/api/v1/geral/dre/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Finanças › Cadastros Auxiliares
- **Descrição:** Lista as Contas do DRE
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/dre/`
- **Versão:** v1
- **Métodos:** `ListarCadastroDRE`

## Métodos

### ListarCadastroDRE

Lista as contas do DRE

| Parâmetro | Tipo | Descrição |
|---|---|---|
| drecadastro_listarcadastrodre_request | [drecadastro_listarcadastrodre_request](#drecadastro_listarcadastrodre_request) | ListarCadastroDRE Request |

**Retorno:** drecadastro_listarcadastrodre_response — ListarCadastroDRE Response

Exemplo de `param`:

```json
{
"apenasContasAtivas": "N"
}
```

## Tipos

### dreLista

Cadastro de Contas do DRE.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigoDRE | string(10) | não | Código da Conta do DRE. |
| descricaoDRE | string(40) | não | Descrição da Conta do DRE. |
| naoExibirDRE | string(1) | não | Indica se a Conta está marcada para não exibir no DRE. |
| nivelDRE | integer | não | Nível da Conta da DRE. |
| sinalDRE | string(1) | não | Sinal da Conta para o DRE. |
| totalizaDRE | string(1) | não | Indica se a Conta do DRE é Totalizadora. |

### dreListaArray

Este parâmetro é um array do tipo dreLista

Lista de dreLista

### drecadastro_listarcadastrodre_request

ListarCadastroDRE Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| apenasContasAtivas | string(1) | não | Listar apenas as contas ativas: S ou N. |

### drecadastro_listarcadastrodre_response

ListarCadastroDRE Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| totalRegistros | integer | não | total de registros encontrados |
| dreLista | dreListaArray | não | Cadastro de Contas do DRE. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
