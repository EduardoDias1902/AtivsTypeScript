enum StatusTarefa{
    Pendente = "PENDENTE",
    EmAndamento = "EM_ANDAMENTO",
    Concluido = "CONCLUIDA"
}

interface Tarefa{
    id:number,
    descricao:string,
    status:StatusTarefa
}

const minhaTarefa : Tarefa ={
    id:1,
    descricao:"Top",
    status:StatusTarefa.Concluido
}

console.log(minhaTarefa)