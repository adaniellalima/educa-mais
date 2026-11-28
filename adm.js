// Chave única do Local Storage: guarda um array de objetos {id, data, nome, email} em JSON
const CHAVE = "usuarios";

const form = document.getElementById("form-cadastro");
const inputNome = document.getElementById("nome");
const inputEmail = document.getElementById("email");
const btnLimpar = document.getElementById("btn-limpar");
const btnExcluirTodos = document.getElementById("btn-excluir-todos");
const inputBusca = document.getElementById("busca");
const selectCampo = document.getElementById("campo-busca");
const lista = document.getElementById("lista");
const contador = document.getElementById("contador");

// ---------- Local Storage ----------
function lerUsuarios() {
    try {
        const dados = JSON.parse(localStorage.getItem(CHAVE));
        return Array.isArray(dados) ? dados : [];
    } catch (erro) {
        return [];
    }
}

function salvarUsuarios(usuarios) {
    localStorage.setItem(CHAVE, JSON.stringify(usuarios));
}

// ---------- Incluir ----------
function cadastrarUsuario(evento) {
    evento.preventDefault();

    const nome = inputNome.value.trim();
    const email = inputEmail.value.trim();
    if (nome === "" || email === "") {
        return;
    }

    const usuarios = lerUsuarios();
    usuarios.push({
        id: Date.now(),
        data: new Date().toISOString(),
        nome: nome,
        email: email
    });
    salvarUsuarios(usuarios);

    limparCampos();
    mostrarLista();
}

// ---------- Limpar campos ----------
function limparCampos() {
    inputNome.value = "";
    inputEmail.value = "";
    inputNome.focus();
}

// ---------- Excluir um item ----------
function excluirUsuario(id) {
    if (!confirm("Deseja realmente excluir este usuário?")) {
        return;
    }
    const usuarios = lerUsuarios().filter(function (u) {
        return u.id !== id;
    });
    salvarUsuarios(usuarios);
    mostrarLista();
}

// ---------- Excluir todos ----------
function excluirTodos() {
    if (lerUsuarios().length === 0) {
        alert("Não há usuários para excluir.");
        return;
    }
    if (!confirm("Deseja realmente excluir TODOS os usuários?")) {
        return;
    }
    localStorage.removeItem(CHAVE);
    mostrarLista();
}

// ---------- Pesquisar ----------
function filtrarUsuarios(usuarios) {
    const termo = inputBusca.value.trim().toLowerCase();
    if (termo === "") {
        return usuarios;
    }
    const campo = selectCampo.value;
    return usuarios.filter(function (u) {
        const noNome = u.nome.toLowerCase().includes(termo);
        const noEmail = u.email.toLowerCase().includes(termo);
        if (campo === "nome") return noNome;
        if (campo === "email") return noEmail;
        return noNome || noEmail;
    });
}

// ---------- Exibir a lista ----------
function formatarData(iso) {
    return new Date(iso).toLocaleString("pt-BR");
}

function mostrarLista() {
    const todos = lerUsuarios();
    const visiveis = filtrarUsuarios(todos);

    lista.innerHTML = "";

    visiveis.forEach(function (u) {
        const li = document.createElement("li");

        const info = document.createElement("div");
        info.className = "item-info";

        const data = document.createElement("small");
        data.textContent = formatarData(u.data);
        const nome = document.createElement("strong");
        nome.textContent = u.nome;
        const email = document.createElement("span");
        email.textContent = u.email;

        info.append(data, nome, email);

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "botao botao-claro botao-pequeno";
        btn.textContent = "Excluir";
        btn.addEventListener("click", function () {
            excluirUsuario(u.id);
        });

        li.append(info, btn);
        lista.appendChild(li);
    });

    if (todos.length === 0) {
        contador.textContent = "Nenhum usuário cadastrado.";
    } else if (visiveis.length === 0) {
        contador.textContent = "Nenhum usuário encontrado para a pesquisa.";
    } else {
        contador.textContent = "Mostrando " + visiveis.length + " de " + todos.length + " usuário(s).";
    }
}

// ---------- Eventos ----------
form.addEventListener("submit", cadastrarUsuario);
btnLimpar.addEventListener("click", limparCampos);
btnExcluirTodos.addEventListener("click", excluirTodos);
inputBusca.addEventListener("input", mostrarLista);
selectCampo.addEventListener("change", mostrarLista);

mostrarLista();