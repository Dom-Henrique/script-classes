// let [distance, meanConsume, fuelPrice] = prompt("Distance, mean consume, fuelPrice:").trim().split(" ");
let dist = Number(prompt("Distância em km: "));
let consumoMedio = Number(prompt("Consumo médio em km/L: "));
let precoComb = Number(prompt("Preço do combustível em R$: "));
// distance = Number(distance);
// meanConsume = Number(meanConsume);
// fuelPrice = Number(fuelPrice);
let litrosEstimados = dist / consumoMedio;
let custoViagem = litrosEstimados * precoComb;
// pra deixar tudo mais organizado e bonito, posso usar um toFixed aq pra deixar com 2 casas decimais
alert(`Combustível necessário: ${litrosEstimados.toFixed(2)} L\nCusto da viagem: R$ ${custoViagem.toFixed(2)}\n`)
