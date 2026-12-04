# Categorias — `CategoriasCadastro`

> Fonte: https://app.omie.com.br/api/v1/geral/categorias/ (coletado em 04/12/2026 da lista de serviços do Omie Developer).

- **Módulo:** Geral › Cadastros Auxiliares
- **Descrição:** Lista o cadastro de categorias
- **Endpoint:** `POST https://app.omie.com.br/api/v1/geral/categorias/`
- **Versão:** v1
- **Métodos:** `AlterarCategoria`, `AlterarGrupoCategoria`, `ConsultarCategoria`, `IncluirCategoria`, `IncluirGrupoCategoria`, `ListarCategorias`

## Métodos

### AlterarCategoria

| Parâmetro | Tipo | Descrição |
|---|---|---|
| categoria_alterar | [categoria_alterar](#categoria_alterar) | AlterarCategoria Request |

**Retorno:** categoria_cadastro_response — AlterarGrupoCategoria Response

Exemplo de `param`:

```json
{
"codigo": "",
"descricao": "",
"natureza": "",
"tipo_categoria": "",
"codigo_dre": "",
"conta_inativa": ""
}
```

### AlterarGrupoCategoria

| Parâmetro | Tipo | Descrição |
|---|---|---|
| categoria_grupo_alterar | [categoria_grupo_alterar](#categoria_grupo_alterar) | AlterarGrupoCategoria Request |

**Retorno:** categoria_cadastro_response — AlterarGrupoCategoria Response

Exemplo de `param`:

```json
{
"codigo": "",
"descricao": "",
"natureza": ""
}
```

### ConsultarCategoria

Consulta uma categoria.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| categoria_consultar | [categoria_consultar](#categoria_consultar) | ConsultarCategoria Request |

**Retorno:** categoria_cadastro — Cadastro de Categorias.

Exemplo de `param`:

```json
{
"codigo": ""
}
```

### IncluirCategoria

| Parâmetro | Tipo | Descrição |
|---|---|---|
| categoria_incluir | [categoria_incluir](#categoria_incluir) | IncluirCategoria Request |

**Retorno:** categoria_cadastro_response — AlterarGrupoCategoria Response

Exemplo de `param`:

```json
{
"categoria_superior": "",
"descricao": "",
"natureza": "",
"tipo_categoria": "",
"codigo_dre": ""
}
```

### IncluirGrupoCategoria

| Parâmetro | Tipo | Descrição |
|---|---|---|
| categoria_grupo_incluir | [categoria_grupo_incluir](#categoria_grupo_incluir) | IncluirGrupoCategoria Request |

**Retorno:** categoria_cadastro_response — AlterarGrupoCategoria Response

Exemplo de `param`:

```json
{
"descricao": "",
"tipo_grupo": "",
"natureza": ""
}
```

### ListarCategorias

Lista as categorias cadastradas.

| Parâmetro | Tipo | Descrição |
|---|---|---|
| categoria_list_request | [categoria_list_request](#categoria_list_request) | ListarCategorias Request |

**Retorno:** categoria_listfull_response — ListarCategorias Response

Exemplo de `param`:

```json
{
"pagina": 1,
"registros_por_pagina": 50,
"descricao": ""
}
```

## Tipos

### categoria_alterar

AlterarCategoria Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(20) | não | Código para a Categoria. Informação obrigatória para o método AlterarCategoria. |
| descricao | string(50) | não | Descrição para a Categoria Informação obrigatória para os métodos IncluirCategoria e IncluirGrupoCategoria. |
| natureza | string(50) | não | Descrição da Natureza da conta, equivalente ao campo "Observação" da categoria no ERP. |
| tipo_categoria | string(3) | não | Tipo de gasto/receita realizado com esta categoria Para inclusão ou alteração essa informação pode ser obtida pela API: /api/v1/geral/tipocategoria/ Utilizando o método ListarTipoCategoria, o código é retornado na tag "cCodigo" Para que esse código seja válido, é necessário que: Inclusão: - "categoria_superior" começar com "1", então "cTipo" deve ser igual a "R" - "categoria_superior" começar com "2", então "cTipo" deve ser igual a "P" Alteração: - "codigo" começar com "1", então "cTipo" deve ser igual a "R" - "codigo" começar com "2", então "cTipo" deve ser igual a "P". |
| codigo_dre | string(10) | não | Código no DRE (Demonstrativo de Resultados do Exercício) Para inclusão ou alteração essa informação pode ser obtida pela API: /api/v1/geral/dre/ Utilizando o método ListarCadastroDRE, o código é retornado na tag "codigoDRE" Para que esse código seja válido, é necessário que: - "nivelDRE" seja igual a 3 - "naoExibirDRE" seja igual a "N" - "totalizaDRE" seja igual a "N". |
| conta_inativa | string(1) | não | Indica que a categoria ou grupo de categoria está inativo. S = inativa, N = ativa. |

### categoria_cadastro

Cadastro de Categorias.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(20) | não | Código para a Categoria. Informação obrigatória para o método AlterarCategoria. |
| descricao | string(50) | não | Descrição para a Categoria Informação obrigatória para os métodos IncluirCategoria e IncluirGrupoCategoria. |
| descricao_padrao | string(50) | não | Descrição Padrão para a Categoria. Descrição gravada quando a categoria foi criada; não muda quando descricao é alterada. |
| tipo_categoria | string(3) | não | Tipo de gasto/receita realizado com esta categoria Para inclusão ou alteração essa informação pode ser obtida pela API: /api/v1/geral/tipocategoria/ Utilizando o método ListarTipoCategoria, o código é retornado na tag "cCodigo" Para que esse código seja válido, é necessário que: Inclusão: - "categoria_superior" começar com "1", então "cTipo" deve ser igual a "R" - "categoria_superior" começar com "2", então "cTipo" deve ser igual a "P" Alteração: - "codigo" começar com "1", então "cTipo" deve ser igual a "R" - "codigo" começar com "2", então "cTipo" deve ser igual a "P". |
| conta_inativa | string(1) | não | Indica que a categoria ou grupo de categoria está inativo. S = inativa, N = ativa. |
| definida_pelo_usuario | string(1) | não | Indica que a conta financeira é definida pelo usuário. |
| id_conta_contabil | integer | não | ID da Conta Contábil. Contém a classificação da conta contábil vinculada à categoria, ou seja, o código do plano de contas; vem vazio quando não há conta vinculada. |
| tag_conta_contabil | string(20) | não | Tag para Conta Contábil. Descrição da conta contábil vinculada à categoria; vazio quando não há conta vinculada. |
| conta_despesa | string(1) | não | Quando S, indica que é conta de despesa. |
| conta_receita | string(1) | não | Quando S, indica que é conta de receita. |
| nao_exibir | string(1) | não | Indica que a Categoria não deve ser exibida em ComboBox. S = oculta nas telas de seleção; com S a categoria não vem quando filtrar_apenas_ativo ou filtrar_por_tipo é usado. |
| natureza | string(50) | não | Descrição da Natureza da conta, equivalente ao campo "Observação" da categoria no ERP. |
| totalizadora | string(1) | não | Quando S, indica que é totalizadora de conta. |
| transferencia | string(1) | não | Quando S, indica que é categoria de transferência. |
| codigo_dre | string(10) | não | Código no DRE (Demonstrativo de Resultados do Exercício) Para inclusão ou alteração essa informação pode ser obtida pela API: /api/v1/geral/dre/ Utilizando o método ListarCadastroDRE, o código é retornado na tag "codigoDRE" Para que esse código seja válido, é necessário que: - "nivelDRE" seja igual a 3 - "naoExibirDRE" seja igual a "N" - "totalizaDRE" seja igual a "N". |
| categoria_superior | text | não | Código do grupo da categoria Para inclusão essa informação pode ser obtida pela API: /api/v1/geral/categorias/ Utilizando o método ListarCategorias, o código é retornado na tag "codigo" Para que esse código seja válido, é necessário que: - "codigo" tenha 4 dígitos - "totalizadora" deve ser igual a "S". |
| dadosDRE | dadosDRE | não | Detalhes da conta do DRE. Vem vazio quando a categoria não tem codigo_dre. |

### categoria_cadastroArray

Este parâmetro é um array do tipo categoria_cadastro

Lista de categoria_cadastro

### categoria_cadastro_response

AlterarGrupoCategoria Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo_status | string(4) | não | Código de retorno da operação; 0 indica sucesso. |
| descricao_status | text | não | Mensagem de retorno da operação. |
| codigo | string(20) | não | Código para a Categoria. Informação obrigatória para o método AlterarCategoria. |

### categoria_consultar

ConsultarCategoria Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(20) | não | Código para a Categoria. Informação obrigatória para o método AlterarCategoria. |

### categoria_grupo_alterar

AlterarGrupoCategoria Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(20) | não | Código para a Categoria. Informação obrigatória para o método AlterarCategoria. |
| descricao | string(50) | não | Descrição para a Categoria Informação obrigatória para os métodos IncluirCategoria e IncluirGrupoCategoria. |
| natureza | string(50) | não | Descrição da Natureza da conta, equivalente ao campo "Observação" da categoria no ERP. |

### categoria_grupo_incluir

IncluirGrupoCategoria Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| descricao | string(50) | não | Descrição para a Categoria Informação obrigatória para os métodos IncluirCategoria e IncluirGrupoCategoria. |
| tipo_grupo | string(1) | sim | Tipo de grupo de categorias ( R = Receita ou D = Despesa ). Informação obrigatória para o método IncluirGrupoCategoria. |
| natureza | string(50) | não | Descrição da Natureza da conta, equivalente ao campo "Observação" da categoria no ERP. |

### categoria_inativar

Inativar uma categoria ou um grupo totalizador de categoria

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigo | string(20) | não | Código da categoria |

### categoria_incluir

IncluirCategoria Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| categoria_superior | text | não | Código do grupo da categoria Para inclusão essa informação pode ser obtida pela API: /api/v1/geral/categorias/ Utilizando o método ListarCategorias, o código é retornado na tag "codigo" Para que esse código seja válido, é necessário que: - "codigo" tenha 4 dígitos - "totalizadora" deve ser igual a "S". |
| descricao | string(50) | não | Descrição para a Categoria Informação obrigatória para os métodos IncluirCategoria e IncluirGrupoCategoria. |
| natureza | string(50) | não | Descrição da Natureza da conta, equivalente ao campo "Observação" da categoria no ERP. |
| tipo_categoria | string(3) | não | Tipo de gasto/receita realizado com esta categoria Para inclusão ou alteração essa informação pode ser obtida pela API: /api/v1/geral/tipocategoria/ Utilizando o método ListarTipoCategoria, o código é retornado na tag "cCodigo" Para que esse código seja válido, é necessário que: Inclusão: - "categoria_superior" começar com "1", então "cTipo" deve ser igual a "R" - "categoria_superior" começar com "2", então "cTipo" deve ser igual a "P" Alteração: - "codigo" começar com "1", então "cTipo" deve ser igual a "R" - "codigo" começar com "2", então "cTipo" deve ser igual a "P". |
| codigo_dre | string(10) | não | Código no DRE (Demonstrativo de Resultados do Exercício) Para inclusão ou alteração essa informação pode ser obtida pela API: /api/v1/geral/dre/ Utilizando o método ListarCadastroDRE, o código é retornado na tag "codigoDRE" Para que esse código seja válido, é necessário que: - "nivelDRE" seja igual a 3 - "naoExibirDRE" seja igual a "N" - "totalizaDRE" seja igual a "N". |

### categoria_list_request

ListarCategorias Request

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| registros_por_pagina | integer | não | Número de registros a serem exibidos por página. O limite é de 100 registros por página; valor acima de 100 ou não informado é considerado como 100. |
| apenas_importado_api | string(1) | não | DEPRECATED Informe "N" para listar todas as categorias. |
| ordenar_por | string(100) | não | DEPRECATED |
| ordem_descrescente | string(1) | não | DEPRECATED |
| filtrar_apenas_ativo | string(1) | não | Filtrar apenas categorias ativas. Com S, traz só categorias ativas, que não são grupo e não estão ocultas (nao_exibir). Sem o filtro vêm também inativas e grupos. As categorias inativas vêm quando este filtro não é enviado, identificadas por conta_inativa S. |
| filtrar_por_tipo | string(1) | não | Filtrar categorias por tipo Pode ser: R - Receita D - Despesa Retorna apenas as categorias ativas, não totalizadoras e que estejam configuradas para serem exibidas. Aceita também T - Transferência. |
| descricao | string(50) | não | Descrição para a Categoria Informação obrigatória para os métodos IncluirCategoria e IncluirGrupoCategoria. |

### categoria_listfull_response

ListarCategorias Response

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| pagina | integer | não | Número da página retornada. |
| total_de_paginas | integer | não | Número total de páginas. |
| registros | integer | não | Número de registros retornados na página. |
| total_de_registros | integer | não | Total de registros encontrados. |
| categoria_cadastro | categoria_cadastroArray | não | Cadastro de Categorias. |

### dadosDRE

Detalhes da conta do DRE.

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| codigoDRE | string(10) | não | Código da Conta do DRE. |
| descricaoDRE | string(40) | não | Descrição da Conta do DRE. |
| naoExibirDRE | string(1) | não | Indica se a Conta está marcada para não exibir no DRE. |
| nivelDRE | integer | não | Nível da Conta da DRE. 1 = grupo principal, 2 = subgrupo, 3 = conta que recebe categorias. |
| sinalDRE | string(1) | não | Sinal da Conta para o DRE. + soma e - subtrai no resultado; vazio nas contas totalizadoras. |
| totalizaDRE | string(1) | não | Indica se a Conta do DRE é Totalizadora. |

### omie_fail

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| code | integer | não | Codigo do erro |
| description | text | não | Descricao do erro |
| referer | text | sim | Origem do erro |
| fatal | boolean | sim | Indica se eh um erro fatal |
