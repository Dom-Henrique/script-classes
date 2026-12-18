let value1 = Number(prompt("Primeiro número: "))
let value2 = Number(prompt("Segundo número: "))
// value1 = Number(value1);
// value2 = Number(value2);
let sum = value1 + value2;
let dif = value1 - value2;
let produto = value1 * value2;
let div = value2 !== 0 ? value1 / value2 : "Não pode divisão por zero!\n";
// acredito que se usassemos um NaN funcionaria tmb
let rest = value2 !== 0 ? value1 % value2 : "Não pode divisão por zero!\n";
let pow = value1 ** value2;
alert(`Soma: ${sum}\nDiferença: ${dif}\nProduto: ${produto}\nDivisão: ${div}\nResto: ${rest}\nPotência: ${pow}\n`);