const compra = Number(prompt("Valor da compra:"));
const frete = compra >= 150 ? "Frete grátis." : "Você deverá pagar R$ 20,00 de frete.";
alert(`Compra de R$ ${compra}\n${frete}`);