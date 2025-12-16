// src/pages/TechDashboard.js
import React, { useState } from 'react';
import '../../pages/style/ErrorPage.css';
import FormUpdatePeople from "../Forms/FormUpdatePeople";
import axios from "axios";
import {useParams} from "react-router-dom";

const TechDashboard = () => {
    const { id } = useParams(); // Récupère l'ID depuis les paramètres de l'URL
    const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
    const [message, setMessage] = useState("");

    const storedUser = JSON.parse(localStorage.getItem("user"));
    const token = storedUser?.token;
    const userId = storedUser?.user?.id;

    const handleLogout = () => {
        localStorage.removeItem("user"); // Supprime le token ou les données utilisateur
        window.location.href = "/get-started";
    };

    const handleDeleteAccount = () => {
        console.log("techdashboard , handle delete: " ,userId);
        setShowDeleteConfirmation(false); // Ferme le pop-up de confirmation
        axios
            .delete(`${process.env.REACT_APP_HOST}/people/delete-people/${userId}`, {
                headers: { Authorization: `Bearer ${token}` },
            })
            .then((res) => {
                console.log(res);
                console.log("Compte supprimé");
                localStorage.removeItem("user");
                window.location.href = "/get-started";
                if (res.data.message) {
                    return setMessage(res.data.message);
                }
            })
            .catch((err) => {
                setMessage("Erreur lors de la supression du profil");
                console.error(err);
            });
         // Redirige vers la page de connexion
    };

    return (
        <div className="h-screen bg-white text-black">
            <div className="col-start-2 col-end-5">
                <div className="text-3xl text-center">
                <FormUpdatePeople/>
                </div>
                {/* Boutons Déconnexion et Supprimer compte */}
                <div className="mt-4 pb-5 flex space-x-4">
                    <button
                        onClick={handleLogout}
                        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                    >
                        Déconnexion
                    </button>

                    <button
                        onClick={() => setShowDeleteConfirmation(true)}
                        className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
                    >
                        Supprimer mon compte
                    </button>
                </div>

                {/* Pop-up de confirmation */}
                {showDeleteConfirmation && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                        <div className="bg-white p-6 rounded-lg shadow-lg w-1/3">
                            <h2 className="text-xl font-bold text-gray-800 mb-4">Confirmer la suppression</h2>
                            <p className="text-gray-600 mb-4">Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible.</p>
                            <div className="flex justify-end space-x-4">
                                <button
                                    onClick={() => setShowDeleteConfirmation(false)}
                                    className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                                >
                                    Annuler
                                </button>
                                <button
                                    onClick={handleDeleteAccount}
                                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                                >
                                    Confirmer
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TechDashboard;