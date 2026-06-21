const readline = require('readline-sync');
function podeVotar(idade) {
    return idade >= 16;
}
const interstateIdade = Number(readline.question("Digite a sua idade: "));
if (podeVotar(interstateIdade)) {
    console.log("Você já pode votar!");
} else {
    console.log("Você ainda não pode votar.");
}