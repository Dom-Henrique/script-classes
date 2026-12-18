let n1 = Number(prompt("Primeiro número: "));
let n2 = Number(prompt("Segundo número: "));
// let msg;
// n1 = Number(n1);
// n2 = Number(n2);
let maior = n1 > n2 ? a : (b > a ? b : "Iguais");
let menor = n1 < n2 ? a : (b < a ? a : "Iguais");
alert(
    `${n1} é igual a ${n2}? -> ${n1 === n2}\n${n1} é diferente de ${n2}? -> ${n1 !== n2}\nMaior: ${maior}\nMenor: ${menor}\n`
);