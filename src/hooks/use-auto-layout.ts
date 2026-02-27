import { useMemo } from "react";
import { calcularLargurasColunas } from "../helpers/calcular-largura-colunas.helper";
import type { IColuna } from "../interfaces/coluna.interface";
import { getlarguraScroll } from "../helpers/calcular-largura-scroll.helper";

interface IAutoLayoutProps {
    dados: any[];
    colunas: IColuna[];
    limite: number;
    fontSize: number;
    headerFontSize: number;
}

export function useAutoLayoutVirtual({ dados, colunas, limite, fontSize, headerFontSize }: IAutoLayoutProps) {
    const scrollbarSize = useMemo(() => getlarguraScroll(), [])
    const { larguras, larguraTotalConteudo } = useMemo(() => {
        const calculadas = calcularLargurasColunas(dados, colunas, limite, fontSize, headerFontSize);
        const total = calculadas.reduce((a, b) => a + b, 0);
        return { larguras: calculadas, larguraTotalConteudo: total };
    }, [dados, colunas, limite, fontSize, headerFontSize]);

    return {
        larguras,
        larguraTotalConteudo,
        scrollbarSize,
    };
}
