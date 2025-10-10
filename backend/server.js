// backend/server.js

import express from 'express';
import cors from 'cors';
import userRoutes from "./routes/userRoutes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));

// Exemple de route
app.get('/', (req, res) => {
  res.send('API Backend Événement 🚀');
});

// Routes d'inscription et API 
app.use("/api/users", userRoutes);
app.use("/api/evenement", userRoutes);

app.use("/api/evenements",userRoutes);


// Lancer le serveur
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Serveur backend démarré sur http://localhost:${PORT}`);
});
