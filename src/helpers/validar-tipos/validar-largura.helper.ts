export function validarLarguraMaxima(valor: unknown): string {
    if (typeof valor === "number" && !isNaN(valor)) {
        return `${valor}%`;
    }

    if (typeof valor === "string" && valor.trim() !== "") {
        return valor;
    }

    return "1200px";
}
