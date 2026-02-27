import type * as React from "react";
import type { IColuna } from "../interfaces/coluna.interface";

export interface ITipoColuna {
    format: (value: any, coluna: IColuna) => string;
    render?: (props: {
        value: any;
        formatoColuna: string;
        coluna: IColuna;
        className?: string;
        style?: React.CSSProperties;
        fontSize?: number;
    }) => React.ReactNode;
    truncate?: boolean;
    className?: string;
}
