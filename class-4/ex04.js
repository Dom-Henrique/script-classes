let idade = 10;
let possuiConvite = false;
if (idade >= 18 && possuiConvite === true) console.log("Entrada permitida")
else if (possuiConvite === false) console.log("Entrada negada. Motivo: não possui convite")
else if (idade < 18) console.log("Entrada negada. Motivo: menor de idade")
else if (idade < 18 && possuiConvite === false) console.log("Entrada negada. Não tem convite tampouco é maior de 18 anos.")
// aq eu tambem poderia ter usado uma funcao, mas nao sei se o exercicio queria isso, ent nao usei