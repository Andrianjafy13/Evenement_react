import Evenement from "../models/AjoutEvent.js";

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
  