import React, { useState, useEffect } from "react";
import axios from "axios";
import UpdateAdForm from "../Components/Forms/UpdateAdForm";
import Header from "../Components/Header";
import CreateAdTenexaDashboard from "../Components/Forms/AdCreationInTenexaDashboard";
import Swal from "sweetalert2";

const TenexaDashboard = () => {
    const [companies, setCompanies] = useState([]);
    const [companySearch, setCompanySearch] = useState("");
    const [companySuggestions, setCompanySuggestions] = useState([]);
    const [ads, setAds] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedAd, setSelectedAd] = useState(null);
    const [newAd, setNewAd] = useState({ title: "", description: "", sector: "", city: "" });
    const [sectorFilter, setSectorFilter] = useState("");
    const [cityFilter, setCityFilter] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [companyFilter, setCompanyFilter] = useState("");

    const handleLogout = () => {
        localStorage.removeItem("user"); // Supprime le token ou les données utilisateur
        window.location.href = "/get-started";
    };

    useEffect(() => {
        fetchAds();
        fetchCompanies();
    }, []);
    // -- Fetch all ads ----------------------------------------------
    const fetchAds = async () => {
        try {
            const res = await axios.get(`${process.env.REACT_APP_HOST}/advertisement/all`);
            const sortedAds = res.data.sort((a, b) => new Date(a.createdDate) - new Date(b.createdDate));
            setAds(sortedAds);
        } catch (error) {
            console.error("Erreur lors du chargement des annonces", error);
        }
    };
    // -- Fetch all companies for searchbar ----------------------------
    const fetchCompanies = async () => {
        try {
            const res = await axios.get(`${process.env.REACT_APP_HOST}/company/get-companies`);
            setCompanies(res.data);
        } catch (error) {
            console.error("Erreur lors du chargement des entreprises", error);
        }
    };
    // -- Create a new Ad ----------------------------------------------
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${process.env.REACT_APP_HOST}/advertisement/create`, newAd);
            fetchAds();
        } catch (error) {
            console.error("Erreur lors de la création de l'annonce", error);
        }
    };
    const handleChange = (e) => {
        setNewAd({ ...newAd, [e.target.name]: e.target.value });
    };
    // -- Delete Ad ----------------------------------------------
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
                fetchAds();
                Swal.fire("Supprimée !", "L'annonce a été supprimée.", "success");
                handleCloseModal();
            } catch (error) {
                console.error("Erreur lors de la suppression", error);
                Swal.fire("Erreur", "La suppression a échoué.", "error");
            }
        }
    };
    // ----------------------------------------------------------------

    const handleSearch = (e) => {
        setSearch(e.target.value);
    };

    const handleSelectAd = (ad) => {
        setSelectedAd(ad);
    };

    const handleCloseModal = () => {
        setSelectedAd(null);
    };

    const handleCompanySearch = (e) => {
        const query = e.target.value;
        setCompanySearch(query);
        if (query.length > 1) {
            const matches = companies.filter(c =>
                c.name.toLowerCase().includes(query.toLowerCase())
            );
            setCompanySuggestions(matches);
        } else {
            setCompanySuggestions([]);
        }
    };

    const selectCompany = (company) => {
        setCompanySearch(company.name);
        setNewAd({ ...newAd, companyId: company.id });
        setCompanySuggestions([]);
    };


    const filteredAds = ads.filter(ad =>
        (!search || ad.title?.toLowerCase().includes(search.toLowerCase()) || ad.description?.toLowerCase().includes(search.toLowerCase())) &&
        (!companyFilter || ad.company?.name?.toLowerCase().includes(companyFilter.toLowerCase())) &&
        (!cityFilter || ad.city?.toLowerCase().includes(cityFilter.toLowerCase())) &&
        (!sectorFilter || ad.sector?.toLowerCase().includes(sectorFilter.toLowerCase())) &&
        (!statusFilter || ad.statut === statusFilter)
    );

    return (
        <div className="p-6 bg-gray-100 min-h-screen">
            <Header/>
            <h1 className="text-3xl font-bold text-center mb-6">Tableau de Bord - Annonces</h1>
            <div className="flex justify-center mb-6">
                <input
                    type="text"
                    placeholder="Rechercher une annonce"
                    value={search}
                    onChange={handleSearch}
                    className="p-2 border rounded w-1/2"
                />
            </div>
            <CreateAdTenexaDashboard
                newAd={newAd}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
                companySearch={companySearch}
                handleCompanySearch={handleCompanySearch}
                companySuggestions={companySuggestions}
                selectCompany={selectCompany}
            />
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
                {/* Filtrer par entreprise */}
                <input
                    type="text"
                    placeholder="Filtrer par entreprise"
                    value={companyFilter}
                    onChange={(e) => setCompanyFilter(e.target.value)}
                    className="p-2 border rounded w-full"
                />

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

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredAds.map(ad => (
                    <div key={ad.id} onClick={() => handleSelectAd(ad)} className="bg-white p-4 rounded-lg shadow-lg cursor-pointer hover:shadow-xl transition duration-300 flex flex-col">
                        <h2 className="text-xl font-semibold text-center">{ad.title}</h2>
                        <button onClick={() => handleDelete(ad.id)} className="mt-2 hover:text-red-500 hover:underline text-xs">Supprimer?</button>
                    </div>
                ))}
            </div>
            {selectedAd && Object.keys(selectedAd).length > 0 && (
                <UpdateAdForm ad={selectedAd} onClose={handleCloseModal} refreshAds={fetchAds} />
            )}
            <button
                onClick={handleLogout}
                className="px-4 py-2 my-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
            >
                Déconnexion
            </button>

        </div>
    );
};

export default TenexaDashboard;
