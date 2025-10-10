// frontend/src/jsx/contenues/Modifier.jsx
import React, { useEffect, useState } from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import NavBarInterface from '../navaBar/NavBarInterfaceOrg';
import { MdEditCalendar } from "react-icons/md";
import { useNavigate, useParams } from 'react-router-dom';

function Modifier() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [evenement, setEvenements] = useState({
    titre: "",
    date: "",
    heure: "",
    lieu: "",
    sponsors: "",
    paf: "",
    image: "",
  });

  const [message, setMessage] = useState("");

  // Charger l'événement et mapper les noms de champs
  useEffect(() => {
    fetch(`http://localhost:5000/api/evenements/Get/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Événement non trouvé");
        return res.json();
      })
      .then((data) => {
        setEvenements({
          titre: data.titre || "",
          // si dateEvenement est un Date ISO on prend la partie date
          date: data.dateEvenement ? data.dateEvenement.toString().split("T")[0] : (data.date || ""),
          heure: data.heureEvenement || (data.heure || ""),
          lieu: data.lieu || "",
          sponsors: data.sponsors || "",
          paf: data.paf || "",
          image: data.image || ""
        });
      })
      .catch((err) => {
        console.error("Erreur de chargement:", err);
        setMessage("Erreur de chargement de l'événement");
      });
  }, [id]);

  const handleChange = (e) => {
    setEvenements({ ...evenement, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setEvenements({ ...evenement, image: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("titre", evenement.titre);
    formData.append("lieu", evenement.lieu);
    formData.append("date", evenement.date);
    formData.append("heure", evenement.heure);
    formData.append("sponsors", evenement.sponsors);
    formData.append("paf", evenement.paf);
    if (evenement.image instanceof File) {
      formData.append("image", evenement.image);
    }

    try {
      const res = await fetch(`http://localhost:5000/api/evenement/ModifierEvenement/${id}`, {
        method: "PUT",
        body: formData, // NE PAS définir headers : fetch mettra le Content-Type multipart/form-data automatiquement
      });

      if (res.ok) {
        setMessage("Événement modifié avec succès !");
        setTimeout(() => navigate("/Liste Evenement"), 1200);
      } else {
        const err = await res.json();
        setMessage(err.message || "Erreur lors de la modification");
      }
    } catch (error) {
      console.error("Erreur modification:", error);
      setMessage("Erreur réseau lors de la modification");
    }
  };

  return (
    <div className="container mt-4">
      <NavBarInterface />
      <h3 className="text-center mb-4">
        <i className="bi bi-pencil-square me-2"></i>
        Modification d'Événement
      </h3>
      {message && <p className="alert alert-info text-center">{message}</p>}

      <form onSubmit={handleSubmit} className="p-4 shadow rounded bg-light">
        <div className="mb-3">
          <label className="form-label mr-500">Titre</label>
          <input type="text" name="titre" className="form-control" value={evenement.titre} onChange={handleChange} required />
        </div>

        <div className="mb-3">
          <label className="form-label mr-500">Lieu</label>
          <input type="text" name="lieu" className="form-control" value={evenement.lieu} onChange={handleChange} required />
        </div>

        <div className="mb-3">
          <label className="form-label mr-500">Date</label>
          <input type="date" name="date" className="form-control" value={evenement.date} onChange={handleChange} required />
        </div>

        <div className="mb-3">
          <label className="form-label mr-500">Heure</label>
          <input type="time" name="heure" className="form-control" value={evenement.heure} onChange={handleChange} required />
        </div>

        <div className="mb-3">
          <label className="form-label mr-500">Sponsors</label>
          <input type="text" name="sponsors" className="form-control" value={evenement.sponsors} onChange={handleChange} />
        </div>

        <div className="mb-3">
          <label className="form-label mr-500">PAF</label>
          <input type="number" name="paf" className="form-control" value={evenement.paf} onChange={handleChange} />
        </div>

        {evenement.image && !(evenement.image instanceof File) && (
          <div className="mb-3">
            <label>Image actuelle :</label>
            <div>
              <img src={`http://localhost:5000/uploads/${evenement.image}`} alt="Image actuelle" width="150" className="rounded mt-2" />
            </div>
          </div>
        )}

        <div className="mb-3">
          <label className="form-label">Nouvelle image *</label>
          <input type="file" name="image" className="form-control" onChange={handleFileChange} />
        </div>

        <button type="submit" className="btn btn-primary">
          <i className="bi bi-save"></i> Enregistrer les modifications
        </button>
      </form>
    </div>
  );
}

export default Modifier;
