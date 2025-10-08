// frontend/src/jsx/AjouterEvenement.jsx
import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import "../../css/style.css";
import NavBarInterface from "../navaBar/NavBarInterfaceOrg";

function AjouterEvenement() {
  const [titre, setTitre] = useState("");
  const [date, setDate] = useState("");
  const [heure, setHeure] = useState("");
  const [lieu, setLieu] = useState("");
  const [paf, setPaf] = useState("");
  const [sponsors, setSponsors] = useState("");
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const organisateurId = localStorage.getItem("organisateurId");
      if (!organisateurId) {
        setMessage("❌ ID de l'organisateur non trouvé. Veuillez vous reconnecter.");
        return;
      }

      // Envoi vers ton backend (exemple en POST)
      const formData = new FormData();
      formData.append("titre", titre);
      formData.append("date", date);
      formData.append("heure", heure);
      formData.append("lieu", lieu);
      formData.append("paf", paf);
      formData.append("sponsors", sponsors);
      formData.append("image", image);
      formData.append("organisateurId", organisateurId);

      const response = await fetch("http://localhost:5000/api/evenement/AjouterEvent", {
        method: "POST",
        body: formData
      });

      if (response.ok) {
        setMessage("✅ Événement ajouté avec succès !");
        setTitre("");
        setDate("");
        setHeure("");
        setLieu("");
        setPaf("");
        setSponsors("");
        setImage(null);
      } else {
        setMessage("❌ Erreur lors de l'ajout de l'événement.");
      }
    } catch (error) {
      setMessage("❌ Erreur de connexion au serveur.");
    }
  };

  // 📅 Calculer la date minimale (demain)
  const today = new Date();
  today.setDate(today.getDate() + 1);
  const minDate = today.toISOString().split("T")[0];

  return (
    <div className="register-container d-flex justify-content-center align-items-center">
      <NavBarInterface/>
      <div className="register-card shadow-lg p-4 rounded">
        <h2 className="text-center mb-4">Ajouter un Événement</h2>

        {/* Message */}
        {message && <p className="text-center">{message}</p>}

        <form onSubmit={handleSubmit}>

          {/* Titre */}
          <div className="mb-3 input-group">
            <span className="input-group-text bg-primary text-white">
              <i className="bi bi-type-bold"></i>
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Titre de l'événement"
              value={titre}
              onChange={(e) => setTitre(e.target.value)}
              required
            />
          </div>

          {/* Date */}
          <div className="mb-3 input-group">
            <span className="input-group-text bg-primary text-white">
              <i className="bi bi-calendar-event"></i>
            </span>
            <input
              type="date"
              className="form-control"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              min={minDate}
              required
            />
          </div>

          {/* Heure */}
          <div className="mb-3 input-group">
            <span className="input-group-text bg-primary text-white">
              <i className="bi bi-clock-fill"></i>
            </span>
            <input
              type="time"
              className="form-control"
              value={heure}
              onChange={(e) => setHeure(e.target.value)}
              required
            />
          </div>

          {/* Lieu */}
          <div className="mb-3 input-group">
            <span className="input-group-text bg-primary text-white">
              <i className="bi bi-geo-alt-fill"></i>
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Lieu"
              value={lieu}
              onChange={(e) => setLieu(e.target.value)}
              required
            />
          </div>

          {/* PAF */}
          <div className="mb-3 input-group">
            <span className="input-group-text bg-primary text-white">
              <i className="bi bi-cash-coin"></i>
            </span>
            <input
              type="number"
              className="form-control"
              placeholder="PAF (Ar)"
              value={paf}
              onChange={(e) => setPaf(e.target.value)}
              required
            />
          </div>

          {/* Sponsors */}
          <div className="mb-3 input-group">
            <span className="input-group-text bg-primary text-white">
              <i className="bi bi-people-fill"></i>
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Sponsors"
              value={sponsors}
              onChange={(e) => setSponsors(e.target.value)}
            />
          </div>

          {/* Image */}
          <div className="mb-3 input-group">
            <span className="input-group-text bg-primary text-white">
              <i className="bi bi-image-fill"></i>
            </span>
            <input
              type="file"
              className="form-control"
              onChange={(e) => setImage(e.target.files[0])}
              accept="image/*"
            />
          </div>

          {/* Bouton */}
          <button type="submit" className="btn btn-primary w-100">
            <i className="bi bi-plus-circle me-2"></i> Ajouter l'événement
          </button>
        </form>
      </div>
    </div>
  );
}

export default AjouterEvenement;
