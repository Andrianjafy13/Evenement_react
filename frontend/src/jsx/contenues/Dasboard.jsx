// frontend/src/jsx/Dashboard.jsx
import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../../css/style.css";
import NavBarInterface from "../navaBar/NavBarInterfaceOrg";

function Dashboard() {
  const [nbEvenements, setNbEvenements] = useState(0);
  const [achats, setAchats] = useState(0); // temporaire si tu n'as pas encore l'API d'achats

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const organisateurId = localStorage.getItem("organisateurId"); 
        const res = await fetch(`http://localhost:5000/api/evenements/count/${organisateurId}`);
        if (!res.ok) throw new Error("Erreur API");
        const data = await res.json(); // attendu: { total: number }
        setNbEvenements(Number(data.total) || 0);
      } catch (e) {
        console.error("Erreur fetch count événements:", e);
        setNbEvenements(0);
      }
    };

    fetchCount();

    // setAchats(...) si tu ajoutes plus tard l'API achats
    const fetchCountAchat = async () => {
      try {
        const organisateurId = localStorage.getItem("organisateurId");
        const res = await fetch(`http://localhost:5000/api/evenements/countAchat/${organisateurId}`);
        if (!res.ok) throw new Error ("Erreur API");
        const data = await res.json();
        setAchats(Number(data.total) || 0);
      }catch (e) {
        console.error("Erreur de fetch count billet d'achat", e);
        setAchats(0);
      }
    };
     fetchCountAchat();
  }, []);

  return (
    <div>
      <NavBarInterface />
      <div className="dashboard-container mt-5">
        <h3 className="text-center ">
          <i className="bi bi-bar-chart-fill me-2"></i> Tableau de bord
        </h3>

        <div className="dashboard-cards">
          {/* Carte événements */}
          <div className="dashboard-card">
            <i className="bi bi-calendar-event-fill dashboard-icon text-primary"></i>
            <h5>Événements publiés</h5>
            <h2 className="text-primary">{nbEvenements}</h2>
          </div>

          {/* Carte achats */}
          <div className="dashboard-card">
            <i className="bi bi-bag-check-fill dashboard-icon text-success"></i>
            <h5>Achats effectués</h5>
            <h2 className="text-success">{achats}</h2>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
