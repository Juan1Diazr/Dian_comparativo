const XLSX = require("xlsx");
const prisma = require("../prisma");

async function importarAgil(rutaArchivo) {

    const workbook = XLSX.readFile(rutaArchivo);
    const hoja = workbook.Sheets[workbook.SheetNames[0]];
    const datos = XLSX.utils.sheet_to_json(hoja);

    for (const fila of datos) {

        await prisma.agilFactura.create({
            data: {
                nit: String(fila.ternit || ""),
                proveedor: String(fila.ternom || ""),
                prefijo: String(fila.comprepro || ""),
                factura: String(fila.comfacpro || ""),
                fecha: String(fila.comfecprv || ""),
                valor: Number(fila.comsubt || 0)
            }
        });

    }

    return datos.length;
}

module.exports = {
    importarAgil
};