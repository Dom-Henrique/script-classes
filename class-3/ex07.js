// let [name, age, degree] = prompt("Name, age, degree").trim().split(" ");
let nome = prompt("Nome: ");
let idade = Number(prompt("Idade: "));
let curso = prompt("Curso: ");
let confirmado = confirm("Quer confirmar?");
if (confirmado) alert(`Nome: ${nome}\nIdade: ${idade}\nCurso: ${curso}\n`);
else alert("Dados não confirmados. Lamentamos.");