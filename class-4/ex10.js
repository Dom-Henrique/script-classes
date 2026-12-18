let numero = Number(prompt("Numero:"));
let string = ""
let pares = 0, impares = 0;
for (let i = 1; i <= numero; i++) {
    if (i % 2 == 0) {
        string += `${i} - par\n`;
        pares += 1;
    }
    else {
        string += `${i} - ímpar\n`;
        impares += 1;
    }
}
string += `--------------------\nPares: ${pares}\nÍmpares: ${impares}\n`
alert(string)