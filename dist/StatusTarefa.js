"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var StatusTarefa;
(function (StatusTarefa) {
    StatusTarefa["Pendente"] = "PENDENTE";
    StatusTarefa["EmAndamento"] = "EM_ANDAMENTO";
    StatusTarefa["Concluido"] = "CONCLUIDA";
})(StatusTarefa || (StatusTarefa = {}));
const minhaTarefa = {
    id: 1,
    descricao: "Top",
    status: StatusTarefa.Concluido
};
console.log(minhaTarefa);
