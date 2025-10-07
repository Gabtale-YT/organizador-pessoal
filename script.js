// Selecionando elementos do DOM
const nome = document.getElementById("nome");
const idade = document.getElementById("idade");
const comida = document.getElementById("comida");

const botao1 = document.getElementById("submit");
const botao2 = document.getElementById("submit2");
const botao3 = document.getElementById("submit3");

const nomelocal = document.getElementById("nomelocal");
const idadelocal = document.getElementById("idadelocal");
const listacomidas = document.getElementById("lista-comidas");

// Função para salvar e exibir o nome
function savenome() {
  let name = nome.value; // pega valor do input
  nomelocal.textContent = "Nome: " + name; // exibe na tela
  nome.value = ""; // limpa o input
}

// Função para salvar e exibir a idade
function saveidade() {
  let age = idade.value;
  idadelocal.textContent = "Idade: " + age;
  idade.value = "";
}

// Função para salvar e exibir comidas favoritas
function alimento() {
  let food = comida.value;
  if (food.trim() !== "") {
    // só adiciona se não for vazio
    const li = document.createElement("li"); // cria um item de lista
    li.textContent = food;
    listacomidas.appendChild(li); // adiciona à lista
    comida.value = ""; // limpa o input
  }
}

// Adiciona eventos de click aos botões
botao1.addEventListener("click", savenome);
botao2.addEventListener("click", saveidade);
botao3.addEventListener("click", alimento);
