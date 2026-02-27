
import type { ITipoColuna } from "../interfaces/tipo-coluna.interface";
import { colunaTexto } from "./coluna-texto";

const registrar: Record<string, ITipoColuna> = {
    texto: colunaTexto,
};

export function definirTipoColuna(tipo: string, definicao: ITipoColuna) {
    registrar[tipo] = definicao;
}

export function pegarTipoColuna(tipo?: string): ITipoColuna {
    return registrar[tipo ?? "texto"] ?? registrar.texto;
}

export function tipoColunaExiste(tipo?: string): boolean {
    return !!registrar[tipo ?? "texto"];
}
