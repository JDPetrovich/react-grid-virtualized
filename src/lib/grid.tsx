import "../tipo-coluna/definir-tipos-padrao"
import * as React from "react";
import { sd } from "../utils/sd";
import { useGridLogic } from "../hooks/use-grid-logic";
import type { IGridRetorno } from "../interfaces/grid-retorno.interface";
import type { IParametros } from "../interfaces/parametros.interface";

const GridContext = React.createContext<IGridRetorno | null>(null);

export function useGrid() {
    const context = React.useContext(GridContext);
    if (!context) throw new Error("Os Componentes da Grid devem ser usados dentro de <Grid />");
    return context;
}

interface GridProps extends IParametros, React.ComponentProps<"div"> { }

function Grid({
    className,
    dados,
    colunas,
    linhasPorPagina,
    alturaLinha,
    fontSize,
    headerFontSize,
    larguraMaxima,
    ...props
}: GridProps) {

    const logic = useGridLogic({
        dados,
        colunas,
        linhasPorPagina,
        alturaLinha,
        fontSize,
        headerFontSize,
        larguraMaxima
    });

    return (
        <GridContext.Provider value={logic}>
            <div
                data-slot="grid-container"
                className={sd(
                    "bg-white flex-1 flex flex-col border rounded-xl shadow-sm min-w-0 mx-auto py-2 px-2 mb-3",
                    className
                )}
                style={{
                    width: logic.larguraFinal,
                    maxWidth: "100%",
                }}
                {...props}
            />
        </GridContext.Provider>
    )
}

function GridButton({ className, variant = "outline", ...props }: any) {
    const variants: any = {
        outline: "border border-gray-200 bg-white hover:bg-gray-50 text-gray-700",
        default: "bg-gray-800 text-white hover:bg-gray-900",
    };

    return (
        <button
            className={sd(
                "inline-flex items-center justify-center rounded-md font-medium transition-colors disabled:opacity-50 h-8 px-3 text-xs",
                variants[variant],
                className
            )}
            {...props}
        />
    );
}

export { Grid, GridButton };