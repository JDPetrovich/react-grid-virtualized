import type { IColuna } from "./coluna.interface";

export interface IParametros {
    dados: any[];
    colunas: IColuna[];
    linhasPorPagina?: number;
    alturaLinha?: number;
    fontSize?: number;
    headerFontSize?: number;
    larguraMaxima?: number | string;
    busca?: string;
}
