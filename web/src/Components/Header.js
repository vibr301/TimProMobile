// Header.js - Version Corrigée pour les Dropdowns (Ouverture au clic seulement)
import React, { useState } from "react";
import { FaBars, FaTimes, FaUserCircle, FaCaretDown } from "react-icons/fa"; 

// --- Variables de Thème (Conservées) ---
const COLOR_PRIMARY = '#132F13'; // Vert foncé 
const COLOR_ACCENT = '#B8C800'; // Jaune/Vert vif (Accent)

// --- Composant Dropdown Corrigé (Gestion au Clic) ---
const NavDropdown = ({ title, links, isMobile, menuOpen, toggleMenu }) => (
    // 💡 IMPORTANT : Suppression des événements onMouseEnter/onMouseLeave pour forcer l'interaction au clic.
    <div className="relative"> 
        
        {/* Bouton du menu */}
        <button 
            // 💡 Toggle au clic : S'ouvre et se ferme UNIQUEMENT au clic
            onClick={() => toggleMenu(!menuOpen)}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors duration-300 w-full justify-center 
                        ${menuOpen ? 'bg-gray-100 text-gray-800' : 'hover:bg-gray-100 text-gray-700'}`}
        >
            <span className="font-medium">{title}</span>
            <FaCaretDown className={`transition-transform duration-300 ${menuOpen ? 'transform rotate-180' : ''}`} />
        </button>
        
        {/* Contenu du Dropdown (Affiché uniquement si 'menuOpen' est vrai) */}
        {menuOpen && (
            <div 
                className={`absolute 
                           ${isMobile ? 'static mt-0 w-full' : 'top-full left-1/2 -translate-x-1/2 mt-3 w-48 shadow-xl'} 
                           bg-white text-gray-800 rounded-xl z-50 transition-all duration-300 overflow-hidden`}
                style={{ border: isMobile ? 'none' : '1px solid #E5E7EB' }}
            >
                <ul className="py-2">
                    {links.map((link, index) => (
                        <li key={index}>
                            <a 
                                href={link.href} 
                                className="block px-4 py-2 hover:bg-gray-50 transition-colors duration-150 text-sm"
                                // Vous pouvez ajouter ici la logique pour fermer le menu après un clic sur un lien si nécessaire.
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        )}
    </div>
);


function Header() {
    // Logique utilisateur et getHref (Conservées)
    const user = localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")) : null;
    const getHref = () => { /* Logique complète ici */ 
        if (!user) return "/login";
        if (user.user.userType === "people") {
            if (user.user.state === "non existent") return "/tech-dashboard-test";
            if (user.user.state === "on validation") return "/tech-dashboard-summary";
            if (user.user.state === "validé") return "/tech-dashboard-test"; 
            else return "*";
        }
        if (user.user.userType === "company") return "/company-dashboard";
        return "/";
    };

    // État pour les menus déroulants
    const [dropdownOpen, setDropdownOpen] = useState({ findTechs: false, findWork: false });
    // État pour le menu mobile
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Fonction de toggle améliorée : Ouvre le menu sélectionné et ferme l'autre.
    const toggleDropdown = (menuName, isOpen) => {
        setDropdownOpen(prevState => ({
            ...prevState,
            [menuName]: isOpen,
            // S'assurer que l'autre menu est fermé
            [menuName === 'findTechs' ? 'findWork' : 'findTechs']: false
        }));
    };
    
    // Contenu des menus (Conservé)
    const findTechsLinks = [
        { label: "Find Technicians", href: "/find-techs" },
        { label: "Pricing", href: "/pricing" },
        { label: "FAQ", href: "/FAQ-Tech" },
    ];
    const findWorkLinks = [
        { label: "Find Work", href: "/find-work" },
        { label: "Pricing", href: "/pricing" },
        { label: "FAQ", href: "/FAQ-Company" },
    ];
    // -------------------------

    return (
        <header className="bg-white text-black shadow-md relative border-b border-gray-100">
            <div className="container mx-auto flex flex-row items-center justify-between p-3 lg:p-4">
                
                {/* Logo */}
                <div className="flex-shrink-0">
                    <a href="/" className="text-xl font-bold">
                        <img src="/assets/img/Logo_tenexa_sombre.png" alt="Tenex Workforce Logo" className="h-8 md:h-10 w-auto"/>
                    </a>
                </div>

                {/* Navigation (Desktop) */}
                <nav className="hidden lg:flex items-center space-x-2 xl:space-x-6 text-gray-700">
                    
                    {/* Menu 1 : Find Techs (Clicable sur desktop) */}
                    <NavDropdown 
                        title="Find Techs"
                        links={findTechsLinks}
                        isMobile={false}
                        menuOpen={dropdownOpen.findTechs}
                        toggleMenu={(isOpen) => toggleDropdown('findTechs', isOpen)}
                    />

                    {/* Menu 2 : Find Work (Clicable sur desktop) */}
                    <NavDropdown 
                        title="Find Work"
                        links={findWorkLinks}
                        isMobile={false}
                        menuOpen={dropdownOpen.findWork}
                        toggleMenu={(isOpen) => toggleDropdown('findWork', isOpen)}
                    />

                    {/* Liens Secondaires */}
                    <a href="https://www.tenexa.com/le-groupe/" className="px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-200">About Us</a>
                    <a href="/contact" className="px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-200">Contact</a>
                </nav>

                {/* Actions (Desktop et Mobile) */}
                <div className="flex items-center space-x-3">
                    
                    {/* Bouton 'Sign up' / 'Get Started' */}
                    {!user && (
                        <a 
                            href="/get-started" 
                            className="hidden md:flex px-5 py-2 font-semibold rounded-full text-white shadow-md transition-all duration-300 hover:opacity-90"
                            style={{ backgroundColor: COLOR_PRIMARY }}
                        >
                            Sign up
                        </a>
                    )}
                    
                    {/* Icône de profil */}
                    <a 
                        href={getHref()} 
                        className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 bg-white rounded-full shadow-inner hover:bg-gray-50"
                        title={user ? "Accéder au Dashboard" : "Se connecter"}
                    >
                        <FaUserCircle className="w-full h-full p-0.5" style={{ color: COLOR_PRIMARY }} />
                    </a>
                    
                    {/* Bouton Menu Mobile (Hamburger) */}
                    <button 
                        onClick={() => {
                            setMobileMenuOpen(!mobileMenuOpen);
                            setDropdownOpen({ findTechs: false, findWork: false }); // Fermer les dropdowns
                        }} 
                        className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
                    >
                        {mobileMenuOpen ? <FaTimes className="w-6 h-6" /> : <FaBars className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Menu Mobile (Affiché sous le Header) */}
            <div 
                className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${mobileMenuOpen ? 'max-h-[500px] opacity-100 py-4' : 'max-h-0 opacity-0 py-0'}`}
                style={{ borderTop: mobileMenuOpen ? '1px solid #E5E7EB' : 'none' }}
            >
                <nav className="flex flex-col space-y-2 px-4 text-gray-700">
                    
                    {/* Menu Mobile 1 : Find Techs (Clicable) */}
                    <NavDropdown 
                        title="Find Techs"
                        links={findTechsLinks}
                        isMobile={true}
                        menuOpen={dropdownOpen.findTechs}
                        toggleMenu={(isOpen) => toggleDropdown('findTechs', isOpen)}
                    />

                    {/* Menu Mobile 2 : Find Work (Clicable) */}
                    <NavDropdown 
                        title="Find Work"
                        links={findWorkLinks}
                        isMobile={true}
                        menuOpen={dropdownOpen.findWork}
                        toggleMenu={(isOpen) => toggleDropdown('findWork', isOpen)}
                    />
                    
                    {/* Liens Secondaires Mobiles */}
                    <a href="https://www.tenexa.com/le-groupe/" className="px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-200">About Us</a>
                    <a href="/contact" className="px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-200">Contact</a>
                    
                    {/* Bouton Sign Up Mobile */}
                    {!user && (
                        <div className="pt-4">
                            <a 
                                href="/get-started" 
                                className="block text-center px-4 py-2 font-semibold rounded-full text-white transition-all duration-300 shadow-md"
                                style={{ backgroundColor: COLOR_ACCENT, color: COLOR_PRIMARY }}
                            >
                                Sign up / Get Started
                            </a>
                        </div>
                    )}
                </nav>
            </div>
        </header>
    );
}

export default Header;