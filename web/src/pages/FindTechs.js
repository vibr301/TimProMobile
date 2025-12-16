import React, { useState } from 'react'; // Ajout de useState
import { useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { FaArrowLeft } from 'react-icons/fa';

// Import NOUVEAU : Formulaire pour les entreprises
// Assurez-vous que le chemin est correct pour votre projet
import FormSignInCompagny from "../Components/Forms/FormSignInCompany";
import { AiOutlineArrowRight } from 'react-icons/ai'; // Pour le bouton de retour

// --- Importations de composants ---
import Header from "../Components/Header";
import Footer from "../Components/Footer";


// --- Styles Swiper ---
import 'swiper/css';

// --- Constantes et Données ---

// Liste des chemins d'images des logos des partenaires
const PARTNER_LOGOS = [
    '/assets/img/antalis-logo.jpg',
    '/assets/img/apria-logo.jpg',
    '/assets/img/aviva-logo.jpg',
    '/assets/img/bnp-paribas-logo.jpg',
    '/assets/img/bouygues-logo.jpg',
    '/assets/img/bpce-logo.jpg',
    '/assets/img/psg.png',
    '/assets/img/air-france-logo.jpg',
];

// Données des profils de techniciens pour la section "Our talents"
const TECHNICIAN_PROFILES = [
    {
        name: 'Magalie Lefevre',
        title: 'Technicienne réseau et sécurité',
        image: '/assets/img/avatar1.jpg',
    },
    {
        name: 'John Doe',
        title: 'Technicien support informatique',
        image: '/assets/img/avatar2.jpg',
    },
    {
        name: 'Karine Dubois',
        title: 'Spécialiste en maintenance IT',
        image: '/assets/img/avatar3.jpg',
    },
    {
        name: 'Bruno Bernard',
        title: 'Ingénieur systèmes et réseaux',
        image: '/assets/img/avatar4.jpg',
    },
];


/**
 * Composant principal de la page pour trouver des techniciens.
 * @returns {JSX.Element}
 */
function FindTechs() {
    // Utilisation du hook de navigation
    const navigate = useNavigate();

    // NOUVEL ÉTAT : Contrôle l'affichage du formulaire Compagnie
    const [showCompanyForm, setShowCompanyForm] = useState(false);

    // --- Fonctions de gestion (Handlers) ---

    /**
     * Gère la navigation pour rejoindre le réseau (Affiche le formulaire Compagnie).
     */
    const handleJoinNetwork = () => {
        // Au lieu de naviguer, on change l'état pour afficher le formulaire
        setShowCompanyForm(true); 
        window.scrollTo(0, 0); // Remonte la page pour l'utilisateur
    };

    /**
     * Gère la navigation vers la page de contact.
     */
    const handleContactUs = () => {
        navigate('/Contact'); // Navigation vers la page /Contact
    };


    // --- Rendu Conditionnel pour le Formulaire de la Compagnie ---
    if (showCompanyForm) {
        return (
            <div className="p-0 w-full min-h-screen bg-gray-50 flex flex-col">
                <Header />
                <main className="flex-grow py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white p-8 sm:p-10 rounded-xl shadow-2xl">
            {/* TITRE ET DESCRIPTION CENTRÉS ET H1 EN UPPERCASE */}
            <div className="text-center mb-8">
                <h1 className="text-3xl sm:text-4xl font-extrabold mb-2 font-roboto uppercase text-[#132F13]">
                    Créer votre compte Entreprise
                </h1>
                <p className="text-base sm:text-lg text-gray-600 font-plex">
                    Trouvez le talent technique dont vous avez besoin, sans délai.
                </p>
            </div>
        
            {/* COMPOSANT FORMULAIRE */}
            <FormSignInCompagny /> 
        
            {/* BOUTON DE RETOUR CORRIGÉ : Centré, avec marge supérieure (mt-8) pour l'espacer du formulaire */}
            <div className="flex justify-center w-full"> 
                <button 
                    // Permet de revenir à la page FindWork
                    onClick={() => setShowCompanyForm(false)}
                    // mt-8 ajoute un bon espacement avec le formulaire ci-dessus
                    className="mt-8 flex items-center text-sm font-semibold text-gray-700 hover:text-[#132F13] transition-colors duration-200"
                >
                    <FaArrowLeft className="mr-2 w-4 h-4" /> Revenir à FindTech
                </button>
            </div>
        </div>
    </main>
                <Footer />
            </div>
        );
    }
    // --- Fin Rendu Conditionnel ---


    // --- Rendu du Composant Normal (Page FindTechs) ---

    return (
        <div
            className="p-0 w-full min-h-screen bg-gray-50 font-plex flex flex-col overflow-x-auto bg-cover bg-center bg-no-repeat"
            style={{
                backgroundImage: "url('/assets/img/4907157.jpg')",
                backgroundAttachment: 'fixed',
            }}
        >
            {/* Header */}
            <header className="w-full z-10 relative">
                <Header />
            </header>

            {/* --- Hero Section 🚀 --- */}
            <section className="sm:mt-6 lg:mt-8 mt-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="my-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28 flex gap-3 lg:flex-justify lg:flex flex-col lg:flex-row">
                    {/* Contenu Texte et CTA */}
                    <div className="sm:text-center lg:text-left fade-in-left">
                        <h1 className="text-4xl tracking-tight font-semibold sm:text-5xl md:text-6xl font-roboto">
                            <span className="block xl:inline text-[#132F13]">Trouver votre</span>
                            <span className="block text-[#B8C800] xl:inline"> Technicien IT</span>
                        </h1>
                        <p className="mt-3 text-base text-[#1C1D21] font-medium sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0 font-plex">
                            Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem
                            cupidatat commodo. Elit sunt amet fugiat veniam occaecat fugiat aliqua.
                        </p>
                        <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                            {/* Bouton "Rejoignez notre réseau" */}
                            <div className="rounded-md shadow">
                                <button
                                    // Utilisation de handleJoinNetwork mis à jour
                                    onClick={handleJoinNetwork} 
                                    className="group relative w-full sm:w-auto flex items-center justify-center px-8 py-3 md:py-4 md:px-10 text-base md:text-lg font-medium text-white bg-[#132F13] rounded-md shadow-lg transition-all duration-300 ease-in-out hover:bg-[#1C1D21] hover:scale-105 hover:shadow-xl"
                                >
                                    Rejoignez notre réseau
                                </button>
                            </div>
                            {/* Bouton "Contactez nous" */}
                            <div className="mt-3 sm:mt-0 sm:ml-3">
                                <button
                                    onClick={handleContactUs}
                                    className="group relative w-full sm:w-auto flex items-center justify-center px-8 py-3 md:py-4 md:px-10 text-base md:text-lg font-medium text-gray-800 bg-[#CEE44A] rounded-md shadow-lg transition-all duration-300 ease-in-out hover:bg-[#A5B300] hover:scale-105 hover:shadow-xl"
                                >
                                    Contactez nous
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Image Section */}
                    <div className="lg:inset-y-0 lg:right-0 lg:w-1/2 my-4 overflow-hidden">
                        <img
                            className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full fade-in-bottom"
                            src="/assets/img/unsplash1.jpg"
                            alt="un homme au bureau travaillant sur un ordinateur"
                        />
                    </div>
                </div>
            </section>
            {/* --- Fin Hero Section --- */}

            {/* --- Nos partenaires Section 🤝 --- */}
            <section className="w-full bg-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row items-center justify-between">
                        <p className="text-2xl text-center sm:text-left mb-6 lg:mb-0 font-sans">
                            <span className="text-[#132F13] font-bold">+ de 600</span>
                            <span className="text-[#1C1D21] font-semibold">
                                {' '}
                                clients nous font confiance
                            </span>
                        </p>
                        {/* Carrousel des logos Swiper */}
                        <div className="relative w-full lg:w-3/4">
                            <Swiper
                                spaceBetween={10}
                                slidesPerView={3}
                                loop={true}
                                autoplay={{ delay: 2000, disableOnInteraction: false }}
                                breakpoints={{
                                    640: { slidesPerView: 2, spaceBetween: 15 },
                                    768: { slidesPerView: 3, spaceBetween: 15 },
                                    1024: { slidesPerView: 4, spaceBetween: 20 },
                                }}
                                modules={[Autoplay]}
                            >
                                {PARTNER_LOGOS.map((src, index) => (
                                    <SwiperSlide key={index} className="flex justify-center items-center">
                                        <div className="flex justify-center items-center w-full h-16">
                                            <img
                                                src={src}
                                                alt={`Logo ${index + 1}`}
                                                className="object-contain max-w-full max-h-full"
                                            />
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </div>
                </div>
            </section>
            {/* --- Fin Nos partenaires Section --- */}

            {/* --- Our talents Section 🧑‍💻 --- */}
            <section className="py-16 bg-[#A5B300]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Titre de la section */}
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-[#132F13] mb-4 font-roboto">
                            Nos Experts Techniques
                        </h2>
                        <p className="text-xl text-gray-600 font-plex">
                            Découvrez nos techniciens hautement qualifiés, prêts à vous accompagner
                            dans tous vos projets !
                        </p>
                    </div>

                    {/* Grille des profils de techniciens */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {TECHNICIAN_PROFILES.map((profile, index) => (
                            <div key={index} className="bg-white p-6 rounded-lg shadow-lg">
                                <div
                                    className="w-full h-48 bg-cover rounded-lg bg-center"
                                    style={{ backgroundImage: `url('${profile.image}')` }}
                                ></div>
                                <h3 className="mt-4 text-xl font-semibold text-[#132F13] font-plex">
                                    {profile.name}
                                </h3>
                                <p className="mt-2 text-gray-600 font-plex">
                                    {profile.title}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            {/* --- Fin Our talents Section --- */}
            
            {/* NOUVELLE SECTION: Call to Action Final (Harmonisation avec FindWork.js) */}
            <section className="bg-[#132F13] py-16">
                <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl lg:text-4xl font-extrabold text-white mb-4">
                        Prêt à trouver le technicien idéal pour votre projet ?
                    </h2>
                    <p className="text-lg text-gray-200 mb-8">
                        Rejoignez notre réseau de clients satisfaits et trouvez l'expertise technique dont vous avez besoin.
                    </p>
                    <button
                        // Utilisation de handleJoinNetwork mis à jour
                        onClick={handleJoinNetwork} 
                        className="group flex items-center justify-center mx-auto px-10 py-4 text-lg font-semibold text-gray-800 bg-[#CEE44A] rounded-lg shadow-xl transition-all duration-300 ease-in-out hover:bg-[#A5B300] hover:scale-105"
                    >
                        Je commence ma recherche maintenant !
                    </button>
                </div>
            </section>
            {/* Fin Call to Action Final */}


            {/* Footer */}
            <footer className="w-full mt-8">
                <Footer />
            </footer>
        </div>
    );
}

export default FindTechs;