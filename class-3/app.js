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
console.log(`
Nome: ${estudante.nome}
Idade: ${estudante.idade}
Curso: ${estudante.curso}
Faculdade: ${estudante.faculdade}
País: ${estudante.country}
Ano de ingresso: ${estudante.ano}
Semestre atual: ${estudante.semestreAtual}
`);
/*
recursos do JS: objetos, variaveis let e const, armazenamento de dados, tipos de dados (numbers, string, etc.)
NODE: a execucao via console.log pelo terminal, ja que no JS preciso de um navegador
*/