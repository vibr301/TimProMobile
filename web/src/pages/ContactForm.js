// src/components/ContactForm.js
import React, { useState, useEffect } from 'react';
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import emailjs from 'emailjs-com';
// Import des icônes pour la cohérence
import { FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa';

// Couleurs thématiques
const COLOR_PRIMARY = '#132F13'; // Vert foncé (Utilisé pour le texte principal et le bouton)
const COLOR_ACCENT = '#B8C800'; // Jaune vif (Utilisé pour l'accentuation et les focus)

// Initialiser EmailJS une seule fois au chargement du composant
emailjs.init('NxyzATRV6KHKD5ev7');

const ContactForm = () => {
    const [formData, setFormData] = useState({
        nom: '',
        mail: '',
        sujet: '',
        message: '',
    });
    const [status, setStatus] = useState(null); // 'success', 'error', 'loading'

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('loading');

        emailjs.send('service_qafabgd', 'template_nzqplkj', {
            from_name: formData.nom,
            to_name: 'Support Tenexa',
            mail: formData.mail,
            sujet: formData.sujet,
            message: formData.message,
        })
        .then(() => {
            setStatus('success');
            setFormData({ nom: '', mail: '', sujet: '', message: '' });
        })
        .catch((error) => {
            setStatus('error');
            console.error("Erreur d'envoi EmailJS:", error);
        });
    };

    const renderStatusMessage = () => {
        if (status === 'loading') {
            return <div className="text-center py-2 font-semibold" style={{ color: COLOR_PRIMARY }}>Envoi en cours...</div>;
        }
        if (status === 'success') {
            return <div className="text-center py-2 text-green-600 font-semibold">✅ Message envoyé avec succès !</div>;
        }
        if (status === 'error') {
            return <div className="text-center py-2 text-red-600 font-semibold">❌ Erreur lors de l'envoi du message. Veuillez réessayer.</div>;
        }
        return null;
    };

    // Composant pour un élément de contact
    const ContactItem = ({ title, content, icon: Icon, isGroupHead = false }) => (
        <div className={`rounded-lg p-6 flex flex-col transition-all duration-300 ${isGroupHead ? 'bg-white shadow-xl border-t-4 border-b-4 border-gray-100' : 'bg-white shadow-md hover:shadow-lg'}`}>
            {/* La bordure de titre utilise la couleur d'accentuation (B8C800) */}
            <h3 className={`text-lg font-bold mb-3 border-l-4 pl-3`} style={{ borderColor: COLOR_ACCENT, color: COLOR_PRIMARY }}>
                {title}
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
                {content.map((item, index) => (
                    <li key={index} className="flex items-start">
                        {Icon && <Icon className="w-4 h-4 mt-1 mr-2 flex-shrink-0" style={{ color: COLOR_ACCENT }} />}
                        <span className={!Icon ? "pl-6" : ""}>{item}</span>
                    </li>
                ))}
            </ul>
        </div>
    );

    return (
        <div className="flex flex-col min-h-screen bg-gray-50 font-plex">
            <Header />

            <main className="flex-grow py-12 lg:py-20">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    
                    {/* 🌲 Section Formulaire et Image : Alternative 1 (Carte Flottante) 🌲 */}
                    <div className="mb-16 rounded-xl shadow-2xl overflow-hidden bg-white">
                        <div className="flex flex-col lg:flex-row min-h-[550px]"> 
                            
                            {/* Conteneur Image (Passe en fond stylisé) */}
                            <div 
                                className="hidden lg:block w-full lg:w-1/2 relative"
                            >
                                <img
                                    src="assets/img/tenexa.jpg"
                                    alt="Tenexa Support"
                                    className="w-full h-full object-cover"
                                />
                                {/* Overlay pour l'effet de profondeur/couleur */}
                                <div 
                                    className="absolute inset-0 opacity-70" 
                                    style={{ backgroundImage: `linear-gradient(135deg, ${COLOR_PRIMARY}, ${COLOR_ACCENT}80)` }}
                                ></div>
                            </div>

                            {/* Conteneur du formulaire (Reste au premier plan) */}
                            <div className="w-full lg:w-1/2 p-8 lg:p-12 relative z-10">
                                {/* Titre agrandi */}
                                <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-800 mb-2">Contactez-nous</h1>
                                {/* Sous-titre agrandi */}
                                <p className="text-lg text-gray-600 mb-6">
                                    Équipe de support Tenexa prête à vous aider.
                                </p>

                                <p className="mb-6 text-gray-600 text-base">
                                    Nous sommes là pour répondre à toutes vos questions et vous aider à trouver les meilleures solutions. Remplissez le formulaire ci-dessous, et nous vous contacterons dans les plus brefs délais.
                                </p>
                                
                                {/* Formulaire - Champs agrandis de text-sm à text-base */}
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <input
                                        type="text"
                                        name="nom"
                                        placeholder="Nom Complet *"
                                        value={formData.nom}
                                        onChange={handleChange}
                                        required
                                        className="w-full rounded-lg border-gray-300 p-4 text-base shadow-inner focus:ring-2 focus:ring-[#B8C800] focus:border-[#B8C800] focus:outline-none bg-white transition duration-200"
                                    />
                                    <input
                                        type="email"
                                        name="mail"
                                        placeholder="Adresse E-mail *"
                                        value={formData.mail}
                                        onChange={handleChange}
                                        required
                                        className="w-full rounded-lg border-gray-300 p-4 text-base shadow-inner focus:ring-2 focus:ring-[#B8C800] focus:border-[#B8C800] focus:outline-none bg-white transition duration-200"
                                    />
                                    <select
                                        name="sujet"
                                        value={formData.sujet}
                                        onChange={handleChange}
                                        required
                                        className="w-full rounded-lg border-gray-300 p-4 text-base shadow-inner focus:ring-2 focus:ring-[#B8C800] focus:border-[#B8C800] focus:outline-none bg-white text-gray-500 transition duration-200 appearance-none"
                                    >
                                        <option value="" disabled>-- Sélectionnez un sujet * --</option>
                                        <option value="support">Support technique</option>
                                        <option value="vente">Informations sur un produit</option>
                                        <option value="partenariat">Demande de partenariat</option>
                                        <option value="autre">Autre</option>
                                    </select>
                                    <textarea
                                        name="message"
                                        placeholder="Votre Message *"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows="5"
                                        className="w-full rounded-lg border-gray-300 p-4 text-base shadow-inner focus:ring-2 focus:ring-[#B8C800] focus:border-[#B8C800] focus:outline-none bg-white transition duration-200"
                                    ></textarea>
                                    
                                    {renderStatusMessage()}
                                    
                                    <button
                                        type="submit"
                                        disabled={status === 'loading'}
                                        className={`w-full text-white py-3 px-4 rounded-lg cursor-pointer transition-all duration-300 ease-in-out text-lg font-bold shadow-md hover:shadow-lg ${
                                            status === 'loading' ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#132F13] hover:bg-black'
                                        }`}
                                    >
                                        <div className="flex items-center justify-center">
                                            ENVOYER LE MESSAGE <FaArrowRight className="ml-2 w-4 h-4" />
                                        </div>
                                    </button>
                                </form>
                                
                                <p className="mt-6 text-xs text-gray-500 text-left">
                                    Pour traiter votre demande, nous avons l’obligation de traiter vos données personnelles. 
                                    Plus d’informations sur le <a className="underline underline-offset-4 text-[#132F13] hover:text-[#B8C800] transition-colors"
                                        href="https://www.tenexa.com/page-de-politique-de-confidentialite/" target="_blank" rel="noopener noreferrer">traitement de vos données ici.</a>
                                </p>
                            </div>

                        </div>
                    </div>

                    {/* Section Coordonnées des Agences (non modifiée) */}
                    <div className="py-10 bg-gray-100 rounded-xl shadow-inner">
                        <h2 className="text-3xl font-extrabold text-center mb-10" style={{ color: COLOR_PRIMARY }}>
                            Nos Agences
                        </h2>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
                            {/* Les bordures des titres utilisent la couleur d'accentuation (B8C800) */}
                            <ContactItem 
                                isGroupHead={true}
                                title="Siège Groupe"
                                content={[
                                    'Z.I. PN 2 – Parc des Reflets 165 av. du Bois de la Pie – Bât E 95934 Roissy CDG Cedex', 
                                    'contact@tenexa.com', 
                                    '+33 (0)1 49 38 90 90'
                                ]}
                                icon={FaMapMarkerAlt}
                            />

                            <ContactItem 
                                title="Prolival (Colombes)"
                                content={['420 Rue d’Estienne d’Orves 92700 Colombes']}
                                icon={FaMapMarkerAlt}
                            />
                             <ContactItem 
                                title="Paris la Défense"
                                content={['Agence Paris La Défense Immeuble LE NOVA 71 boulevard National 92250 La Garenne Colombes']}
                                icon={FaMapMarkerAlt}
                            />
                            <ContactItem 
                                title="Prolival Lille"
                                content={['2 Rue de l’Epine 59650 Villeneuve d’Ascq']}
                                icon={FaMapMarkerAlt}
                            />
                            <ContactItem 
                                title="AtexWeb by Tenexa"
                                content={['27 Rue Carrousel 59650 Villeneuve-d’Ascq']}
                                icon={FaMapMarkerAlt}
                            />
                            <ContactItem 
                                title="IT-Tude by Tenexa Toulouse"
                                content={['Parc de la Plaine, 6 impasses René Couzinet, 31500 Toulouse']}
                                icon={FaMapMarkerAlt}
                            />
                            <ContactItem 
                                title="Centre de services Amiens"
                                content={['Agence Amiens Immeuble Oxygène 80 rue de la Vallée 80000 Amiens']}
                                icon={FaMapMarkerAlt}
                            />
                            <ContactItem 
                                title="Agence Ouest Pessac"
                                content={['Agence Ouest Pessac Parc d’activités de Canteranne 21 Avenue de Canteranne 33600 Pessac']}
                                icon={FaMapMarkerAlt}
                            />
                            <ContactItem 
                                title="Agence Lyon"
                                content={['NID’OR 11 Rue Voie Lactée 69370 Saint-Didier-au-Mont-d’Or']}
                                icon={FaMapMarkerAlt}
                            />
                            <ContactItem 
                                title="Infodis Iberica Barcelone"
                                content={['Carrer d’Arago 179 Barcelona 08006 Spain']}
                                icon={FaMapMarkerAlt}
                            />
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default ContactForm;

