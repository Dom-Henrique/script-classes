// let [price, qtd, discount] = prompt("Price, quantity and discount:").trim().split(" ");
let preco = Number(prompt("Preço: "));
let qtd = Number(prompt("Quantidade: "));
let pctDisc = Number(prompt("Percentual de disconto: "));
let subtotal = preco * qtd;
alert(`Subtotal: ${subtotal}\nCom disconto: ${subtotal - (subtotal * (pctDisc / 100))}`)