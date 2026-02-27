import * as React from "react";
import GridParamsValidation from "../validations/params.validation";
import { useAutoLayoutVirtual } from "./use-auto-layout";
import type { IGridRetorno } from "../interfaces/grid-retorno.interface";
import type { IParametros } from "../interfaces/parametros.interface";
import type { IOrdenacao } from "../interfaces/ordenacao.interface";

export function useGridLogic(params: IParametros): IGridRetorno {
    const p = React.useMemo(() => GridParamsValidation(params), [params]);

    const [busca, setBusca] = React.useState("");
    const [pagina, setPagina] = React.useState(1);
    const [ordenacao, setOrdenacao] = React.useState<IOrdenacao | null>(null)

    const { larguras, larguraTotalConteudo, scrollbarSize } = useAutoLayoutVirtual({
        dados: p.dados,
        colunas: p.colunas,
        limite: p.linhasPorPagina,
        fontSize: p.fontSize,
        headerFontSize: p.headerFontSize
    });

    const dadosFiltrados = React.useMemo(() => {
        if (!busca) return p.dados;
        const buscaLower = busca.toLowerCase();
        return p.dados.filter((item) =>
            p.colunas.some((col) =>
                String(item[col.campo] || "").toLowerCase().includes(buscaLower)
            )
        );
    }, [p.dados, busca, p.colunas]);

    const dadosOrdenados = React.useMemo(() => {
        if (!ordenacao) return dadosFiltrados;

        const { campo, ordem } = ordenacao;

        return [...dadosFiltrados].sort((registroA, registroB) => {
            const valorA = registroA[campo];
            const valorB = registroB[campo];

            if (valorA == null && valorB == null) return 0;
            if (valorA == null) return 1;
            if (valorB == null) return -1;

            if (typeof valorA === "number" && typeof valorB === "number") {
                return ordem === "asc"
                    ? valorA - valorB
                    : valorB - valorA;
            }

            const dataA = valorA instanceof Date ? valorA : new Date(valorA);
            const dataB = valorB instanceof Date ? valorB : new Date(valorB);

            if (!isNaN(dataA.getTime()) && !isNaN(dataB.getTime())) {
                return ordem === "asc"
                    ? dataA.getTime() - dataB.getTime()
                    : dataB.getTime() - dataA.getTime();
            }

            const textoA = String(valorA).toLowerCase();
            const textoB = String(valorB).toLowerCase();

            if (textoA < textoB) return ordem === "asc" ? -1 : 1;
            if (textoA > textoB) return ordem === "asc" ? 1 : -1;
            return 0;
        });
    }, [dadosFiltrados, ordenacao]);


    const LPP = p.linhasPorPagina
    const dadosExibicao = React.useMemo(() => {
        const inicio = (pagina - 1) * LPP;
        return dadosOrdenados.slice(inicio, inicio + LPP);
    }, [dadosOrdenados, pagina, LPP]);

    const totalPaginas = Math.ceil(dadosFiltrados.length / LPP);

    React.useEffect(() => {
        setPagina(1);
    }, [busca]);

    const larguraFinal = React.useMemo(() => {
        return `min(${larguraTotalConteudo}px, ${p.larguraMaxima})`;
    }, [larguraTotalConteudo, p.larguraMaxima]);

    return {
        dadosExibicao,
        totalGeral: dadosFiltrados.length,
        pagina,
        setPagina,
        totalPaginas,
        busca,
        setBusca,
        larguras,
        larguraTotalConteudo,
        larguraFinal,
        colunas: p.colunas,
        alturaLinha: p.alturaLinha,
        fontSize: p.fontSize,
        headerFontSize: p.headerFontSize,
        lpp: p.linhasPorPagina,
        scrollbarSize,
        ordenacao,
        setOrdenacao
    };
}
