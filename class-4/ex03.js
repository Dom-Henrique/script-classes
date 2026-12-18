// let [vendasMes, metaEstabelecida] = prompt("Vendas por mês e meta estabelecida: ").join(" ");
let vendasMes = Number(prompt("Valor vendido no mês (R$):"));
let metaEstabelecida = Number(prompt("Meta do mês (R$):"));
let diferenca = Math.abs(metaEstabelecida - vendasMes);
// aq eu usei um abs pra tirar o modulo e nao ter problema com sinal
let atingiu = vendasMes >= metaEstabelecida;
let superou = vendasMes > metaEstabelecida;
let bateuExatamente = vendasMes === metaEstabelecida;
let naoBateu = vendasMes !== metaEstabelecida;
alert(`
Vendido: ${vendasMes} | Meta: ${metaEstabelecida}
Atingiu a meta? ${atingiu}
Superou a meta? ${superou}
Bateu exatamente? ${bateuExatamente}
Diferença: ${diferenca}
`);