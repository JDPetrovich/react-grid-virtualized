export function normalizarValor(valor: any): string {
    if (valor === null || valor === undefined) {
        return "";
    }
    return String(valor);
}
