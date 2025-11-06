import React from "react";
import { useNavigate } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

function Footer() {

    const navigate = useNavigate();
  // Fonction de scroll vers une section par ID
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    } else {
      console.warn(`Section avec id="${id}" introuvable.`);
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-0">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">

        {/* Logo + Description */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">Event's</h2>
          <p className="text-sm">
            Plateforme de gestion et réservation d’événements.  
            Découvrez, organisez et participez aux meilleurs événements près de chez vous !
          </p>
        </div>

        {/* Liens rapides */}
        <div>
          <h3 className="text-xl text-white font-semibold mb-4">Navigation</h3>
          <ul className="space-y-2">
            <li>
              <button 
                className="hover:text-white no-underline"
                onClick={() => scrollToSection("propos")}
              >
                À propos
              </button>
            </li>
            <li>
                <button 
                className="hover:text-white no-underline"
                onClick={() => scrollToSection("evenement")}
                >
                Evenement
              </button></li>
              <li>
              <button 
                className="hover:text-white no-underline"
                onClick={() => navigate("/Contact")}
              >
                Contact
              </button>
            </li>

            {/* Navigation vers Connexion */}
            <li>
              <button 
                className="hover:text-white no-underline"
                onClick={() => navigate("/Connexion")}
              >
                Connexion
              </button>
            </li>
          </ul>
        </div>

        {/* Réseaux sociaux */}
        <div>
          <h3 className="text-xl text-white font-semibold mb-4">Suivez-nous</h3>
          <div className="flex space-x-4 text-2xl">
            <a href="#" className="hover:text-white"><FaFacebook /></a>
            <a href="#" className="hover:text-white"><FaInstagram /></a>
            <a href="#" className="hover:text-white"><FaTwitter /></a>
          </div>
        </div>
      </div>

      {/* Ligne du bas */}
      <div className="border-t border-gray-700 mt-8 pt-5 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Event's — Tous droits réservés.
      </div>
    </footer>
  );
}

export default Footer;
