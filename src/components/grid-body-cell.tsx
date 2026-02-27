import * as React from "react";
import { sd } from "../utils/sd";
import type { IColuna } from "../interfaces/coluna.interface";
import { pegarTipoColuna } from "../tipo-coluna/tipo-coluna";

export interface GridBodyCellProps {
    coluna: IColuna;
    valor: any;
    style?: React.CSSProperties;
    className?: string;
    fontSize?: number;
}

export function GridBodyCell({
    coluna,
    valor,
    style,
    className,
    fontSize,
}: GridBodyCellProps) {
    const colunaTipo = pegarTipoColuna(coluna.tipo);
    const formatoColuna = colunaTipo.format(valor, coluna);

    if (colunaTipo.render) {
        return colunaTipo.render({
            value: valor,
            formatoColuna,
            coluna,
            className: sd(colunaTipo.className, className),
            style,
            fontSize,
        });
    }

    const truncar = colunaTipo.truncate !== false;

    return (
        <div
            className={sd(
                "h-full px-4 flex items-center text-gray-600 bg-white",
                colunaTipo.className,
                className
            )}
            style={{ fontSize, ...style }}
        >
            <span
                className={sd(
                    
                    truncar && "truncate",
                    !truncar && "whitespace-nowrap"
                )}
                title={formatoColuna}
            >
                {formatoColuna}
            </span>
        </div>
    );
}