export function validarArray(valor: any, nomeCampo: string): any[] {
    if (!Array.isArray(valor)) {
        throw new Error(`O campo "${nomeCampo}" deve ser um array.`);
    }
    return valor;
}