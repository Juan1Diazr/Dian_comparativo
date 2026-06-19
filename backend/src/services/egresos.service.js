const XLSX = require("xlsx");
const prisma = require("../prisma");

async function importarEgresos(rutaArchivo) {

    const workbook =
        XLSX.readFile(rutaArchivo);

    const hoja =
        workbook.Sheets[
            workbook.SheetNames[0]
        ];

    const datos =
        XLSX.utils.sheet_to_json(hoja);

    await prisma.agilEgreso.deleteMany();

    for (const fila of datos) {

        await prisma.agilEgreso.create({

            data: {

                documento:
                    String(
                        fila.pagnum || ""
                    ),

                fecha:
                    String(
                        fila.pagfec || ""
                    ),

                nit:
                    String(
                        fila.ternit || ""
                    ),

                proveedor:
                    String(
                        fila.ternom || ""
                    ),

                valor:
                    Number(
                        fila.pagvlr || 0
                    )

            }

        });

    }

    return datos.length;

}

module.exports = {
    importarEgresos
};