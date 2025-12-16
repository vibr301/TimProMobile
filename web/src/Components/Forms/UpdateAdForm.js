import { useState } from "react";
import axios from "axios";
import ContractTypeSelector from "../Dashboard/ContractTypeSelector";
import WeeklySchedulePicker from "../Dashboard/CalendarPicker";

const UpdateAdForm = ({ ad, onClose, refreshAds }) => {
    const [updatedAd, setUpdatedAd] = useState(ad);
    const [activeTab, setActiveTab] = useState(1); // 1 = Création des missions, 2 = On Progress, 3 = Plan d'action
    const defaultWorkingDays = {
        "monday": "none",
        "tuesday": "none",
        "wednesday": "none",
        "thursday": "none",
        "friday": "none",
        "saturday": "none",
        "sunday": "none"
    };

    const [workingDays, setWorkingDays] = useState({ ...defaultWorkingDays }); //  Copie pour éviter la mutation directe

    const handleChange = (e) => {
        setUpdatedAd({ ...updatedAd, [e.target.name]: e.target.value });
    };

    // Gestion de la mise à jour du type de contrat
    const handleContractTypeChange = (contractType) => {
        setUpdatedAd({ ...updatedAd, contractType });
    };
    const handleMissionValidation = async (e) => {
        // todo check si tout les champs sont remplis
        //      if not return avec message visuel "veuillez remplir (.. champs manquants .. ) "
        // call Matching on this mission
        // passer a l'étape plan d'action afficher selection techniciens en cours
    }

    const handleUpdateAd = async (e) => {
        e.preventDefault();
        try {
            // Convertir en format PostgreSQL ARRAY(TEXT)
            const formattedWorkingDays = Object.entries(workingDays).map(([day, value]) => `${day}:${value}`);

            await axios.put(`${process.env.REACT_APP_HOST}/advertisement/update/${updatedAd.id}`, {
                ...updatedAd,
                workingDays: formattedWorkingDays
            });

            refreshAds();
            onClose();
        } catch (error) {
            console.error("Erreur lors de la mise à jour de l'annonce", error);
        }
    };


    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-1/3 min-w-[90%]"
            onClick={(e) => e.stopPropagation()} >
                <h2 className="text-xl font-bold mb-4">Modifier l'annonce</h2>

                {/* Tabs */}
                <div className="flex justify-between mb-4">
                    <button onClick={() => setActiveTab(1)} className={`p-2 ${activeTab === 1 ? 'bg-blue-500 text-white' : 'bg-gray-300'} rounded`}>
                        Création des Missions
                    </button>
                    <button onClick={() => setActiveTab(2)} className={`p-2 ${activeTab === 2 ? 'bg-blue-500 text-white' : 'bg-gray-300'} rounded`}>
                        On Progress
                    </button>
                    <button onClick={() => setActiveTab(3)} className={`p-2 ${activeTab === 3 ? 'bg-blue-500 text-white' : 'bg-gray-300'} rounded`}>
                        Plan d'Action
                    </button>
                </div>

                <form className="overflow-auto max-h-[80vh]" onSubmit={handleUpdateAd}>
                    {activeTab === 1 && (
                        <>
                            <label>Titre</label>
                            <input type="text" name="title" value={updatedAd.title} onChange={handleChange} className="p-2 border rounded w-full mb-2" required />

                            <label>Description</label>
                            <textarea name="description" value={updatedAd.description} onChange={handleChange} className="p-2 border rounded w-full mb-2" required />

                            <label>Secteur</label>
                            <input type="text" name="sector" value={updatedAd.sector} onChange={handleChange} className="p-2 border rounded w-full mb-2" />

                            <label>Ville</label>
                            <input type="text" name="city" value={updatedAd.city} onChange={handleChange} className="p-2 border rounded w-full mb-2" />
                        </>
                    )}

                    {activeTab === 2 && (
                        <>
                            <label>N° Projet</label>
                            <input type="number" name="n_project" value={updatedAd.n_project} onChange={handleChange} className="p-2 border rounded w-full mb-2" required />

                            <label>Date de début</label>
                            <input type="date" name="startingDate" value={updatedAd.startingDate} onChange={handleChange} className="p-2 border rounded w-full mb-2" />

                            <label>Date de fin</label>
                            <input type="date" name="endingDate" value={updatedAd.endingDate} onChange={handleChange} className="p-2 border rounded w-full mb-2" />

                            <label>Type de Contrat</label>
                            <ContractTypeSelector onSelect={handleContractTypeChange} />

                            <label>Jours travaillés</label>
                            <WeeklySchedulePicker workingDays={workingDays} setWorkingDays={setWorkingDays} />
                            <button onClick={handleMissionValidation}>Validate mission informations</button>
                        </>
                    )}

                    {activeTab === 3 && (
                        <>
                            <label>Techniciens Postulants</label>
                            <p className="p-2 border rounded w-full mb-2">Mission non validée / Sélection des techniciens en cours...</p>

                            <label>Adresse d'intervention</label>
                            <input type="text" name="adresseIntervention" value={updatedAd.adresseIntervention} onChange={handleChange} className="p-2 border rounded w-full mb-2" />

                            <label>Interlocuteur</label>
                            <input type="text" name="interlocuteur" value={updatedAd.interlocuteur} onChange={handleChange} className="p-2 border rounded w-full mb-2" />
                        </>
                    )}

                    <div className="flex justify-between mt-4">
                        <button type="button" onClick={onClose} className="p-2 bg-gray-500 text-white rounded">Annuler</button>
                        <button type="submit" className="p-2 bg-blue-500 text-white rounded">Mettre à jour</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdateAdForm;
