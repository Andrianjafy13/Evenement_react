import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

import { createRoot } from 'react-dom/client'
import React from 'react';
import ReactDom from 'react-dom/client';
import { BrowserRouter as Router, Route, Routes, BrowserRouter } from 'react-router-dom';
import './index.css'
import Connexion from './jsx/connexion/Connexion.jsx';
import Inscription from './jsx/connexion/Inscription.jsx';
import Dashboard from './jsx/contenues/Dasboard.jsx';
import AjouterEvenement from './jsx/contenues/AjoutEvent.jsx';
import ListeEvent from './jsx/contenues/ListeEvenement.jsx';
import Accueil from './jsx/contenues/Accueil.jsx';
import Recherche from './jsx/contenues/Recherche.jsx';
import AcheterBillet from './jsx/contenues/AcheterBillet.jsx';
import Modifier from './jsx/contenues/Modifier.jsx';
import ListeAchat from './jsx/contenues/ListeAchat.jsx';
import Evenement from './jsx/contenues/Evenements.jsx';

createRoot(document.getElementById('root')).render(

  /* Declaration de la route */
  <BrowserRouter>
    <Routes>
        {/* <Route path="/" element={<NavBarInterface />} /> */}
        <Route path="/" element={<Accueil />} />
        <Route path="/evenements" element={<Evenement />} />
        <Route path="/recherche" element={<Recherche />} />
        <Route path="/Connexion" element={<Connexion />} />
        <Route path="/inscription" element={<Inscription />} />
        <Route path="/Accueil Organisateur" element={<Dashboard />} />
        <Route path="/Ajout Evenement" element={< AjouterEvenement/>} />
        <Route path="/Liste Evenement" element={<ListeEvent/>} />
        <Route path="/Liste Achat" element={<ListeAchat/>} />
        <Route path="/Acheter" element={<AcheterBillet/>} />
        <Route path="/ModifierEvenement/:id" element={<Modifier/>} />
    </Routes>
  </BrowserRouter>
)
