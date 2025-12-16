import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import SidebarAdmin from "./SidebarAdmin";

/**
 * Composant d'administration : liste des annonces.
 * - Affiche les annonces et permet l'édition inline champ par champ.
 * - Persistance locale via localStorage (clé STORAGE_KEY) avec sauvegarde immédiate.
 * - Placeholders pour future intégration backend (PUT / PATCH).
 * - Fallback : tableau statique `allAnnonces` si aucune donnée persistée.
 */

// ------------------------------
// Fallback des annonces (utilisé si localStorage est vide / invalide)
// ------------------------------
const allAnnonces = [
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

// Clé localStorage partagée avec la page détail des annonces
const STORAGE_KEY = "admin_annonces"; // ex: localStorage.getItem(STORAGE_KEY)

const AdminAnnonces = () => {
  const [annonces, setAnnonces] = useState(allAnnonces);
  const [editId, setEditId] = useState(null);
  const navigate = useNavigate();

  // --------------------------------------------------
  // Chargement initial : tente de recharger une version persistée des annonces.
  // Si rien de valide trouvé, conserve le fallback.
  // --------------------------------------------------
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setAnnonces(parsed);
        }
      }
    } catch (e) {
      console.warn("Impossible de lire les annonces depuis localStorage", e);
    }
  }, []);

  // --------------------------------------------------
  // persist(next)
  // Centralise mise à jour + écriture localStorage.
  // Try/catch pour prévenir les erreurs silencieuses (quota, mode privé...).
  // --------------------------------------------------
  const persist = (next) => {
    setAnnonces(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      console.warn("Impossible d'écrire les annonces dans localStorage", e);
    }
  };

  // --------------------------------------------------
  // handleChange(e, id)
  // Met à jour un champ d'une annonce (édition inline) puis persiste immédiatement.
  // --------------------------------------------------
  const handleChange = (e, id) => {
    const { name, value } = e.target;
    const next = annonces.map((annonce) =>
      annonce.id === id ? { ...annonce, [name]: value } : annonce
    );
    persist(next); // sauvegarde immédiate pour conserver même sans clic sur "Sauvegarder"
  };

  // --------------------------------------------------
  // handleSave()
  // Ici sert uniquement à fermer le mode édition.
  // Futur : envoi batch vers backend (PUT /annonces).
  // --------------------------------------------------
  const handleSave = () => {
    setEditId(null);
    // Placeholder pour call API futur (PUT /annonces)
    // fetch('/api/annonces', { method: 'PUT', body: JSON.stringify(annonces) })
  };

  // --------------------------------------------------
  // handleToggleActif(id)
  // Inverse le statut actif/inactif d'une annonce et persiste.
  // --------------------------------------------------
  const handleToggleActif = (id) => {
    const next = annonces.map((annonce) =>
      annonce.id === id ? { ...annonce, actif: !annonce.actif } : annonce
    );
    persist(next);
    // API futur pour statut actif/inactif
  };

  return (
    <div className="flex">
      <SidebarAdmin />
      <main className="flex-1 container mx-auto p-6 ml-16 md:ml-64 min-h-screen">
        {/* Titre principal */}
        <h2 className="text-lg font-bold mb-4 text-center">Liste des annonces</h2>
        <div className="max-w-3xl mx-auto bg-white p-4 rounded shadow">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {annonces.map((annonce) => (
              <div
                key={annonce.id}
                className="border rounded p-3 bg-gray-50 flex flex-col justify-between"
              >
                <div>
                  <div>
                    {/* Entreprise */}
                    <div className="text-sm mb-1">
                      <label className="font-semibold">Entreprise :</label>{" "}
                      {editId === annonce.id ? (
                        <input
                          type="text"
                          name="entreprise"
                          value={annonce.entreprise}
                          onChange={(e) => handleChange(e, annonce.id)}
                          className="border rounded px-2 py-1 ml-2"
                        />
                      ) : (
                        <span className="ml-2">{annonce.entreprise}</span>
                      )}
                    </div>

                    {/* Ville */}
                    <div className="text-sm mb-1">
                      <label className="font-semibold">Ville :</label>{" "}
                      {editId === annonce.id ? (
                        <input
                          type="text"
                          name="ville"
                          value={annonce.ville}
                          onChange={(e) => handleChange(e, annonce.id)}
                          className="border rounded px-2 py-1 ml-2"
                        />
                      ) : (
                        <span className="ml-2">{annonce.ville}</span>
                      )}
                    </div>

                    {/* Date */}
                    <div className="text-sm mb-1">
                      <label className="font-semibold">Date :</label>{" "}
                      {editId === annonce.id ? (
                        <input
                          type="date"
                          name="date"
                          value={annonce.date}
                          onChange={(e) => handleChange(e, annonce.id)}
                          className="border rounded px-2 py-1 ml-2"
                        />
                      ) : (
                        <span className="ml-2">{annonce.date}</span>
                      )}
                    </div>

                    {/* Description */}
                    <div className="text-sm mb-2">
                      <label className="font-semibold">Description :</label>{" "}
                      {editId === annonce.id ? (
                        <input
                          type="text"
                          name="description"
                          value={annonce.description}
                          onChange={(e) => handleChange(e, annonce.id)}
                          className="border rounded px-2 py-1 ml-2"
                        />
                      ) : (
                        <span className="ml-2">{annonce.description}</span>
                      )}
                    </div>

                    {/* Statut + toggle */}
                    <div className="text-sm mb-2">
                      <span className="font-semibold">Statut :</span>
                      <span
                        className={`ml-2 font-bold ${
                          annonce.actif ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {annonce.actif ? "Active" : "Inactive"}
                      </span>
                      <button
                        className="ml-4 px-2 py-1 bg-gray-200 rounded text-xs"
                        onClick={() => handleToggleActif(annonce.id)}
                      >
                        {annonce.actif ? "Désactiver" : "Activer"}
                      </button>
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex gap-2">
                  {editId === annonce.id ? (
                    <button
                      className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
                      onClick={handleSave}
                    >
                      Sauvegarder
                    </button>
                  ) : (
                    <button
                      className="bg-green-500 text-white px-3 py-1 rounded text-sm"
                      onClick={() => setEditId(annonce.id)}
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

export default AdminAnnonces;