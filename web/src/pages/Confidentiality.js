import React from 'react';
import "../tailwind.css";
import Header from "../Components/Header.js";
import Footer from "../Components/Footer";

function Confidentiality() {
    return (
        <div className="bg-gray-100  min-h-screen flex flex-col">

            {/* Header Section */}
            <header className="p-4">
                <Header />
            </header>

            {/* Main Section */}
            <main className="flex-grow flex flex-col p-6 bg-white shadow-md rounded-lg max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold mb-6 text-center">
                    Politique de confidentialité
                </h1>
                <p className="text-sm text-gray-500 mb-6 text-center">
                    Dernière mise à jour : 17/04/25
                </p>
                <p className="mb-6">
                    Chez <strong>Tenex-Workforce</strong>, nous attachons une grande importance à la protection de vos données personnelles. La présente politique de confidentialité décrit comment nous collectons, utilisons, partageons et protégeons vos informations lorsque vous utilisez notre site de recherche d’emploi.
                </p>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-4">1. Données collectées</h2>
                    <ul className="list-disc list-inside space-y-2">
                        <li><strong>Informations personnelles :</strong> nom, prénom, adresse e-mail, téléphone, photo de profil, CV.</li>
                        <li><strong>Données professionnelles :</strong> parcours académique, expériences, compétences, lettre de motivation.</li>
                        <li><strong>Données de navigation :</strong> adresse IP, type de navigateur, pages visitées, temps de visite.</li>
                        <li><strong>Données techniques :</strong> cookies, identifiants de connexion.</li>
                    </ul>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-4">2. Utilisation des données</h2>
                    <ul className="list-disc list-inside space-y-2">
                        <li>Créer et gérer votre profil candidat.</li>
                        <li>Vous mettre en relation avec des entreprises en recherche de talents.</li>
                        <li>Vous proposer des offres adaptées à votre profil.</li>
                        <li>Optimiser votre expérience utilisateur sur notre site.</li>
                        <li>Garantir la sécurité et la performance de notre plateforme.</li>
                    </ul>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-4">3. Partage des données</h2>
                    <ul className="list-disc list-inside space-y-2">
                        <li>Avec les employeurs et recruteurs lorsque vous postulez à une offre.</li>
                        <li>Avec nos prestataires de services techniques (hébergeur, outils d’analyse, etc.) dans le cadre strict de leurs missions.</li>
                        <li>Si la loi l’exige (ex. : demande judiciaire).</li>
                    </ul>
                    <p className="mt-4">Nous ne vendons aucune donnée à des tiers.</p>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-4">4. Cookies</h2>
                    <p className="mb-4">Le site Tenex-Workforce utilise des cookies pour :</p>
                    <ul className="list-disc list-inside space-y-2">
                        <li>Faciliter votre navigation.</li>
                        <li>Analyser l’audience et améliorer nos services.</li>
                        <li>Personnaliser le contenu affiché.</li>
                    </ul>
                    <p className="mt-4">Vous pouvez à tout moment paramétrer vos préférences dans les réglages de votre navigateur.</p>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-4">5. Durée de conservation</h2>
                    <ul className="list-disc list-inside space-y-2">
                        <li>Tant que votre compte reste actif.</li>
                        <li>Jusqu’à 24 mois après votre dernière activité sur la plateforme.</li>
                        <li>Plus longtemps si une obligation légale nous y oblige.</li>
                    </ul>
                    <p className="mt-4">Vous pouvez demander la suppression de votre compte et de vos données à tout moment.</p>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-4">6. Sécurité des données</h2>
                    <p>
                        Nous mettons en place des mesures de sécurité techniques et organisationnelles pour protéger vos données contre les accès non autorisés, pertes ou fuites.
                    </p>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-4">7. Vos droits</h2>
                    <p className="mb-4">Conformément à la réglementation applicable (RGPD, loi Informatique et Libertés), vous disposez des droits suivants :</p>
                    <ul className="list-disc list-inside space-y-2">
                        <li>Accès à vos données.</li>
                        <li>Rectification ou suppression.</li>
                        <li>Limitation ou opposition au traitement.</li>
                        <li>Portabilité de vos données.</li>
                        <li>Réclamation auprès de la CNIL si nécessaire.</li>
                    </ul>
                    <p className="mt-4">Pour exercer vos droits, contactez-nous à l’adresse suivante :</p>
                    <p className="font-semibold">contact@tenex-workforce.com</p>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-4">8. Contact</h2>
                    <p>
                        <strong>Tenex-Workforce</strong><br />
                        Z.I. PN 2 – Parc des Reflets<br />
                        165 av. du Bois de la Pie – Bât E<br />
                        95934 Roissy CDG Cedex<br />
                        Email : <a href="mailto:contact@tenex-workforce.com" className="text-blue-500 underline">contact@tenex-workforce.com</a>
                    </p>
                </section>
            </main>

            {/* Footer Section */}
            <footer className="p-4">
                <Footer />
            </footer>
        </div>
    );
}

export default Confidentiality;