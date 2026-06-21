const readline = require('readline-sync');
function min(a, b) {
    return a < b ? a : b;
}
const num1 = Number(readline.question("Digite o primeiro numero: "));
const num2 = Number(readline.question("Digite o segundo numero: "));
console.log(`O menor numero digitado foi: ${min(num1, num2)}`);