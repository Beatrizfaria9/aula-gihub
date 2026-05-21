//Lista de exemplos de  arrays

//Criando um array
let frutas = ["maçã", "banana", "laranja"];

console.log(frutas); // Output:"maca", "banana", "laranja"

//Criando array de numeros
let numeros = [1, 2, 3, 4, 5];

console.log(numeros); // Output: [1, 2, 3, 4, 5]

//Acessando elementos do array
let carros = ["Fusca", "Gol", "Palio"];

console.log(carros[e]); // Output: "Fusca"
console.log(carros[1]); // Output: "Gol"

//Alterando elementos do array
let cores = ["vermelho", "verde", "azul"];

cores[1] = "amarelo";
console.log(cores); // Output: ["vermelho", "amarelo", "azul"]

//Descobrindo o tamanho do array
let animais = ["cachorro", "gato", "coelho", "hamster", "papagaio", "peixe", "tartaruga", "cobra", "leao", "tigre"];
console.log(animais.length); // Output: 10

//Adicionando elementos ao final do array com push()
let paises = ["Brasil", "Argentina", "Chile"];
paises.push("Uruguai");
console.log(paises); // Output: ["Brasil", "Argentina", "Chile", "Uruguai"]

//Removendo o ultimo elemento do array com pop()
let cidades = ["São Paulo", "Rio de Janeiro", "Belo Horizonte"];
cidades.pop();
console.log(cidades); // Output:["Sao Paulo", "Rio de Janeiro"]

//Adicionando elementos ao inicio do array com unshift()
let coresPrimarias = ["vermelho", "verde"];
coresPrimarias.unshift("azul");
console.log(coresPrimarias); // Output: ["azul", "vermelho", "verde"]

//Removendo o primeiro elemento do array com shift()
let frutasCitrica = ["limão", "laranja", "tangerina"];
frutasCitrica.shift();
console.log(frutasCitrica); // Output: ["laranja", "tangerina"]

//Mostrando todos os elementos do array com for
let animaisDomesticos = ["cachorro", "gato", "hamster"];
//Mostrando todos os elementos do array com for
for (let i = 0; i < animaisDomesticos.length; i++) {
    console.log(animaisDomesticos[i]);
}

    // Output:
    // cachorro
    // gato
    // hamster
