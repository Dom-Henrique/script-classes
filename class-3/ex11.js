let notas = [85, 87, 90, 100];
let cargaHorariaTotal = 80;
let aulasAssistidas = 68;
const estudante = {
    nome: "Dom",
    idade: 19,
    curso: "Análise e Desenvolvimento de Sistemas",
    faculdade: "IFPB - Campus Cajazeiras",
    // cidade: "São João do Rio do Peixe",
    country: "Império Brazileiro",
    // coloquei country pq país poderia confundir com pais
    ano: 2026,
    // CRE: 89.87,
    semestreAtual: 2
}
const nomeFormatado = estudante.nome.toUpperCase();
const cre = (notas[0] + notas[1] + notas[2] + notas[3]) / notas.length;
const frequenciaPct = (aulasAssistidas / cargaHorariaTotal) * 100;
const situacao = cre >= 7 && frequenciaPct >= 75 ? "APROVADO" : "REPROVADO";

console.log(`
====================
RELATÓRIO - SUAP (${estudante.curso.toUpperCase()})
====================
Nome: ${nomeFormatado}
Idade: ${estudante.idade}
Curso: ${estudante.curso} - ${estudante.faculdade}
CRE: ${cre};
Frequência: ${frequenciaPct}
Situação: ${situacao}
    `)