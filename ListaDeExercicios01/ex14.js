const readline = require('readline-sync');
function reverter(array) {
    const novoArray = [];
    for (let i = array.length - 1; i >= 0; i--) {
        novoArray.push(array[i]);
    }
    return novoArray;
}
const itens = [];
console.log("Vamos criar um array de 5 itens para reverter:");
for (let i = 1; i <= 5; i++) {
    itens.push(readline.question(`Digite o item ${i}: `));
}
console.log("\nArray original:", itens);
console.log("Array invertido:", reverter(itens));