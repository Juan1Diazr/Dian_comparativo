const express = require("express");
const cors = require("cors");

const { importarDian } = require("./services/dian.service");
const conciliacionRoutes =require("./routes/conciliacion.routes");

const uploadRoutes = require("./routes/upload.routes");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        mensaje: "API Conciliación DIAN funcionando"
    });
});



// Rutas
app.use("/upload", uploadRoutes);
app.use("/conciliar", conciliacionRoutes);

app.listen(3001, () => {
    console.log("Servidor iniciado");
});