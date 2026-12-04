# Tipos de Atividade da Empresa — `tpAtivCadastro`

> Fonte: https://app.omie.com.br/api/v1/geral/tpativ/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Geral › Cadastros Auxiliares
- **Descrição:** Lista os tipos de atividade da empresa
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/tpativ/`
- **Versão:** v1
- **Métodos:** `ListarTipoAtiv`

## Métodos

### ListarTipoAtiv

Listar Tipos de Atividade.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tpativcadastro_listartipoativ_request | [tpativcadastro_listartipoativ_request](#tpativcadastro_listartipoativ_request) | ListarTipoAtiv Request |

**Retorno:** tpativcadastro_listartipoativ_response — ListarTipoAtiv Response

Exemplo de `param`:

```json
{
"filtrar_por_codigo": "",
"filtrar_por_descricao": ""
}
```

## Tipos

### lista_tipos_atividade

Lista de Tipo de Atividade da Empresa.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| cCodigo | string(1) | não | Código do Tipo de Atividade da Empresa. |
| cDescricao | string(30) | não | Descrição do Tipo de Atividade da Empresa. |

### lista_tipos_atividadeArray

Este parâmetro é um array do tipo lista_tipos_atividade

Lista de lista_tipos_atividade

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### tpativcadastro_listartipoativ_request

ListarTipoAtiv Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| filtrar_por_codigo | text | não | Código do Tipo de Atividade da Empresa. |
| filtrar_por_descricao | text | não | Descrição do Tipo de Atividade da Empresa. |

### tpativcadastro_listartipoativ_response

ListarTipoAtiv Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| lista_tipos_atividade | lista_tipos_atividadeArray | não | Lista de Tipo de Atividade da Empresa. |
