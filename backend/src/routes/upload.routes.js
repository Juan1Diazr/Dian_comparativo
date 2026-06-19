const express = require('express');
const multer = require('multer');
const { importarDian } = require("../services/dian.service");
const { importarAgil } = require("../services/agil.service");
const { importarEgresos } = require("../services/egresos.service");
const router = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'src/uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });
router.post("/dian", upload.single("archivo"), async (req, res) => {

    if (!req.file) {
        return res.status(400).json({
            error: "No se recibió ningún archivo"
        });
    }

    const total = await importarDian(req.file.path);

    res.json({
        mensaje: "Importación exitosa",
        registros: total
    });

});
router.get("/agil-importar", async (req, res) => {

    const total = await importarAgil(
        "D:/proyecto_comparativo/backend/REPORTE.XLS"
    );

    res.json({
        mensaje: "Ágil importado",
        registros: total
    });

});
router.get("/agil-test", (req, res) => {

    const datos = leerAgil(
        "D:/proyecto_comparativo/backend/REPORTE.XLS"
    );

    res.json(datos);

});
router.post("/agil", upload.single("archivo"), async (req, res) => {

    const datos = leerAgil(req.file.path);

    res.json({
        registros: datos.length,
        primerRegistro: datos[0]
    });

});
const prisma = require("../prisma");

router.get("/conteo", async (req, res) => {

  const dian = await prisma.dianFactura.count();
  const agil = await prisma.agilFactura.count();

  res.json({
    dian,
    agil
  });

});
//ruta de prueba para mostrar registros de Ágil
router.get("/muestra-agil", async (req, res) => {

  const registros = await prisma.agilCompra.findMany({
    take: 20
  });

  res.json(registros);

});
router.get("/muestra-facturas", async (req, res) => {

  const registros = await prisma.agilFactura.findMany({
    take: 20
  });

  res.json(registros);

});
router.post( "/egresos",upload.single("archivo"),async (req, res) => {

    const total =
      await importarEgresos(
        req.file.path
      );

    res.json({
      mensaje: "Egresos importados",
      registros: total
    });

});


module.exports = router;