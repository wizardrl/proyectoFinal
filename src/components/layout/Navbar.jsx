
import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark corporate-navbar">
      <div className="container">

        <NavLink className="navbar-brand fw-bold" to="/">
          <i className="bi bi-mortarboard-fill me-2"></i>
          UniEventos
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Abrir navegación"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">

          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item">
              <NavLink className="nav-link" to="/" end>
                Inicio
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/eventos">
                Eventos
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/participantes">
                Participantes
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/mis-inscripciones">
                <i className="bi bi-ticket-perforated me-2"></i>
                Mis inscripciones
              </NavLink>
            </li>

            <li className="nav-item ms-lg-3">
              <NavLink
                className="btn btn-outline-light btn-sm px-3"
                to="/admin"
              >
                <i className="bi bi-gear me-2"></i>
                Administración
              </NavLink>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
