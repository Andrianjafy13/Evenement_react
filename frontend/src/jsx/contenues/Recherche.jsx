import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import NavBarInterface from "../navaBar/NavBarInterface.jsx";

function Recherche() {
  const [resultats, setResultats] = useState([]);
  const location = useLocation();

  // Récupérer la valeur du paramètre ?query=...
  const params = new URLSearchParams(location.search);
  const query = params.get("query");

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/evenements/recherche?query=${query}`);
        const data = await res.json();
        setResultats(data);
      } catch (error) {
        console.error("Erreur lors du chargement :", error);
      }
    };

    if (query) fetchResults();
  }, [query]);

  return (
    <div className="public-container py-5">
      <NavBarInterface />

      <div className="event-list">
        {resultats.length > 0 ? (
          resultats.map((evt) => (
            <div key={evt.id} className="event-card shadow border-0">
              <img
                src={`http://localhost:5000/uploads/${evt.image}`}
                className="event-img"
                alt={evt.titre}
              />
              <div className="card-body">
                <h5 className="fw-bold text-dark">{evt.titre}</h5>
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
                <Link className="btn btn-success" to="/Acheter">
                  Acheter
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p className="text-muted text-center">Aucun événement trouvé.</p>
        )}
      </div>
    </div>
  );
}

export default Recherche;
