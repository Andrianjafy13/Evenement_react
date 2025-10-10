import React, {useState} from "react";
import { useLocation } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import "../../css/style.css";
import NavBarInterface from "../navaBar/NavBarInterface";



function AcheterBillet() {

    const location = useLocation();
    const titreEvent = location.state?.titre || "";

    const[nom, setNom] = React.useState("");
    const[email, setEmail] = React.useState("");
    const[nombre, setNombre] = React.useState(1);
    const [titre, setTitre] = React.useState(titreEvent);
    const [message, setMessage] = React.useState(""); // Pour afficher un message de succès ou erreur

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Logique d'achat de billet ici
        alert(`Achat de ${nombre} billet(s) pour ${nom} (${email})`);

        try {
           
            const res = await fetch("http://localhost:5000/api/evenement/AchatBillet", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({titre, nom, email, nombre})
            });
            if(res.ok){
                setMessage("✅ Achat réussi !");
                setTitre("");
                setNom("");
                setEmail("");
                setNombre(1);
            }
            else {
                setMessage(`❌ Erreur : ${data.error || "Impossible d'acheter le billet"}`);
            }
        }
        catch (error) {
            console.error("Erreur lors de l'achat du billet:", error);
        }
    };
    return (
        <div className="ticket-container container mt-4">
            <NavBarInterface />
            <div className="ticket-header">
                <h2 className="text-primary"><i className="bi bi-ticket-perforated-fill"></i> Achat de Billet</h2>
            </div>
            {message && <p className="text-center">{message}</p>}
            <form onSubmit={handleSubmit} className="p-3 shadow rounded bg-light">
                <div className="input-group mb-3">
                    <span className="input-group-text"><i className="bi bi-person-fill"></i></span>
                    <input type="text" className="form-control" placeholder="Titre de l'événement" 
                    value={titre}
                    readOnly
                    onChange={(e) => setTitre(e.target.value)}                
                    required />
                </div>
                <div className="input-group mb-3">
                    <span className="input-group-text"><i className="bi bi-person-fill"></i></span>
                    <input type="text" className="form-control" placeholder="Nom et Prénom" 
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}                
                    required />
                </div>
                <div className="input-group mb-3">
                    <span className="input-group-text"><i className="bi bi-envelope-fill"></i></span>
                    <input type="email" className="form-control" placeholder="Email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required />
                </div>
                <div className="input-group mb-3">
                    <span className="input-group-text"><i className="bi bi-123"></i></span>
                    <input type="number" className="form-control" placeholder="Nombre de billets"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    min="1" required />
                </div>
                <button type="submit" className="btn btn-buy">
                    <i className="bi bi-cart-fill"></i> Acheter
                </button>

            </form>
        </div>
    )
}

export default AcheterBillet;
