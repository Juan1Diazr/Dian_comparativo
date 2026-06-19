import { useEffect, useState } from "react";
import axios from "axios";

function ErroresPrefijo() {

  const [errores, setErrores] = useState([]);

  useEffect(() => {

    axios
      .get("http://localhost:3001/errores-prefijo")
      .then(res => {

        setErrores(res.data);

      });

  }, []);

  return (

    <div className="container-fluid mt-4">

      <h2 className="text-danger mb-4">
        Errores de Prefijo Detectados
      </h2>

      <div className="card shadow mb-4">

        <div className="card-body">

          <h5>
            Total encontrados:
            {" "}
            {errores.length}
          </h5>

        </div>

      </div>

      <table className="table table-bordered table-hover">

        <thead className="table-danger">

          <tr>

            <th>NIT</th>
            <th>Factura</th>
            <th>Prefijo DIAN</th>
            <th>Prefijo Ágil</th>
            <th>Valor</th>

          </tr>

        </thead>

        <tbody>

          {errores.map((item, index) => (

            <tr key={index}>

              <td>{item.nit}</td>
              <td>{item.factura}</td>
              <td>{item.prefijoDian}</td>
              <td>{item.prefijoAgil}</td>
              <td>
                $
                {Number(item.valor)
                  .toLocaleString()}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default ErroresPrefijo;