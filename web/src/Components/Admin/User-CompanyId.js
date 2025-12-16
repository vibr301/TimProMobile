import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

/**
 * Page de détail d'une entreprise.
 * - Récupère l'identifiant dans l'URL (useParams)
 * - Charge la liste persistée d'entreprises depuis localStorage (clé STORAGE_KEY)
 * - Fallback sur des données statiques si aucune donnée ou si corruption
 * - Sauvegarde immédiate à chaque modification de champ / changement de statut
 * - Prépare l'intégration future d'un backend (placeholders PUT / PATCH)
 */

// ------------------------------
// Fallback : données statiques (utilisées uniquement si localStorage vide / invalide)
// ------------------------------
const defaultCompanies = [
  {
    id: 1,
    nom: "Tech Solutions",
    email: "contact@techsolutions.com",
    secteur: "Informatique",
    ville: "Lyon",
    actif: true,
  },
  {
    id: 2,
    nom: "Bâtir Futur",
    email: "contact@batirfutur.com",
    secteur: "Construction",
    ville: "Paris",
    actif: false,
  },
  {
    id: 3,
    nom: "Santé Plus",
    email: "contact@santeplus.com",
    secteur: "Santé",
    ville: "Marseille",
    actif: true,
  },
  {
    id: 4,
    nom: "Eco Vert",
    email: "contact@ecovert.com",
    secteur: "Environnement",
    ville: "Nice",
    actif: true,
  },
];

// Clé partagée avec la liste (`User-Company.js`) pour cohérence
const STORAGE_KEY = "admin_companies"; // ex: localStorage.getItem(STORAGE_KEY)

const UserCompanyId = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [editMode, setEditMode] = useState(false);
  const [currentCompany, setCurrentCompany] = useState(null);

  // --------------------------------------------------
  // Chargement initial (et à chaque changement d'id)
  // 1. Lecture localStorage
  // 2. Validation (doit être un tableau)
  // 3. Fallback sur `defaultCompanies` si nécessaire
  // 4. Sélection de l'entreprise par son id
  // --------------------------------------------------
  useEffect(() => {
    let source = defaultCompanies;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) source = parsed;
      }
    } catch (e) {
      console.warn("Impossible de lire localStorage", e);
    }
    const found = source.find(c => c.id === Number(id));
    setCurrentCompany(found || null);
  }, [id]);

  if (!currentCompany) {
    return (
      <div className="max-w-md mx-auto bg-white p-4 rounded shadow text-center">
        <h2 className="text-lg font-bold mb-2">Profil introuvable</h2>
        <button
          className="bg-blue-500 text-white px-3 py-1 rounded text-sm mt-4"
          onClick={() => navigate("/admin")}
        >
          Retour au dashboard
        </button>
      </div>
    );
  }

  // --------------------------------------------------
  // handleChange : met à jour un champ de l'entreprise + persiste toute la liste
  // (Stratégie simple; optimisation possible si dataset volumineux).
  // --------------------------------------------------
  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...currentCompany, [name]: value };
    setCurrentCompany(updated);
    // Sauvegarde immédiate
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      let list = defaultCompanies;
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) list = parsed;
      }
      const next = list.map(c => (c.id === updated.id ? updated : c));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (err) {
      console.warn("Echec sauvegarde entreprise", err);
    }
  };

  // --------------------------------------------------
  // handleSave : ici ne fait que fermer le mode édition.
  // Futur : déclencher un PUT /companies/:id.
  // --------------------------------------------------
  const handleSave = () => {
    setEditMode(false);
    // Placeholder futur: PUT /companies/:id
  };

  // --------------------------------------------------
  // handleToggleActif : inverse le champ actif puis réécrit la liste.
  // --------------------------------------------------
  const handleToggleActif = () => {
    const updated = { ...currentCompany, actif: !currentCompany.actif };
    setCurrentCompany(updated);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      let list = defaultCompanies;
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) list = parsed;
      }
      const next = list.map(c => (c.id === updated.id ? updated : c));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (err) {
      console.warn("Echec toggle actif entreprise", err);
    }
    // Placeholder futur: PATCH /companies/:id/actif
  };

  return (
    <div className="max-w-md mx-auto bg-white p-4 rounded shadow">
      {/* Titre principal */}
      <h2 className="text-lg font-bold mb-2">Profil Entreprise</h2>
      <div className="space-y-2">
        <div>
          {/* Nom */}
          <label className="font-semibold">Nom :</label>
          {editMode ? (
            <input
              type="text"
              name="nom"
              value={currentCompany.nom}
              onChange={handleChange}
              className="border rounded px-2 py-1 ml-2"
            />
          ) : (
            <span className="ml-2">{currentCompany.nom}</span>
          )}
        </div>
        <div>
          {/* Email */}
          <label className="font-semibold">Email :</label>
          {editMode ? (
            <input
              type="email"
              name="email"
              value={currentCompany.email}
              onChange={handleChange}
              className="border rounded px-2 py-1 ml-2"
            />
          ) : (
            <span className="ml-2">{currentCompany.email}</span>
          )}
        </div>
        <div>
          {/* Secteur */}
          <label className="font-semibold">Secteur :</label>
          {editMode ? (
            <input
              type="text"
              name="secteur"
              value={currentCompany.secteur}
              onChange={handleChange}
              className="border rounded px-2 py-1 ml-2"
            />
          ) : (
            <span className="ml-2">{currentCompany.secteur}</span>
          )}
        </div>
        <div>
          {/* Ville */}
          <label className="font-semibold">Ville :</label>
          {editMode ? (
            <input
              type="text"
              name="ville"
              value={currentCompany.ville}
              onChange={handleChange}
              className="border rounded px-2 py-1 ml-2"
            />
          ) : (
            <span className="ml-2">{currentCompany.ville}</span>
          )}
        </div>
        <div>
          {/* Statut + toggle */}
          <label className="font-semibold">Statut :</label>
          <span className={`ml-2 font-bold ${currentCompany.actif ? "text-green-600" : "text-red-600"}`}>
            {currentCompany.actif ? "Actif" : "Inactif"}
          </span>
          <button
            className="ml-4 px-2 py-1 bg-gray-200 rounded text-xs"
            onClick={handleToggleActif}
          >
            {currentCompany.actif ? "Désactiver" : "Activer"}
          </button>
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        {editMode ? (
          <button
            className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
            onClick={handleSave}
          >
            Sauvegarder
          </button>
        ) : (
          <button
            className="bg-green-500 text-white px-3 py-1 rounded text-sm"
            onClick={() => setEditMode(true)}
          >
            Modifier
          </button>
        )}
        <button
          className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
          onClick={() => navigate("/admin")}
        >
          Retour au dashboard
        </button>
      </div>
    </div>
  );
};

export default UserCompanyId;