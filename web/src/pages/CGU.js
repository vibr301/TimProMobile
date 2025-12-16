import React from 'react';
import "../tailwind.css";
import Header from "../Components/Header.js";
import Footer from "../Components/Footer";

function Utilisation() {
    return (
        <div className="bg-gray-100  min-h-screen flex flex-col">
            
            {/* Header Section */}
            <header className="p-4">
                <Header />
            </header>

            {/* Main Section */}
            <main className="flex-grow flex flex-col p-6 bg-white shadow-md rounded-lg max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold mb-6 text-center">
                    Conditions Générales d’Utilisation (CGU)
                </h1>
                <p className="text-sm text-gray-500 mb-6 text-center">
                    Dernière mise à jour : 17/04/25
                </p>
                <p className="mb-6">
                    Les présentes Conditions Générales d’Utilisation régissent l’accès et l’utilisation du site <strong>Tenex-Workforce</strong> (ci-après « le Site »), édité par la société <strong>Tenex-Workforce</strong> (ci-après « l'Éditeur »). En accédant au Site ou en créant un compte, vous acceptez sans réserve les présentes CGU.
                </p>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-4">1. Objet du Site</h2>
                    <p className="mb-4">
                        Le Site <strong>Tenex-Workforce</strong> propose des services de mise en relation entre candidats à la recherche d’un emploi et recruteurs ou entreprises proposant des offres. Il permet notamment aux utilisateurs de :
                    </p>
                    <ul className="list-disc list-inside space-y-2">
                        <li>Créer un profil candidat ou recruteur.</li>
                        <li>Rechercher et postuler à des offres d’emploi.</li>
                        <li>Gérer leurs candidatures et leurs annonces.</li>
                    </ul>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-4">2. Accès au Site</h2>
                    <p className="mb-4">
                        L’accès au Site est gratuit pour les candidats. Certaines fonctionnalités peuvent être soumises à une inscription préalable.
                    </p>
                    <p>
                        L’utilisateur est seul responsable de l’accès au Site via ses identifiants de connexion. Il s’engage à ne pas les communiquer à des tiers.
                    </p>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-4">3. Création de compte</h2>
                    <p className="mb-4">
                        Pour accéder à certaines fonctionnalités (candidature, publication d’offres, gestion de profil), l’utilisateur doit créer un compte.
                    </p>
                    <p>
                        Il s’engage à fournir des informations exactes, complètes et à jour, et à les modifier si nécessaire. En cas de fausse déclaration, <strong>Tenex-Workforce</strong> se réserve le droit de suspendre ou supprimer le compte sans préavis.
                    </p>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-4">4. Obligations des utilisateurs</h2>
                    <ul className="list-disc list-inside space-y-2">
                        <li>Utiliser le Site conformément à sa finalité (recherche d’emploi ou de talents).</li>
                        <li>Ne pas diffuser de contenu illicite, injurieux, discriminatoire ou contraire à l’ordre public.</li>
                        <li>Respecter les droits des autres utilisateurs, ainsi que la confidentialité des informations.</li>
                        <li>L’utilisateur s’interdit tout usage commercial non autorisé du Site.</li>
                    </ul>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-4">5. Responsabilités</h2>
                    <p className="mb-4">
                        <strong>Tenex-Workforce</strong> s’efforce d’assurer un accès continu au Site, mais ne peut garantir une disponibilité sans interruption. L’Éditeur ne saurait être tenu responsable en cas :
                    </p>
                    <ul className="list-disc list-inside space-y-2">
                        <li>D’indisponibilité temporaire.</li>
                        <li>D’erreur dans les offres publiées par des tiers.</li>
                        <li>D’usage frauduleux des données ou du compte de l’utilisateur.</li>
                    </ul>
                    <p>Chaque utilisateur est seul responsable de son contenu et de ses interactions sur le Site.</p>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-4">6. Modération et suppression de comptes</h2>
                    <ul className="list-disc list-inside space-y-2">
                        <li>Supprimer tout contenu non conforme aux CGU.</li>
                        <li>Suspendre ou supprimer un compte en cas de non-respect des règles.</li>
                        <li>Refuser ou retirer une annonce sans justification si elle ne correspond pas à l’esprit du site.</li>
                    </ul>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-4">7. Propriété intellectuelle</h2>
                    <p>
                        L’ensemble des éléments du Site (textes, logos, graphismes, interface…) est protégé par le droit de la propriété intellectuelle. Toute reproduction, diffusion ou exploitation sans autorisation écrite est interdite.
                    </p>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-4">8. Protection des données personnelles</h2>
                    <p>
                        La collecte et le traitement des données personnelles sont encadrés par notre <strong>Politique de confidentialité</strong>. L’utilisateur dispose à tout moment d’un droit d’accès, de modification et de suppression de ses données, selon les modalités précisées dans ladite politique.
                    </p>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-4">9. Modifications des CGU</h2>
                    <p>
                        <strong>Tenex-Workforce</strong> se réserve le droit de modifier à tout moment les présentes CGU. Les utilisateurs seront informés par tout moyen approprié, et leur utilisation continue du Site vaudra acceptation des nouvelles conditions.
                    </p>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-4">10. Loi applicable et juridiction compétente</h2>
                    <p>
                        Les présentes CGU sont régies par le droit français. En cas de litige non résolu à l’amiable, les tribunaux compétents seront ceux du ressort du siège de l’Éditeur.
                    </p>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-4">11. Contact</h2>
                    <p>
                        Pour toute question relative aux CGU ou au fonctionnement du Site, vous pouvez nous contacter à l’adresse suivante :
                    </p>
                    <p className="font-semibold">
                        <a href="mailto:contact@tenex-workforce.com" className="text-blue-500 underline">contact@tenex-workforce.com</a>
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

export default Utilisation;