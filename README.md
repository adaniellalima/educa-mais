<h1 align="center">Educa+</h1>

<p align="center">
  <img src="img/alunos.png" alt="Três crianças estudando juntas em uma mesa" width="180">
</p>

<p align="center"><em>Reforço escolar voluntário para jovens da comunidade</em></p>

<p align="center">
  <img src="http://img.shields.io/static/v1?label=STATUS&message=PROJETO%202%20CONCLUIDO&color=GREEN&style=for-the-badge" alt="Status: Projeto 2 concluído">
  <img src="http://img.shields.io/static/v1?label=ODS&message=4&color=C5192D&style=for-the-badge" alt="ODS 4">
  <img src="http://img.shields.io/static/v1?label=HTML5&message=VALIDADO&color=E34F26&style=for-the-badge" alt="HTML5 validado">
  <img src="http://img.shields.io/static/v1?label=CSS3&message=VALIDADO&color=1572B6&style=for-the-badge" alt="CSS3 validado">
  <img src="http://img.shields.io/static/v1?label=JAVASCRIPT&message=WEB%20STORAGE&color=F7DF1E&style=for-the-badge" alt="JavaScript com Web Storage">
</p>

## Índice

* [Descrição do projeto](#descrição-do-projeto)
* [Status do projeto](#status-do-projeto)
* [Funcionalidades](#funcionalidades)
* [Como funciona o JavaScript](#como-funciona-o-javascript)
* [Acesso ao projeto](#acesso-ao-projeto)
* [Estrutura do projeto](#estrutura-do-projeto)
* [Tecnologias utilizadas](#tecnologias-utilizadas)
* [Validação do código](#validação-do-código)
* [Créditos das imagens](#créditos-das-imagens)
* [Integrantes](#integrantes)

## Descrição do projeto

O **Educa+** é um site que conecta jovens voluntários a estudantes da comunidade que precisam de reforço escolar gratuito. Quem sabe uma matéria pode ensinar; quem tem dificuldade pode pedir ajuda, sem pagar nada.

- **Objetivo do serviço:** facilitar o encontro entre voluntários e estudantes para aulas de reforço.
- **Público-alvo:** estudantes do ensino fundamental e médio e jovens dispostos a ensinar como voluntários.
- **ODS atendido:** [ODS 4 – Educação de Qualidade](https://brasil.un.org/pt-br/sdgs/4), que busca assegurar educação inclusiva e equitativa e promover oportunidades de aprendizagem para todos.

Este projeto foi desenvolvido em duas etapas na disciplina Programação Web Front-End da UTFPR: a **Etapa 1 (HTML e CSS)**, com o layout do site, e a **Etapa 2 (JavaScript)**, com a página de administração de usuários.

## Status do projeto

> ✅ Etapa 1 (HTML e CSS) concluída.
>
> ✅ Etapa 2 (JavaScript) concluída.

## Funcionalidades

- `Cadastro`: formulário com 5 campos (nome, e-mail, data de nascimento, perfil e senha) para quem quer dar ou receber aulas.
- `Login`: acesso com e-mail e senha, que leva à página principal.
- `Página principal`: apresenta o projeto, explica quem pode participar, mostra como o serviço funciona e o ODS atendido.
- `Layout responsivo`: a página se adapta a telas de celular e de computador.
- `Adm` (Etapa 2): página `adm.html`, acessada pelo item **Adm** do menu, para cadastrar usuários com nome e e-mail.
  - **Cadastrar:** o usuário é adicionado a uma lista não ordenada logo abaixo do formulário, com a data de envio, o nome e o e-mail, e salvo no Local Storage.
  - **Limpar campos:** esvazia os campos do formulário.
  - **Excluir item:** remove um usuário da lista e do Local Storage, após confirmação.
  - **Excluir todos:** remove todos os usuários da lista e do Local Storage, após confirmação.
  - **Pesquisar:** filtra a lista enquanto o usuário digita, por nome, por e-mail ou por ambos.
  - Os dados continuam na lista mesmo depois de recarregar a página.

## Como funciona o JavaScript

O código está em `adm.js` e usa apenas as APIs **DOM** e **Web Storage**, sem bibliotecas ou frameworks.

Os dados ficam em uma **única chave** do Local Storage, `usuarios`, que guarda um array de objetos em JSON:

```json
[
  {
    "id": 1764284400000,
    "data": "2026-11-27T22:20:00.000Z",
    "nome": "Maria Silva",
    "email": "maria@email.com"
  }
]
```

| Função | O que faz |
|:--|:--|
| `lerUsuarios()` / `salvarUsuarios()` | Leem e gravam o array de usuários no Local Storage (`JSON.parse` / `JSON.stringify`) |
| `cadastrarUsuario()` | Cria o objeto com `id`, data, nome e e-mail, salva no Local Storage e atualiza a lista |
| `limparCampos()` | Limpa os campos do formulário |
| `excluirUsuario(id)` | Pergunta ao usuário e remove um item da lista e do Local Storage |
| `excluirTodos()` | Pergunta ao usuário e remove a chave `usuarios` do Local Storage |
| `filtrarUsuarios()` | Filtra os usuários conforme o texto pesquisado e o campo escolhido |
| `mostrarLista()` | Monta a lista no DOM com `createElement` e `textContent` |

## Acesso ao projeto

- **Site publicado (GitHub Pages):** https://adaniellalima.github.io/educa-mais/
- **Repositório:** https://github.com/adaniellalima/educa-mais
- **Vídeo de apresentação:** https://drive.google.com/drive/folders/1EvOh9bSWbf-JNL1rt2Lcw-k502t4nK6J?usp=sharing

## Estrutura do projeto

```
educa-mais/
├── index.html        # Cadastro (5 campos), leva ao login
├── login.html        # Login (e-mail e senha), leva à página principal
├── principal.html    # Página principal do projeto
├── adm.html          # Administração: cadastro, lista, pesquisa e exclusão de usuários
├── adm.js            # JavaScript da página adm (DOM e Web Storage)
├── style.css         # Estilos de todas as páginas
├── img/              # Imagens usadas na página principal
├── validacoes/       # Prints das validações do W3C
└── README.md
```

## Tecnologias utilizadas

- HTML5 com tags semânticas (`header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS3 (variáveis, Grid, Flexbox e media queries)
- JavaScript puro, com as APIs DOM e Web Storage (Local Storage)
- Fontes do Google Fonts: Fredoka e Nunito
- Protótipo de alta fidelidade feito no Figma, depois ajustado aos requisitos da disciplina
- Sem frameworks, conforme o enunciado da disciplina

## Validação do código

Os prints das validações estão na pasta `validacoes/`:

- [W3C Markup Validator](https://validator.w3.org/) para o HTML
- [W3C CSS Validator](https://jigsaw.w3.org/css-validator/) para o CSS

## Créditos das imagens

- Sala de aula e professora (Pixabay): https://pixabay.com/pt/vectors/geografia-sala-de-aula-professora-10113450/
- Roda dos ODS (Impacta ODS): https://impactaods.org.br/wp-content/uploads/2021/07/ods-roda-2-1-400x400.png
- Cooperação e amizade, mãos (Pixabay): https://pixabay.com/pt/vectors/coopera%C3%A7%C3%A3o-amizade-m%C3%A3os-1301790/

## Integrantes

| [<img src="https://github.com/adaniellalima.png" width="115" alt="Foto de Daniella Lima"><br><sub>Daniella Lima</sub>](https://github.com/adaniellalima) |
|:---:|

Currículo: [Daniella Lima](https://adaniellalima.github.io/frontend_dani/)