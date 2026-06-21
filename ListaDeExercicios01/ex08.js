const readline = require('readline-sync');
const entrada = readline.question("Digite o tamanho do tabuleiro (ex: 8 para 8x8): ");
const tamanho = entrada === "" ? 8 : Number(entrada);
let tabuleiro = "";
for (let linha = 0; linha < tamanho; linha++) {
    for (let coluna = 0; coluna < tamanho; column++) {
        if ((linha + coluna) % 2 === 0) {
            tabuleiro += " ";
        } else {
            tabuleiro += "#";
        }
    }
    tabuleiro += "\n";
}
console.log(tabuleiro);