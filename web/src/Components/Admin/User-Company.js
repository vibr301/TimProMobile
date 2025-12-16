import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import SidebarAdmin from "./SidebarAdmin";

/**
 * Composant d'administration : liste des entreprises.
 * Objectifs :
 *  - Afficher et éditer les profils d'entreprises.
 *  - Persister immédiatement chaque changement via localStorage (clé STORAGE_KEY).
 *  - Fournir des placeholders pour future intégration backend (PUT / PATCH).
 *  - Fallback vers des données statiques si aucune donnée persistée.
 */

// ------------------------------
// Fallback statique (utilisé si localStorage est vide / invalide)
// ------------------------------
const initialCompanies = [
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

// Clé unique utilisée pour sérialiser la liste dans localStorage
const STORAGE_KEY = "admin_companies"; // ex: localStorage.getItem(STORAGE_KEY)

const UserCompany = () => {
  const [companies, setCompanies] = useState(initialCompanies);
  const [editId, setEditId] = useState(null);
  const navigate = useNavigate();

  // --------------------------------------------------
  // Chargement initial : tentative de lecture localStorage.
  // Si aucune donnée valide, on conserve le fallback `initialCompanies`.
  // --------------------------------------------------
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setCompanies(parsed);
        }
      }
    } catch (e) {
      console.warn("Impossible de lire les entreprises depuis localStorage", e);
    }
  }, []);

  // --------------------------------------------------
  // persist(next)
  // Centralise mise à jour de l'état + écriture localStorage.
  // Try/catch pour éviter la casse (quota, navigation privée...).
  // --------------------------------------------------
  const persist = (next) => {
    setCompanies(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      console.warn("Impossible d'écrire les entreprises dans localStorage", e);
    }
  };

  // --------------------------------------------------
  // handleChange(e, id)
  // Met à jour un champ d'une entreprise spécifique puis persiste.
  // Sauvegarde immédiate → pas besoin de bouton dédié.
  // --------------------------------------------------
  const handleChange = (e, id) => {
    const { name, value } = e.target;
    const next = companies.map((company) =>
      company.id === id ? { ...company, [name]: value } : company
    );
    persist(next); // sauvegarde immédiate
  };

  // --------------------------------------------------
  // handleSave()
  // Actuellement : ferme le mode édition.
  // Futur : envoyer un batch de modifications au backend.
  // --------------------------------------------------
  const handleSave = () => {
    setEditId(null);
    // Placeholder futur: PUT /companies
  };

  // --------------------------------------------------
  // handleToggleActif(id)
  // Inverse le statut actif/inactif d'une entreprise.
  // Persistance immédiate.
  // --------------------------------------------------
  const handleToggleActif = (id) => {
    const next = companies.map((company) =>
      company.id === id ? { ...company, actif: !company.actif } : company
    );
    persist(next);
    // Placeholder futur: PATCH /companies/:id/actif
  };

  return (
    <div className="flex">
      <SidebarAdmin />
      <main className="flex-1 container mx-auto p-6 ml-16 md:ml-64 min-h-screen">
        <h2 className="text-lg font-bold mb-4 text-center">Profils Entreprises</h2>
        <div className="max-w-3xl mx-auto bg-white p-4 rounded shadow">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {companies.map((company) => (
              <div
                key={company.id}
                className="border rounded p-3 bg-gray-50 flex flex-col justify-between"
              >
                <div>
                  {/* Nom */}
                  <div>
                    <label className="font-semibold">Nom :</label>
                    {editId === company.id ? (
                      <input
                        type="text"
                        name="nom"
                        value={company.nom}
                        onChange={(e) => handleChange(e, company.id)}
                        className="border rounded px-2 py-1 ml-2"
                      />
                    ) : (
                      <span className="ml-2">{company.nom}</span>
                    )}
                  </div>
                  {/* Email */}
                  <div>
                    <label className="font-semibold">Email :</label>
                    {editId === company.id ? (
                      <input
                        type="email"
                        name="email"
                        value={company.email}
                        onChange={(e) => handleChange(e, company.id)}
                        className="border rounded px-2 py-1 ml-2"
                      />
                    ) : (
                      <span className="ml-2">{company.email}</span>
                    )}
                  </div>
                  {/* Secteur */}
                  <div>
                    <label className="font-semibold">Secteur :</label>
                    {editId === company.id ? (
                      <input
                        type="text"
                        name="secteur"
                        value={company.secteur}
                        onChange={(e) => handleChange(e, company.id)}
                        className="border rounded px-2 py-1 ml-2"
                      />
                    ) : (
                      <span className="ml-2">{company.secteur}</span>
                    )}
                  </div>
                  {/* Ville */}
                  <div>
                    <label className="font-semibold">Ville :</label>
                    {editId === company.id ? (
                      <input
                        type="text"
                        name="ville"
                        value={company.ville}
                        onChange={(e) => handleChange(e, company.id)}
                        className="border rounded px-2 py-1 ml-2"
                      />
                    ) : (
                      <span className="ml-2">{company.ville}</span>
                    )}
                  </div>
                  {/* Statut + toggle */}
                  <div>
                    <label className="font-semibold">Statut :</label>
                    <span
                      className={`ml-2 font-bold ${
                        company.actif ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {company.actif ? "Actif" : "Inactif"}
                    </span>
                    <button
                      className="ml-4 px-2 py-1 bg-gray-200 rounded text-xs"
                      onClick={() => handleToggleActif(company.id)}
                    >
                      {company.actif ? "Désactiver" : "Activer"}
                    </button>
                  </div>
                </div>
                <div className="mt-3 flex gap-2">
                  {editId === company.id ? (
                    <button
                      className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
                      onClick={handleSave}
                    >
                      Sauvegarder
                    </button>
                  ) : (
                    <button
                      className="bg-green-500 text-white px-3 py-1 rounded text-sm"
                      onClick={() => setEditId(company.id)}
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

export default UserCompany;