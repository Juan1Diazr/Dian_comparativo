import { useEffect, useState } from "react";
import axios from "axios";

function EgresosCoinciden() {

  const [datos, setDatos] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {

    axios
      .get("http://localhost:3001/conciliar/egresos-coinciden")
      .then(res => {
        setDatos(res.data);
      });

  }, []);

  const filtrados = datos.filter(x => {

    const texto = busqueda.toLowerCase();

    return (
      x.nit?.toString().includes(texto) ||
      x.proveedor?.toLowerCase().includes(texto) ||
      x.factura?.toLowerCase().includes(texto)
    );

  });

  const valorTotal =
    filtrados.reduce(
      (acc, x) =>
        acc + Number(x.valorFactura || 0),
      0
    );

  return (

    <div className="container-fluid mt-4">

      <h2 className="text-primary mb-4">
        Facturas Encontradas en Egreso
      </h2>

      <div className="row mb-4">

        <div className="col-md-3">

          <div className="card border-primary shadow">

            <div className="card-body">

              <h6>Facturas</h6>

              <h2>
                {filtrados.length}
              </h2>

            </div>

          </div>

        </div>

        <div className="col-md-3">

          <div className="card border-success shadow">

            <div className="card-body">

              <h6>Valor</h6>

              <h5>
                $
                {valorTotal.toLocaleString()}
              </h5>

            </div>

          </div>

        </div>

      </div>

      <input
        className="form-control mb-3"
        placeholder="Buscar..."
        value={busqueda}
        onChange={(e) =>
          setBusqueda(e.target.value)
        }
      />

      <div className="table-responsive">

        <table className="table table-bordered table-hover">

          <thead className="table-primary">

            <tr>

              <th>Fecha Factura</th>
              <th>NIT</th>
              <th>Proveedor</th>
              <th>Factura DIAN</th>
              <th>Valor Factura</th>
              <th>Documento Egreso</th>
              <th>Fecha Egreso</th>

            </tr>

          </thead>

          <tbody>

            {filtrados.map((item,index) => (

              <tr key={index}>

                <td>{item.fechaFactura}</td>

                <td>{item.nit}</td>

                <td>{item.proveedor}</td>

                <td>{item.factura}</td>

                <td>
                  $
                  {Number(item.valorFactura)
                    .toLocaleString()}
                </td>

                <td>
                  {item.documentoEgreso}
                </td>

                <td>
                  {item.fechaEgreso}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default EgresosCoinciden;