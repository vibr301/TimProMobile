import { motion } from "framer-motion";
import React, { useState } from "react";
// Assurez-vous que les polices 'font-roboto' et 'font-plex' sont bien importées dans votre fichier CSS principal.
// import "../tailwind.css"; 
// Imports des icônes de Font Awesome (fa)
import { FaUserCog, FaBuilding, FaArrowLeft } from 'react-icons/fa'; 

// Importations
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import FormSignInCompany from "../Components/Forms/FormSignInCompany";
import FormSignInPeople from "../Components/Forms/FormSignInTech"; 

/**
 * Composant SignUp : Page dédiée à la création de compte (Inscription).
 * Gère la sélection du type d'utilisateur (Tech vs. Company) et affiche le formulaire adéquat.
 * @returns {JSX.Element}
 */
function SignUp() {
    // State pour suivre le formulaire à afficher : 'selector', 'people', ou 'company'
    const [userType, setUserType] = useState('selector'); 

    // --- Variables de Thème (Extraites de FindWork.js) ---
    const COLOR_PRIMARY = '#132F13'; // Vert foncé 
    const COLOR_SECONDARY = '#B8C800'; // Jaune/Vert foncé 
    const COLOR_ACCENT = '#CEE44A'; // Jaune/Vert clair (Non utilisé directement dans les cartes maintenant)
    const FONT_TITLE = 'font-roboto';
    const FONT_BODY = 'font-plex';

    // Fonction pour revenir à l'écran de sélection ou au Login
    const handleBack = () => {
        if (userType !== 'selector') {
            setUserType('selector');
        } else {
            // Redirection vers la page de Login si l'utilisateur annule depuis le sélecteur
            window.location.href = '/login'; 
        }
    };

    // --- Composant Sélecteur d'Utilisateur (Modernisé & Thémé) ---
    const UserSelector = () => (
        <div className="w-full max-w-xl mx-auto p-2 sm:p-4 space-y-10">
            <div className="text-center">
                <h2 className={`text-4xl font-extrabold ${FONT_TITLE} uppercase`} style={{ color: COLOR_PRIMARY }}>
                    Qui êtes-vous ?
                </h2>
                <p className={`text-lg text-gray-700 mt-2 ${FONT_BODY}`}>Choisissez le type de compte pour commencer votre aventure.</p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Carte 1 : Technicien/Tech (People) */}
                <motion.div
                    // Bordure discrète et arrondi léger
                    className="p-8 border-2 rounded-lg cursor-pointer transition-all duration-300 flex flex-col items-center text-center bg-white shadow-md hover:shadow-xl hover:bg-gray-50 border-gray-300" 
                    // Hover discret (légère élévation et changement de couleur de bordure)
                    whileHover={{ y: -3, transition: { duration: 0.2 }, borderColor: COLOR_SECONDARY }} 
                    onClick={() => setUserType('people')}
                >
                    <FaUserCog className="text-5xl mb-3" style={{ color: COLOR_SECONDARY }} /> 
                    <h3 className="font-extrabold text-xl mb-1" style={{ color: COLOR_PRIMARY }}>Technicien</h3>
                    <p className="text-base text-gray-600">Je cherche des missions flexibles et bien rémunérées.</p>
                    <button 
                        className="mt-4 px-6 py-2 text-sm font-semibold rounded-full text-white transition-colors duration-300 hover:opacity-90"
                        style={{ backgroundColor: COLOR_PRIMARY }}
                    >
                        S'inscrire
                    </button>
                </motion.div>

                {/* Carte 2 : Entreprise (Company) */}
                <motion.div
                    // Bordure discrète et arrondi léger
                    className="p-8 border-2 rounded-lg cursor-pointer transition-all duration-300 flex flex-col items-center text-center bg-white shadow-md hover:shadow-xl hover:bg-gray-50 border-gray-300"
                    // Hover discret (légère élévation et changement de couleur de bordure)
                    whileHover={{ y: -3, transition: { duration: 0.2 }, borderColor: COLOR_SECONDARY }}
                    onClick={() => setUserType('company')}
                >
                    <FaBuilding className="text-5xl mb-3" style={{ color: COLOR_SECONDARY }} /> 
                    <h3 className="font-extrabold text-xl mb-1" style={{ color: COLOR_PRIMARY }}>Employeur / Entreprise</h3>
                    <p className="text-base text-gray-600">Je cherche des techniciens qualifiés rapidement.</p>
                    <button 
                        className="mt-4 px-6 py-2 text-sm font-semibold rounded-full text-white transition-colors duration-300 hover:opacity-90"
                        style={{ backgroundColor: COLOR_PRIMARY }}
                    >
                        S'inscrire
                    </button>
                </motion.div>
            </div>

            {/* Lien vers Login */}
            <div className="pt-4 text-center border-t border-gray-200">
                <p className="text-gray-600 text-base">
                    Déjà membre ? 
                    <a
                        href="/login" 
                        className={`font-bold ml-1 transition-colors duration-200`}
                        style={{ color: COLOR_PRIMARY }}
                    >
                        Connectez-vous ici
                    </a>
                </p>
            </div>
        </div>
    );

    // --- Affichage Principal ---
    return (
        <div
            className="p-0 w-full min-h-screen bg-gray-50 font-plex flex flex-col overflow-x-auto bg-cover bg-center bg-no-repeat"
            style={{
                backgroundImage: "url('/assets/img/4907157.jpg')",
                backgroundAttachment: 'fixed',
            }}
        >
            
            <header className="p-4 w-full z-20"> 
                <Header/>
            </header>

            <div className="flex flex-1 justify-center items-center py-10 px-2 sm:px-4"> 
                
                {/* Conteneur principal (La carte) */}
                <motion.div
                    className="flex w-full max-w-3xl h-auto rounded-3xl shadow-xl bg-white z-10 relative p-10 sm:p-16"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    
                    <div className="w-full flex flex-col justify-center items-center">
                        
                        {/* 1. Affichage du Sélecteur */}
                        {userType === 'selector' && (
                            <UserSelector />
                        )}

                        {/* 2. Affichage du Formulaire Technicien */}
                        {userType === 'people' && (
                            <>
                                <h1 className={`text-3xl sm:text-4xl font-extrabold mb-2 ${FONT_TITLE} text-center uppercase`} style={{ color: COLOR_PRIMARY }}>
                                    Créer votre profil Tech
                                </h1>
                                <p className={`mb-8 text-base sm:text-lg text-gray-600 ${FONT_BODY}`}>
                                    Accédez à des missions exclusives et valorisez votre expertise.
                                </p>
                                <FormSignInPeople toggleAuthView={handleBack} /> 
                            </>
                        )}

                        {/* 3. Affichage du Formulaire Entreprise */}
                        {userType === 'company' && (
                            <>
                                <h1 className={`text-3xl sm:text-4xl font-extrabold mb-2 ${FONT_TITLE} text-center uppercase`} style={{ color: COLOR_PRIMARY }}>
                                    Inscrire votre Entreprise
                                </h1>
                                <p className={`mb-8 text-base sm:text-lg text-gray-600 ${FONT_BODY}`}>
                                    Trouvez le talent technique dont vous avez besoin, sans délai.
                                </p>
                                <FormSignInCompany toggleAuthView={handleBack} />
                            </>
                        )}
                        
                        {/* Bouton de retour */}
                        {userType !== 'selector' && (
                            <div className="mt-8">
                                <button
                                    // Utilisation des handlers onMouseEnter/onMouseLeave pour le hover sur une variable CSS
                                    className={`text-base font-medium text-gray-500 transition duration-200 flex items-center`}
                                    style={{ '--tw-text-opacity': 1 }} 
                                    onMouseEnter={e => e.currentTarget.style.color = COLOR_SECONDARY}
                                    onMouseLeave={e => e.currentTarget.style.color = 'rgb(107, 114, 128)'} // gray-500
                                    onClick={() => setUserType('selector')}
                                >
                                    <FaArrowLeft className="inline-block mr-2" />
                                    Revenir au choix du type de compte
                                </button>
                            </div>
                        )}
                        
                    </div>
                </motion.div>
            </div>
            
            <Footer/>
        </div>
    );
}

export default SignUp;