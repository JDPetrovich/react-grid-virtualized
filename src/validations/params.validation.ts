
import { validarArray } from "../helpers/validar-tipos/validar-arrays.helper";
import validarEstruturaColunas from "../helpers/validar-tipos/validar-colunas.helper";
import { validarLarguraMaxima } from "../helpers/validar-tipos/validar-largura.helper";
import { validarNumero } from "../helpers/validar-tipos/validar-numeros.helper";
import type { IParametros } from "../interfaces/parametros.interface";

export default function GridParamsValidation(params: IParametros) {
    const colunasValidas = validarArray(params.colunas, 'colunas');
    const dadosValidos = validarArray(params.dados, 'dados');

    return {
        dados: dadosValidos,
        colunas: validarEstruturaColunas(colunasValidas),

        linhasPorPagina: validarNumero(params.linhasPorPagina ?? 100, 'linhasPorPagina'),
        alturaLinha: validarNumero(params.alturaLinha ?? 44, 'alturaLinha'),
        fontSize: validarNumero(params.fontSize ?? 14, 'fontSize'),
        headerFontSize: validarNumero(params.headerFontSize ?? 16, 'headerFontSize'),

        larguraMaxima: validarLarguraMaxima(params.larguraMaxima)
    };
}
