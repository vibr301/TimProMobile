// src/pages/HomePage.js - FINAL (Design Moderne, Responsive, Couleurs Adoucies)
import React from 'react';
import Header from "../Components/Header.js";
import Footer from "../Components/Footer";
import Scroller from "../Components/Home/Scroller";
import { FaUserTie, FaNetworkWired, FaRocket, FaArrowRight, FaChartLine } from 'react-icons/fa'; 

// --- Couleurs thématiques ---
const COLOR_PRIMARY_BASE = '#132F13'; // Vert foncé (pour le corps du texte et l'accent)
const COLOR_PRIMARY_HERO = '#1E5325'; // Vert foncé ADOUCI (Utilisé pour l'overlay du Hero)
const COLOR_ACCENT = '#B8C800'; // Jaune vif 

// Composant pour un bloc de fonctionnalité (réutilisable)
const FeatureBlock = ({ icon: Icon, title, description }) => (
    <div className="p-6 text-center border-t-4 rounded-lg shadow-lg bg-white h-full" style={{ borderColor: COLOR_ACCENT }}>
        <Icon className="w-10 h-10 mx-auto mb-4" style={{ color: COLOR_ACCENT }} />
        <h3 className="text-xl font-bold mb-3" style={{ color: COLOR_PRIMARY_BASE }}>{title}</h3>
        <p className="text-gray-600">{description}</p>
    </div>
);

// Composant pour les statistiques
const StatCard = ({ value, label, color }) => (
    <div className="p-4 rounded-lg shadow-md bg-white text-center">
        <p className="text-4xl sm:text-5xl font-extrabold mb-1" style={{ color: color }}>{value}</p>
        <p className="text-sm font-semibold text-gray-600">{label}</p>
    </div>
);


function HomePage() {
    return (
        <div className="bg-white min-h-screen flex flex-col font-sans">
            <Header />

            {/* 🖼️ Section Hero avec Image de Fond Discrète (Bannière) */}
            <div className="relative h-[400px] sm:h-[450px] lg:h-[500px] overflow-hidden shadow-lg mb-8 md:mb-10">
                <img
                    className="absolute inset-0 w-full h-full object-cover object-center z-0"
                    src="/assets/img/4907157.jpg"
                    alt="Professionnels de la technologie en arrière-plan" 
                />
                
                {/* Overlay ADOUCI pour le contraste */}
                <div 
                    className="absolute inset-0 z-10 opacity-80"
                    style={{ backgroundColor: COLOR_PRIMARY_HERO }}
                ></div>

                {/* Contenu du Bloc Hero (Texte + CTA fort) */}
                <section className="relative z-20 flex flex-col items-center justify-center h-full text-center max-w-4xl mx-auto px-4">
                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4 text-white drop-shadow-lg">
                        TENEX WORKFORCE
                    </h1>
                    <p className="text-lg sm:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto drop-shadow-md">
                        Connecter les compétences aux opportunités : Votre passerelle vers l'excellence technologique.
                    </p>
                    
                    {/* Ligne de preuve sociale visuelle (s'ajuste mieux sur mobile) */}
                    <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 mb-10 text-base sm:text-xl font-semibold text-white drop-shadow-lg">
                        <p style={{ color: COLOR_ACCENT }}>+500 Projets réussis</p>
                        <span className="hidden sm:block text-gray-300 text-3xl">|</span>
                        <p style={{ color: COLOR_ACCENT }}>+10 Ans d'expertise</p>
                    </div>

                    {/* CTA Primaire (Lien vers /get-started avec icône et effet hover) */}
                    <a 
                        href="/get-started" 
                        className="inline-flex items-center px-8 py-3 sm:px-10 sm:py-4 text-base sm:text-lg font-bold rounded-xl shadow-xl transition duration-300 transform hover:scale-[1.05]"
                        style={{ backgroundColor: COLOR_ACCENT, color: COLOR_PRIMARY_BASE }}
                    >
                        Trouvez votre Solution Tech <FaArrowRight className="ml-3 w-4 h-4" />
                    </a>
                </section>
            </div>
            {/* Fin du Bloc Hero */}

            <main className="flex-grow flex flex-col pb-16 px-4 md:px-8 lg:px-12 w-full">
                
                {/* Statistiques Clés (Responsive : 1 colonne puis 3) */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16 w-full">
                    <StatCard value="98%" label="Taux de Placement" color={COLOR_ACCENT} />
                    <StatCard value="48h" label="Délai Moyen de Réponse" color={COLOR_PRIMARY_BASE} />
                    <StatCard value="2.5k+" label="Techniciens Actifs" color={COLOR_ACCENT} />
                </div>


                {/* 2. Bloc de Proposition de Valeur (Arrière-plan gris pour la distinction) */}
                <section className="py-12 md:py-16 bg-gray-50 border-y border-gray-200 w-full">
                    <div className="max-w-7xl mx-auto px-4">
                        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10" style={{ color: COLOR_PRIMARY_BASE }}>
                            Ce que nous faisons
                        </h2>
                        
                        {/* Caractéristiques (Responsive : 1 colonne puis 3) */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <FeatureBlock 
                                icon={FaUserTie}
                                title="Recrutement Simplifié"
                                description="Nous optimisons le processus de recherche des techniciens, du sourcing à l'intégration, pour un gain de temps maximal."
                            />
                            <FeatureBlock 
                                icon={FaNetworkWired}
                                title="Réseau Qualifié"
                                description="Accédez à un réseau exclusif de professionnels certifiés, rigoureusement sélectionnés pour leurs compétences spécifiques."
                            />
                            <FeatureBlock 
                                icon={FaRocket}
                                title="Carrière Propulsée"
                                description="Trouvez des missions stimulantes et des opportunités qui correspondent parfaitement à votre ambition et à votre expertise technique."
                            />
                        </div>

                        {/* Contenu du Lorem Ipsum (conservé) */}
                        <div className="mt-10 md:mt-12 text-center max-w-4xl mx-auto">
                            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                            </p>
                        </div>
                    </div>
                </section>

                {/* 3. Bloc du Scroller (Confiance) */}
                <section className="py-12 md:py-16 w-full">
                    <div className="max-w-7xl mx-auto">
                         <h2 className="text-3xl font-bold text-center mb-8" style={{ color: COLOR_PRIMARY_BASE }}>
                            Ils nous font confiance
                        </h2>
                        <Scroller />
                    </div>
                </section>
                
            </main>

            <Footer />
        </div>
    );
}

export default HomePage;