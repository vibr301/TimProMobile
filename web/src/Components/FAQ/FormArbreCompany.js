import { useState } from "react";
import arbreLogique from "../FAQ/ArbreTech.json"; // Import du fichier JSON contenant l'arbre logique

const FormArbreCompany = () => {
    // État pour l'identifiant du nœud courant dans l'arbre
    const [currentNodeId, setCurrentNodeId] = useState("root");
    // Historique des nœuds visités (pour le bouton "Retour")
    const [history, setHistory] = useState([]);
    // État pour déclencher l'animation lors d'un changement de nœud
    const [animate, setAnimate] = useState(false);
    // État pour le terme de recherche
    const [searchTerm, setSearchTerm] = useState("");
    // État pour les résultats de la recherche
    const [searchResults, setSearchResults] = useState([]);

    // Récupère le nœud courant à partir du JSON
    const currentNode = arbreLogique[currentNodeId];

    // Fonction appelée lorsqu'un utilisateur sélectionne une option
    const handleOptionClick = (nextNodeId) => {
        setAnimate(true); // Démarre l'animation
        setTimeout(() => {
            setHistory([...history, currentNodeId]); // Ajoute le nœud courant à l'historique
            setCurrentNodeId(nextNodeId); // Passe au nœud suivant
            setAnimate(false); // Termine l'animation
        }, 300); // Durée de l'animation en ms
    };

    // Fonction pour revenir au nœud précédent
    const handleGoBack = () => {
        if (history.length === 0) return; // Si pas d'historique, ne rien faire
        setAnimate(true); // Démarre l'animation
        setTimeout(() => {
            setCurrentNodeId(history[history.length - 1]); // Revient au dernier nœud visité
            setHistory(history.slice(0, -1)); // Retire le dernier nœud de l'historique
            setAnimate(false); // Termine l'animation
        }, 300);
    };

    // Fonction de recherche dans l'arbre logique
    const handleSearch = (e) => {
        const term = e.target.value.toLowerCase();
        setSearchTerm(term);

        // Si le terme de recherche est trop court, on vide les résultats
        if (term.length < 2) {
            setSearchResults([]);
            return;
        }

        // Recherche dans toutes les questions et réponses de l'arbre logique
        const results = Object.entries(arbreLogique)
            .filter(([key, node]) =>
                (node.question && node.question.toLowerCase().includes(term)) ||
                (typeof node.response === "string" && node.response.toLowerCase().includes(term)) ||
                (Array.isArray(node.response) && node.response.some(r => r.toLowerCase().includes(term)))
            )
            .map(([key, node]) => ({
                id: key,
                // Affiche la question ou la réponse comme label du résultat
                label: node.question || (Array.isArray(node.response) ? node.response.join(", ") : node.response)
            }));

        setSearchResults(results);
    };

    return (
        <div className="max-w-md mx-auto p-4 bg-white rounded shadow">
            {/* Barre de recherche pour filtrer les questions/réponses */}
            <input
                type="text"
                value={searchTerm}
                onChange={handleSearch}
                placeholder="Rechercher une question ou une réponse..."
                className="w-full p-2 border rounded mb-4"
            />
            {/* Résultats de la recherche affichés sous forme de liste cliquable */}
            {searchResults.length > 0 && (
                <div className="mb-4">
                    <div className="font-bold mb-2">Résultats :</div>
                    <ul>
                        {searchResults.map(result => (
                            <li key={result.id}>
                                <button
                                    className="text-blue-600 underline"
                                    onClick={() => setCurrentNodeId(result.id)}
                                >
                                    {result.label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
            {/* Animation lors du changement de nœud */}
            <div
                className={`transition-all duration-300 ${
                    animate ? "opacity-0 translate-x-8" : "opacity-100 translate-x-0"
                }`}
            >
                {/* Affiche la question du nœud courant si elle existe */}
                {currentNode.question && (
                    <div className="mb-4 text-lg font-semibold">{currentNode.question}</div>
                )}
                {/* Affiche les choix possibles si présents */}
                {currentNode.choices && (
                    <div className="flex flex-col gap-2">
                        {currentNode.choices.map((choice, idx) => (
                            <button
                                key={idx}
                                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
                                onClick={() => handleOptionClick(choice.next)}
                            >
                                {choice.label}
                            </button>
                        ))}
                    </div>
                )}
                {/* Affiche la réponse si présente (texte ou lien) */}
                {currentNode.response && (
                    <div className="mt-4">
                        {/* Si le type est "url" et la réponse est un tableau, affiche plusieurs liens */}
                        {currentNode.type === "url" && Array.isArray(currentNode.response) ? (
                            <div className="flex flex-col gap-2">
                                {currentNode.response.map((url, idx) => (
                                    <a
                                        key={idx}
                                        href={url}
                                        className="text-blue-600"
                                    >
                                        {/* Affiche un texte différent selon l'index */}
                                        {idx === 0 ? "FAQ Company" : "FAQ Techniciens"}
                                    </a>
                                ))}
                            </div>
                        ) : currentNode.type === "url" ? (
                            // Si le type est "url" et la réponse est une chaîne, affiche un seul lien
                            <a
                                href={currentNode.response}
                                className="text-blue-600"
                            >
                                Contacter le support.
                            </a>
                        ) : (
                            // Sinon, affiche la réponse comme texte
                            <div className="bg-gray-100 p-3 rounded">{currentNode.response}</div>
                        )}
                    </div>
                )}
                {/* Bouton "Retour" si l'historique n'est pas vide */}
                {history.length > 0 && (
                    <button
                        className="mt-4 px-4 py-2 bg-gray-400 text-gray-900 font-semibold rounded border hover:text-white transition"
                        onClick={handleGoBack}
                    >
                        Retour
                    </button>
                )}
            </div>
        </div>
    );
};

export default FormArbreCompany;