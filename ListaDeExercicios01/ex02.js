const readline = require('readline-sync');
const base = Number(readline.question("Digite a base do retangulo: "));
const altura = Number(readline.question("Digite a altura do retangulo: "));
const area = base * altura;
const perimetro = 2 * (base + altura);
console.log(`Área: ${area}`);
console.log(`Perímetro: ${perimetro}`);