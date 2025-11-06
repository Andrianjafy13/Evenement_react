
import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../../css/style.css";
import { Link } from "react-router-dom";
import NavBarInterface from "../navaBar/NavBarInterface.jsx";

function Evenement() {
  const [evenementsActuels, setEvenementsActuels] = useState([]);
  const [evenementsPasses, setEvenementsPasses] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/evenements/ListeEvents")
      .then((res) => res.json())
      .then((data) => {
        setEvenementsActuels(data.actuels || []);
        setEvenementsPasses(data.passer || []);
      })
      .catch((err) => console.error("Erreur :", err));
  }, []);

  const handleSearchResults = (results) => {
    setEvenementsActuels(results);
  };

  return (
    <div className="public-container py-5">
      <NavBarInterface onSearch={handleSearchResults}/>

      {/* Événements actuels */}
      <h2 className="text-center mb-5 fw-bold text-success">
        <i className="bi bi-calendar-event-fill me-2"></i>
        Événements Actuels
      </h2>
      <div className="event-list">
        {evenementsActuels.length > 0 ? (
          evenementsActuels.map((evt) => (
            <div key={evt.id} className="event-card shadow border-0">
              <img
                src={`http://localhost:5000/uploads/${evt.image}`}
                className="event-img"
                alt={evt.titre}
              />
              <div className="card-body">
                <h5 className="fw-bold text-dark">
                  <span className="text-primary"></span> {evt.titre}
                </h5>
                <p>
                  <strong><i className="bi bi-clock-fill"></i> Date et Heure :</strong>{" "}
                  {evt.dateEvenement} {evt.heureEvenement}
                </p>
                <p>
                  <strong><i className="bi bi-geo-alt-fill"></i> Lieu :</strong> {evt.lieu}
                </p>
                <p>
                  <strong><i className="bi bi-cash-coin"></i> Paf :</strong> {evt.paf} Ariary
                </p>
                {/* Bouton acheter affiché uniquement pour événements actuels */}
                <Link className="btn btn-success" to="/Acheter"
                state={{titre : evt.titre}}>
                  <i className="bi bi-cart-check-fill"></i> Acheter
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p className="text-muted text-center">Aucun événement actuel</p>
        )}
      </div>

      {/* Événements passés */}
      <h2 className="text-center mb-5 fw-bold text-danger mt-5">
        <i className="bi bi-calendar-x-fill me-2"></i>
        Événements Passés
      </h2>
      <div className="event-list">
        {evenementsPasses.length > 0 ? (
          evenementsPasses.map((evt) => (
            <div key={evt.id} className="event-card shadow border-0">
              <img
                src={`http://localhost:5000/uploads/${evt.image}`}
                className="event-img"
                alt={evt.titre}
              />
              <div className="card-body">
                <h5 className="fw-bold text-dark">
                  <span className="text-primary">Titre :</span> {evt.titre}
                </h5>
                <p>
                  <strong><i className="bi bi-clock-fill"></i> Date et Heure :</strong>{" "}
                  {evt.dateEvenement} {evt.heureEvenement}
                </p>
                <p>
                  <strong><i className="bi bi-geo-alt-fill"></i> Lieu :</strong> {evt.lieu}
                </p>
                <p>
                  <strong><i className="bi bi-cash-coin"></i> Paf :</strong> {evt.paf} Ariary
                </p>
                {/* Pas de bouton Acheter ici */}
              </div>
            </div>
          ))
        ) : (
          <p className="text-muted text-center">Aucun événement passé</p>
        )}
      </div>
      

    </div>
  );
}

export default Evenement;
