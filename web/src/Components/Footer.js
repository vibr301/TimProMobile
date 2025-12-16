import React from 'react';
import FooterSmall from '../pages/FooterSmall';
import { FaMapMarkerAlt, FaEnvelope, FaPhone } from 'react-icons/fa';

// --- Couleurs thématiques (Récupérées de la HomePage) ---
const COLOR_PRIMARY_BASE = '#132F13'; // Vert foncé 
const COLOR_ACCENT = '#B8C800'; // Jaune vif 

const Footer = () => {
    return (
        <footer
            className="text-white py-12 md:py-16 mt-10 relative overflow-hidden"
            style={{
                backgroundImage: "url('/assets/img/tenexa_footer.jpeg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            {/* 💡 Overlay de couleur primaire (#132F13) avec opacité 90% pour laisser l'image visible */}
            <div 
                className="absolute inset-0 z-0 opacity-90" 
                style={{ backgroundColor: COLOR_PRIMARY_BASE }}
            ></div>
            
            <div className="relative z-10 container mx-auto px-4 max-w-7xl">
                
                {/* 1. Bloc de Contenu : 4 Colonnes (Logos, Liens, Adresses) */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12 pb-10 mb-8 border-b border-gray-700">
                    
                    {/* Colonne 1 : Image/Logo + Contact Info Rapide */}
                    <div className="text-center md:text-left">
                        <img 
                            src="/assets/img/Logo_tenexa.png" // Assurez-vous d'avoir une version blanche pour le fond sombre
                            alt="Tenex Workforce Logo" 
                            className="h-10 mx-auto md:mx-0 mb-4"
                        />
                        <p className="text-sm text-gray-400 mt-4 mb-3">
                            Connecter les compétences aux opportunités.
                        </p>
                        <div className="space-y-1 text-sm text-gray-300">
                             <p className="flex items-center justify-center md:justify-start">
                                <FaEnvelope className="mr-2 flex-shrink-0" style={{ color: COLOR_ACCENT }} />
                                contact@tenexa.com
                            </p>
                            <p className="flex items-center justify-center md:justify-start">
                                <FaPhone className="mr-2 flex-shrink-0" style={{ color: COLOR_ACCENT }} />
                                +33 (0)1 49 38 90 90
                            </p>
                        </div>
                    </div>
                    
                    {/* Colonne 2 : Liens Rapides */}
                    <div className="text-center md:text-left">
                        <h3 className="text-lg font-bold mb-4 text-white uppercase tracking-wider">Navigation</h3>
                        <ul className="space-y-2 text-gray-300">
                            <li><a href="/find-techs" className="hover:text-white transition-colors duration-200">Trouver des Techniciens</a></li>
                            <li><a href="/find-work" className="hover:text-white transition-colors duration-200">Trouver du Travail</a></li>
                            <li><a href="/pricing" className="hover:text-white transition-colors duration-200">Tarification</a></li>
                            <li><a href="/contact" className="hover:text-white transition-colors duration-200">Contact</a></li>
                        </ul>
                    </div>

                    {/* Colonne 3 : Informations Légales & FAQ */}
                    <div className="text-center md:text-left">
                        <h3 className="text-lg font-bold mb-4 text-white uppercase tracking-wider">Support & Légal</h3>
                        <ul className="space-y-2 text-gray-300">
                            <li><a href="/Confidentialite" className="hover:text-white transition-colors duration-200">Politique de confidentialité</a></li>
                            <li><a href="/CGU" className="hover:text-white transition-colors duration-200">Conditions d'utilisation</a></li>
                            <li><a href="/mentions-legales" className="hover:text-white transition-colors duration-200">Mentions Légales</a></li>
                            <li><a href="/FAQ-Tech" className="hover:text-white transition-colors duration-200">FAQ</a></li>
                        </ul>
                    </div>
                    
                    {/* Colonne 4 : Adresses Principales */}
                    <div className="text-center md:text-left">
                        <h3 className="text-lg font-bold mb-4 text-white uppercase tracking-wider">Nos Bureaux</h3>
                        <div className="space-y-4 text-sm text-gray-300">
                            
                            {/* Siège Groupe */}
                            <p className="flex items-start justify-center md:justify-start">
                                <FaMapMarkerAlt className="mt-1 mr-3 flex-shrink-0" style={{ color: COLOR_ACCENT }} />
                                <span className="text-left">
                                    Siège: Z.I. PN 2 – Parc des Reflets... 95934 Roissy CDG Cedex
                                </span>
                            </p>
                            
                            {/* Agence Paris La Défense */}
                            <p className="flex items-start justify-center md:justify-start">
                                <FaMapMarkerAlt className="mt-1 mr-3 flex-shrink-0" style={{ color: COLOR_ACCENT }} />
                                <span className="text-left">
                                    La Défense: Immeuble LE NOVA... 92250 La Garenne Colombes
                                </span>
                            </p>
                            
                        </div>
                    </div>
                </div>

                {/* 2. Section Basse (Copyright et Social) */}
                <div className="flex flex-col md:flex-row justify-between items-center text-center">
                    
                    {/* Copyright */}
                    <p className="text-sm text-gray-500 order-last md:order-first mt-6 md:mt-0">
                        &copy; {new Date().getFullYear()} Tenex Workforce. Tous droits réservés.
                    </p>
                    
                    {/* Social Media (FooterSmall) */}
                    <div className="flex items-center justify-center">
                        <FooterSmall />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;