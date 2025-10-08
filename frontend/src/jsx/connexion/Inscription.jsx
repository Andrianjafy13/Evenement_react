// frontend/src/jsx/Inscription.jsx
import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '../../css/style.css';
import { Link } from 'react-router-dom';

function Inscription() {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [message, setMessage] = useState(""); // Pour afficher un message de succès ou erreur

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nom: nom,
          email: email,
          contact: contact,
          password: motDePasse
        })
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("✅ Inscription réussie !");
        setNom("");
        setEmail("");
        setContact("");
        setMotDePasse("");
      } else {
        setMessage(`❌ Erreur : ${data.error || "Impossible de s'inscrire"}`);
      }
    } catch (error) {
      setMessage("❌ Erreur de connexion au serveur");
    }
  };

  return (
    <div className="register-container d-flex justify-content-center align-items-center">
      <div className="register-card shadow-lg p-4 rounded">
        <h2 className="text-center mb-4">Inscription</h2>

        {/* Message de retour */}
        {message && <p className="text-center">{message}</p>}

        <form onSubmit={handleSubmit}>
          {/* Nom */}
          <div className="mb-3 input-group">
            <span className="input-group-text bg-success text-white">
              <i className="bi bi-person-fill"></i>
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Nom complet"
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              required
            />
          </div>

          {/* Email */}
          <div className="mb-3 input-group">
            <span className="input-group-text bg-success text-white">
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

          {/* Contact */}
          <div className="mb-3 input-group">
            <span className="input-group-text bg-success text-white">
              <i className="bi bi-telephone-fill"></i>
            </span>
            <input
              type="tel"
              className="form-control"
              placeholder="Numéro de téléphone"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              required
            />
          </div>

          {/* Mot de passe */}
          <div className="mb-3 input-group">
            <span className="input-group-text bg-success text-white">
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
          <button type="submit" className="btn btn-success w-100">
            <i className="bi bi-person-plus-fill me-2"></i> S'inscrire
          </button>
        </form>

        <p className="mt-3 text-center">
          Vous avez déjà un compte ? <Link to="/connexion">Connectez-vous</Link>
        </p>
      </div>
    </div>
  );
}

export default Inscription;
