import type { ITipoColuna } from "../interfaces/tipo-coluna.interface";

const formatter = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
});

export const colunaMoeda: ITipoColuna = {
    format: (value) => {
        const numero = Number(value);
        if (isNaN(numero)) return "";
        return formatter.format(numero);
    },
    className: "coluna-moeda ",
    truncate: false
};
