const readline = require('readline-sync');
function calcular(a, b, operacao) {
    return operacao(a, b);
}
const n1 = Number(readline.question("Digite o valor de A: "));
const n2 = Number(readline.question("Digite o valor de B: "));
console.log("\n--- Resultados ---");
console.log(`Soma: ${calcular(n1, n2, (x, y) => x + y)}`);
console.log(`Subtração: ${calcular(n1, n2, (x, y) => x - y)}`);
console.log(`Multiplicação: ${calcular(n1, n2, (x, y) => x * y)}`);