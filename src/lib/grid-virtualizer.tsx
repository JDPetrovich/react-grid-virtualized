import * as React from "react"
import { sd } from "../utils/sd";
import { AutoSizer, Grid, type GridCellProps } from "react-virtualized"
import { GridBodyCell } from "../components/grid-body-cell"
import { GridHeaderCell } from "../components/grid-header-cell"
import { useGrid } from "./grid"

type LayoutProps = {
    width?: number
    height?: number
    headerGridRef?: React.RefObject<Grid>
}

type BaseProps = {
    className?: string
}
type GridContentProps = {
    className?: string
    children: React.ReactNode
}

export function GridContent({ className, children }: GridContentProps) {
    const headerGridRef = React.useRef<Grid>(null)

    return (
        <div
            className={sd(
                "flex-1 min-h-0 overflow-hidden rounded-xl border border-slate-200 shadow-sm",
                className
            )}
        >
            <AutoSizer>
                {({ width, height }) => (
                    <div style={{ width, height }}>
                        {React.Children.map(children, child => {
                            if (!React.isValidElement(child)) return child
                            return React.cloneElement(child, {
                                width,
                                height,
                                headerGridRef,
                            } as LayoutProps)
                        })}
                    </div>
                )}
            </AutoSizer>
        </div>
    )
}

export function GridContentHeader({
    className,
    width = 0,
    headerGridRef,
}: BaseProps & LayoutProps) {
    const {
        colunas,
        larguras,
        alturaLinha,
        scrollbarSize,
        headerFontSize,
        ordenacao,
        setOrdenacao,
    } = useGrid()

    const alternarOrdenacao = (campo: string) => {
        console.log("foi")
        setOrdenacao((atual) => {
            if (!atual || atual.campo !== campo) {
                return { campo, ordem: "asc" }
            }
            if (atual.ordem === "asc") {
                return { campo, ordem: "desc" }
            }
            return null
        })
    }

    return (
        <div className={sd("flex w-full", className)}>
            <Grid
                ref={headerGridRef}
                className="grid-header"
                columnCount={colunas.length}
                columnWidth={({ index }) => larguras[index]}
                height={alturaLinha}
                rowCount={1}
                rowHeight={alturaLinha}
                width={width - scrollbarSize}
                cellRenderer={({ columnIndex, key, style }) => {
                    const coluna = colunas[columnIndex]
                    const ordem =
                        ordenacao?.campo === coluna.campo
                            ? ordenacao.ordem
                            : null

                    return (
                        <GridHeaderCell
                            key={key}
                            coluna={coluna}
                            ordenacao={ordem}
                            headerFontSize={headerFontSize}
                            className="h-full w-full"
                            style={style}
                            onClick={() => alternarOrdenacao(coluna.campo)}
                        />
                    )
                }}
                style={{ overflow: "hidden" }}
                containerStyle={{ overflow: "hidden" }}
            />

            <div
                style={{
                    width: scrollbarSize,
                    height: alturaLinha,
                }}
                className={sd("bg-gray-100", className)}
            />
        </div>
    )
}

export function GridContentBody({
    className,
    width = 0,
    height = 0,
    headerGridRef,
}: BaseProps & LayoutProps) {
    const {
        dadosExibicao,
        colunas,
        larguras,
        alturaLinha,
        fontSize,
    } = useGrid()

    const bodyHeight = height - alturaLinha

    const renderCell = React.useCallback(
        ({ columnIndex, rowIndex, key, style }: GridCellProps) => {
            const item = dadosExibicao[rowIndex]
            const coluna = colunas[columnIndex]

            return (
                <GridBodyCell
                    key={key}
                    coluna={coluna}
                    valor={item[coluna.campo]}
                    fontSize={fontSize}
                    className={sd("h-full w-full", className)}
                    style={style}
                />
            )
        },
        [dadosExibicao, colunas, fontSize, className]
    )

    return (
        <Grid
            columnCount={colunas.length}
            columnWidth={({ index }) => larguras[index]}
            height={bodyHeight}
            rowCount={dadosExibicao.length}
            rowHeight={alturaLinha}
            width={width}
            overscanRowCount={5}
            cellRenderer={renderCell}
            onScroll={({ scrollLeft }) => {
                headerGridRef?.current?.scrollToPosition({ scrollLeft })
            }}
        />
    )
}
