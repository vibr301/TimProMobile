import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
// import Header from "../Header";
import Swal from 'sweetalert2';
import { FaChartBar, FaFileAlt, FaTachometerAlt, FaUser, FaEnvelope } from "react-icons/fa";
import CompetencesPicker from "../Dashboard/CompetencePicker";
import CompetencePicker from "../Dashboard/CompetencePicker";
import SidebarCompany from "./SidebarCompany";
import NavbarCompany from "./NavbarCompany";
import CompanyMap, { DEFAULT_MAP } from "./CompanyMap";

const CompanyAdsManagement = () => {
    const [ads, setAds] = useState([]);
    const [newAd, setNewAd] = useState({ title: "", description: "", sector: "", city: "", startingDate: "", endingDate: "" });
    const [search, setSearch] = useState("");
    const [sectorFilter, setSectorFilter] = useState("");
    const [cityFilter, setCityFilter] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [selectedAd, setSelectedAd] = useState(null);

    // -----------------------------------
    const [requiredSkills, setRequiredSkills] = useState([]);
    const [optionalSkills, setOptionalSkills] = useState([]);
    // -------------------------------------
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const companyId = storedUser?.user?.id;

    useEffect(() => {
        fetchCompanyAds();
    }, []);

    const fetchCompanyAds = async () => {
        try {
            const res = await axios.get(`${process.env.REACT_APP_HOST}/advertisement/company/${companyId}`);
            // Normaliser le payload : res.data peut être un tableau ou { items: [...] } ou { data: [...] }
            let payload = res.data;
            if (!payload) {
              setAds([]);
              return;
            }
            if (Array.isArray(payload)) {
              setAds(payload);
              return;
            }
            if (Array.isArray(payload.items)) {
              setAds(payload.items);
              return;
            }
            if (Array.isArray(payload.data)) {
              setAds(payload.data);
              return;
            }
            // fallback : si l'API renvoie un objet unique, le wrapper
            if (typeof payload === 'object') {
              setAds([payload]);
              return;
            }
            setAds([]);
        } catch (error) {
            console.error("Erreur lors du chargement des annonces", error);
        }
    };

    const handleChange = (e) => {
        setNewAd({ ...newAd, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        // validation dates si renseignées
        if (newAd.startingDate && newAd.endingDate && new Date(newAd.startingDate) > new Date(newAd.endingDate)) {
            Swal.fire("Dates invalides", "La date de début doit être antérieure ou égale à la date de fin.", "warning");
            return;
        }
        try {
            const res = await axios.post(`${process.env.REACT_APP_HOST}/advertisement/create`, {
                ...newAd,
                companyId,
                requiredSkills,
                optionalSkills
            });
            // si l'API renvoie l'objet créé, l'ajouter immédiatement à l'état pour que la recherche le retrouve tout de suite
            const created = res?.data?.data || res?.data?.item || res?.data || null;
            if (created && typeof created === 'object') {
                setAds(prev => [created, ...prev]);
            } else {
                // fallback : recharger depuis le backend
                fetchCompanyAds();
            }
            setNewAd({ title: "", description: "", sector: "", city: "", startingDate: "", endingDate: "" });
        } catch (error) {
            console.error("Erreur lors de la création de l'annonce", error);
        }
    };

    const handleDelete = async (id) => {
        const confirm = await Swal.fire({
            title: "Supprimer cette mission ?",
            text: "Cette action est irréversible.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Oui, supprimer"
        });

        if (confirm.isConfirmed) {
            try {
                await axios.delete(`${process.env.REACT_APP_HOST}/advertisement/delete/${id}`);
                fetchCompanyAds();
                Swal.fire("Supprimée !", "L'annonce a été supprimée.", "success");
            } catch (error) {
                console.error("Erreur lors de la suppression", error);
                Swal.fire("Erreur", "La suppression a échoué.", "error");
            }
        }
    }

    // const navigate = useNavigate();
    // const sidebarLinks = [
    //     { icon: <FaChartBar size={24} />, label: "Statistiques", to: "/company-statistics" },
    //     { icon: <FaFileAlt size={24} />, label: "Documents", to: "/company-documents" },
    //     { icon: <FaTachometerAlt size={24} />, label: "Dashboard", to: "/company-dashboard" },
    //     { icon: <FaUser size={24} />, label: "Profil", to: "/company-profile" },
    //     { icon: <FaEnvelope size={24} />, label: "Messages", to: "/company-messages" },
    // ];

    const handleUpdate = async (e) => {
        e.preventDefault();
        // validation dates édition
        if (selectedAd?.startingDate && selectedAd?.endingDate && new Date(selectedAd.startingDate) > new Date(selectedAd.endingDate)) {
            Swal.fire("Dates invalides", "La date de début doit être antérieure ou égale à la date de fin.", "warning");
            return;
        }
        try {
            await axios.put(`${process.env.REACT_APP_HOST}/advertisement/update/${selectedAd.id}`, {
                ...selectedAd,
                companyId
            });
            setSelectedAd(null);
            fetchCompanyAds();
        } catch (error) {
            console.error("Erreur lors de la mise à jour", error);
        }
    };

    const handleSelectAd = (ad) => setSelectedAd(ad);
    const handleEditChange = (e) => {
        setSelectedAd({ ...selectedAd, [e.target.name]: e.target.value });
    };

    const handleLogout = () => {
        localStorage.removeItem("user");
        window.location.href = "/get-started";
    };

    return (
		<div className="bg-transparent min-h-screen">
			<div className="flex">
				{/* Sidebar fixe à gauche */}
				<SidebarCompany />

				{/* Contenu principal décalé pour laisser la place au sidebar */}
				<main className="flex-1 p-0 ml-16 md:ml-64">
					<div className="p-6">

                        <input type="text" placeholder="Rechercher une annonce" value={search} onChange={(e) => setSearch(e.target.value)} className="p-2 border rounded w-full mb-4" />

                        <form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg shadow-md mb-6">
                            <input type="text" name="title" placeholder="Titre" onChange={handleChange} className="p-2 border rounded w-full mb-2" required />
                            <textarea name="description" placeholder="Description" onChange={handleChange} className="p-2 border rounded w-full mb-2" required />
                            <CompetencePicker
                                onRequiredChange={setRequiredSkills}
                                onOptionalChange={setOptionalSkills}
                            />

                            <input type="text" name="sector" placeholder="Secteur" onChange={handleChange} className="p-2 border rounded w-full mb-2" required />
                            <input type="text" name="city" placeholder="Ville" onChange={handleChange} className="p-2 border rounded w-full mb-2" required />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-2">
                                <div>
                                    <label className="block text-sm text-gray-700 mb-1">Date de début</label>
                                    <input
                                        type="date"
                                        name="startingDate"
                                        value={newAd.startingDate}
                                        onChange={handleChange}
                                        className="p-2 border rounded w-full"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-700 mb-1">Date de fin</label>
                                    <input
                                        type="date"
                                        name="endingDate"
                                        value={newAd.endingDate}
                                        onChange={handleChange}
                                        className="p-2 border rounded w-full"
                                    />
                                </div>
                            </div>
                            <button type="submit" className="p-2 bg-blue-500 text-white rounded w-full">Créer une annonce</button>

                        </form>
                        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
                            {/* Ville */}
                            <input
                                type="text"
                                placeholder="Ville"
                                value={cityFilter}
                                onChange={(e) => setCityFilter(e.target.value)}
                                className="p-2 border rounded w-full"
                            />

                            {/* Secteur */}
                            <input
                                type="text"
                                placeholder="Secteur"
                                value={sectorFilter}
                                onChange={(e) => setSectorFilter(e.target.value)}
                                className="p-2 border rounded w-full"
                            />

                            {/* Statut */}
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="p-2 border rounded w-full"
                            >
                                <option value="">Tous les statuts</option>
                                <option value="created">Mission créée</option>
                                <option value="in_progress">En cours</option>
                                <option value="closed">Clôturée</option>
                            </select>
                        </div>

                        {/* Carte interactive : on passe la liste d'annonces (ads) à CompanyMap */}
                        {/* <div className="mb-6">
                          <CompanyMap entreprises={ads} height={500} />
                        </div> */}

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {ads
                                .filter(ad => {
                                    if (!ad) return false;
                                    const s = (search || '').trim().toLowerCase();
                                    if (cityFilter && !(ad.city || '').toString().toLowerCase().includes(cityFilter.toLowerCase())) return false;
                                    if (sectorFilter && !(ad.sector || '').toString().toLowerCase().includes(sectorFilter.toLowerCase())) return false;
                                    if (statusFilter && ad.statut !== statusFilter) return false;
                                    if (!s) return true;
                                    // recherche multi-champs
                                    const hay = [
                                      ad.title, ad.description, ad.sector, ad.city, ad.reference, ad.contractType,
                                      ad.company?.name, ad.company?.nom
                                    ].map(v => (v || '').toString().toLowerCase()).join(' ');
                                    if (hay.includes(s)) return true;
                                    const skills = []
                                      .concat(ad.requiredSkills || [])
                                      .concat(ad.optionalSkills || [])
                                      .map(x => (x || '').toString().toLowerCase());
                                    if (skills.some(x => x.includes(s))) return true;
                                    return false;
                                })
                                 .map(ad => (
                                <div key={ad.id} className="bg-white p-4 rounded-lg shadow-lg">
                                        <h2 className="text-xl font-semibold">{ad.title}</h2>
                                        <p className="text-gray-600">{ad.description}</p>
                                        <p className="text-sm text-gray-500">{ad.sector} - {ad.city}</p>
                                        <p>Date : {ad.startingDate} → {ad.endingDate}</p>
                                        <p>Contrat : {ad.contractType}</p>
                                        <div className="flex justify-between mt-2">
                                            <button onClick={() => handleSelectAd(ad)} className="text-blue-500 hover:underline">✏️ Modifier</button>
                                            <button onClick={() => handleDelete(ad.id)} className="text-red-500 hover:underline">🗑 Supprimer</button>
                                        </div>
                                    </div>
                                ))}
                        </div>
                        {selectedAd && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                                <div className="bg-white p-6 rounded shadow-lg w-11/12 max-w-lg">
                                    <h2 className="text-xl font-bold mb-4">Modifier l'annonce</h2>
                                    <form onSubmit={handleUpdate}>
                                        <input type="text" name="title" value={selectedAd.title} onChange={handleEditChange} className="p-2 border rounded w-full mb-2" required />
                                        <textarea name="description" value={selectedAd.description} onChange={handleEditChange} className="p-2 border rounded w-full mb-2" required />
                                        <input type="text" name="sector" value={selectedAd.sector} onChange={handleEditChange} className="p-2 border rounded w-full mb-2" required />
                                        <input type="text" name="city" value={selectedAd.city} onChange={handleEditChange} className="p-2 border rounded w-full mb-2" required />
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-2">
                                            <div>
                                                <label className="block text-sm text-gray-700 mb-1">Date de début</label>
                                                <input
                                                    type="date"
                                                    name="startingDate"
                                                    value={selectedAd.startingDate || ''}
                                                    onChange={handleEditChange}
                                                    className="p-2 border rounded w-full"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm text-gray-700 mb-1">Date de fin</label>
                                                <input
                                                    type="date"
                                                    name="endingDate"
                                                    value={selectedAd.endingDate || ''}
                                                    onChange={handleEditChange}
                                                    className="p-2 border rounded w-full"
                                                />
                                            </div>
                                        </div>
                                        <div className="flex justify-end gap-2 mt-4">
                                            <button type="button" onClick={() => setSelectedAd(null)} className="px-4 py-2 bg-gray-400 text-white rounded">Annuler</button>
                                            <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">Enregistrer</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}

                        <button onClick={handleLogout} className="px-4 my-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">
                            Déconnexion
                        </button>
					</div>
				</main>
			</div>
		</div>
	);
};

// Carte réutilisable — export nommé pour import depuis d'autres fichiers
export const MapSection = ({ entreprises = [], height = 500, className = '', cityQuery = '' }) => (
	<div className={className}>
		<CompanyMap entreprises={entreprises} height={height} cityQuery={cityQuery} />
	</div>
);

export default CompanyAdsManagement;