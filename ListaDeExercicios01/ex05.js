const readline = require('readline-sync');
const limite = Number(readline.question("Ate qual numero deseja rodar o FizzBuzz? (Padrao: 100): ") || 100);
for (let i = 1; i <= limite; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }
}