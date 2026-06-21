const readline = require('readline-sync');
const numero = Number(readline.question("Digite um numero para a contagem: "));
for (let i = numero; i >= 1; i--) {
    console.log(i);
}