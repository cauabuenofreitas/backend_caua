const readline = require('readline-sync');
const alunos = [];
console.log("--- Cadastro de Notas da Turma ---");
for (let i = 1; i <= 5; i++) {
    const nome = readline.question(`Nome do aluno ${i}: `);
    const nota = Number(readline.question(`Nota do aluno ${i}: `));
    alunos.push({ nome, nota });
}
const boletim = alunos.map(aluno => ({
    ...aluno,
    situacao: aluno.nota >= 7 ? "Aprovado" : "Reprovado"
}));
console.log("\n--- Boletim Final ---");
console.log(boletim);
const aprovados = boletim.filter(aluno => aluno.situacao === "Aprovado");
console.log(`\nQuantidade de aprovados: ${aprovados.length}`);
const somaNotas = alunos.reduce((acumulador, aluno) => acumulador + aluno.nota, 0);
const mediaGeral = somaNotas / alunos.length;
console.log(`Média geral da turma: ${mediaGeral.toFixed(2)}`);