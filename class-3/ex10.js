const nomeAluno = prompt("Nome:");
let nota1 = Number(prompt("Primeira nota:"));
let nota2 = Number(prompt("Segunda nota:"));

const media = (nota1 + nota2) / 2;
const aprovado = media >= 7; // vai dar true ou false, fica mais facil de usar
const status = aprovado ? "Aprovado" : "Recuperação";

const exibirResultado = confirm(
  `${nomeAluno}, sua média foi ${media.toFixed(1)} (${statusTexto}). Deseja exibir o boletim final?`
);

if (exibirResultado) {
  alert(
    `=== BOLETIM - SUAP ===\n` +
    `Aluno(a): ${nomeAluno}\n` +
    `Nota 1: ${nota1}\n` +
    `Nota 2: ${nota2}\n` +
    `Média: ${media.toFixed(1)}\n` +
    `Situação: ${statusTexto}`
  );
} else {
  alert("Boletim ocultado a seu pedido. Se achar que isso é um erro, fale com Janderson.");
}