import React, { useState } from 'react';
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Header from "../Components/Header";
import Footer from "../Components/Footer";




const TechDashboardSummary = () => {
    const navigate = useNavigate();

    const handleBackToDashboard = () => {
        navigate("/tech-dashboard-test"); // Redirige vers la page TechDashboard
    };

    const handleBackToHome = () => {
        navigate("/"); // Redirige vers la page d'accueil
    }

    return (
        <div>
            {/* Header Section */}
            <div className="p-4">
                <Header/>
            </div>

            <div className="flex items-center justify-center h-screen bg-gray-100">
                <div className="text-center">
                    <div className="flex items-center justify-center h-64">
                        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500 border-solid"></div>
                    </div>                    
                    <h1 className="text-2xl font-semibold text-gray-700">Demande en cours de traitement</h1>
                    <p className="text-gray-500 mt-2">Nous vous enverrons un mail lorsque il y aura une évolution dans votre dossier.</p>
                

                    <div className="">
                        <button onClick={handleBackToDashboard} className="mt-10 mr-5 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
                            Retour au tableau de bord
                        </button>
                        <button onClick={handleBackToHome} className="mt-10 ml-5 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
                            Retour à la page d'accueil
                        </button>
                    </div>
                </div>
            </div>

            {/* Footer Section */}
            <div className="p-4">
                <Footer/>
            </div>
        </div>
    );
};



export default TechDashboardSummary;