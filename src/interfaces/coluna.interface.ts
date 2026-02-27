export interface IColuna {
    titulo: string;
    campo: string;
    tipo?: 'texto' | 'boolean' | 'data' | 'moeda' | string;
    descricao?: string;
    largura?: number;
    ordenavel?: boolean;
}