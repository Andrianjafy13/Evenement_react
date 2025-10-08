import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./User.js"; // import pour la relation

const Evenement = sequelize.define("Evenement", {
  titre: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  dateEvenement: {
    type: DataTypes.DATEONLY, // uniquement la date
    allowNull: false,
  },
  heureEvenement: {
    type: DataTypes.TIME, // uniquement l'heure
    allowNull: false,
  },
  lieu: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  paf: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  sponsors: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  image: {
    type: DataTypes.STRING, // chemin de l'image
    allowNull: true,
  },
  // ✅ clé étrangère
  organisateurId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User, // table "users"
      key: "id",
    },
  },
}, {
  tableName: "evenement", 
  timestamps: true,
});

// 🔗 Relation avec User (Organisateur)
User.hasMany(Evenement, {
  foreignKey: "organisateurId",
  as: "evenement"
});

Evenement.belongsTo(User, {
  foreignKey: "organisateurId",
  as: "organisateur"
});

export default Evenement;
