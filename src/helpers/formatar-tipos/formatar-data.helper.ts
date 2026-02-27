export function formatarData(valor: any, formato: string = 'dd/MM/yyyy'): string {
    if (!valor) return "";

    let data: Date | null = null;

    if (valor instanceof Date) {
        data = valor;
    }

    else if (typeof valor === "number") {
        data = new Date(valor);
    }

    else if (typeof valor === "string") {
        if (/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
            const [ano, mes, dia] = valor.split("-").map(Number);
            data = new Date(ano, mes - 1, dia);
        } 
        else {
            data = new Date(valor);
        }
    }

    if (!data || isNaN(data.getTime())) return "";

    return formatarDataComPadrao(data, formato);
}

function formatarDataComPadrao(data: Date, formato: string): string {
    const dia = String(data.getDate()).padStart(2, '0');
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    const ano = data.getFullYear();
    const horas = String(data.getHours()).padStart(2, '0');
    const minutos = String(data.getMinutes()).padStart(2, '0');
    const segundos = String(data.getSeconds()).padStart(2, '0');    

    return formato
        .replace('dd', dia)
        .replace('MM', mes)
        .replace('yyyy', String(ano))
        .replace('HH', horas)
        .replace('mm', minutos)
        .replace('ss', segundos);
}