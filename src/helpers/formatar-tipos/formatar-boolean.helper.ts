export function formatarBoolean(valor: any): string {
    if (typeof valor === 'boolean') {
        return valor ? 'true' : 'false';
    }
    
    const strLower = String(valor).toLowerCase();
    if (strLower === 'true' || strLower === '1' || strLower === 'sim') {
        return 'true';
    }
    if (strLower === 'false' || strLower === '0' || strLower === 'não') {
        return 'false';
    }
    
    return String(valor);
}
