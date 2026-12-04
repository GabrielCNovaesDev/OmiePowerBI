# Tipos de Anexos — `TiposAnexoCadastro`

> Fonte: https://app.omie.com.br/api/v1/geral/tiposanexo/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Geral › Cadastros Auxiliares
- **Descrição:** Consulta Tipos de Anexos
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/tiposanexo/`
- **Versão:** v1
- **Métodos:** `ListarTiposAnexos`

## Métodos

### ListarTiposAnexos

Listagem de tipos de anexos.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tiposanexocadastro_listartiposanexos_request | [tiposanexocadastro_listartiposanexos_request](#tiposanexocadastro_listartiposanexos_request) | ListarTiposAnexos Request |

**Retorno:** tiposanexocadastro_listartiposanexos_response — ListarTiposAnexos Response

Exemplo de `param`:

```json
{
"codigo": ""
}
```

## Tipos

### listaTipoAnexo

Lista de tipos de anexos.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(10) | não | Código do Tipo de Anexo. |
| descricao | string(100) | não | Descrição do Tipo de Anexo. |

### listaTipoAnexoArray

Este parâmetro é um array do tipo listaTipoAnexo

Lista de listaTipoAnexo

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### tiposanexocadastro_listartiposanexos_request

ListarTiposAnexos Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(10) | não | Código do Tipo de Anexo. |

### tiposanexocadastro_listartiposanexos_response

ListarTiposAnexos Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| listaTipoAnexo | listaTipoAnexoArray | não | Lista de tipos de anexos. |
