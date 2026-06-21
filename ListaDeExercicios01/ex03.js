const readline = require('readline-sync');
const numero = Number(readline.question("Digite um numero: "));
const resultado = numero % 2 === 0 ? "par" : "impar";
console.log(`O número ${numero} é ${resultado}.`);