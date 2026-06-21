const readline = require('readline-sync');
const linhas = Number(readline.question("Digite a altura do triangulo (Padrao: 7): ") || 7);
let linha = "";
for (let i = 1; i <= linhas; i++) {
    linha += "#";
    console.log(linha);
}