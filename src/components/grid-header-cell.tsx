import * as React from "react";
import { sd } from "../utils/sd";
import type { IColuna } from "../interfaces/coluna.interface";
import { ArrowUp, ArrowDown, ArrowUpDown } from "lucide-react";

export interface GridHeaderCellProps {
    coluna: IColuna;
    ordenacao?: "asc" | "desc" | null;
    onClick?: () => void;
    className?: string;
    style?: React.CSSProperties;
    headerFontSize?: number;
}

export function GridHeaderCell({
    coluna,
    ordenacao,
    onClick,
    className,
    style,
    headerFontSize
}: GridHeaderCellProps) {
    return (
        <div
            onClick={onClick}
            className={sd(
                "bg-gray-100 text-gray-700 font-bold whitespace-nowrap select-none p-3 cursor-pointer flex items-center",
                className
            )}
            title={coluna.descricao || coluna.titulo}
            style={{ fontSize: headerFontSize, ...style }}
        >
            <span>{coluna.titulo}</span>

            <span className="ml-2 flex items-center">
                {ordenacao === "asc" && <ArrowUp size={14} />}
                {ordenacao === "desc" && <ArrowDown size={14} />}
                {!ordenacao && <ArrowUpDown size={14} className="opacity-40" />}
            </span>
        </div>
    );
}
