// pra usar um prompt de uma so vez, uso uma lista de elementos e depois separo o texto com o split
// let [name, age, degree, city] = prompt("Name, age. degree and city: ").trim().split(',');
let nome = prompt("Nome: ");
let idade = Number(prompt("Idade: "));
let curso = prompt("Curso: ");
let cidade = prompt("Cidade: ");
alert(`Nome: ${nome}\nIdade: ${idade}\nCurso: ${curso}\nCidade: ${cidade}`);