// let [name, age, height] = prompt("Name, age and height").trim().split(',');
let nome = prompt("Nome: ");
let idade = prompt("Idade: ");
let altura = Number(prompt("Altura (cm): "));
// posso fazer de duas formas: com ou sem loop
alert(`Nome: ${nome} - ${typeof nome}\nIdade: ${idade} - ${typeof idade}\nAltura: ${altura} - ${typeof altura}\n`);