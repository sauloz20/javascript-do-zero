// Aula 04 - Operadores aritméticos em JavaScript

// Exercício 1 — Adição (+): loja de informática

let processador = 550;
let placa_de_video = 900;
let memoria_ram = 250;

// Soma os preços dos componentes para obter o valor total.
let valor_total = processador + placa_de_video + memoria_ram;

console.log("O valor total é: R$ " + valor_total);

// Exercício 2 — Controle de estoque

let estoque_inicial = 50;
let produtos_vendidos = 18;
let produtos_com_defeito = 2;

// Subtrai os produtos vendidos e os que estão com defeito.
let estoque_final = estoque_inicial - produtos_vendidos - produtos_com_defeito;

console.log("O estoque final é: " + estoque_final);

// Exercício 3 — Calculando salário

let valor_hora = 12;
let horas_trabalhadas = 4;
let dias_trabalhados = 20;

// Multiplica dias trabalhados, horas por dia e valor de cada hora.
let salario_total_mes = dias_trabalhados * horas_trabalhadas * valor_hora;

console.log("O salário do mês é: R$ " + salario_total_mes);

// Exercício 4 — Compra parcelada

let valor_computador = 3600;
let entrada = 600;
let parcelas = 10;

// Desconta a entrada do valor total antes de dividir em parcelas.
let valor_pos_entrada = valor_computador - entrada;
console.log("O valor restante a ser pago é: R$ " + valor_pos_entrada);

// Divide o saldo restante em parcelas sem juros.
let valor_parcelas = valor_pos_entrada / parcelas;
console.log("O valor das parcelas é: R$ " + valor_parcelas);

// Exercício 5 — Organização de estoque

let total_produtos = 47;
let capacidade_caixa = 6;

// O operador % retorna o resto da divisão, não uma porcentagem.
let sobra_produtos = total_produtos % capacidade_caixa;
console.log("Produtos que sobram: " + sobra_produtos);

// Exercício 6 — Calculando a área de um terreno

let lado = 12;
let expoente = 2;

// O operador ** eleva a medida do lado ao quadrado.
let area_total = lado ** expoente;
console.log("A área total é: " + area_total + " m²");

// Desafio final — Sistema de vendas de informática

// Dados iniciais da venda.
let preco_unitario = 1200;
let quantidade_vendida = 5;
let desconto = 200;
let parcelas_venda = 10;
let estoque_inicial_venda = 53;
let capacidade_caixa_venda = 6;

// Calcula o valor bruto multiplicando o preço pela quantidade.
let valor_bruto = preco_unitario * quantidade_vendida;
console.log("O valor bruto da venda é: R$ " + valor_bruto);

// Aplica o desconto ao valor bruto da venda.
let valor_apos_desconto = valor_bruto - desconto;
console.log("O valor após o desconto é: R$ " + valor_apos_desconto);

// Calcula o valor de cada parcela.
let valor_parcela = valor_apos_desconto / parcelas_venda;
console.log("O valor das parcelas será de: R$ " + valor_parcela);

// Atualiza o estoque após a venda.
let estoque_restante = estoque_inicial_venda - quantidade_vendida;
console.log("O estoque atual é de " + estoque_restante);

// Calcula quantos produtos sobram depois de preencher as caixas.
let organizacao = estoque_restante % capacidade_caixa_venda;
console.log("Sobraram exatamente: " + organizacao);
