// frontend/src/jsx/Accueil.jsx
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '../css/styleNav.css';
import { Link } from 'react-router-dom';

function NavBarOrg() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top px-4">
      <a className="navbar-brand d-flex align-items-center" href="/">
        <i className="bi bi-house-door-fill me-2"></i>
        Événement
      </a>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
          <li className="nav-item">
            <Link className="nav-link active d-flex align-items-center" to="/Accueil Organisateur">
              <i className="bi bi-house-fill me-1"></i> Accueil
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link d-flex align-items-center" to="/Ajout Evenement">
              <i className="bi bi-plus-circle me-1"></i> Créer evenement
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link d-flex align-items-center" to="/Liste Evenement">
              <i className="bi bi-list-ul me-1"></i> Liste evenements
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link d-flex align-items-center" to="#">
              <i className="bi bi-cart-check me-1"></i> Liste d'achats
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link d-flex align-items-center" to="/Connexion">
              <i className="bi bi-box-arrow-in-right me-1"></i> Se deconecter
            </Link>
          </li>
        </ul>

        <form className="d-flex" role="search" onSubmit={(e) => e.preventDefault()}>
          <input
            className="form-control me-2"
            type="search"
            placeholder="Recherche"
            aria-label="Search"
          />
          <button className="btn btn-light" type="submit">
            <i className="bi bi-search"></i>
          </button>
        </form>
      </div>
    </nav>
  );
}

export default NavBarOrg;
