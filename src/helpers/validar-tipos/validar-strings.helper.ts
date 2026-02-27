export function validarString(valor: any, nomeCampo: string): string {
    if (typeof valor !== 'string' || valor.trim() === '') {
        throw new Error(`O campo "${nomeCampo}" é obrigatório e deve ser uma string válida.`);
    }
    return valor;
}