// src/components/ErrorPage.js
import React from 'react';
import { Link } from 'react-router-dom'; // Utilisation de Link pour une meilleure navigation React
import Header from "../Components/Header";
import Footer from "../Components/Footer"; // Ajout d'un Footer pour la cohérence

// Définition des couleurs principales
const COLOR_PRIMARY = '#132F13'; // Vert foncé
const COLOR_ACCENT = '#B8C800'; // Jaune vif

const ErrorPage = () => {
    return (
        <div 
            className="flex flex-col min-h-screen bg-gray-50 font-plex"
        >
            {/* Header */}
            <Header />

            {/* Contenu de l'erreur (Centré verticalement et horizontalement) */}
            <main className="flex flex-grow items-center justify-center p-4 lg:p-8">
                
                <div 
                    className="flex flex-col max-w-5xl overflow-hidden rounded-xl shadow-2xl lg:flex-row w-full bg-white"
                >
                    {/* Colonne Image (à gauche) */}
                    <div className="relative lg:w-1/2 bg-gray-100 overflow-hidden">
                        <img 
                            src="/assets/img/404img.png" 
                            alt="Illustration 404 Not Found" 
                            // Assure que l'image couvre l'espace sur mobile et desktop
                            className="object-cover w-full h-full min-h-80" 
                        />
                    </div>

                    {/* Colonne Texte et Action (à droite) */}
                    <div className="flex flex-col justify-center p-8 lg:p-16 lg:w-1/2 text-center">
                        <span className={`text-sm font-bold tracking-wider uppercase mb-2`} style={{ color: COLOR_ACCENT }}>
                            Erreur de Navigation
                        </span>
                        
                        <h1 className="mb-2 text-6xl lg:text-8xl font-extrabold" style={{ color: COLOR_PRIMARY }}>
                            404
                        </h1>
                        
                        <h2 className="mb-6 text-2xl lg:text-3xl font-bold text-gray-800">
                            Page Introuvable
                        </h2>

                        <p className="mb-8 text-lg text-gray-600">
                            <span className="font-bold">Oups !</span> Nous n'avons pas pu trouver la page que vous recherchez. Elle a peut-être été déplacée ou supprimée.
                        </p>
                        
                        {/* Bouton Retour Accueil (Utilisation de Link pour React Router) */}
                        <Link
                            to="/"
                            className={`inline-flex items-center justify-center h-12 px-8 font-semibold tracking-wide text-white transition duration-300 rounded-lg shadow-lg hover:bg-opacity-90 mx-auto w-full sm:w-auto`}
                            style={{ backgroundColor: COLOR_PRIMARY }}
                        >
                            Retour à l'accueil
                        </Link>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <Footer />
        </div>
    );
};

export default ErrorPage;



