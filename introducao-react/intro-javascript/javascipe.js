// Arrow funcion
// const funcao = (param1, param2, ..., paramN) => expressao;
const soma = (a, b) => a + b;

console.log(soma(1, 2));

// Arrow funcion mais complexa
const maior = (a, b) => {
    if (a > b) return a;
    return b;
};

console.log(maior(6, 5));



// Destructuring
const pessoa = {
    nome: "Nicolas",
    sobrenome: "Cage",
    idade: 60
};

// Para não precisar colocar os atributos de um objeto dessa forma pode usar o Destructuring
let nomePessoa = pessoa.nome;
let sobrenomePessoa = pessoa.sobrenome;

console.log(nomePessoa);
console.log(sobrenomePessoa);

// Usando Destructuring
let {nome, sobrenome} = pessoa;

console.log(nome);
console.log(sobrenome);

// Usando Alias
let {nome: nomedapessoa, sobrenome: sobrenomedapessoa} = pessoa;

console.log(nomedapessoa);
console.log(sobrenomedapessoa);

// Valores default
let {nome: nomenome, sobrenome: sobrenomenome, pais = "EUA"} = pessoa;

console.log(nomenome);
console.log(sobrenomenome);
console.log(pais);

// Destructuring de strings

const nomedocaba = "Nicolas";

let [a1, a2, a3, a4, a5] = nomedocaba;

console.log(a1);
console.log(a2);
console.log(a3);
console.log(a4);
console.log(a5);



// Spread = transformar um iteravel em mais elementos
const numerosUm = [1, 2, 3];
const numerosDois = [4, 5, 6];

// Faz copias sem mexer na original
const numerosUmCopia = [...numerosUm];
numerosUmCopia[1] = 9;

console.log(numerosUm);
console.log(numerosUmCopia);

// Combinacao
const numerosCombinados = [...numerosUm, ...numerosDois];

console.log(numerosCombinados);

// Destructuring com Spread
const maisNumeros = [1, 2, 3, 4, 5, 6];
const [um, dois, ...resto] = maisNumeros;

console.log(um);
console.log(dois);
console.log(resto);

// Spread com objetos
const meuVeiculo = {
    brand: "Ford",
    model: "Mustang",
    color: "red"
};
console.log(meuVeiculo);

const atualizaMeuVeiculo = {
    type: "car",
    year: 2021,
    color: "yellow"
};
console.log(atualizaMeuVeiculo);

const meuVeiculoAtualizado = {...meuVeiculo, ...atualizaMeuVeiculo};
console.log(meuVeiculoAtualizado);



// Map = é aplicado a arrays, vai passar para cada elemento, criar uma copia e fazer alguma coisa em cada elemento
const numerosnumeros = [4, 9, 16, 25];
const novoarray = numerosnumeros.map(Math.sqrt);

console.log(numerosnumeros);
console.log(novoarray);

// Com uma funcao propria
const minhaFuncao = (numero) => numero * 10;

const maisnumerosnumeros = [65, 44, 12, 4];
const novoarraynovo = maisnumerosnumeros.map(minhaFuncao);

console.log(maisnumerosnumeros);
console.log(novoarraynovo);

// Desafio: implementar o meu map
const meuMap = (array) => {
    let novoArray = [];

    for (index in array) {
        novoArray.push(array[index] * 2);
    }

    return novoArray;
};

const arraydoido = [1, 2, 3];
console.log(meuMap(arraydoido));



// Filter = cria novo array com o outro array filtrado
const idades = [32, 33, 16, 40];
const resultado = idades.filter(idade => idade >= 18);

console.log(resultado);

// Desafio: implementar o meu filter
const meuFilter = (array) => {
    let novoArray = [];

    for (index in array) {
        if (array[index] >= 18) {
            novoArray.push(array[index]);
        }
    }

    return novoArray;
}

const maisIdades = [32, 33, 16, 40];
console.log(meuFilter(maisIdades));



// Reduce = tornar um array em um valor so com base em um criterio
function funcaopessoa(nome, idade) {
    return {nome, idade};
}

const pessoas = [
    funcaopessoa('Icaor', 21),
    funcaopessoa('icaro2', 21)
]

const resultadooo = pessoas.reduce((acumulador, pessoa) => { return acumulador + pessoa.idade }, 0);

console.log(resultadooo);



// Callback = funcao passada como argumento para outra funcao
function saudacao(nome) {
    console.log("Olá, " + nome);
};

function processarUsuario(callback) {
    const nome = "Icaro";
    callback(nome);
};

processarUsuario(saudacao);

// Assincronia
console.log("ínicio");

setTimeout(() => { // Essa função é um callback
    console.log("Executou depois de 2 segundos");
}, 2000);

console.log("Fim");

// Callback sicrono vs assincrono
// Sincrono
[1, 2, 3].forEach(function(numero) {
    console.log(numero);
});

// Assincrono
setTimeout(() => {
  console.log("Depois");
}, 1000);

// Com funcoes anonimas
function executar(callback) {
    callback();
};

executar(function() {
    console.log("Eu sou um callback");
});

executar(() => console.log("Sou um callback moderno"));



// Promises = um valor que pode estar disponivel agora, no futuro, ou nunca
const minhaPromise = new Promise((resolve, reject) => {
    const sucesso = true;

    if (sucesso) {
        resolve("Deu certo");
    } else {
        reject("Deu errado");
    }
});

// Exemplo real
function esperar(ms) {
    return new Promise(resolve => {
        setTimeout(() => {
           resolve("Terminou"); 
        }, ms);
    });
};

esperar(2000).then(msg => console.log(msg));



// Async
// usnaod async
async function exemplo() {
    return "Olá";
}

exemplo().then(console.log);

// usando await
function esperar(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
};

async function executar() {
    console.log("Antes");

    await esperar(2000);

    console.log("Depois");
};

executar();

// fetch
async function carregarDados() {
    const resposta = await fetch("https://jsonplaceholder.typicode.com/posts");
    const dados = await resposta.json();

    console.log(dados);
};

carregarDados();