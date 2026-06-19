import { useEffect, useState } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function Problemas() {

  const [problemas, setProblemas] = useState([]);

  useEffect(() => {

    axios
      .get("http://localhost:3001/conciliar")
      .then(res => {

        const datos = res.data.detalle.filter(item => {

          return (
            Number(item.total) === 0 ||
            !item.prefijo ||
            item.prefijo.trim() === ""
          );

        });

        setProblemas(datos);

      });

  }, []);

  const descargarExcel = () => {

    const worksheet =
      XLSX.utils.json_to_sheet(problemas);

    const workbook =
      XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Problemas"
    );

    const excelBuffer =
      XLSX.write(workbook, {
        bookType: "xlsx",
        type: "array"
      });

    const archivo = new Blob(
      [excelBuffer],
      {
        type:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      }
    );

    saveAs(
      archivo,
      "Facturas_Problemas.xlsx"
    );

  };

  const totalProblemas = problemas.length;

  const valorProblemas =
    problemas.reduce(
      (acc, item) =>
        acc + Number(item.total || 0),
      0
    );

  return (

    <div className="container-fluid mt-4">

      <h2 className="mb-4 text-warning">
        Facturas Problemáticas
      </h2>

      <div className="row mb-4">

        <div className="col-md-4">

          <div className="card border-warning shadow">

            <div className="card-body">

              <h5>Total Problemas</h5>

              <h2>
                {totalProblemas}
              </h2>

            </div>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card border-danger shadow">

            <div className="card-body">

              <h5>Valor Asociado</h5>

              <h4>
                $
                {valorProblemas.toLocaleString()}
              </h4>

            </div>

          </div>

        </div>

        <div className="col-md-4 d-flex align-items-center">

          <button
            className="btn btn-warning w-100"
            onClick={descargarExcel}
          >
            Descargar Excel
          </button>

        </div>

      </div>

      <div className="table-responsive">

        <table className="table table-bordered table-hover">

          <thead className="table-warning">

            <tr>

              <th>Tipo Problema</th>
              <th>NIT</th>
              <th>Proveedor</th>
              <th>Prefijo</th>
              <th>Factura</th>
              <th>Valor</th>

            </tr>

          </thead>

          <tbody>

            {problemas.map((item, index) => {

              let tipo = "";

              if (
                Number(item.total) === 0
              ) {
                tipo = "VALOR EN CERO";
              }
              else if (
                !item.prefijo ||
                item.prefijo.trim() === ""
              ) {
                tipo = "SIN PREFIJO";
              }
              else {
                tipo = "REVISAR";
              }

              return (

                <tr key={index}>

                  <td>

                    <span className="badge bg-danger">
                      {tipo}
                    </span>

                  </td>

                  <td>{item.nit}</td>

                  <td>{item.proveedor}</td>

                  <td>{item.prefijo}</td>

                  <td>{item.folio}</td>

                  <td>
                    $
                    {Number(item.total)
                      .toLocaleString()}
                  </td>

                </tr>

              );

            })}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default Problemas;