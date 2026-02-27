import type { ITipoColuna } from "../interfaces/tipo-coluna.interface";
import { formatarData } from "../helpers/formatar-tipos/formatar-data.helper";

export const colunaData: ITipoColuna = {
    format: (value) => formatarData(value),
    className: "coluna-data",
    truncate: false,
};
