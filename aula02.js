// Aula 02 - Variáveis em JavaScript
// let permite reatribuir valores; const não permite.
// var é uma forma anterior de declaração, que permite redeclaração no mesmo escopo.

// Exercício 1 - Declaração e reatribuição com let
let comida = "Pizza"; // Guarda uma string (texto).
console.log(comida);

comida = "hamburguer"; // Reatribui a variável sem usar let novamente.
console.log(comida);

// Exercício 2 - Constantes com const
const pais = "Brasil";
console.log(pais);

// pais = "Argentina"; // TypeError: não é possível reatribuir uma constante.

// Exercício 3 - Cadastro de produto
const codigo_do_produto = 101; // Identificador fixo.
let nome_do_produto = "GTX 1660 SUPER";
let preco = 900;
let estoque = 5;

console.log("Código do produto: " + codigo_do_produto);
console.log("Nome do produto: " + nome_do_produto);
console.log("Preço do produto: " + preco);
console.log("Estoque do produto: " + estoque);

// Primeiro atualizamos o valor, depois exibimos.
// Mantemos preço e estoque como números para permitir cálculos futuros.
preco = 850;
console.log("O preço novo é: " + preco);

estoque = 4;
console.log("Estoque atualizado: " + estoque);

// Exercício 4 - Comparação entre var e let
var jogo = "Forza";
var jogo = "Red Dead Redemption 2";
console.log(jogo); // A segunda declaração com var substitui o valor anterior.

// let jogoTeste = "Forza";
// let jogoTeste = "Red Dead Redemption 2"; // SyntaxError: redeclaração no mesmo escopo.

// Exercício 5 - Desafio final: cadastro de jogador
const id_jogador = "001"; // Texto para conservar os zeros à esquerda.
let nome = "Saulo";
let nivel = 1;
let pontos = 0;
let moedas = 100;

console.log("ID do jogador: " + id_jogador);
console.log("Nome do jogador: " + nome);
console.log("Nível do jogador: " + nivel);
console.log("Pontos do jogador: " + pontos);
console.log("Moedas do jogador: " + moedas);

// Atualização dos dados que podem mudar.
nivel = 2;
pontos = 250;
moedas = 150;

// Exibe todo o cadastro após as atualizações.
console.log("ID do jogador: " + id_jogador);
console.log("Nome do jogador: " + nome);
console.log("Nível atualizado: " + nivel);
console.log("Pontos atualizados: " + pontos);
console.log("Moedas atualizadas: " + moedas);

// Revisão - Questões de fixação:
// 1. Se idade e endereço podem mudar, let permite reatribuir esses valores.
// 2. Data de nascimento e ID podem ser const se forem fixos no programa.
// 3. let pontos = 10; pontos = 20; pontos = 30; imprime 30 ao exibir pontos.
// 4. const pontos = 10; pontos = 20; gera TypeError ao tentar reatribuir.
// 5. let não permite redeclaração de uma variável no mesmo escopo.
// Preferência em código moderno: const quando não há reatribuição; let quando há.
