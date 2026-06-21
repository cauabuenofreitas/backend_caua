const readline = require('readline-sync');
const produtos = [
    { id: 1, nome: "Teclado Mecânico", preco: 150 },
    { id: 2, nome: "Mouse Gamer", preco: 80 },
    { id: 3, nome: "Monitor 24'", preco: 750 },
    { id: 4, nome: "Mousepad", preco: 40 },
    { id: 5, nome: "Headset", preco: 200 }
];
const idBuscado = Number(readline.question("Digite o ID do produto que deseja buscar (a): ") || 3);
const produtoId = produtos.find(p => p.id === idBuscado);
console.log("\n--- Produto Encontrado ---");
console.log(produtoId || "Produto não encontrado");
const precoMinimo = Number(readline.question("\nFiltrar produtos acima de qual valor? (b) (Padrao: 100): ") || 100);
console.log(produtos.filter(p => p.preco > precoMinimo));
console.log("\n--- Apenas Nomes dos Produtos (c) ---");
console.log(produtos.map(p => p.nome));
console.log("\n--- Catálogo Formatado (d) ---");
produtos.forEach(p => {
    console.log(`Produto: ${p.nome} | Preço: R$ ${p.preco.toFixed(2)}`);
});