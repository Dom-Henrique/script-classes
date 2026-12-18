const alunos = [];
const aluno = {
    nome: "Dom Henrique    ",
    idade: 19,
    curso: "ADS"
}
aluno.nome = aluno.nome.trim().toUpperCase();
alunos.push(aluno);
function cadastrarAluno(nome, idade, curso) {
    const obj = {
        nome: nome.trim().toUpperCase(),
        idade: Number(idade),
        curso: curso
    };
    alunos.push(obj);
    console.log("Adicionado!\n");
}
// alunoOBJ.nome = alunoOBJ.nome.trim().toUpperCase();
// alunos.push(alunoOBJ);

function exibirAlunos() {
    alunos.forEach(x => {
        console.log(`${x.nome} (${x.idade} anos) - ${x.curso}`);
    });
}
// console.log(nomesAlunos)
// pra mostrar so o nome
// nomesAlunos(alunos, "ADS");
function cursoEspecifico(lista, curso) {
    const alunos_do_curso = lista.filter(x => x.curso == curso);
    if (alunos_do_curso.length == 0) return "Lamentamos, mas não há ninguém com este curso.";
    console.log(`Alunos do curso de ${curso}:`)
    alunos_do_curso.forEach(x => {
        console.log(`- ${x.nome}`);
    })
}
const alunosADS = alunos.filter(x => {
    return x.curso === "ADS";
})

cadastrarAluno("John Lennon", 42, "Sistemas da Informação");
console.log("========================================")
exibirAlunos();
console.log("========================================")
cursoEspecifico(alunos, "ADS");
console.log("========================================")
const dadosJSON = JSON.stringify(alunos);
const alunosRecuperados = JSON.parse(dadosJSON);
console.log(dadosJSON)
console.log("========================================")
console.log(alunosRecuperados)
