import { Sequelize } from "sequelize";

const sequelize = new Sequelize("evenementreact", "root", "", {
  host: "localhost",
  dialect: "mysql",
});

try {
  await sequelize.authenticate();
  console.log("✅ Connexion réussie à la base MySQL");
} catch (error) {
  console.error("❌ Erreur de connexion :", error);
}

export default sequelize;
