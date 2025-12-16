// Dashboard Header.js
/**
 * Importations :
 * - CSS local pour les styles spécifiques au Header.
 * - TailwindCSS pour la gestion des utilitaires CSS.
 */
import React, { useState } from "react";
import "../../tailwind.css"; // Inclut les styles Tailwind

function DashboardHeader() {
    const [menuOpen, setMenuOpen] = useState({ findTechs: false, findWork: false });
    /**
     * Ouvre ou ferme un menu spécifique.
     * @param {string} menu - Le nom du menu à modifier.
     * @param {boolean} isOpen - Indique si le menu doit être ouvert.
     */
    const toggleMenu = (menu, isOpen) => {
        setMenuOpen((prevState) => ({ ...prevState, [menu]: isOpen }));
    };
    /**
     * Gère le clic sur un menu et ferme les autres.
     * Evite le chevauchement de 2 menus ouverts en même temps.
     * @param {string} menu - Le nom du menu à gérer.
     * @param {boolean} isOpen - Indique si le menu doit être ouvert.
     */
    const handleMenu = (menu, isOpen) => {
        closeMenus();
        toggleMenu(menu, isOpen);
    }
    const closeMenus = () => {
        setMenuOpen({ findTechs: false, findWork: false });
    };

    return (
        <header
            className="bg-white text-black shadow-lg relative"
            onMouseLeave={closeMenus} // Ferme les menus lorsqu'on quitte le conteneur
        >
            <div className="container mx-auto flex flex-row items-center justify-between p-4">
                {/* Logo Section */}
                <div className="flex space-x-1">
                    <a href="/dashboard" className="text-xl font-bold">
                        <img src="/assets/img/Logo_tenexa_sombre.png" alt="Tenex Workforce Logo"
                             className="h-10 w-auto"/>
                    </a>
                </div>
                <a href="/" className=" hover:text-white hover:bg-[#142f11] px-4 py-2 rounded-md">Home</a>

                {/* Navigation Links */}
                <nav className="flex space-x-4 relative">
                    {/* Dropdown for "Find Techs" */}
                    <div
                        className="relative"
                        onMouseEnter={() => handleMenu("findTechs", true)}
                    >
                        <button className="hover:text-white hover:bg-[#142f11] px-4 py-2 rounded-md">
                            Find Techs
                        </button>
                        {menuOpen.findTechs && (
                            <div
                                className="absolute top-full left-0 mt-2 w-[35vw] bg-white max-w-screen-lg text-gray-800 shadow-lg z-10 p-4">
                                <ul className="space-y-2">
                                    <li><a href="/find-techs" className="hover:underline">Find Technicians</a></li>
                                    <li><a href="/pricing" className="hover:underline">Pricing</a></li>
                                    <li><a href="/faq" className="hover:underline">FAQ</a></li>
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* Dropdown for "Find Work" */}
                    <div
                        className="relative"
                        onMouseEnter={() => handleMenu("findWork", true)}
                    >
                        <button className="hover:text-white hover:bg-[#142f11] px-4 py-2 rounded-md">
                            Find Work
                        </button>
                        {menuOpen.findWork && (
                            <div
                                className="absolute top-full left-0 mt-2 w-[35vw] bg-white text-gray-800 shadow-lg z-10 p-4 max-w-screen-lg">
                                <ul className="space-y-2">
                                    <li><a href="/find-work" className="hover:underline">Find Work</a></li>
                                    <li><a href="/pricing" className="hover:underline">Pricing</a></li>
                                    <li><a href="/faq" className="hover:underline">FAQ</a></li>
                                </ul>
                            </div>
                        )}
                    </div>
                </nav>
                <nav className="flex space-x-4 relative">
                    {/* Additional Links */}
                    <a href="/contact" className="hover:text-white hover:bg-[#142f11] px-4 py-2 rounded-md">Contact</a>
                </nav>
                {/* Bouton "Get Started" */}
                <a href="/get-started" className="hover:bg-[#c3cf21]  px-4 py-2 rounded-lg ">Get Started</a>
            </div>
        </header>
    );
}

export default DashboardHeader;
