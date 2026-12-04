# Tipos de Documento — `TiposDocumentoCadastro`

> Fonte: https://app.omie.com.br/api/v1/geral/tiposdoc/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Finanças › Cadastros Auxiliares
- **Descrição:** Lista os tipos de documentos
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/tiposdoc/`
- **Versão:** v1
- **Métodos:** `ConsultarTipoDocumento`, `PesquisarTipoDocumento`

## Métodos

### ConsultarTipoDocumento

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tipo_documento_consultar | [tipo_documento_consultar](#tipo_documento_consultar) | ConsultarTipoDocumento Request |

**Retorno:** tipo_documento_cadastro — Cadastro do tipo de documento

Exemplo de `param`:

```json
{
"codigo":"9999"
}
```

### PesquisarTipoDocumento

Pesquisa o tipo de documento

| Parâmetro | Tipo | Descrição |
|---|---|---|
| tipo_documento_pesquisa_request | [tipo_documento_pesquisa_request](#tipo_documento_pesquisa_request) | PesquisarTipoDocumento Request |

**Retorno:** tipo_documento_pesquisa_response — PesquisarTipoDocumento Response

Exemplo de `param`:

```json
{
"codigo": ""
}
```

## Tipos

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |

### tipo_documento_cadastro

Cadastro do tipo de documento

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(5) | não | Código para o Tipo de Documento |
| descricao | string(50) | não | Descrição para o Tipo de Documento |

### tipo_documento_cadastroArray

Este parâmetro é um array do tipo tipo_documento_cadastro

Lista de tipo_documento_cadastro

### tipo_documento_consultar

ConsultarTipoDocumento Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(5) | não | Código para o Tipo de Documento |

### tipo_documento_pesquisa_request

PesquisarTipoDocumento Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(5) | não | Código para o Tipo de Documento |

### tipo_documento_pesquisa_response

PesquisarTipoDocumento Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| tipo_documento_cadastro | tipo_documento_cadastroArray | não | Cadastro do tipo de documento |
