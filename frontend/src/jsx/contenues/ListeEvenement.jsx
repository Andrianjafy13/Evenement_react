import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../../css/style.css";
import NavBarInterface from "../navaBar/NavBarInterfaceOrg";
import { CiEdit } from "react-icons/ci";
import { MdDeleteForever } from "react-icons/md";
import { Link } from "react-router-dom";

function ListeEvent() {
  const [evenements, setEvenements] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    // Appel API pour récupérer la liste des événements
    
    const organisateurId = localStorage.getItem("organisateurId");
    if (!organisateurId) {
      setMessage("Veuillez vous renconnecter ! ");
    }

    fetch(`http://localhost:5000/api/evenements/ListeEvent/${organisateurId}`)
      .then((res) => res.json())
      .then((data) => {
        if(data.message) {
          setMessage(data.message);
        } else {
          setEvenements(data)
        }
      })
      .catch((err) => console.error("Erreur :", err));
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Etes-vous supprimer cet evenement ?")){
      try{
        const response = await fetch(`http://localhost:5000/api/evenement/Supprimer/${id}`, {
          method: "DELETE",
        });
        if(response.ok) {
          alert("Evénement supprimé avec succès");
          // Mettre à jour la liste des événements après suppression
          setEvenements(evenements.filter(evt => evt.id !== id));
        } else {
          alert("Erreur lors de la suppression de l'événement");
        }
      }catch(error){
        console.error("Erreur lors de la suppression :", error);
      }
    }
  };

  return (

    <div>
      <NavBarInterface />
      <div className="container mt-5">
        <h3 className="text-center mb-4">
          <i className="bi bi-calendar2-week-fill me-2"></i>
          Liste des Événements
        </h3>

        <div className="table-responsive shadow rounded">
          <table className="table table-hover align-middle text-center">
            <thead className="table-primary">
              <tr>
                <th>#</th>
                <th>Titre</th>
                <th>Date</th>
                <th>Heure</th>
                <th>Lieu</th>
                <th>PAF</th>
                <th>Sponsor</th>
                <th>Image</th>
                <th colSpan={2}> Action </th>
              </tr>
            </thead>
            <tbody>
            {message && <p className="text-center text-danger">{message}</p>}
              {evenements.length > 0 ? (
                evenements.map((evt, index) => (
                  <tr key={evt.id}>

                    <td>{index + 1}</td>
                    <td>{evt.titre}</td>
                    <td>{new Date(evt.dateEvenement).toLocaleDateString()}</td>
                    <td>{evt.heureEvenement}</td>
                    <td>{evt.lieu}</td>
                    <td>{evt.paf} Ar</td>
                    <td>{evt.sponsors}</td>
                    <td>
                      <img
                        src={`http://localhost:5000/uploads/${evt.image}`}
                        alt={evt.titre}
                        width="70"
                        height="50"
                        className="rounded shadow-sm"
                      />
                    </td>
                    <td>
                      <Link to={`/ModifierEvenement/${evt.id}`}>
                        <button>
                          <CiEdit />
                        </button>
                      </Link>
                    </td>
                    <td>
                      <button onClick={() => handleDelete(evt.id)}>
                        <MdDeleteForever className="bg-red"/>
                      </button>
                      
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-muted">
                    Aucun événement trouvé
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ListeEvent;
