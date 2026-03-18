"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let carrinho = [];
function adicionarAoCarrinho(produto, quantidade = 1) {
    if (produto.estoque == 0 || quantidade > produto.estoque) {
        throw new Error("Quantidade ultrapassa o estoque");
    }
    else {
        carrinho.push({ produto, quantidade });
    }
}
function calcularTotal(carrinho, produto) {
    let soma = 0.0;
    carrinho.forEach(item => {
        soma += (produto.desconto != undefined ? produto.preco - produto.desconto : produto.preco)
            * item.quantidade;
    });
    return soma;
}
const produto1 = {
    id: 1,
    nome: "Monitor 4K",
    preco: 2000,
    categoria: "Eletronicos",
    estoque: 5
};
const produto2 = {
    id: 2,
    nome: "Livro Clean Code",
    preco: 100,
    categoria: "Livros",
    estoque: 10,
    desconto: 15
};
const produto3 = {
    id: 3,
    nome: "Teclado mecânico",
    preco: 500,
    categoria: "Eletronicos",
    estoque: 0
};
