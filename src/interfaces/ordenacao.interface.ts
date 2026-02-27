export type Ordem = "asc" | "desc" | null;

export interface IOrdenacao {
    campo: string;
    ordem: Ordem;
}