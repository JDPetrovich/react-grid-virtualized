import { normalizarValor } from "../helpers/formatar-tipos/formatar-coluna.helper";
import type { ITipoColuna } from "../interfaces/tipo-coluna.interface";

export const colunaTexto: ITipoColuna = {
    format: (value) => normalizarValor(value),
    className: "coluna-texto",
};
