/*
Escreva a função gerarUsuario(nomeCompleto), que cria um
nome de usuário: remove os espaços das pontas, converte
para minúsculas e troca os espaços entre os nomes por
pontos. Encadeie os métodos trim(), toLowerCase(), split() e
join().
*/

function gerarUsuario(nomeCompleto) {
  let nomeUser = nomeCompleto.trim();
  return nomeUser.split(/\s+/).join(".").toLowerCase()
}
console.log(gerarUsuario("Dom Henrique"))
console.log(gerarUsuario("João Henrique"))
console.log(gerarUsuario("John Lennon"))
console.log(gerarUsuario("  Maria Clara Souza "))
console.log(gerarUsuario("JOÃO LIMA"))
/*
o senhor acredita que eu morria e nao sabia que regex era nativo do js?
eu perdi uma questao da cwi de graça por conta disso, MDS
*/