import { motion } from "framer-motion";
import React from "react";
import "../tailwind.css";
// Importations nécessaires
import Header from "../Components/Header";
import FormLogIn from "../Components/Forms/FormLogIn";
import Footer from "../Components/Footer";

/**
 * Composant UserLogin : Affiche uniquement le formulaire de connexion.
 * Utilise la même mise en page générale (Header/Footer/Centrage) que LoginSignup.
 * @returns {JSX.Element}
 */
function UserLogin() {
    
    // --- Variables de Thème (pour la cohérence visuelle) ---
    const COLOR_PRIMARY = '#132F13'; // Vert foncé 

    return (
        // Utilisation de min-h-screen pour un fond qui couvre toute la hauteur
        <div
            className="p-0 w-full min-h-screen bg-gray-50 font-plex flex flex-col overflow-x-auto bg-cover bg-center bg-no-repeat"
            style={{
                backgroundImage: "url('/assets/img/4907157.jpg')",
                backgroundAttachment: 'fixed',
            }}
        >
           
            {/* Header Section */}
            <header className="p-4 w-full z-20">
                <Header/>
            </header>
            
            {/* --- Contenu Principal (Centré) --- */}
            <div className="flex flex-1 justify-center items-center py-8 px-2 sm:px-4"> 
                
                {/* Carte de Contenu Principale */}
                <motion.div
                    // Utilisation de classes responsive pour centrer le contenu (max-w-lg)
                    className="flex w-full max-w-lg h-auto min-h-[400px] rounded-xl shadow-2xl bg-white z-10 p-8 sm:p-10"
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    {/* Panneau de Connexion unique */}
                    <div className="w-full flex flex-col justify-center items-center text-center">
                        <h1 
                            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 font-roboto" 
                            style={{ color: COLOR_PRIMARY }}
                        >
                            Heureux de te revoir !
                        </h1>
                        <p className="mb-6 text-base sm:text-lg text-gray-600 font-plex">Connecte-toi pour continuer</p>
                        
                        {/* 🎯 Formulaire de Connexion */}
                        <FormLogIn/>

                        {/* Lien de bascule discret vers l'inscription, si nécessaire */}
                        <div className="mt-6 text-center"> 
                            <p className="text-gray-600">
                                Pas encore de compte ? 
                                {/* 💡 Ajustez le lien vers votre page d'inscription si elle est différente de /get-started */}
                                <a
                                    href="/get-started" 
                                    className={`font-semibold ml-1 underline transition-colors duration-200`}
                                    style={{ color: COLOR_PRIMARY }}
                                >
                                    Créer un compte
                                </a>
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
            
            {/* Footer */}
            <Footer/>
        </div>
    );
}

export default UserLogin;