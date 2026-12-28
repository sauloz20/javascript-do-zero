// Aula 02 - Vari�veis em JavaScript
// let permite reatribuir valores; const nao permite.
// var � uma forma anterior de declara�ao, que permite redeclara�ao no mesmo escopo.

// Exerc�cio 1 - Declara�ao e reatribui�ao com let
let comida = "Pizza"; // Guarda uma string (texto).
console.log(comida);

comida = "hamburguer"; // Reatribui a vari�vel sem usar let novamente.
console.log(comida);

// Exerc�cio 2 - Constantes com const
const pais = "Brasil";
console.log(pais);

// pais = "Argentina"; // TypeError: nao � poss�vel reatribuir uma constante.

// Exerc�cio 3 - Cadastro de produto
const codigo_do_produto = 101; // Identificador fixo.
let nome_do_produto = "GTX 1660 SUPER";
let preco = 900;
let estoque = 5;

console.log("C�digo do produto: " + codigo_do_produto);
console.log("Nome do produto: " + nome_do_produto);
console.log("Pre�o do produto: " + preco);
console.log("Estoque do produto: " + estoque);

// Primeiro atualizamos o valor, depois exibimos.
// Mantemos pre�o e estoque como n�meros para permitir c�lculos futuros.
preco = 850;
console.log("O pre�o novo �: " + preco);

estoque = 4;
console.log("Estoque atualizado: " + estoque);

// Exerc�cio 4 - Compara�ao entre var e let
var jogo = "Forza";
var jogo = "Red Dead Redemption 2";
console.log(jogo); // A segunda declara�ao com var substitui o valor anterior.

// let jogoTeste = "Forza";
// let jogoTeste = "Red Dead Redemption 2"; // SyntaxError: redeclara�ao no mesmo escopo.

// Exerc�cio 5 - Desafio final: cadastro de jogador
const id_jogador = "001"; // Texto para conservar os zeros � esquerda.
let nome = "Saulo";
let nivel = 1;
let pontos = 0;
let moedas = 100;

console.log("ID do jogador: " + id_jogador);
console.log("Nome do jogador: " + nome);
console.log("N�vel do jogador: " + nivel);
console.log("Pontos do jogador: " + pontos);
console.log("Moedas do jogador: " + moedas);

// Atualiza�ao dos dados que podem mudar.
nivel = 2;
pontos = 250;
moedas = 150;

// Exibe todo o cadastro ap�s as atualiza�oes.
console.log("ID do jogador: " + id_jogador);
console.log("Nome do jogador: " + nome);
console.log("N�vel atualizado: " + nivel);
console.log("Pontos atualizados: " + pontos);
console.log("Moedas atualizadas: " + moedas);

// Revisao - Questoes de fixa�ao:
// 1. Se idade e endere�o podem mudar, let permite reatribuir esses valores.
// 2. Data de nascimento e ID podem ser const se forem fixos no programa.
// 3. let pontos = 10; pontos = 20; pontos = 30; imprime 30 ao exibir pontos.
// 4. const pontos = 10; pontos = 20; gera TypeError ao tentar reatribuir.
// 5. let nao permite redeclara�ao de uma vari�vel no mesmo escopo.
// Prefer�ncia em c�digo moderno: const quando nao h� reatribui�ao; let quando h�.
