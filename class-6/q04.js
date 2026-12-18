/*
Para o array alunos, use: find() para exibir o nome do primeiro
aluno com média menor que 7; some() para verificar se algum
aluno tem média maior ou igual a 9; e every() para verificar se
todos têm média maior ou igual a 7.
*/

alunos = [
    { nome: "Ana", media: 8.5 },
    { nome: "Bruno", media: 6 },
    { nome: "Carla", media: 9 },
    { nome: "Davi", media: 5.5 }
]
const abaixoMedia = alunos.find(x => x.media < 7);
// o find encontra, o every verifica TUDO e o some se algum tiver
const maiorNoventa = alunos.some(x => x.media >= 9);
const superiorMedia = alunos.every(x => x.media >= 7);
console.log(`${abaixoMedia.nome}\n${maiorNoventa}\n${superiorMedia}`)