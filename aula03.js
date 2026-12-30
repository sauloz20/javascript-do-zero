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

// Parte 2 - Undefined e Null.

// Exercício 5 - Undefined: variáveis declaradas sem valor.

// Sem valor inicial, as variáveis recebem undefined.
let email;
let senha;
let telefone_usuario;

console.log(email);
console.log(typeof email);

console.log(senha);
console.log(typeof senha);

console.log(telefone_usuario);
console.log(typeof telefone_usuario);

// Ao atribuir um texto, o tipo passa a ser string.
email = "usuario@example.com";

console.log(email);
console.log(typeof email);

// Exercício 6 - Null: ausência intencional de valor.

let cliente = "carlos";
let pedido = null; // Nenhum pedido registrado.

console.log(cliente);
console.log(typeof cliente);

console.log(pedido);
console.log(typeof pedido); // Retorna "object" por uma característica histórica do JavaScript.

// Agora existe um pedido, representado por uma string.
pedido = "gtx_1660_super";

console.log(pedido);
console.log(typeof pedido);

// Parte 3 - Conversão explícita de tipos.

// Exercício 7 - Conversão de texto para número com Number().

let timeA = "850"; // Valor unitário em texto.
let timeB = "2"; // Quantidade em texto.

console.log(typeof timeA);
console.log(typeof timeB);

// Converte ambos os valores para number antes do cálculo.
timeA = Number(timeA);
timeB = Number(timeB);

console.log(timeA);
console.log(typeof timeA);

console.log(timeB);
console.log(typeof timeB);

console.log("o valor total é: " + (timeA * timeB));

// Exercício 8 - Conversão de números para textos com String().

let numero_pedido = 1025;

console.log(numero_pedido);
console.log(typeof numero_pedido);

// Converte o número para uma string, sem alterar seus dígitos.
numero_pedido = String(numero_pedido);

console.log(numero_pedido);
console.log(typeof numero_pedido);

// Exercício 9 - Revisão de conversão com Boolean().
// Exemplos de revisão dos valores verdadeiros e falsos.
console.log(Boolean(1)); // true
console.log(Boolean(0)); // false
console.log(Boolean("JavaScript")); // true
console.log(Boolean("")); // false

// Desafio final - Cadastro e venda de um computador.

// Dados iniciais do produto e da venda.

let codigo_produto = "001"; // String para manter os zeros iniciais.
let produto = "pc gamer";
let preco = "2500";
let quantidade = "2";
let disponivel = true;
let cliente1 = undefined;
let cupom = null;

console.log(codigo_produto);
console.log(typeof codigo_produto);

console.log(produto);
console.log(typeof produto);

// O preço e a quantidade ainda são strings.
console.log(preco);
console.log(typeof preco);

console.log(quantidade);
console.log(typeof quantidade);

console.log(disponivel);
console.log(typeof disponivel);

console.log(cliente1);
console.log(typeof cliente1);

console.log(cupom);
console.log(typeof cupom);

// Converte os dados numéricos para calcular o total da venda.
preco = Number(preco);
quantidade = Number(quantidade);

console.log("o valor total é: " + (preco * quantidade));

// Atualiza o cliente, a disponibilidade e o cupom.
cliente1 = "paulo";
disponivel = false;
cupom = "DESCONTO10";

console.log(codigo_produto);
console.log(typeof codigo_produto);

console.log(produto);
console.log(typeof produto);

console.log(quantidade);
console.log(typeof quantidade);

console.log(disponivel);
console.log(typeof disponivel);

console.log(cliente1);
console.log(typeof cliente1);

console.log(cupom);
console.log(typeof cupom);

console.log(preco);
console.log(typeof preco);
