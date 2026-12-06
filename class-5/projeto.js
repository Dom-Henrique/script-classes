const alunos = [];
const alunoOBJ= {
    nome: "Dom Henrique    ",
    idade: 19,
    curso: "ADS"
}
alunoOBJ.nome = alunoOBJ.nome.trim().toUpperCase();
alunos.push(alunoOBJ);
function cadastrarAluno(nome, idade, curso){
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

function mostrarAlunos() {
    alunos.forEach(x => {
        console.log(`${x.nome} (${x.idade} anos) - ${x.curso}`);
    });
}
// console.log(nomesAlunos)
// pra mostrar so o nome
// nomesAlunos(alunos, "ADS");
function cursoEspecifico(lista, curso){
    const alunos_do_curso = lista.filter(x => x.curso == curso);
    if (alunos_do_curso.length==0) return "Lamentamos, mas não há ninguém com este curso.";
    console.log(`Alunos do curso de ${curso}:`)
    alunos_do_curso.forEach(x => {
        console.log(`- ${x.nome}`);
    })
}
function transformarEmJSON(alunos){
    return JSON.stringify(alunos);
}
function retomarJSON(JSONcriado){
    return JSON.parse(JSONcriado);
}
cadastrarAluno("John Lennon", 42, "Sistemas da Informação");
mostrarAlunos();
cursoEspecifico(alunos, "ADS");
const Objetozin = transformarEmJSON(alunos);
const JSONzin = retomarJSON(Objetozin);
console.log(Objetozin)
console.log(JSONzin)