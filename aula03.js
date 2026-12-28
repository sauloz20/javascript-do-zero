// Aula 03 - Tipos de dados em JavaScript
// Parte 1 - String, Number e Boolean.

// Exercício 1 - String e identificação de tipos com typeof

let nome = "Saulo"; // Texto entre aspas.

console.log(nome);
console.log(typeof nome);

// Exercício 2 - Cadastro de exemplo: textos e números

let cidade = "Cidade Exemplo"; // Texto fictício para praticar.
let telefone = "000000000"; // Número fictício armazenado como texto.
let idade = 30; // Número sem aspas.

console.log(cidade);
console.log(typeof cidade);

console.log(telefone);
console.log(typeof telefone);

console.log(idade);
console.log(typeof idade);

// Exercício 3 - Cadastro de computador: String e Number
let processador = "ryzen 5 5500";
let memoria = 16;
let placa_de_video = "gtx 1660 super";
let armazenamento = 500;
let preco_computador = 2500.50; // Número decimal usa ponto.

console.log(processador);
console.log(typeof processador);

console.log(memoria);
console.log(typeof memoria);

console.log(placa_de_video);
console.log(typeof placa_de_video);

console.log(armazenamento);
console.log(typeof armazenamento);

console.log(preco_computador);
console.log(typeof preco_computador);

// Exercício 4 - Estado do computador: Boolean

let computador_ligado = true; // Boolean: true (verdadeiro).
let internet_conectada = true;
let computador_com_defeito = false; // Boolean: false (falso).
let jogo_aberto = false;

console.log(computador_ligado);
console.log(typeof computador_ligado);

console.log(internet_conectada);
console.log(typeof internet_conectada);

console.log(computador_com_defeito);
console.log(typeof computador_com_defeito);

console.log(jogo_aberto);
console.log(typeof jogo_aberto);

// Atualiza o estado do jogo, mantendo o tipo boolean.
jogo_aberto = true;
console.log("jogo aberto agora é " + jogo_aberto);

// Exercício 5 - Undefined (próxima sessão de estudos)
