export function validarNumero(valor: any, nomeCampo: string): number {
    if (typeof valor !== 'number') {
        throw new Error(
            `O campo "${nomeCampo}" deve ser um número, recebido: ${typeof valor}`
        );
    }
    
    if (valor <= 0) {
        throw new Error(
            `O campo "${nomeCampo}" deve ser um número positivo, recebido: ${valor}`
        );
    }
    
    if (!Number.isInteger(valor)) {
        throw new Error(
            `O campo "${nomeCampo}" deve ser um número inteiro, recebido: ${valor}`
        );
    }
    
    return valor;
}