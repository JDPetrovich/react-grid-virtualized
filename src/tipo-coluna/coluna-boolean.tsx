import { formatarBoolean } from "../helpers/formatar-tipos/formatar-boolean.helper";
import type { ITipoColuna } from "../interfaces/tipo-coluna.interface";
import { sd } from "../utils/sd";

export const colunaBoolean: ITipoColuna = {
    format: formatarBoolean,
    className: "coluna-boolean justify-center",
    truncate: false,

    render: ({ formatoColuna, className, style, fontSize }) => {
         const ativo = formatoColuna === "true";

        return (
            <div
                className={sd(
                    "h-full px-4 flex items-center justify-center ",
                    className
                )}
                style={{ fontSize, ...style }}
            >
                <div
                    className={sd(
                        "w-10 h-5 rounded-full relative transition-colors duration-200",
                        ativo ? "bg-blue-600" : "bg-gray-300"
                    )}
                >
                    <div
                        className={sd(
                            "w-4 h-4 bg-white rounded-full absolute top-0.5 transition-transform duration-200",
                            ativo ? "translate-x-5" : "translate-x-1"
                        )}
                    />
                </div>
            </div>
        );
    },
};
