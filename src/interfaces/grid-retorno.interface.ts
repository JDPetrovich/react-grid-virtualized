import type { IColuna } from "./coluna.interface";
import type { IOrdenacao } from "./ordenacao.interface";

export interface IGridRetorno {
    dadosExibicao: any[];
    totalGeral: number;
    pagina: number;
    setPagina: (pagina: number) => void;
    totalPaginas: number;
    busca: string;
    setBusca: (busca: string) => void;
    larguras: number[];
    larguraTotalConteudo: number;
    larguraFinal: string;
    colunas: IColuna[];
    alturaLinha: number;
    fontSize: number;
    headerFontSize: number;
    lpp: number;
    scrollbarSize: number;
    ordenacao: IOrdenacao | null;
    setOrdenacao: React.Dispatch<React.SetStateAction<IOrdenacao | null>>;
}