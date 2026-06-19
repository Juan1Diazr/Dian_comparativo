import { useEffect, useState } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function Conciliadas() {

  const [datos, setDatos] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {

    axios
      .get("http://localhost:3001/conciliar/conciliadas-exactas")
      .then(res => {

        setDatos(res.data); 

      });

  }, []);

  const conciliadasFiltradas =
    datos.filter(item => {

      const texto =
        busqueda.toLowerCase();

      return (

        item.nit
          ?.toString()
          .toLowerCase()
          .includes(texto)

        ||

        item.proveedor
          ?.toLowerCase()
          .includes(texto)

        ||

        item.prefijo
          ?.toLowerCase()
          .includes(texto)

        ||

        item.folio
          ?.toLowerCase()
          .includes(texto)

      );

    });

  const descargarExcel = () => {

    const worksheet =
      XLSX.utils.json_to_sheet(

        conciliadasFiltradas.map(x => ({

          FECHA: x.fecha,

          NIT: x.nit,

          PROVEEDOR: x.proveedor,

          PREFIJO: x.prefijo,

          FACTURA: x.folio,

          VALOR: x.total,

          ESTADO: x.estado

        }))

      );

    const workbook =
      XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Conciliadas"
    );

    const excelBuffer =
      XLSX.write(workbook, {
        bookType: "xlsx",
        type: "array"
      });

    const archivo =
      new Blob(
        [excelBuffer],
        {
          type:
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        }
      );

    saveAs(
      archivo,
      "Facturas_Conciliadas.xlsx"
    );

  };

  const totalConciliadas =
    datos.length;

  const valorConciliado =
    datos.reduce(
      (acc, item) =>
        acc + Number(item.total || 0),
      0
    );

  return (

    <div className="container-fluid mt-4">

      <h2 className="mb-4">
        Facturas Conciliadas
      </h2>

      <div className="row mb-4">

        <div className="col-md-3">

          <div className="card text-bg-success shadow">

            <div className="card-body">

              <h6>Total Conciliadas</h6>

              <h2>
                {totalConciliadas}
              </h2>

            </div>

          </div>

        </div>

        <div className="col-md-3">

          <div className="card text-bg-primary shadow">

            <div className="card-body">

              <h6>Valor Conciliado</h6>

              <h5>
                $
                {valorConciliado.toLocaleString()}
              </h5>

            </div>

          </div>

        </div>

        <div className="col-md-3">

          <div className="card text-bg-info shadow">

            <div className="card-body">

              <h6>Resultados</h6>

              <h2>
                {conciliadasFiltradas.length}
              </h2>

            </div>

          </div>

        </div>

        <div className="col-md-3 d-flex align-items-center">

          <button
            className="btn btn-success w-100"
            onClick={descargarExcel}
          >
            Descargar Excel
          </button>

        </div>

      </div>

      <div className="row mb-3">

        <div className="col-md-6">

          <input
            type="text"
            className="form-control"
            placeholder="Buscar por NIT, proveedor, prefijo o factura..."
            value={busqueda}
            onChange={(e) =>
              setBusqueda(e.target.value)
            }
          />

        </div>

      </div>

      <div className="table-responsive">

        <table className="table table-hover table-bordered">

          <thead className="table-success">

            <tr>

              <th>Fecha</th>

              <th>NIT</th>

              <th>Proveedor</th>

              <th>Prefijo</th>

              <th>Factura</th>

              <th>Valor</th>

              <th>Estado</th>

            </tr>

          </thead>

          <tbody>

            {conciliadasFiltradas.map(
              (item, index) => (

                <tr key={index}>

                  <td>
                    {item.fecha}
                  </td>

                  <td>
                    {item.nit}
                  </td>

                  <td>
                    {item.proveedor}
                  </td>

                  <td>
                    {item.prefijo}
                  </td>

                  <td>
                    {item.folio}
                  </td>

                  <td>
                 ${Number(item.valor || 0).toLocaleString()}
                 </td>


                  <td>

                    <span className="badge bg-success">
                      CONCILIADA
                    </span>

                  </td>

                </tr>

              )
            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default Conciliadas;