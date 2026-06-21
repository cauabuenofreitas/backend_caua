const readline = require('readline-sync');
const limite = Number(readline.question("Somar os pares ate qual numero? (Padrao: 50): ") || 50);
let soma = 0;
for (let i = 1; i <= limite; i++) {
    if (i % 2 === 0) {
        soma += i;
    }
}
console.log(`A soma de todos os números pares de 1 a ${limite} é: ${soma}`);