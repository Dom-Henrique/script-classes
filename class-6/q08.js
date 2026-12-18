/*
Crie a função de alta ordem aplicarOperacao(a, b, operacao),
que recebe dois números e uma função, e retorna o resultado
de operacao(a, b). Teste passando uma função de soma, uma
de multiplicação e uma arrow function de subtração escrita
diretamente na chamada.
*/
function aplicarOperacao(a, b, operacao) {
  return operacao(a, b);
}
function soma(a, b) {
  return a + b;
}
// function subtracao(a, b) {
//   return a - b;
// }
function multiplicacao(a, b) {
  return a * b;
}
const a = 8, b = 2;
console.log(aplicarOperacao(a, b, soma))
console.log(aplicarOperacao(a, b, multiplicacao))
console.log(aplicarOperacao(a, b, (x, y) => x - y))