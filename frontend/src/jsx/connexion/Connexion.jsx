// frontend/src/jsx/Connexion.jsx
import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '../../css/style.css';
import { Link, useNavigate } from 'react-router-dom';

function Connexion() {
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/users/Connecter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password: motDePasse }), // backend attend "password"
      });

      const data = await res.json();

      if (res.ok) {
        // Vérifie où se trouve l'ID dans la réponse
        const organisateurId = data.id || (data.user && data.user.id);
        const organisateurNom = data.nom || (data.user && data.user.nom);
        const organisateurEmail = data.email || (data.user && data.user.email);

        if (!organisateurId) {
          alert("❌ Impossible de récupérer l'ID de l'organisateur !");
          return;
        }

        // ✅ Stockage dans le localStorage
        localStorage.setItem("token", data.token || "");
        localStorage.setItem("organisateurId", organisateurId);
        localStorage.setItem("organisateurNom", organisateurNom || "");
        localStorage.setItem("organisateurEmail", organisateurEmail || "");

        console.log("Organisateur connecté, ID:", organisateurId);

        // ✅ Redirection vers la page de l'organisateur
        navigate("/Accueil Organisateur");
      } else {
        alert(data.message || "Erreur lors de la connexion");
      }
    } catch (error) {
      console.error(error);
      alert("Erreur serveur");
    }
  };

  return (
    <div className="login-container d-flex justify-content-center align-items-center">
      <div className="login-card shadow-lg p-4 rounded">
        <h2 className="text-center mb-4">Connexion</h2>
        
        <form onSubmit={handleSubmit}>
          {/* Champ Email */}
          <div className="mb-4 input-group">
            <span className="input-group-text bg-primary text-white">
              <i className="bi bi-envelope-fill"></i>
            </span>
            <input
              type="email"
              className="form-control"
              placeholder="Adresse e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Champ Mot de passe */}
          <div className="mb-4 input-group">
            <span className="input-group-text bg-primary text-white">
              <i className="bi bi-lock-fill"></i>
            </span>
            <input
              type="password"
              className="form-control"
              placeholder="Mot de passe"
              value={motDePasse}
              onChange={(e) => setMotDePasse(e.target.value)}
              required
            />
          </div>

          {/* Bouton */}
          <button type="submit" className="btn btn-primary w-100">
            <i className="bi bi-box-arrow-in-right me-2"></i> Se connecter
          </button>
        </form>

        <p className="mt-3 text-center">
          Pas encore de compte ? <Link to="/inscription">Inscrivez-vous</Link>
        </p>

        <div className="text-center mt-3">
          <img 
            src="/images/festivale2.jpg"
            alt="Décoration"
            className="login-footer-img"
          />
        </div>

        <div className="text-center mt-3">
          <Link to="/" className="btn btn-secondary">
            <i className="bi bi-house-fill me-2"></i> Retour à l'accueil
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Connexion;
