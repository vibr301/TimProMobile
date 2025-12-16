import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

/**
 * Page de détail d'un technicien.
 * - Récupère l'id via la route.
 * - Charge les données depuis localStorage (clé STORAGE_KEY) ou fallback statique.
 * - Sauvegarde immédiatement chaque édition de champ ou changement de statut.
 * - Fournit des placeholders pour future intégration API (PUT / PATCH).
 */

// ------------------------------
// Fallback : profils par défaut (utilisés si localStorage vide ou invalide)
// ------------------------------
const defaultTechs = [
  {
    id: 1,
    nom: "Dupont",
    prenom: "Jean",
    email: "jean.dupont@email.com",
    specialite: "Électricien",
    ville: "Paris",
    actif: true,
  },
  {
    id: 2,
    nom: "Martin",
    prenom: "Sophie",
    email: "sophie.martin@email.com",
    specialite: "Plombier",
    ville: "Lyon",
    actif: false,
  },
  {
    id: 3,
    nom: "Durand",
    prenom: "Paul",
    email: "paul.durand@email.com",
    specialite: "Menuisier",
    ville: "Marseille",
    actif: true,
  },
  {
    id: 4,
    nom: "Leroy",
    prenom: "Claire",
    email: "claire.leroy@email.com",
    specialite: "Carreleur",
    ville: "Nice",
    actif: true,
  },
];

// Clé partagée avec la liste (User-Tech.js) pour garantir cohérence
const STORAGE_KEY = "admin_techs"; // ex: localStorage.getItem(STORAGE_KEY)

const UserTechId = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [editMode, setEditMode] = useState(false);
  const [currentProfile, setCurrentProfile] = useState(null);

  // --------------------------------------------------
  // Chargement initial : on tente de lire localStorage, sinon fallback.
  // Déclenché à chaque changement d'id (navigation vers un autre profil).
  // --------------------------------------------------
  useEffect(() => {
    let source = defaultTechs;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) source = parsed;
      }
    } catch (e) {
      console.warn("Impossible de lire localStorage techniciens", e);
    }
    const found = source.find(p => p.id === Number(id));
    setCurrentProfile(found || null);
  }, [id]);

  if (!currentProfile) {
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
  // handleChange : met à jour un champ du profil puis réécrit la liste entière en localStorage.
  // (Stratégie simple; pourrait être optimisée si dataset volumineux.)
  // --------------------------------------------------
  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...currentProfile, [name]: value };
    setCurrentProfile(updated);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      let list = defaultTechs;
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) list = parsed;
      }
      const next = list.map(p => (p.id === updated.id ? updated : p));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (err) {
      console.warn("Echec sauvegarde profil technicien", err);
    }
  };

  // --------------------------------------------------
  // handleSave : à ce stade ne fait que sortir du mode édition.
  // Prévu pour envoyer les modifications au backend (PUT) plus tard.
  // --------------------------------------------------
  const handleSave = () => {
    setEditMode(false);
    // Placeholder futur: PUT /technicians/:id
  };

  // --------------------------------------------------
  // handleToggleActif : inverse le statut actif/inactif et persiste en localStorage.
  // --------------------------------------------------
  const handleToggleActif = () => {
    const updated = { ...currentProfile, actif: !currentProfile.actif };
    setCurrentProfile(updated);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      let list = defaultTechs;
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) list = parsed;
      }
      const next = list.map(p => (p.id === updated.id ? updated : p));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (err) {
      console.warn("Echec toggle actif technicien", err);
    }
    // Placeholder futur: PATCH /technicians/:id/actif
  };

  return (
    <div className="max-w-md mx-auto bg-white p-4 rounded shadow">
      {/* Titre principal */}
      <h2 className="text-lg font-bold mb-2">Profil Technicien</h2>
      <div className="space-y-2">
        <div>
          {/* Nom */}
          <label className="font-semibold">Nom :</label>
          {editMode ? (
            <input
              type="text"
              name="nom"
              value={currentProfile.nom}
              onChange={handleChange}
              className="border rounded px-2 py-1 ml-2"
            />
          ) : (
            <span className="ml-2">{currentProfile.nom}</span>
          )}
        </div>
        <div>
          {/* Prénom */}
          <label className="font-semibold">Prénom :</label>
          {editMode ? (
            <input
              type="text"
              name="prenom"
              value={currentProfile.prenom}
              onChange={handleChange}
              className="border rounded px-2 py-1 ml-2"
            />
          ) : (
            <span className="ml-2">{currentProfile.prenom}</span>
          )}
        </div>
        <div>
          {/* Email */}
          <label className="font-semibold">Email :</label>
          {editMode ? (
            <input
              type="email"
              name="email"
              value={currentProfile.email}
              onChange={handleChange}
              className="border rounded px-2 py-1 ml-2"
            />
          ) : (
            <span className="ml-2">{currentProfile.email}</span>
          )}
        </div>
        <div>
          {/* Spécialité */}
          <label className="font-semibold">Spécialité :</label>
          {editMode ? (
            <input
              type="text"
              name="specialite"
              value={currentProfile.specialite}
              onChange={handleChange}
              className="border rounded px-2 py-1 ml-2"
            />
          ) : (
            <span className="ml-2">{currentProfile.specialite}</span>
          )}
        </div>
        <div>
          {/* Ville */}
          <label className="font-semibold">Ville :</label>
          {editMode ? (
            <input
              type="text"
              name="ville"
              value={currentProfile.ville}
              onChange={handleChange}
              className="border rounded px-2 py-1 ml-2"
            />
          ) : (
            <span className="ml-2">{currentProfile.ville}</span>
          )}
        </div>
        <div>
          {/* Statut + toggle */}
          <label className="font-semibold">Statut :</label>
          <span className={`ml-2 font-bold ${currentProfile.actif ? "text-green-600" : "text-red-600"}`}>
            {currentProfile.actif ? "Actif" : "Inactif"}
          </span>
          <button
            className="ml-4 px-2 py-1 bg-gray-200 rounded text-xs"
            onClick={handleToggleActif}
          >
            {currentProfile.actif ? "Désactiver" : "Activer"}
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
            className="bg-yellow-500 text-white px-3 py-1 rounded text-sm"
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

export default UserTechId;