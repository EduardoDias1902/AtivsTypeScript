interface Produtos {
    id: number,
    nome:string,
    preco: number,
    emEstoque: boolean,
    descricao?: string
}

const produto1: Produtos = {
    id:1,
    nome:"Maçã",
    preco:2,
    emEstoque:true,
    descricao:"Muito bom"
};

const produto2 : Produtos = {
    id:2,
    nome:"Banana",
    preco:5,
    emEstoque:false
};