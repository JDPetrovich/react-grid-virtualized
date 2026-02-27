import type { IColuna } from "../../interfaces/coluna.interface.js";
import { validarNumero } from "./validar-numeros.helper.js";
import { validarString } from "./validar-strings.helper.js";
import { tipoColunaExiste } from "../../tipo-coluna/tipo-coluna.js";

export default function validarEstruturaColunas(colunas: IColuna[]): IColuna[] {
    const colunasValidadas = colunas.map((col) => {
        const tipo = col.tipo ?? "texto";

        if(!tipoColunaExiste(tipo)){
            throw new Error(`Tipo de coluna inválido: ${tipo}`)
        }

        const retornoValidacao: IColuna = {
            titulo: validarString(col.titulo, 'titulo'),
            campo: validarString(col.campo, 'campo'),
            tipo,
            ...(col.descricao !== undefined && {
                descricao: validarString(col.descricao, 'descricao')
            }),
            ...(col.largura !== undefined && {
                largura: validarNumero(col.largura, 'largura')
            }),
        };
        return retornoValidacao;
    });
    return colunasValidadas;
}