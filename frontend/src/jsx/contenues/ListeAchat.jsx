import React, { useEffect, useState } from 'react'
import NavBarInterface from '../navaBar/NavBarInterfaceOrg';
import { CiEdit } from "react-icons/ci";
import { MdDeleteForever } from "react-icons/md";
import { Link } from "react-router-dom"; 

function ListeAchat() {
    const [billet, setBillet] = useState([]);
    const [message, setMessage] = useState("");

    useEffect (() => {

      const organisateurId = localStorage.getItem("organisateurId");

        if(!organisateurId) {
          setMessage("Reconecter l'organisateur");
          return;
        }

        fetch(`http://localhost:5000/api/evenements/ListAchat/${organisateurId}`)

        .then((res) => res.json())
        .then((data) => {
            if(data.message) {
                setMessage(data.message)
            }
            else {
                setBillet(data)
            }
        })
        .catch((err) => console.error("Erreur :", err));
    }, []);

    const handleDelete = async (id) => {
      if (window.confirm("Etes-vous supprimer cet Billet ?")){
        try{
          const response = await fetch(`http://localhost:5000/api/evenement/SuprimerBillet/${id}`, {
            method: "DELETE",
          });
          if(response.ok) {
            alert("Billet supprimé avec succès");
            // Mettre à jour la liste des événements après suppression
            setBillet(billet.filter(blt => blt.id !== id));
          } else {
            alert("Erreur lors de la suppression de billet");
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
          Liste des achats
        </h3>

        <div className="table-responsive shadow rounded">
          <table className="table table-hover align-middle text-center">
            <thead className="table-primary">
              <tr>
                <th>Titre</th>
                <th>Nom et Prenom</th>
                <th>Email</th>
                <th>Nombre de billet</th>
                <th colSpan={1}> Action </th>
              </tr>
            </thead>
            <tbody>
            {message && <p className="text-center text-danger">{message}</p>}
              {billet.length > 0 ? (
                billet.map((blt) => (
                  <tr key={blt.id}>
                    <td>{blt.Evenement?.titre}</td>
                    <td>{blt.nom}</td>
                    <td>{blt.email}</td>
                    <td>{blt.nombre}</td>
                    <td>
                      <button onClick={() => handleDelete(blt.id)}>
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
  )
}
export default ListeAchat;