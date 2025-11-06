
import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../../css/style.css";
import { Link } from "react-router-dom";
import NavBarInterface from "../navaBar/NavBarInterface.jsx";
import Footer from "../footer/Footer.jsx";

function Accueil() {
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
    <section id="evenement">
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
    </section>
  <section id="propos">
    <div className="about-container py-5" id="propos">
      <h2 className="text-center text-primary fw-bold mb-5">
        <i className="bi bi-info-circle-fill me-2"></i>
        À propos de Event's
      </h2>

      <div className="about-content d-flex align-items-center justify-content-between flex-wrap">
        <div className="about-text col-12 col-md-6 mb-4 mb-md-0">
          <p className="lead text-muted ml-20px" style={{ lineHeight: "1.8" }}>
              Bienvenue sur <span className="fw-semibold text-dark">Event's</span>, votre plateforme de gestion et de 
            découverte d'événements. Que vous soyez un organisateur cherchant à promouvoir vos événements ou un 
            passionné à la recherche de nouvelles expériences, <span className="fw-semibold text-dark">Event's</span> 
            est là pour vous connecter avec ce qui se passe autour de vous.  
            <br /><br />
            Notre mission est de faciliter la création, la gestion et la participation aux événements, en offrant 
            une interface conviviale et des fonctionnalités puissantes.  
            <br /><br />
            Rejoignez-nous et faites partie de notre communauté dynamique !
          </p>
        </div>

        <div className="about-image col-12 col-md-5 text-center">
          <img
            src="/images/festivale1.jpg"
            alt="Décoration"
            className="img-fluid w-100px h-200px rounded-4 shadow-sm"
            style={{ maxHeight: "320px", objectFit: "cover" }}
          />
        </div>
        <div className="">
          <Link className="bg-blue text-center about-link">
            Voire à propos 
          </Link>
          
        </div>
      </div>
    </div>
  </section>
    <div className="">
      <Footer/>
    </div>

</div>
  );
}

export default Accueil;
