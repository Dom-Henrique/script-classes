let numero = Number(prompt("Numero:"));
let result = `Tabuada do ${numero}\n`;
for (let i = 1; i <= 10; i++) {
    result += `${numero} x ${i} = ${numero * i}\n`;
}
alert(result);