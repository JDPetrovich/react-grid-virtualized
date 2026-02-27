import * as React from "react"
import { sd } from "../utils/sd";
import { Search } from "lucide-react"
import { useGrid } from "./grid"

function GridHeader({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="grid-header"
            className={sd("flex items-center justify-between p-4 bg-white ", className)}
            {...props}
        />
    )
}

function GridTitle({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="grid-title"
            className={sd("text-lg font-bold text-gray-800 leading-none", className)}
            {...props}
        />
    )
}

function GridAction({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="grid-action"
            className={sd("flex items-center gap-2", className)}
            {...props}
        />
    )
}

function GridBusca({ className, ...props }: React.ComponentProps<"div">) {
    const { busca, setBusca } = useGrid();
    return (
        <div
            data-slot="grid-busca"
            className={sd("flex items-center gap-2 w-full bg-white rounded-xl border border-gray-200 p-2 ", className)}
            {...props}
        >
            <Search className={sd("text-gray-500 w-4 h-4 shrink-0")} />

            <input
                type="text"
                placeholder={"Buscar..."}
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                className={sd("flex-1 border-none focus-visible:ring-0 focus-visible:outline-none text-gray-800 placeholder:text-gray-400 text-sm")}
            />
        </div >
    )
}

export {
    GridHeader,
    GridTitle,
    GridAction,
    GridBusca
}
