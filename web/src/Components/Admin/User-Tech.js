import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import SidebarAdmin from "./SidebarAdmin";

/**
 * Composant d'administration : liste des profils techniciens.
 * - Fallback : un tableau de données statiques (initialProfiles)
 * - Persistance : localStorage (clé STORAGE_KEY)
 * - Sauvegarde : immédiate sur chaque modification de champ ou toggle actif/inactif
 * - Préparation backend : placeholders (PUT / PATCH) pour future intégration API
 */

// ------------------------------
// Données de fallback (utilisées si localStorage est vide / corrompu)
// ------------------------------
const initialProfiles = [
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

// Clé unique utilisée pour sérialiser la liste dans localStorage
const STORAGE_KEY = "admin_techs"; // ex: localStorage.getItem(STORAGE_KEY)

const UserTech = () => {
  const [profiles, setProfiles] = useState(initialProfiles);
  const [editId, setEditId] = useState(null);
  const navigate = useNavigate();

  // --------------------------------------------------
  // Chargement initial : on tente de recharger une version persistée
  // (exécuté une seule fois au montage). Si rien, on garde le fallback.
  // --------------------------------------------------
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setProfiles(parsed);
      }
    } catch (e) {
      console.warn("Impossible de lire les techniciens", e);
    }
  }, []);

  // --------------------------------------------------
  // persist(next)
  // Centralise la mise à jour de l'état + écriture localStorage.
  // Protégé par try/catch pour éviter un crash en navigation privée
  // ou quota plein.
  // --------------------------------------------------
  const persist = (next) => {
    setProfiles(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      console.warn("Impossible d'écrire les techniciens", e);
    }
  };

  // --------------------------------------------------
  // handleChange(e, id)
  // Met à jour la valeur d'un champ pour un profil précis puis persiste.
  // Pas de debounce ici : simple et immédiat (peut être optimisé + tard).
  // --------------------------------------------------
  const handleChange = (e, id) => {
    const { name, value } = e.target;
    const next = profiles.map((profile) =>
      profile.id === id ? { ...profile, [name]: value } : profile
    );
    persist(next); // sauvegarde immédiate
  };

  // --------------------------------------------------
  // handleSave()
  // Actuellement, ne fait que sortir du mode édition.
  // Prévu pour envoyer un batch de changements au backend si besoin.
  // --------------------------------------------------
  const handleSave = () => {
    setEditId(null);
    // Placeholder futur: PUT /technicians
  };

  // --------------------------------------------------
  // handleToggleActif(id)
  // Inverse le statut actif/inactif et persiste immédiatement.
  // --------------------------------------------------
  const handleToggleActif = (id) => {
    const next = profiles.map((profile) =>
      profile.id === id ? { ...profile, actif: !profile.actif } : profile
    );
    persist(next);
    // Placeholder futur: PATCH /technicians/:id/actif
  };

  return (
    <div className="flex">
      <SidebarAdmin />
      <main className="flex-1 container mx-auto p-6 ml-16 md:ml-64 min-h-screen">
        <h2 className="text-lg font-bold mb-4 text-center">Profils Techniciens</h2>
        <div className="max-w-3xl mx-auto bg-white p-4 rounded shadow">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {profiles.map((profile) => (
              <div
                key={profile.id}
                className="border rounded p-3 bg-gray-50 flex flex-col justify-between"
              >
                <div>
                  {/* Nom */}
                  <div>
                    <label className="font-semibold">Nom :</label>
                    {editId === profile.id ? (
                      <input
                        type="text"
                        name="nom"
                        value={profile.nom}
                        onChange={(e) => handleChange(e, profile.id)}
                        className="border rounded px-2 py-1 ml-2"
                      />
                    ) : (
                      <span className="ml-2">{profile.nom}</span>
                    )}
                  </div>
                  <div>
                    <label className="font-semibold">Prénom :</label>
                    {editId === profile.id ? (
                      <input
                        type="text"
                        name="prenom"
                        value={profile.prenom}
                        onChange={(e) => handleChange(e, profile.id)}
                        className="border rounded px-2 py-1 ml-2"
                      />
                    ) : (
                      <span className="ml-2">{profile.prenom}</span>
                    )}
                  </div>
                  <div>
                    <label className="font-semibold">Email :</label>
                    {editId === profile.id ? (
                      <input
                        type="email"
                        name="email"
                        value={profile.email}
                        onChange={(e) => handleChange(e, profile.id)}
                        className="border rounded px-2 py-1 ml-2"
                      />
                    ) : (
                      <span className="ml-2">{profile.email}</span>
                    )}
                  </div>
                  <div>
                    <label className="font-semibold">Spécialité :</label>
                    {editId === profile.id ? (
                      <input
                        type="text"
                        name="specialite"
                        value={profile.specialite}
                        onChange={(e) => handleChange(e, profile.id)}
                        className="border rounded px-2 py-1 ml-2"
                      />
                    ) : (
                      <span className="ml-2">{profile.specialite}</span>
                    )}
                  </div>
                  <div>
                    <label className="font-semibold">Ville :</label>
                    {editId === profile.id ? (
                      <input
                        type="text"
                        name="ville"
                        value={profile.ville}
                        onChange={(e) => handleChange(e, profile.id)}
                        className="border rounded px-2 py-1 ml-2"
                      />
                    ) : (
                      <span className="ml-2">{profile.ville}</span>
                    )}
                  </div>
                  <div>
                    <label className="font-semibold">Statut :</label>
                    <span
                      className={`ml-2 font-bold ${
                        profile.actif ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {profile.actif ? "Actif" : "Inactif"}
                    </span>
                    <button
                      className="ml-4 px-2 py-1 bg-gray-200 rounded text-xs"
                      onClick={() => handleToggleActif(profile.id)}
                    >
                      {profile.actif ? "Désactiver" : "Activer"}
                    </button>
                  </div>
                </div>
                <div className="mt-3 flex gap-2">
                  {editId === profile.id ? (
                    <button
                      className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
                      onClick={handleSave}
                    >
                      Sauvegarder
                    </button>
                  ) : (
                    <button
                      className="bg-green-500 text-white px-3 py-1 rounded text-sm"
                      onClick={() => setEditId(profile.id)}
                    >
                      Modifier
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-center">
            <button
              className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
              onClick={() => navigate("/admin")}
            >
              Retour au dashboard
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserTech;