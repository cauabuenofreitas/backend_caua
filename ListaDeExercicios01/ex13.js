const readline = require('readline-sync');
function range(inicio, fim) {
    const resultado = [];
    for (let i = inicio; i <= fim; i++) {
        resultado.push(i);
    }
    return resultado;
}
function soma(array) {
    let total = 0;
    for (let num of array) {
        total += num;
    }
    return total;
}
const inicio = Number(readline.question("Digite o inicio do intervalo: "));
const fim = Number(readline.question("Digite o fim do intervalo: "));
const numeros = range(inicio, fim);
console.log(`Array gerado: [${numeros}]`);
console.log(`Soma dos elementos: ${soma(numeros)}`);