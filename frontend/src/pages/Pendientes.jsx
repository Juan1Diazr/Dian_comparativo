import { useEffect, useState } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function Pendientes() {

  const [pendientes, setPendientes] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  const [estados, setEstados] = useState(() => {
    const guardado =
      localStorage.getItem("estadosPendientes");

    return guardado
      ? JSON.parse(guardado)
      : {};
  });

  const [observaciones, setObservaciones] = useState(() => {
    const guardado =
      localStorage.getItem("observacionesPendientes");

    return guardado
      ? JSON.parse(guardado)
      : {};
  });

  useEffect(() => {

    axios
      .get("http://localhost:3001/conciliar/pendientes-reales")
      .then(res => {

        setPendientes(res.data);

      });

  }, []);

  useEffect(() => {

    localStorage.setItem(
      "estadosPendientes",
      JSON.stringify(estados)
    );

  }, [estados]);

  useEffect(() => {

    localStorage.setItem(
      "observacionesPendientes",
      JSON.stringify(observaciones)
    );

  }, [observaciones]);

  const cambiarEstado = (folio, estado) => {

    setEstados(prev => ({
      ...prev,
      [folio]: estado
    }));

  };

  const cambiarObservacion = (folio, texto) => {

    setObservaciones(prev => ({
      ...prev,
      [folio]: texto
    }));

  };

  const pendientesNormales = pendientes.filter(
    x => Number(x.total || 0) > 0
  );

  const pendientesValor0 = pendientes.filter(
    x => Number(x.total || 0) === 0
  );

  const pendientesFiltradas =
    pendientesNormales.filter(item => {

      const texto =
        busqueda.toLowerCase();

      return (

        item.nit?.toString()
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

    const datosExcel =
      pendientes.map(item => ({

        Fecha: item.fecha,
        NIT: item.nit,
        Proveedor: item.proveedor,
        Prefijo: item.prefijo,
        Factura: item.folio,
        Valor: item.total,

        Estado:
          estados[item.folio] ||
          "PENDIENTE",

        Observacion:
          observaciones[item.folio] || ""

      }));

    const worksheet =
      XLSX.utils.json_to_sheet(datosExcel);

    const workbook =
      XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Pendientes"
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
      "Pendientes_Reales.xlsx"
    );

  };

  const totalPendiente =
    pendientesNormales.reduce(
      (acc, item) =>
        acc + Number(item.total || 0),
      0
    );

  return (

    <div className="container-fluid mt-4">

      <h2 className="mb-4 text-danger">
        Facturas Pendientes Reales
      </h2>

      <div className="row mb-4">

        <div className="col-md-3">

          <div className="card shadow border-danger">

            <div className="card-body">

              <h6>Pendientes Reales</h6>

              <h2>
                {pendientesNormales.length}
              </h2>

            </div>

          </div>

        </div>

        <div className="col-md-3">

          <div className="card shadow border-warning">

            <div className="card-body">

              <h6>Valor Pendiente</h6>

              <h5>
                $
                {totalPendiente.toLocaleString()}
              </h5>

            </div>

          </div>

        </div>

        <div className="col-md-3">

          <div className="card shadow border-info">

            <div className="card-body">

              <h6>Facturas Valor 0</h6>

              <h2>
                {pendientesValor0.length}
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

      <div className="mb-3">

        <input
          type="text"
          className="form-control"
          placeholder="Buscar..."
          value={busqueda}
          onChange={(e) =>
            setBusqueda(e.target.value)
          }
        />

      </div>

      <div className="table-responsive">

        <table className="table table-hover table-bordered">

          <thead className="table-dark">

            <tr>

              <th>Fecha</th>
              <th>NIT</th>
              <th>Proveedor</th>
              <th>Prefijo</th>
              <th>Factura</th>
              <th>Valor</th>
              <th>Estado</th>
              <th>Observación</th>

            </tr>

          </thead>

          <tbody>

            {pendientesFiltradas.map((item, index) => {

              const estado =
                estados[item.folio] || "";

              return (

                <tr
                  key={index}
                  className={
                    estado === "REVISADA"
                      ? "table-danger"
                      : estado === "EGRESO"
                      ? "table-primary"
                      : estado === "VALOR_EGRESO"
                      ? "table-warning"
                      : estado === "CONCILIAR"
                      ? "table-success"
                      : estado === "NO_APLICA"
                      ? "table-secondary"
                      : ""
                  }
                >

                  <td>{item.fecha}</td>
                  <td>{item.nit}</td>
                  <td>{item.proveedor}</td>
                  <td>{item.prefijo}</td>
                  <td>{item.folio}</td>

                  <td>
                    $
                    {Number(item.total)
                      .toLocaleString()}
                  </td>

                  <td>

                    <select
                      className="form-select"
                      value={estado}
                      onChange={(e) =>
                        cambiarEstado(
                          item.folio,
                          e.target.value
                        )
                      }
                    >

                      <option value="">
                        Seleccionar
                      </option>

                      <option value="REVISADA">
                        Revisada
                      </option>

                      <option value="EGRESO">
                        Está en Egreso
                      </option>

                      <option value="VALOR_EGRESO">
                        Valor en Egreso
                      </option>

                      <option value="CONCILIAR">
                        Conciliar
                      </option>

                      <option value="NO_APLICA">
                        No Aplica
                      </option>

                    </select>

                  </td>

                  <td>

                    <input
                      type="text"
                      className="form-control"
                      placeholder="Observación..."
                      value={
                        observaciones[item.folio] || ""
                      }
                      onChange={(e) =>
                        cambiarObservacion(
                          item.folio,
                          e.target.value
                        )
                      }
                    />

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

export default Pendientes;