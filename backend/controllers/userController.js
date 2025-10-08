import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const registerUser = async (req, res) => {
  try {
    const { nom, email, contact, password } = req.body;

    // Vérifier si l'email existe déjà
    const existUser = await User.findOne({ where: { email } });
    if (existUser) {
      return res.status(400).json({ message: "Cet email est déjà utilisé" });
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Créer l'utilisateur
    const newUser = await User.create({
      nom,
      email,
      contact,
      password: hashedPassword
    });

    res.status(201).json({
      message: "L'inscription est bien réussie",
      user: { id: newUser.id, nom: newUser.nom, email: newUser.email }
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// CODE DE CONNEXION 

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Vérifie si l'utilisateur existe
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({ message: "Utilisateur introuvable" });
    }

    // Compare le mot de passe
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Mot de passe incorrect" });
    }

    // Génère un token JWT
    const token = jwt.sign(
      { id: user.id, email: user.email },
      "SECRET_KEY", // ⚠ à mettre dans .env
      { expiresIn: "1h" }
    );

    res.status(200).json({
      message: "Connexion réussie",
      user: {
        id: user.id,
        nom: user.nom,
        email: user.email,
      },
      token,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};