import express from "express";
import multer from "multer";
import { Op } from "sequelize";
import { loginUser, registerUser } from "../controllers/userController.js";
import { ajoutEvent, achatBillet } from "../controllers/ajoutController.js";
import Evenement from "../models/AjoutEvent.js";
import Billet from "../models/AchatBillet.js";
import { getAchatId, getEvenementId, modifier, suprimerAchat, suprimerEvenement } from "../controllers/modifierSuprim.js";

const router = express.Router();

  const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/"),
    filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
  });

  const upload = multer({ storage });

// Router pour post
router.post("/register", registerUser);
router.post("/Connecter",loginUser);
router.post("/AjouterEvent", upload.single("image"),ajoutEvent);
router.post("/AchatBillet",achatBillet);
router.put("/ModifierEvenement/:id", upload.single("image"), modifier);
router.delete("/Supprimer/:id", suprimerEvenement);
router.delete("/SuprimerBillet/:idAchat", suprimerAchat);

router.get("/Get/:id", getEvenementId);
router.get("/GetAchat/:idAchat", getAchatId);


// Router pour get
// Compter les événements
router.get("/count/:organisateurId", async (req, res) => {
  try {
    const organisateurId = req.params.organisateurId;
    const count = await Evenement.count({
      where: { organisateurId }
    });
    res.json({ total: count });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Compter par billet acheter
router.get("/countAchat/:organisateurId", async (req, res) => {
  try {
    const { organisateurId } = req.params;
    const countsAchat = await Billet.count({
      include: [
        {
          model: Evenement,
          as: "Evenement",
          where: { organisateurId: organisateurId}
        },
      ],
    });
    res.json({ total : countsAchat });
  }catch (err) {
    res.status(500).json({error: err.message});
  }
});

// Liste des evenement publier sur le patie client
router.get("/ListeEvents", async (req, res) => {
  try {
    const today = new Date();

    // Récupérer les événements futurs
    const eventActuel = await Evenement.findAll({
      where: {
        dateEvenement: {
          [Op.gte]: today // Événements dont la date de début est aujourd'hui ou dans le futur
        }
      },
      order: [["createdAt", "DESC"]]
    });

    // Récupérer les événements passés
    const eventPasse = await Evenement.findAll({
      where: {
        dateEvenement: {
          [Op.lt]: today // Événements dont la date de début est dans le passé
        }
      },
      order: [["createdAt", "DESC"]]
    });

    res.json({ actuels: eventActuel, passer: eventPasse });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Liste des evenement par organisateur
router.get("/ListeEvent/:organisateurId", async (req, res) => {
  try {
    const organisateurId = req.params.organisateurId; // ✅ récupérer directement
    const event = await Evenement.findAll({ 
      where: { organisateurId },   // filtrage par clé étrangère
      order: [["createdAt", "DESC"]] 
    });

    if (event.length === 0) {
      return res.json({ message: "Aucun événement trouvé pour cet organisateur" });
    }

    res.json(event);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/ListAchat/:organisateurId", async (req, res) => {
  try {
    const { organisateurId } = req.params;

    const billets = await Billet.findAll({
      include: [
        {
          model: Evenement,
          as: "Evenement",
          where: { organisateurId: organisateurId},
          attributes: ["id", "titre"],
        },
      ],
    });

    if (!billets || billets.length === 0) {
      return res.json({ message: "Aucun billet acheté pour cet organisateur." });
    }

    res.status(200).json(billets);
  } catch (error) {
    console.error("Erreur lors de la récupération des billets :", error);
    res.status(500).json({ error: error.message });
  }
});
// Recherche d'événements

router.get("/recherche", async (req, res) => {
  try {
    const { query } = req.query;

    // ✅ Si le champ de recherche est vide
    if (!query || query.trim() === "") {
      const eventsVide = await Evenement.findAll({
        order: [["createdAt", "DESC"]],
      });
      return res.json(eventsVide);
    }

    // ✅ Recherche insensible à la casse compatible MySQL
    const resultats = await Evenement.findAll({
      where: {
        [Op.or]: [
          {
            titre: {
              [Op.like]: `%${query}%`, // ⚠️ utiliser Op.like et pas iLike
            },
          },
          {
            lieu: {
              [Op.like]: `%${query}%`, // Optionnel : permet aussi de rechercher par lieu
            },
          },
        ],
      },
      order: [["createdAt", "DESC"]],
    });

    res.json(resultats);
  } catch (err) {
    console.error("Erreur backend recherche :", err);
    res.status(500).json({ error: err.message });
  }
});


export default router;
