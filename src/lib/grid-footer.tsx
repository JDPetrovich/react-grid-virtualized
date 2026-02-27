import * as React from "react"
import { sd } from "../utils/sd";
import { useGrid } from "./grid"
import { GridButton } from "./grid"

function GridFooter({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="grid-footer"
            className={sd("flex items-center justify-between p-4 bg-white text-sm font-semibold flex-none", className)}
            {...props}
        />
    )
}

function GridTotal({ className, ...props }: React.ComponentProps<"div">) {
    const { totalGeral } = useGrid();
    return (
        <div className={sd("text-gray-600", className)} {...props}>
            Total: {totalGeral}
        </div>
    )
}

function GridPagination({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="grid-pagination"
            className={sd("flex items-center gap-1", className)}
            {...props}
        />
    )
}

function GridPaginationPrevious({ className, ...props }: React.ComponentProps<"button">) {
    const { pagina, setPagina } = useGrid();
    return (
        <GridButton
            variant="outline"
            onClick={() => setPagina(Math.max(1, pagina - 1))}
            disabled={pagina === 1}
            className={className}
            {...props}
        >
            Anterior
        </GridButton>
    )
}

function GridPaginationNext({ className, ...props }: React.ComponentProps<"button">) {
    const { pagina, totalPaginas, setPagina } = useGrid();
    return (
        <GridButton
            variant="outline"
            onClick={() => setPagina(Math.min(totalPaginas, pagina + 1))}
            disabled={pagina === totalPaginas}
            className={className}
            {...props}
        >
            Próximo
        </GridButton>
    )
}

function GridPaginationPage({ className, ...props }: React.ComponentProps<"button">) {
    const { pagina } = useGrid();
    return (
        <GridButton
            variant="default"
            className={className}
            {...props}
        >
            {pagina}
        </GridButton>
    )
}

export {
    GridFooter,
    GridTotal,
    GridPagination,
    GridPaginationPrevious,
    GridPaginationNext,
    GridPaginationPage
}