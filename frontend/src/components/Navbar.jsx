import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        <Link className="navbar-brand" to="/">
          Conciliación DIAN
        </Link>

        <div className="navbar-nav">

          <Link className="nav-link" to="/">
            Dashboard
          </Link>

          <Link className="nav-link" to="/pendientes">
            Pendientes
          </Link>

          <Link className="nav-link" to="/conciliadas">
            Conciliadas
          </Link>

          <Link className="nav-link" to="/inconsistencias">
            Inconsistencias
          </Link>

          <Link className="nav-link" to="/proveedores">
            Proveedores
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;