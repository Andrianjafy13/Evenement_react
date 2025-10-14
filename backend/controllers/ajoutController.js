import Evenement from "../models/AjoutEvent.js";
import Billet from "../models/AchatBillet.js";

export const ajoutEvent = async (req, res) => {
    try {
      const { titre, lieu, paf, sponsors, organisateurId } = req.body;
      const imagePath = req.file ? req.file.filename : null;
      const newAjout = await Evenement.create({
        titre,
        dateEvenement: req.body.date,   // ⚡ mapping
        heureEvenement: req.body.heure, // ⚡ mapping
        lieu,
        paf,
        sponsors,
        image: imagePath,
        organisateurId
      });
  
      res.status(201).json({
        message: "L'ajout est bien réussi",
        evenement: {
          id: newAjout.id,
          titre: newAjout.titre,
          lieu: newAjout.lieu,
        }
      });
    } catch (err) {
      console.error("Erreur ajoutEvent:", err);
      res.status(500).json({ message: "Erreur serveur", error: err.message });
    }
  };

  // Code d'achat de billet
  export const achatBillet = async (req, res) => {
    try {
      const {titre, nom, email, nombre} = req.body;
      const evenement = await Evenement.findOne({ where: { titre } });
      if (!evenement) {
        return res.status(404).json({ message: "Événement non trouvé" });
      }
      const achatBillet = await Billet.create({
        titre,
        nom,
        email,
        nombre,
        eventId: evenement.id
        // organisateurId: evenement.organisateurId
      });
      res.status(201).json({
        message: "Achat de billet réussi",
        billet: {
          id: achatBillet.id,
          titre: achatBillet.titre,
          nom: achatBillet.nom,
          email: achatBillet.email,
          nombre: achatBillet.nombre
        }
      });
    }
    catch (err) {
      console.error("Erreur achatBillet:", err);
      res.status(500).json({ message: "Erreur serveur", error: err.message });
    }
  };
  