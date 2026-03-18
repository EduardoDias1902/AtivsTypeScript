type Categoria = "Eletronicos"|"Livros"|"Vestuario"

interface Produto{
    id: number,
    nome:string,
    preco:number,
    categoria:Categoria,
    estoque:number,
    desconto?:number
}
interface itemCarrinho{
    produto:Produto,
    quantidade:number
}

let carrinho: itemCarrinho[]=[]

function adicionarAoCarrinho(produto:Produto,quantidade:number = 1){
    if (produto.estoque==0 || quantidade > produto.estoque ){
        throw new Error("Quantidade ultrapassa o estoque");
    }else{
        carrinho.push({produto,quantidade});
    }
}

function calcularTotal(carrinho:itemCarrinho[],produto:Produto):number{
    let soma:number=0.0
    carrinho.forEach(item => {
soma +=(produto.desconto != undefined ? produto.preco - produto.desconto : produto.preco)
        *item.quantidade
    });
    return soma;
}

const produto1: Produto ={
        id:1,
        nome:"Monitor 4K",
        preco:2000,
        categoria:"Eletronicos",
        estoque:5
}

const produto2: Produto ={
    id:2,
    nome:"Livro Clean Code",
    preco:100,
    categoria:"Livros",
    estoque:10,
    desconto:15
}

const produto3: Produto ={
    id:3,
    nome:"Teclado mecânico",
    preco:500,
    categoria:"Eletronicos",
    estoque:0
}

