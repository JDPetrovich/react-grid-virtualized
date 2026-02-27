/* import * as React from "react";
import { sd } from "@/pages/teste/utils/sd";
import type { IColuna } from "../interfaces/coluna.interface";
import { formatarValorColuna, obterClasseColuna } from "../helpers/formatar-tipos/formatar-coluna.helper";
import { formatarBoolean } from "../helpers/formatar-tipos/formatar-boolean.helper";

interface GridCellRendererProps {
    coluna: IColuna;
    valor: any;
    style?: React.CSSProperties;
    className?: string;
    fontSize?: number;
}

export function GridCellRenderer({
    coluna,
    valor,
    style,
    className,
    fontSize = 14,
}: GridCellRendererProps) {
    const valorFormatado = formatarValorColuna(valor, coluna);
    const classeColuna = obterClasseColuna(coluna);

    if (coluna.tipo === 'boolean') {
        const isChecked = formatarBoolean(valor) === 'true';
        return (
            <div
                className={sd(
                    "flex items-center justify-center w-full h-full bg-white text-gray-600",
                    classeColuna,
                    className
                )}
                style={{ fontSize, ...style }}
            >
                <input
                    type="checkbox"
                    checked={isChecked}
                    disabled
                    className="w-4 h-4 cursor-pointer"
                />
            </div>
        )
    }

    return (
        <div
            className={sd(
                "h-full flex items-center px-4 overflow-hidden text-gray-600 bg-white",
                classeColuna,
                className
            )}
            style={{ fontSize, ...style }}
        >
            <span className="truncate w-full" title={valorFormatado}>
                {valorFormatado}
            </span>
        </div>

    );
}

interface Props {
    coluna: IColuna;
    className?: string;
    style?: React.CSSProperties;
}

export function GridHeaderRenderer({ coluna, className, style }: Props) {
    return (
        <div
            className={sd(
                "bg-gray-100 text-gray-700 font-bold whitespace-nowrap select-none p-3",
                className
            )}
            title={coluna.descricao || coluna.titulo}
            style={style}
        >
            {coluna.titulo}
        </div>
    )
}
 */