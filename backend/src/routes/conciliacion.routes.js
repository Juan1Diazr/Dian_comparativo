const express = require("express");
const prisma = require("../prisma");

const router = express.Router();

/*
|--------------------------------------------------------------------------
| CONCILIACION PRINCIPAL
|--------------------------------------------------------------------------
*/

router.get("/", async (req, res) => {

    const dian = await prisma.dianFactura.findMany();
    const agil = await prisma.agilFactura.findMany();

    const mapaAgil = new Map();

    agil.forEach(item => {

        const llave =
            `${item.nit}|${item.factura}`;

        mapaAgil.set(llave, item);

    });

    const resultado = [];

    dian.forEach(factura => {

        const llave =
            `${factura.nit}|${factura.folio}`;

        const existe = mapaAgil.get(llave);

        resultado.push({

            estado:
                existe
                    ? "CONCILIADA"
                    : "PENDIENTE",

            nit: factura.nit,
            proveedor: factura.proveedor,

            prefijo: factura.prefijo,
            folio: factura.folio,

            fecha: factura.fecha,

            total: factura.total

        });

    });

    const conciliadas =
        resultado.filter(
            x => x.estado === "CONCILIADA"
        ).length;

    const pendientes =
        resultado.filter(
            x => x.estado === "PENDIENTE"
        ).length;

    res.json({

        totalDian: dian.length,

        conciliadas,

        pendientes,

        detalle: resultado

    });

});

/*
|--------------------------------------------------------------------------
| BUSCAR FACTURA
|--------------------------------------------------------------------------
*/

router.get("/buscar/:factura", async (req, res) => {

    const factura = req.params.factura;

    const dian =
        await prisma.dianFactura.findMany({
            where: {
                folio: factura
            }
        });

    const agil =
        await prisma.agilFactura.findMany({
            where: {
                factura: factura
            }
        });

    res.json({
        dian,
        agil
    });

});

/*
|--------------------------------------------------------------------------
| ERRORES DE PREFIJO
|--------------------------------------------------------------------------
*/

router.get("/errores-prefijo", async (req, res) => {

    const dian =
        await prisma.dianFactura.findMany();

    const agil =
        await prisma.agilFactura.findMany();

    const errores = [];

    dian.forEach(d => {

        const encontrado = agil.find(a =>

            String(a.nit || "").trim() ===
            String(d.nit || "").trim()

            &&

            String(a.factura || "").trim() ===
            String(d.folio || "").trim()

            &&

            String(a.prefijo || "").trim() !==
            String(d.prefijo || "").trim()

        );

        if (encontrado) {

            errores.push({

                nit: d.nit,

                proveedor: d.proveedor,

                factura: d.folio,

                fecha: d.fecha,

                prefijoDian: d.prefijo,

                prefijoAgil: encontrado.prefijo,

                valor: d.total

            });

        }

    });

    res.json(errores);

});

/*
|--------------------------------------------------------------------------
| FACTURAS QUE APARECEN EN EGRESOS
|--------------------------------------------------------------------------
*/

router.get("/egresos-coinciden", async (req, res) => {

    const dian =
        await prisma.dianFactura.findMany();

    const agil =
        await prisma.agilFactura.findMany();

    const egresos =
        await prisma.agilEgreso.findMany();

    const coincidencias = [];

    dian.forEach(factura => {

        const existeCompra = agil.find(a =>

            String(a.nit || "").trim() ===
            String(factura.nit || "").trim()

            &&

            String(a.factura || "").trim() ===
            String(factura.folio || "").trim()

        );

        if (existeCompra) return;

        const egreso = egresos.find(e =>

            String(e.nit || "").trim() ===
            String(factura.nit || "").trim()

            &&

            Number(e.valor || 0) ===
            Number(factura.total || 0)

        );

        if (egreso) {

            coincidencias.push({

                fechaFactura:
                    factura.fecha,

                nit:
                    factura.nit,

                proveedor:
                    factura.proveedor,

                factura:
                    factura.folio,

                valorFactura:
                    factura.total,

                documentoEgreso:
                    egreso.documento,

                fechaEgreso:
                    egreso.fecha,

                valorEgreso:
                    egreso.valor

            });

        }

    });

    res.json(coincidencias);

});

/*
|--------------------------------------------------------------------------
| RESUMEN EGRESOS
|--------------------------------------------------------------------------
*/

router.get("/resumen-egresos", async (req, res) => {

    const dian =
        await prisma.dianFactura.findMany();

    const agil =
        await prisma.agilFactura.findMany();

    const egresos =
        await prisma.agilEgreso.findMany();

    let encontradasEnEgreso = 0;
    let valorEncontrado = 0;

    dian.forEach(factura => {

        const existeCompra = agil.find(a =>

            String(a.nit || "").trim() ===
            String(factura.nit || "").trim()

            &&

            String(a.factura || "").trim() ===
            String(factura.folio || "").trim()

        );

        if (existeCompra) return;

        const existeEgreso = egresos.find(e =>

            String(e.nit || "").trim() ===
            String(factura.nit || "").trim()

            &&

            Number(e.valor || 0) ===
            Number(factura.total || 0)

        );

        if (existeEgreso) {

            encontradasEnEgreso++;

            valorEncontrado +=
                Number(factura.total || 0);

        }

    });

    res.json({

        encontradasEnEgreso,

        valorEncontrado

    });

});

/*
|--------------------------------------------------------------------------
| RESUMEN FINAL INTELIGENTE
|--------------------------------------------------------------------------
*/

router.get("/resumen-final", async (req, res) => {

    const dian =
        await prisma.dianFactura.findMany();

    const agil =
        await prisma.agilFactura.findMany();

    const egresos =
        await prisma.agilEgreso.findMany();

    let conciliadasExactas = 0;
    let erroresPrefijo = 0;
    let encontradasEnEgreso = 0;
    let valorCero = 0;
    let pendientesReales = 0;

    let valorConciliado = 0;
    let valorEgreso = 0;
    let valorPendienteReal = 0;

    dian.forEach(d => {

        /*
        ------------------------------------
        VALOR CERO
        ------------------------------------
        */

        if (Number(d.total || 0) === 0) {

            valorCero++;

            return;

        }

        /*
        ------------------------------------
        CONCILIADA EXACTA
        ------------------------------------
        */

        const exacta = agil.find(a =>

            String(a.nit || "").trim() ===
            String(d.nit || "").trim()

            &&

            String(a.factura || "").trim() ===
            String(d.folio || "").trim()

            &&

            String(a.prefijo || "").trim() ===
            String(d.prefijo || "").trim()

        );

        if (exacta) {

            conciliadasExactas++;

            valorConciliado +=
                Number(d.total || 0);

            return;

        }

        /*
        ------------------------------------
        ERROR DE PREFIJO
        ------------------------------------
        */

        const errorPrefijo = agil.find(a =>

            String(a.nit || "").trim() ===
            String(d.nit || "").trim()

            &&

            String(a.factura || "").trim() ===
            String(d.folio || "").trim()

        );

        if (errorPrefijo) {

            erroresPrefijo++;

            return;

        }

        /*
        ------------------------------------
        EN EGRESO
        ------------------------------------
        */

        const egreso = egresos.find(e =>

            String(e.nit || "").trim() ===
            String(d.nit || "").trim()

            &&

            Number(e.valor || 0) ===
            Number(d.total || 0)

        );

        if (egreso) {

            encontradasEnEgreso++;

            valorEgreso +=
                Number(d.total || 0);

            return;

        }

        /*
        ------------------------------------
        PENDIENTE REAL
        ------------------------------------
        */

        pendientesReales++;

        valorPendienteReal +=
            Number(d.total || 0);

    });

    res.json({

        totalDian:
            dian.length,

        conciliadasExactas,

        erroresPrefijo,

        encontradasEnEgreso,

        valorCero,

        pendientesReales,

        valorConciliado,

        valorEgreso,

        valorPendienteReal

    });

});
router.get("/pendientes-reales", async (req, res) => {

  const dian = await prisma.dianFactura.findMany();
  const agil = await prisma.agilFactura.findMany();
  const egresos = await prisma.agilEgreso.findMany();

  const pendientes = [];

  dian.forEach(d => {

    const exacta = agil.find(a =>

      String(a.nit || "").trim() === String(d.nit || "").trim() &&
      String(a.factura || "").trim() === String(d.folio || "").trim() &&
      String(a.prefijo || "").trim() === String(d.prefijo || "").trim()

    );

    if (exacta) return;

    const errorPrefijo = agil.find(a =>

      String(a.nit || "").trim() === String(d.nit || "").trim() &&
      String(a.factura || "").trim() === String(d.folio || "").trim()

    );

    if (errorPrefijo) return;

    const egreso = egresos.find(e =>

      String(e.nit || "").trim() === String(d.nit || "").trim() &&
      Number(e.valor || 0) === Number(d.total || 0)

    );

    if (egreso) return;

    pendientes.push({
      fecha: d.fecha,
      nit: d.nit,
      proveedor: d.proveedor,
      prefijo: d.prefijo,
      folio: d.folio,
      total: d.total
    });

  });

  res.json(pendientes);

});
router.get("/conciliadas-exactas", async (req, res) => {

    const dian =
        await prisma.dianFactura.findMany();

    const agil =
        await prisma.agilFactura.findMany();

    const conciliadas = [];

    dian.forEach(d => {

        const exacta = agil.find(a =>

            String(a.nit || "").trim() ===
            String(d.nit || "").trim()

            &&

            String(a.factura || "").trim() ===
            String(d.folio || "").trim()

            &&

            String(a.prefijo || "").trim() ===
            String(d.prefijo || "").trim()

        );

        if (exacta) {

            conciliadas.push({

                fecha: d.fecha,

                nit: d.nit,

                proveedor: d.proveedor,

                prefijo: d.prefijo,

                factura: d.folio,

                valor: d.total

            });

        }

    });

    res.json(conciliadas);

});

module.exports = router;