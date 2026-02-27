import type { IColuna } from "../interfaces/coluna.interface";
import { pegarTipoColuna } from "../tipo-coluna/tipo-coluna";

let canvas: HTMLCanvasElement | null = null;

function medirTexto(
    texto: string,
    fontSize: number,
    fontFamily: string = "Inter, sans-serif",
    fontWeight: number | string = 400
): number {
    if (!canvas) {
        canvas = document.createElement("canvas");
    }

    const ctx = canvas.getContext("2d")!;
    ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;

    return ctx.measureText(texto).width;
}

export function calcularLargurasColunas(dados: any[], colunas: IColuna[], limite: number, fontSize: number, headerFontSize: number): number[] {
    return colunas.map(col => {
        const tipoColuna = pegarTipoColuna(col.tipo)

        let maiorLargura = medirTexto(col.titulo, headerFontSize, "Inter, sans-serif", 600);

        dados.slice(0, limite).forEach(item => {
            const valor = item[col.campo];
            const valorFormatado = tipoColuna.format(valor, col);
            const larguraValor = medirTexto(String(valorFormatado ?? ""), fontSize);
            if (larguraValor > maiorLargura) {
                maiorLargura = larguraValor;
            }
        });
        return Math.max(maiorLargura + 38, 100)
    })
}