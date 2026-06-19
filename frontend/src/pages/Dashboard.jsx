import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Dashboard() {

  const [datos, setDatos] = useState(null);

  useEffect(() => {

    axios
      .get("http://localhost:3001/conciliar/resumen-final")
      .then(res => {

        console.log(res.data);

        setDatos(res.data);

      })
      .catch(err => {

        console.error(err);

      });

  }, []);

  if (!datos)
    return <h3>Cargando Dashboard...</h3>;

  const porcentaje = (

    (datos.conciliadasExactas /
      datos.totalDian) * 100

  ).toFixed(1);

  return (

    <div className="container mt-4">

      <h1 className="mb-4">
        Dashboard Conciliación DIAN vs Ágil
      </h1>

      <div className="row g-3">

        <div className="col-md-4">

          <div className="card shadow border-primary">

            <div className="card-body">

              <h6>Total Facturas DIAN</h6>

              <h2>
                {datos.totalDian}
              </h2>

            </div>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card shadow border-success">

            <div className="card-body">

              <h6>Conciliadas Exactas</h6>

              <h2 className="text-success">
                {datos.conciliadasExactas}
              </h2>

            </div>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card shadow border-danger">

            <div className="card-body">

              <h6>Pendientes Reales</h6>

              <h2 className="text-danger">
                {datos.pendientesReales}
              </h2>

            </div>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card shadow border-warning">

            <div className="card-body">

              <h6>Errores Prefijo</h6>

              <h2 className="text-warning">
                {datos.erroresPrefijo}
              </h2>

            </div>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card shadow border-info">

            <div className="card-body">

              <h6>Encontradas en Egreso</h6>

              <h2 className="text-info">
                {datos.encontradasEnEgreso}
              </h2>

            </div>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card shadow border-dark">

            <div className="card-body">

              <h6>% Conciliación Real</h6>

              <h2>
                {porcentaje}%
              </h2>

            </div>

          </div>

        </div>

      </div>

      <div className="card mt-4 shadow">

        <div className="card-body">

          <h4>
            Valor Pendiente Real
          </h4>

          <h2 className="text-danger">

            $

            {Number(
              datos.valorPendienteReal || 0
            ).toLocaleString()}

          </h2>

        </div>

      </div>

      <div className="mt-4 d-flex flex-wrap gap-2">

        <Link
          to="/conciliadas"
          className="btn btn-success"
        >
          Conciliadas
        </Link>

        <Link
          to="/pendientes"
          className="btn btn-danger"
        >
          Pendientes Reales
        </Link>

        <Link
          to="/egresos-coinciden"
          className="btn btn-primary"
        >
          Egresos Coinciden
        </Link>

        <Link
          to="/errores-prefijo"
          className="btn btn-warning"
        >
          Errores Prefijo
        </Link>

        <Link
          to="/hallazgos"
          className="btn btn-info"
        >
          Hallazgos
        </Link>

        <Link
          to="/problemas"
          className="btn btn-dark"
        >
          Facturas Problemáticas
        </Link>

      </div>

    </div>

  );

}

export default Dashboard;