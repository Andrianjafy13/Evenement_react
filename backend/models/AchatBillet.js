import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import Evenement from "./AjoutEvent.js"; // import pour la relation

const Billet = sequelize.define("Billet", {
    titre: {
        type: DataTypes.STRING,
        allowNull: false
    },
    nom: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false
    },
    nombre: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    eventId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: "Evenement",
            key: "id"
        },
    },
}, {
    tableName: "billet",
    timestamps: true
});
Evenement.hasMany(Billet, {
    foreignKey: "eventId",
    as:"billet"
});
Billet.belongsTo(Evenement, {
    foreignKey: "eventId",
    as: "evenement"
})
export default Billet;