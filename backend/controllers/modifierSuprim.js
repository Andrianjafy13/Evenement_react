import Evenement from "../models/AjoutEvent.js";
import fs from "fs";
import path from "path";

export const getEvenementId = async (req, res) => {
    try {
        const { id } = req.params;
        const evenement = await Evenement.findByPk(id);
        if (!evenement) {
            return res.status(404).json({message: "Evenement non trouve"});
        }
        res.status(202).json(evenement)
    }catch (error) {
        console.error("Erreur récupération événement:", error);
        res.status(500).json({ message: "Erreur serveur" });
    }
};

export const modifier = async (req, res) => {
    try {
      const { id } = req.params;
  
      // Si la requête est multipart/form-data, multer aura rempli req.body et req.file
      const { titre, date, heure, lieu, sponsors, paf } = req.body || {};
  
      const imagePath = req.file ? req.file.filename : null;
  
      const evenement = await Evenement.findByPk(id);
      if (!evenement) return res.status(404).json({ message: "Événement non trouvé" });
  
      await evenement.update({
        titre: titre ?? evenement.titre,
        dateEvenement: date ?? evenement.dateEvenement,
        heureEvenement: heure ?? evenement.heureEvenement,
        lieu: lieu ?? evenement.lieu,
        sponsors: sponsors ?? evenement.sponsors,
        paf: paf ?? evenement.paf,
        image: imagePath ?? evenement.image
      });
  
      return res.status(200).json({ message: "Événement modifié avec succès", evenement });
    } catch (error) {
      console.error("Erreur modification événement:", error);
      return res.status(500).json({ message: "Erreur serveur", error: error.message });
    }
  };

  // fonction suprimer

  export const suprimerEvenement = async (req, res) => {
    try {
        const { id } = req.params;

        const evenement = await Evenement.findByPk(id);
        if(!evenement) {
          return res.status(404).json({message: "Evenement non trouver"});
        }
        if (evenement.image) {
          const imagePath = path.join("uploads", evenement.image);
    
          // Vérifie si le fichier existe avant suppression
          if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
            console.log("Image supprimée :", imagePath);
          }
        }
        await evenement.destroy();
        res.status(202).json({message: "Evenement suprimer avec succées!!"});

    }catch (error) {
        console.error("erreur suprimer evenement:", error);
        res.status(500).json({message: "erreur server : ", error,message});
    }
  };