import React, { useState } from "react";

const ContractTypeSelector = ({ onSelect }) => {
    // État pour stocker la catégorie sélectionnée
    const [category, setCategory] = useState("");
    // État pour stocker le contrat sélectionné
    const [contractType, setContractType] = useState("");

    // Liste des contrats par catégorie
    const contractOptions = {
        salarié: [
            "CDI",
            "CDD",
            "Intérim",
            "CDI de chantier",
            "CDD Saisonnier",
            "Contrat d’apprentissage",
            "Contrat de professionnalisation",
        ],
        indépendant: [
            "Micro-entrepreneur",
            "Portage salarial",
            "Freelance (Prestation de service)",
        ],
        autres: ["Contrat à mission", "Contrat intermittent", "Contrat senior"],
    };

    // Gestion de la sélection de catégorie
    const handleCategoryChange = (e) => {
        setCategory(e.target.value);
        setContractType(""); // Reset du sous-menu lors d'un changement
    };

    // Gestion de la sélection du contrat
    const handleContractChange = (e) => {
        setContractType(e.target.value);
        onSelect && onSelect(e.target.value); // Permet de remonter la sélection au parent si besoin
    };

    return (
        <div className="m-1 w-full max-w-md p-4 border border-gray-300 rounded-md shadow-md bg-white">
            {/* Sélection de la catégorie */}
            <label className="block text-gray-700 font-semibold mb-2">Type de Contrat :</label>
            <select
                value={category}
                onChange={handleCategoryChange}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring focus:ring-blue-300"
            >
                <option value="">-- Sélectionner une catégorie --</option>
                <option value="salarié">Salarié</option>
                <option value="indépendant">Indépendant</option>
                <option value="autres">Autres</option>
            </select>

            {/* Sélection du type de contrat (si une catégorie est sélectionnée) */}
            {category && (
                <div className="mt-4">
                    <label className="block text-gray-700 font-semibold mb-2">
                        Type de {category.charAt(0).toUpperCase() + category.slice(1)} :
                    </label>
                    <select
                        value={contractType}
                        onChange={handleContractChange}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring focus:ring-blue-300"
                    >
                        <option value="">-- Sélectionner un type de contrat --</option>
                        {contractOptions[category].map((contract, index) => (
                            <option key={index} value={contract}>
                                {contract}
                            </option>
                        ))}
                    </select>
                </div>
            )}
        </div>
    );
};

export default ContractTypeSelector;
