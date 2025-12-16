import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FormSignInPeople from "../Components/Forms/FormSignInTech";
// Imports des icônes
import { FaQuoteLeft } from 'react-icons/fa';
// Icônes de statistiques
import { FaRegCheckCircle, FaBuilding, FaUsers, FaArrowLeft } from 'react-icons/fa';
import { LuEuro } from "react-icons/lu";

// NOUVEAUX IMPORTS : Icônes pour la section Missions
import { FaLaptopCode, FaNetworkWired, FaCloudUploadAlt, FaShieldAlt } from 'react-icons/fa';
import { FiClock, FiUserCheck, FiShield } from 'react-icons/fi';
import { AiOutlineArrowRight } from 'react-icons/ai'; 

import Header from "../Components/Header";
import Footer from "../Components/Footer";

// --- Définition des constantes pour les données (Déplacées hors du composant pour la propreté) ---
const MISSIONS = [
    {
        title: "Support Technique",
        description: "Assurez le dépannage et la maintenance des systèmes informatiques pour garantir un bon fonctionnement.",
        icon: <FaLaptopCode className="w-8 h-8 mb-4 text-[#132F13]" /> 
    },
    {
        title: "Gestion des Réseaux",
        description: "Configurez et gérez les infrastructures réseau pour assurer une connectivité stable et sécurisée.",
        icon: <FaNetworkWired className="w-8 h-8 mb-4 text-[#132F13]" />
    },
    {
        title: "Déploiement de Logiciels",
        description: "Installez et configurez des logiciels pour optimiser la productivité des entreprises.",
        icon: <FaCloudUploadAlt className="w-8 h-8 mb-4 text-[#132F13]" />
    },
    {
        title: "Cybersécurité",
        description: "Protégez les données et systèmes des entreprises contre les cyberattaques et les failles de sécurité.",
        icon: <FaShieldAlt className="w-8 h-8 mb-4 text-[#132F13]" />
    }
];

const AVANTAGES = [
    {
        icon: <FiClock className="text-[#B8C800] text-3xl" />, 
        title: "Flexibilité totale",
        description: "Choisissez des missions qui s'adaptent à votre emploi du temps et à vos compétences."
    }, 
    {
        icon: <FiUserCheck className="text-[#B8C800] text-3xl" />,
        title: "Des missions variées",
        description: "Accédez à une large gamme de missions dans des secteurs variés : IT, maintenance, etc."
    }, 
    {
        icon: <FiShield className="text-[#B8C800] text-3xl" />,
        title: "Plateforme sécurisée",
        description: "Nous garantissons des transactions et des échanges sécurisés pour toutes les parties."
    }
];

const TEMOIGNAGES = [{
    img: "/assets/img/avatar1.jpg",
    quote: "Grâce à FindWork, j'ai trouvé un emploi flexible qui correspond parfaitement à mes compétences. Une expérience incroyable !",
    name: "Alice M.",
    role: "Technicienne IT"
}, {
    img: "/assets/img/avatar2.jpg",
    quote: "La plateforme m'a permis de trouver des missions intéressantes tout en me permettant de gérer mon emploi du temps. Un vrai plus!",
    name: "John D.",
    role: "Technicien IT"
}, {
    img: "/assets/img/avatar3.jpg",
    quote: "Une interface simple et intuitive pour trouver des missions rapidement. Je recommande fortement Tenex Workforces!",
    name: "Sarah K.",
    role: "Technicienne IT"
}];

// --- Composant principal FindWork ---

function FindWork() {
    const navigate = useNavigate();
    
    // NOUVEL ÉTAT : Contrôle l'affichage du formulaire
    const [showTechForm, setShowTechForm] = useState(false);
    
    // Logique pour afficher le formulaire
    const handleJoinNetwork = () => {
        // Au lieu de naviguer, on change l'état pour afficher le formulaire
        setShowTechForm(true); 
        window.scrollTo(0, 0); // Remonte la page pour l'utilisateur
    };
    
    const handleContactUs = () => {
        navigate('/Contact');
    };
    
    const missions = MISSIONS;
    const avantages = AVANTAGES;
    const testimonials = TEMOIGNAGES;

    // --- Rendu Conditionnel pour le Formulaire ---
    if (showTechForm) {
        return (
            <div className="p-0 w-full min-h-screen bg-gray-50 flex flex-col">
    <Header />
    <main className="flex-grow py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white p-8 sm:p-10 rounded-xl shadow-2xl">
            {/* TITRE ET DESCRIPTION CENTRÉS ET H1 EN UPPERCASE */}
            <div className="text-center mb-8">
                <h1 className="text-3xl sm:text-4xl font-extrabold mb-2 font-roboto uppercase text-[#132F13]">
                    Créer votre compte Tech
                </h1>
                <p className="text-base sm:text-lg text-gray-600 font-plex">
                    Accédez à des missions exclusives et valorisez votre expertise.
                </p>
            </div>
        
            {/* COMPOSANT FORMULAIRE */}
            <FormSignInPeople /> 
        
            {/* BOUTON DE RETOUR CORRIGÉ : Centré, avec marge supérieure (mt-8) pour l'espacer du formulaire */}
            <div className="flex justify-center w-full"> 
                <button 
                    // Permet de revenir à la page FindWork
                    onClick={() => setShowTechForm(false)}
                    // mt-8 ajoute un bon espacement avec le formulaire ci-dessus
                    className="mt-8 flex items-center text-sm font-semibold text-gray-700 hover:text-[#132F13] transition-colors duration-200"
                >
                    <FaArrowLeft className="mr-2 w-4 h-4" /> Revenir à FindWork
                </button>
            </div>
        </div>
    </main>
    <Footer />
</div>
        );
    }
    // --- Fin Rendu Conditionnel ---

    // Le code JSX normal de la page FindWork
    return (
        <div className="p-0 w-full min-h-screen bg-gray-50 font-plex flex flex-col overflow-x-hidden">
            
            {/* Header Section */}
            <div className="w-full z-10 relative">
                <Header />
            </div>

            {/* Hero Section */}
            <section 
                className="pt-16 pb-24 relative overflow-hidden bg-cover bg-center bg-no-repeat bg-fixed"
                style={{ backgroundImage: "url('/assets/img/4907157.jpg')"}}
            >
                <div className="absolute inset-0 bg-white bg-opacity-80"></div> 
                <div className="relative max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row items-center gap-12">
                        
                        {/* Contenu Texte */}
                        <div className="lg:w-1/2 text-center lg:text-left fade-in-left">
                            <h1 className="text-5xl lg:text-6xl tracking-tight font-extrabold font-roboto">
                                <span className="block text-[#132F13]">Des missions techniques</span>
                                <span className="block text-[#B8C800]"> à votre mesure !</span>
                            </h1>
                            <p className="mt-4 text-lg text-gray-700 font-medium sm:max-w-xl sm:mx-auto lg:mx-0 font-plex">
                                Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo. Elit sunt amet
                                fugiat veniam occaecat fugiat aliqua.
                            </p>
                            
                            {/* Boutons d'Action */}
                            <div className="mt-8 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                                <button
                                    // Utilise handleJoinNetwork pour afficher le formulaire
                                    onClick={handleJoinNetwork} 
                                    className="group flex items-center justify-center px-10 py-3 text-base font-semibold text-white bg-[#132F13] rounded-lg shadow-lg transition-all duration-300 ease-in-out hover:bg-[#1C1D21] hover:scale-105 hover:shadow-xl"
                                >
                                    Rejoignez notre réseau
                                </button>
                                <button
                                    onClick={handleContactUs} 
                                    className="group flex items-center justify-center px-10 py-3 text-base font-semibold text-gray-800 bg-[#CEE44A] rounded-lg shadow-lg transition-all duration-300 ease-in-out hover:bg-[#A5B300] hover:scale-105 hover:shadow-xl"
                                >
                                    Contactez nous
                                </button>
                            </div>
                        </div>

                        {/* Image Section */}
                        <div className="lg:w-1/2 my-4 overflow-hidden rounded-xl">
                            <img className="w-full object-cover h-full fade-in-bottom" src="/assets/img/unsplash2.jpg" alt="joyeuse équipe de travail au bureau travaillant ensemble sur un ordinateur portable" />
                        </div>
                    </div>
                </div>
            </section>
            {/* Fin Hero Section */}
            
            <hr />

            {/* Stats Section */}
            <section className="w-full bg-white py-12 lg:py-16 shadow-inner">
                <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-gray-200">
                        <div className="text-center p-4">
                            <LuEuro className="text-5xl text-[#B8C800] mx-auto mb-2" />
                            <h4 className="text-3xl font-extrabold text-[#132F13] font-roboto">
                                105 millions €
                            </h4>
                            <p className="text-sm lg:text-base font-normal text-gray-600 mt-1">de chiffre d'affaires en 2022</p>
                        </div>
                        <div className="text-center p-4">
                            <FaUsers className="text-5xl text-[#B8C800] mx-auto mb-2" />
                            <h4 className="text-3xl font-extrabold text-[#132F13] font-roboto">
                                1050
                            </h4>
                            <p className="text-sm lg:text-base font-normal text-gray-600 mt-1">collaborateurs en France</p>
                        </div>
                        <div className="text-center p-4">
                            <FaRegCheckCircle className="text-5xl text-[#B8C800] mx-auto mb-2" />
                            <h4 className="text-3xl font-extrabold text-[#132F13] font-roboto">
                                230
                            </h4>
                            <p className="text-sm lg:text-base font-normal text-gray-600 mt-1">clients actifs</p>
                        </div>
                        <div className="text-center p-4">
                            <FaBuilding className="text-5xl text-[#B8C800] mx-auto mb-2" />
                            <h4 className="text-3xl font-extrabold text-[#132F13] font-roboto">
                                10
                            </h4>
                            <p className="text-sm lg:text-base font-normal text-gray-600 mt-1">sites gérés en France</p>
                        </div>
                    </div>
                </div>
            </section>
            {/* Fin Stats Section */}
            
            <hr />

            {/* Steps Section (Processus de Recrutement) */}
            <section className="w-full bg-gray-50 py-16 lg:py-24">
                <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-extrabold font-roboto uppercase text-center text-[#132F13] mb-12">
                        <span className="block">Les étapes pour nous rejoindre</span>
                        <span className="text-xl font-medium font-plex text-gray-700 normal-case mt-2 block">Un processus simple et rapide</span>
                    </h2>
                    
                    <div className="grid gap-12 lg:grid-cols-2 items-center">
                        {/* Étapes (Timeline verticale moderne avec animation hover) */}
                        <div className="space-y-10 relative pl-6">
                            
                            {/* Ligne verticale de connexion (pour la timeline) */}
                            <div className="absolute left-0 top-0 h-full w-0.5 bg-gray-200 ml-5 hidden lg:block"></div>
                            
                            {/* Étape 1 */}
                            <div className="group flex relative items-start p-4 bg-white rounded-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                                <div className="flex flex-col items-center mr-4">
                                    <div className="flex items-center justify-center w-10 h-10 border-4 border-[#B8C800] bg-white rounded-full z-10 flex-shrink-0 transition-colors duration-300 group-hover:bg-[#B8C800]">
                                        <span className="font-bold text-[#132F13] transition-colors duration-300 group-hover:text-white">1</span>
                                    </div>
                                </div>
                                <div className="ml-2 pt-1">
                                    <p className="mb-1 text-3xl font-bold text-[#B8C800] font-roboto">Vous postulez</p>
                                    <p className="text-gray-700 text-lg">
                                        Postulez en ligne sur l'une de nos offres ou soumettez une candidature spontanée.
                                    </p>
                                </div>
                            </div>
                            
                            {/* Étape 2 */}
                            <div className="group flex relative items-start p-4 bg-white rounded-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                                <div className="flex flex-col items-center mr-4">
                                    <div className="flex items-center justify-center w-10 h-10 border-4 border-[#B8C800] bg-white rounded-full z-10 flex-shrink-0 transition-colors duration-300 group-hover:bg-[#B8C800]">
                                        <span className="font-bold text-[#132F13] transition-colors duration-300 group-hover:text-white">2</span>
                                    </div>
                                </div>
                                <div className="ml-2 pt-1">
                                    <p className="mb-1 text-3xl font-bold text-[#B8C800] font-roboto">Prise de contact</p>
                                    <p className="text-gray-700 text-lg">
                                        Vous êtes contacté rapidement par nos chargées de recrutement pour un premier échange.
                                    </p>
                                </div>
                            </div>
                            
                            {/* Étape 3 */}
                            <div className="group flex relative items-start p-4 bg-white rounded-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                                <div className="flex flex-col items-center mr-4">
                                    <div className="flex items-center justify-center w-10 h-10 border-4 border-[#B8C800] bg-white rounded-full z-10 flex-shrink-0 transition-colors duration-300 group-hover:bg-[#B8C800]">
                                        <span className="font-bold text-[#132F13] transition-colors duration-300 group-hover:text-white">3</span>
                                    </div>
                                </div>
                                <div className="ml-2 pt-1">
                                    <p className="mb-1 text-3xl font-bold text-[#B8C800] font-roboto">Validation technique</p>
                                    <p className="text-gray-700 text-lg">
                                        Vous rencontrez un responsable opérationnel pour une validation technique de vos compétences.
                                    </p>
                                </div>
                            </div>
                            
                            {/* Étape 4 */}
                            <div className="group flex relative items-start p-4 bg-white rounded-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                                <div className="flex flex-col items-center mr-4">
                                    <div className="flex items-center justify-center w-10 h-10 border-4 border-[#B8C800] bg-white rounded-full z-10 flex-shrink-0 transition-colors duration-300 group-hover:bg-[#B8C800]">
                                        <span className="font-bold text-[#132F13] transition-colors duration-300 group-hover:text-white">4</span>
                                    </div>
                                </div>
                                <div className="ml-2 pt-1">
                                    <p className="mb-1 text-3xl font-bold text-[#B8C800] font-roboto">Réponse et intégration</p>
                                    <p className="text-gray-700 text-lg">
                                        Vous obtenez une réponse définitive sous 7 jours. Bienvenue dans le réseau !
                                    </p>
                                </div>
                            </div>

                        </div>

                        {/* Image de Processus */}
                        <div className="relative rounded-xl overflow-hidden shadow-2xl h-80 lg:h-full">
                            <img
                                className="object-cover object-bottom w-full h-full"
                                src="/assets/img/people-tenexa.jpg"
                                alt="3 personnes regardent une tablette en souriant"
                            />
                        </div>
                    </div>
                </div>
            </section>
            {/* Fin Step Section */}

            <hr />

            {/* Our Mission / Services Section */}
            <section className="py-16 lg:py-24 bg-[#CEE44A]"> 
                <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl sm:text-5xl font-extrabold text-[#132F13] font-roboto">Découvrez nos domaines d'expertise</h2>
                        <p className="mt-3 text-xl text-gray-700">Des missions adaptées à vos spécialités techniques.</p>
                    </div>
                    
                    {/* Mission Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {missions.map((mission, index) => (
                            <div
                                key={index}
                                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col items-start"
                            >
                                {mission.icon}
                                <h3 className="text-xl font-extrabold text-gray-900 mb-3">{mission.title}</h3>
                                <p className="leading-relaxed text-base text-gray-600 flex-grow">{mission.description}</p>
                                <div className="mt-6 w-full">
                                    <button
                                        // Utilise handleJoinNetwork pour afficher le formulaire
                                        onClick={handleJoinNetwork}
                                        className="w-full flex items-center justify-center gap-2 px-6 py-3 text-base font-semibold rounded-lg text-[#132F13] border-2 border-[#132F13] bg-white transition-all duration-300 hover:bg-[#132F13] hover:text-white group"
                                    >
                                        Voir les offres <AiOutlineArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    
                    {/* Avantages/Fonctionnalités */}
                    <div className="mt-16 pt-10 border-t border-gray-300">
                        <h3 className="text-3xl font-extrabold text-[#132F13] text-center mb-8">Pourquoi nous choisir ?</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {avantages.map((feature, index) => (
                                <div key={index} className="flex flex-col items-center text-center bg-white p-6 rounded-xl shadow-md transition-all duration-300 hover:shadow-xl hover:bg-gray-50">
                                    <div className="p-3 bg-[#132F13] rounded-full mb-4">
                                        {feature.icon}
                                    </div>
                                    <h4 className="font-semibold text-xl text-gray-900 mb-2">{feature.title}</h4>
                                    <p className="text-gray-600">{feature.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                </div>
            </section>
            {/* End Our Mission */}

            <hr />

            {/* Testimonials Section */}
            <section className="py-16 lg:py-24 bg-gray-50"> 
                <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-extrabold text-center text-[#132F13] font-roboto mb-12">
                        Ce que nos utilisateurs disent
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <div key={index} className="p-6 bg-white rounded-xl shadow-lg border-t-4 border-[#B8C800] transition-all transform hover:shadow-xl">
                                <div className="flex justify-center mb-4">
                                    <FaQuoteLeft className="text-[#B8C800] text-3xl" />
                                </div>
                                <p className="leading-relaxed text-gray-700 text-center mb-6 italic">{testimonial.quote}</p>
                                
                                <div className="flex flex-col items-center">
                                    <img
                                        alt="Profil utilisateur"
                                        className="w-16 h-16 object-cover object-center rounded-full border-2 border-gray-200"
                                        src={testimonial.img}
                                    />
                                    <h4 className="text-gray-900 font-bold tracking-wider text-sm uppercase mt-3">{testimonial.name}</h4>
                                    <p className="text-[#B8C800] text-sm">{testimonial.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            {/* Fin Testimonials Section */}

            <hr />

            {/* Call to Action Final */}
            <section className="bg-[#132F13] py-16">
                <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl lg:text-4xl font-extrabold text-white mb-4">
                        Prêt à trouver votre prochaine mission ?
                    </h2>
                    <p className="text-lg text-gray-200 mb-8">
                        Rejoignez des milliers de techniciens satisfaits et accédez à des opportunités uniques.
                    </p>
                    {/* Correction : Ajout de 'mx-auto' pour centrer le bouton */}
                    <button
                        // Utilise handleJoinNetwork pour afficher le formulaire
                        onClick={handleJoinNetwork} 
                        className="group flex items-center justify-center mx-auto px-10 py-4 text-lg font-semibold text-gray-800 bg-[#CEE44A] rounded-lg shadow-xl transition-all duration-300 ease-in-out hover:bg-[#A5B300] hover:scale-105"
                    >
                        Je postule maintenant !
                    </button>
                </div>
            </section>


            {/* Footer */}
            <footer className="w-full">
                <Footer />
            </footer>
        </div>
    );
}

export default FindWork;