import { useNavigate } from "react-router-dom";
import React, { useState, useEffect } from "react";
import axios from "axios";
// Import du sidebar admin
import SidebarAdmin from './SidebarAdmin';

/**
 * Tableau de bord Administrateur.
 * Fonctions principales :
 *  - Recherche unifiée (techniciens, entreprises, annonces) dans trois collections statiques
 *  - Navigation rapide vers les pages de détail selon le type (profil technicien / entreprise / annonce)
 *  - Accès vers modules de gestion dédiés (annonces, utilisateurs)
 *
 * Notes d'amélioration potentielles :
 *  - Remplacer les tableaux statiques par des données persistées (localStorage ou backend)
 *  - Debouncer la recherche pour réduire les recalculs
 *  - Ajouter pagination / tri si volume important
 *  - Introduire un tag de type plus visuel dans les résultats
 */

// ------------------------------
// Données statiques : techniciens (fallback / mock)
// ------------------------------
const allTechs = [
  {
    id: 1,
    nom: "Dupont",
    prenom: "Jean",
    email: "jean.dupont@email.com",
    specialite: "Électricien",
    ville: "Paris",
    actif: true,
    type: "technicien",
  },
  {
    id: 2,
    nom: "Martin",
    prenom: "Sophie",
    email: "sophie.martin@email.com",
    specialite: "Plombier",
    ville: "Lyon",
    actif: false,
    type: "technicien",
  },
  {
    id: 3,
    nom: "Durand",
    prenom: "Paul",
    email: "paul.durand@email.com",
    specialite: "Menuisier",
    ville: "Marseille",
    actif: true,
    type: "technicien",
  },
  {
    id: 4,
    nom: "Leroy",
    prenom: "Claire",
    email: "claire.leroy@email.com",
    specialite: "Carreleur",
    ville: "Nice",
    actif: true,
    type: "technicien",
  },
];

// ------------------------------
// Données statiques : entreprises
// ------------------------------
const allCompanies = [
  {
    id: 1,
    nom: "Tech Solutions",
    email: "contact@techsolutions.com",
    secteur: "Informatique",
    ville: "Lyon",
    actif: true,
    type: "entreprise",
  },
  {
    id: 2,
    nom: "Bâtir Futur",
    email: "contact@batirfutur.com",
    secteur: "Construction",
    ville: "Paris",
    actif: false,
    type: "entreprise",
  },
  {
    id: 3,
    nom: "Santé Plus",
    email: "contact@santeplus.com",
    secteur: "Santé",
    ville: "Marseille",
    actif: true,
    type: "entreprise",
  },
  {
    id: 4,
    nom: "Eco Vert",
    email: "contact@ecovert.com",
    secteur: "Environnement",
    ville: "Nice",
    actif: true,
    type: "entreprise",
  },
];

// ------------------------------
// Données statiques : annonces
// ------------------------------
const allAnnonces = [
  {
    id: 1,
    titre: "Technicien de maintenance",
    entreprise: "Tech Solutions",
    ville: "Lyon",
    date: "2025-09-01",
    description: "Maintenance préventive et curative sur site industriel.",
  },
  {
    id: 2,
    titre: "Chargé d'affaires BTP",
    entreprise: "Bâtir Futur",
    ville: "Paris",
    date: "2025-08-28",
    description: "Gestion de projets de construction et suivi de chantiers.",
  },
  {
    id: 3,
    titre: "Infirmier(e)",
    entreprise: "Santé Plus",
    ville: "Marseille",
    date: "2025-09-05",
    description: "Soins à domicile et accompagnement des patients.",
  },
];

// --------------------------------------------------
// Composant principal Admin
// --------------------------------------------------
const Admin = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  // Messagerie admin
  const [messages, setMessages] = useState([]);
  const apiBase = (process.env.REACT_APP_HOST || 'http://localhost:3000').replace(/\/+$/, '');

  useEffect(() => {
    const loadMessages = async () => {
      try {
        const { data } = await axios.get(`${apiBase}/reports/admin-messages`);
        setMessages(Array.isArray(data?.items) ? data.items.reverse() : []);
      } catch (e) {
        // silencieux
      }
    };
    loadMessages();
    const id = setInterval(loadMessages, 10000); // rafraîchit toutes les 10s
    return () => clearInterval(id);
  }, [apiBase]);

  // --------------------------------------------------
  // handleSearch : effectue une recherche plein texte naïve
  // - Filtre chaque collection sur plusieurs champs
  // - N'exécute la recherche que si >= 2 caractères pour limiter le bruit
  // - Ajoute un champ 'display' pour simplifier le rendu et un 'searchType' pour la navigation
  // --------------------------------------------------
  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    if (term.length < 2) {
      setSearchResults([]);
      return;
    }

    // Recherche techniciens
    const techResults = allTechs.filter(profile =>
      profile.nom.toLowerCase().includes(term) ||
      profile.prenom.toLowerCase().includes(term) ||
      profile.email.toLowerCase().includes(term) ||
      profile.specialite.toLowerCase().includes(term) ||
      profile.ville.toLowerCase().includes(term)
    ).map(profile => ({
      ...profile,
      searchType: "profil",
      display: `${profile.prenom} ${profile.nom} (Technicien, ${profile.specialite}, ${profile.ville})`
    }));

    // Recherche entreprises
    const companyResults = allCompanies.filter(company =>
      company.nom.toLowerCase().includes(term) ||
      company.email.toLowerCase().includes(term) ||
      company.secteur.toLowerCase().includes(term) ||
      company.ville.toLowerCase().includes(term)
    ).map(company => ({
      ...company,
      searchType: "profil",
      display: `${company.nom} (Entreprise, ${company.secteur}, ${company.ville})`
    }));

    // Recherche annonces
    const annonceResults = allAnnonces.filter(annonce =>
      annonce.titre.toLowerCase().includes(term) ||
      annonce.entreprise.toLowerCase().includes(term) ||
      annonce.ville.toLowerCase().includes(term) ||
      annonce.description.toLowerCase().includes(term)
    ).map(annonce => ({
      ...annonce,
      searchType: "annonce",
      display: `${annonce.titre} - ${annonce.entreprise} (${annonce.ville})`
    }));

    setSearchResults([...techResults, ...companyResults, ...annonceResults]);
  };

  const handleGoToResult = (result) => {
    if (result.searchType === "profil") {
      if (result.type === "technicien") {
        navigate(`/UserTech/${result.id}`);
      } else if (result.type === "entreprise") {
        navigate(`/UserCompany/${result.id}`);
      }
    } else if (result.searchType === "annonce") {
      navigate(`/Adminannonces/${result.id}`);
    }
  };

  return (
    <div className="flex">
      <SidebarAdmin />
      <main className="flex-1 container mx-auto p-6 ml-16 md:ml-64 min-h-screen">
        <h1 className="text-2xl font-bold mb-4">Tableau de bord Administrateur</h1>

        {/* Barre de recherche (entrée utilisateur) */}
        <input
          type="text"
          value={searchTerm}
          onChange={handleSearch}
          placeholder="Rechercher un profil ou une annonce..."
          className="w-full p-2 border rounded mb-4"
        />
        {/* Résultats dynamiques si taille > 0 */}
        {searchResults.length > 0 && (
          <div className="mb-4">
            <div className="font-bold mb-2">Résultats :</div>
            <ul>
              {searchResults.map(result => (
                <li key={`${result.searchType}-${result.id}`}>
                  <button
                    className="text-blue-600 underline"
                    onClick={() => handleGoToResult(result)}
                  >
                    {result.display}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Section gestion des offres d'emploi */}
          <div className="bg-white rounded shadow p-4">
            <h2 className="text-lg font-semibold mb-2">Gestion des offres d'emploi</h2>
            <button
              className="bg-blue-500 text-white px-4 py-2 rounded"
              onClick={() => navigate("/Adminannonces")}
            >
              Modifier une offre
            </button>
          </div>

          {/* Section gestion des utilisateurs (techniciens & entreprises) */}
          <div className="bg-white rounded shadow p-4">
            <h2 className="text-lg font-semibold mb-2">Gestion des utilisateurs</h2>
            <button
              className="bg-blue-500 text-white px-4 py-2 rounded"
              onClick={() => navigate("/UserTech")}>
              Voir les techniciens
            </button>
            <button
              className="bg-green-500 text-white px-4 py-2 rounded ml-2"
              onClick={() => navigate("/UserCompany")}>
              Voir les entreprises
            </button>
          </div>

          {/* Messagerie Admin */}
          <div className="bg-white rounded shadow p-4">
            <h2 className="text-lg font-semibold mb-2">Messagerie (Signalements)</h2>
            {messages.length === 0 ? (
              <p className="text-gray-500">Aucun message.</p>
            ) : (
              <ul className="space-y-2 max-h-64 overflow-auto">
                {messages.map(m => (
                  <li key={m.id} className="border rounded p-2">
                    <div className="text-xs text-gray-500">{new Date(m.createdAt).toLocaleString()}</div>
                    <div className="font-semibold">Signalement annonce #{m.postId}</div>
                    <div>Raison: {m.reason}</div>
                    {m.details && <div>Détails: {m.details}</div>}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Liste des techniciens */}
        <div className="mt-6 bg-white rounded shadow p-4">
          <h2 className="text-lg font-semibold mb-2">Liste des techniciens</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {allTechs.map((t) => (
              <div key={t.id} className="border p-3 rounded flex flex-col justify-between">
                <div>
                  <div className="font-semibold text-base">{t.prenom} {t.nom}</div>
                  <div className="text-sm text-gray-600">{t.specialite} • {t.ville}</div>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className={`text-sm font-medium ${t.actif ? 'text-green-600' : 'text-red-600'}`}>
                    {t.actif ? 'Actif' : 'Inactif'}
                  </span>
                  <button onClick={() => navigate(`/UserTech/${t.id}`)} className="text-blue-600 underline text-sm">
                    Voir profil
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Admin;