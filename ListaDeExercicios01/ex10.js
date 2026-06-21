const readline = require('readline-sync');
function contarLetra(texto, letra) {
    let contador = 0;
    for (let i = 0; i < texto.length; i++) {
        if (texto[i] === letra) {
            contador++;
        }
    }
    return contador;
}
const textoUsuario = readline.question("Digite um texto ou palavra: ");
const letraUsuario = readline.question("Digite a letra que deseja contar: ");
const total = contarLetra(textoUsuario, letraUsuario);
console.log(`A letra '${letraUsuario}' aparece ${total} vezes.`);