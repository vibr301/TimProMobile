import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

/**
 * Page détail d'une annonce.
 * - Récupère l'id de l'annonce via la route (useParams)
 * - Charge les annonces depuis localStorage sous la clé STORAGE_KEY
 * - Fallback si aucune donnée persistée : tableau `defaultAnnonces`
 * - Édition inline avec sauvegarde immédiate (localStorage) sur chaque changement
 * - Toggles statut actif/inactif
 * - Prépare future intégration backend (PUT / PATCH) via placeholders
 */

// ------------------------------
// Fallback : annonces statiques si localStorage vide / invalide
// ------------------------------
const defaultAnnonces = [
  {
    id: 1,
    titre: "Technicien de maintenance",
    entreprise: "Tech Solutions",
    ville: "Lyon",
    date: "2025-09-01",
    description: "Maintenance préventive et curative sur site industriel.",
    actif: true,
  },
  {
    id: 2,
    titre: "Chargé d'affaires BTP",
    entreprise: "Bâtir Futur",
    ville: "Paris",
    date: "2025-08-28",
    description: "Gestion de projets de construction et suivi de chantiers.",
    actif: true,
  },
  {
    id: 3,
    titre: "Infirmier(e)",
    entreprise: "Santé Plus",
    ville: "Marseille",
    date: "2025-09-05",
    description: "Soins à domicile et accompagnement des patients.",
    actif: true,
  },
];

// Clé commune partagée avec la liste (`Admin-annonces.js`)
const STORAGE_KEY = "admin_annonces"; // ex: localStorage.getItem(STORAGE_KEY)

const AdminAnnoncesId = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [editMode, setEditMode] = useState(false);
  const [currentAnnonces, setCurrentAnnonces] = useState(null);

  // --------------------------------------------------
  // Chargement initial (et à chaque changement d'id)
  // 1. Lecture localStorage
  // 2. Validation (doit être un tableau)
  // 3. Fallback si nécessaire
  // 4. Sélection de l'annonce par son id
  // --------------------------------------------------
  useEffect(() => {
    let source = defaultAnnonces;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) source = parsed;
      }
    } catch (e) {
      console.warn("Impossible de lire localStorage", e);
    }
    const found = source.find(a => a.id === Number(id));
    setCurrentAnnonces(found || null);
  }, [id]);

  if (!currentAnnonces) {
    return (
      <div className="max-w-md mx-auto bg-white p-4 rounded shadow text-center">
        <h2 className="text-lg font-bold mb-2">Annonce introuvable</h2>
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
  // handleChange : met à jour un champ et réécrit la liste complète persistée
  // --------------------------------------------------
  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...currentAnnonces, [name]: value };
    setCurrentAnnonces(updated);
    // Sauvegarde immédiate
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      let list = defaultAnnonces;
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) list = parsed;
      }
      const next = list.map(a => (a.id === updated.id ? updated : a));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (err) {
      console.warn("Echec sauvegarde annonce", err);
    }
  };

  // --------------------------------------------------
  // handleSave : ferme le mode édition (persist déjà fait à chaque frappe)
  // Placeholder pour futur PUT /annonces/:id
  // --------------------------------------------------
  const handleSave = () => {
    setEditMode(false);
    // Placeholder futur: PUT /annonces/:id
  };

  // --------------------------------------------------
  // handleToggleActif : inverse actif/inactif puis persiste la liste
  // --------------------------------------------------
  const handleToggleActif = () => {
    const updated = { ...currentAnnonces, actif: !currentAnnonces.actif };
    setCurrentAnnonces(updated);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      let list = defaultAnnonces;
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) list = parsed;
      }
      const next = list.map(a => (a.id === updated.id ? updated : a));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (err) {
      console.warn("Echec toggle actif", err);
    }
    // Placeholder futur: PATCH /annonces/:id/actif
  };

  return (
    <div className="max-w-md mx-auto bg-white p-4 rounded shadow">
      {/* Titre principal */}
      <h2 className="text-lg font-bold mb-4">Descriptif de l'annonce</h2>
      <div className="space-y-3">
        {/* Champs dynamiques avec sous-composant Row */}
        <Row label="Titre" name="titre" value={currentAnnonces.titre} editMode={editMode} onChange={handleChange} />
        <Row label="Entreprise" name="entreprise" value={currentAnnonces.entreprise} editMode={editMode} onChange={handleChange} />
        <Row label="Ville" name="ville" value={currentAnnonces.ville} editMode={editMode} onChange={handleChange} />
        <Row label="Date" name="date" type="date" value={currentAnnonces.date} editMode={editMode} onChange={handleChange} />
        <Row label="Description" name="description" value={currentAnnonces.description} editMode={editMode} onChange={handleChange} />
        <div>
          {/* Statut + toggle */}
          <label className="font-semibold">Statut :</label>
          <span className={`ml-2 font-bold ${currentAnnonces.actif ? "text-green-600" : "text-red-600"}`}>
            {currentAnnonces.actif ? "Active" : "Inactive"}
          </span>
          <button
            className="ml-4 px-2 py-1 bg-gray-200 rounded text-xs"
            onClick={handleToggleActif}
          >
            {currentAnnonces.actif ? "Désactiver" : "Activer"}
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

// Sous-composant pour réduire la duplication : rend un champ en lecture ou édition
const Row = ({ label, name, value, editMode, onChange, type = "text" }) => (
  <div>
    <label className="font-semibold">{label} :</label>
    {editMode ? (
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="border rounded px-2 py-1 ml-2"
      />
    ) : (
      <span className="ml-2">{value}</span>
    )}
  </div>
);

export default AdminAnnoncesId;