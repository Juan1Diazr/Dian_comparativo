import { useEffect, useState } from "react";
import axios from "axios";

function Hallazgos() {

  const [datos, setDatos] = useState([]);

  useEffect(() => {

    axios
      .get("http://localhost:3001/conciliar")
      .then(res => {

        setDatos(res.data.detalle);

      });

  }, []);

  const pendientes =
    datos.filter(
      x => x.estado === "PENDIENTE"
    );

  const valorCero =
    pendientes.filter(
      x => Number(x.total) === 0
    );

  const topPendientes =
    [...pendientes]
      .sort(
        (a, b) =>
          Number(b.total) -
          Number(a.total)
      )
      .slice(0, 10);

  const valorPendiente =
    pendientes.reduce(
      (acc, item) =>
        acc + Number(item.total || 0),
      0
    );

  return (

    <div className="container-fluid mt-4">

      <h2>
        Hallazgos de Conciliación
      </h2>

      <div className="row mt-4">

        <div className="col-md-4">

          <div className="card text-bg-danger shadow">

            <div className="card-body">

              <h5>
                Facturas Valor 0
              </h5>

              <h1>
                {valorCero.length}
              </h1>

            </div>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card text-bg-warning shadow">

            <div className="card-body">

              <h5>
                Pendientes
              </h5>

              <h1>
                {pendientes.length}
              </h1>

            </div>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card text-bg-primary shadow">

            <div className="card-body">

              <h5>
                Valor Pendiente
              </h5>

              <h4>
                $
                {valorPendiente.toLocaleString()}
              </h4>

            </div>

          </div>

        </div>

      </div>

      <div className="card mt-4 shadow">

        <div className="card-header bg-dark text-white">

          Top 10 Pendientes por Valor

        </div>

        <div className="card-body">

          <table className="table table-hover">

            <thead>

              <tr>
                <th>Factura</th>
                <th>Proveedor</th>
                <th>Valor</th>
              </tr>

            </thead>

            <tbody>

              {topPendientes.map(
                (item, index) => (

                <tr key={index}>

                  <td>
                    {item.folio}
                  </td>

                  <td>
                    {item.proveedor}
                  </td>

                  <td>
                    $
                    {Number(item.total)
                      .toLocaleString()}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

      <div className="card mt-4 shadow">

        <div className="card-header bg-danger text-white">

          Facturas con Valor 0

        </div>

        <div className="card-body">

          <table className="table">

            <thead>

              <tr>
                <th>Factura</th>
                <th>Proveedor</th>
              </tr>

            </thead>

            <tbody>

              {valorCero.map(
                (item, index) => (

                <tr key={index}>

                  <td>
                    {item.folio}
                  </td>

                  <td>
                    {item.proveedor}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}

export default Hallazgos;