const XLSX = require("xlsx");
const prisma = require("../prisma");

async function importarDian(rutaArchivo) {

    const workbook = XLSX.readFile(rutaArchivo);

    const hoja = workbook.Sheets[workbook.SheetNames[0]];

    const datos = XLSX.utils.sheet_to_json(hoja);

    for (const fila of datos) {

        await prisma.dianFactura.create({
            data: {
                nit: String(fila["NIT Emisor"] || ""),
                proveedor: String(fila["Nombre Emisor"] || ""),
                prefijo: String(fila["Prefijo"] || ""),
                folio: String(fila["Folio"] || ""),
                fecha: String(fila["Fecha Emisión"] || ""),
                total: Number(fila["Total"] || 0)
            }
        });

    }

    return datos.length;
}

module.exports = {
    importarDian
};