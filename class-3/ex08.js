// let [salario, reajuste] = prompt("Salario atual e reajuste:").trim().split(" ");
let salario = Number(prompt("Salário atual em R$: "));
let reajuste = Number(prompt("Reajuste: "));
const precoReajuste = salario * (reajuste / 100);
const novoSalario = salario + precoReajuste;
alert(`Reajuste: R$ ${precoReajuste}\nNovo salario: R$ ${novoSalario}\n`);