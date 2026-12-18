let total = 47, itensCaixa = 6, dimensao = 4;
let caixas = Math.floor(total / itensCaixa)
let sobra = total % itensCaixa;
let posDeposito = Math.pow(dimensao, 3);
// aqui usa potencia de 3 pq conta andares, corredores e prateleiras
console.log(`
Itens: ${total}
Caixas completas: ${caixas}
Itens sobrando: ${sobra}
Posições no depósito: ${posDeposito}
`)