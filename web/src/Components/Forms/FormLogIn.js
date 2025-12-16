import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const FormLogin = () => {
    const [typeUser, setTypeUser] = useState("no-user-type");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    // Base URL API: env REACT_APP_HOST ou fallback localhost:3000
    const apiBase = (process.env.REACT_APP_HOST || 'http://localhost:3000').replace(/\/+$/, '');

    // Définition de la couleur primaire pour la cohérence visuelle
    const COLOR_PRIMARY = '#132F13'; // Vert foncé 

    const handleChange = (e) => {
        if (e.target.name === "user-type") {
            setTypeUser(e.target.value);
        } else if (e.target.name === "email") {
            setEmail(e.target.value);
        } else if (e.target.name === "password") {
            setPassword(e.target.value);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (typeUser === "no-user-type") {
            return setMessage("Veuillez sélectionner votre catégorie");
        }

        let dataForm = {
            email: email,
            password: password,
        };

        axios
        .post(`${apiBase}/${typeUser}/login`, dataForm)
        .then((res) => {
            if (res.data.message) {
                return setMessage(res.data.message);
            }
            if (res.data.token) {
                localStorage.setItem("user", JSON.stringify(res.data));
            // Redirection en fonction du type d'utilisateur
            if (typeUser === "people") {
                const userState = res.data.user?.state;
                console.log("userState: ",userState);
                if (userState === "non existant") {
                    navigate("/tech-dashboard");
                } else if (userState === "on validation") {
                    navigate("/tech-dashboard-summary");
                } else if (userState === "validé") {
                    navigate("/tech-dashboard-test");
                } else {
                    // fallback par défaut si jamais state est manquant ou inattendu
                    navigate("/tech-dashboard-test");
                }
            } else if (typeUser === "company") {
                    navigate("/company-dashboard"); // Redirige vers CompanyDashboard
                } else {
                    navigate("/"); // Redirige vers la page d'accueil par défaut
                }

                window.location.reload();
            }
        })
        .catch((err) => {
            if (err.response && err.response.data && err.response.data.message) {
                // Utilise le message d'erreur du back-end
                setMessage(err.response.data.message);
            } else {
                // Message générique en cas d'erreur inattendue
                setMessage("Erreur lors de la connexion");
            }
            console.error(err);
        });

    };

    return (
        // J'ai ajouté un espacement vertical général pour un meilleur centrage
        <div className="w-full">
            {message && <span className="text-red-600 text-sm mb-4 block font-semibold">{message}</span>}
            <form
                className="w-full"
                method="post"
                onSubmit={handleSubmit}
                encType="multipart/form-data"
            >
                <div className="flex flex-col space-y-4 mb-6">
                    
                    {/* Champ de Sélection */}
                    <select
                        value={typeUser}
                        name="user-type"
                        id="no-user-type"
                        // 💡 Styles modernes pour le select
                        className="w-full bg-white border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#132F13] focus:border-[#132F13] transition duration-150 ease-in-out appearance-none cursor-pointer"
                        onChange={handleChange}
                    >
                        <option value="no-user-type" disabled>Sélectionner votre profil</option>
                        <option value="company">Entreprise</option>
                        <option value="people">Technicien</option>
                        <option value="admin">Administrateur</option>
                    </select>
                    
                    {/* Champ Email */}
                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Adresse Email" // Texte de placeholder mis à jour
                        required
                        onChange={handleChange}
                        // 🚨 NOUVELLES CLASSES POUR BORDURE LÉGÈRE
                        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#132F13] focus:border-[#132F13] transition duration-150 ease-in-out"
                    />
                    
                    {/* Champ Mot de passe */}
                    <input
                        type="password"
                        id="password"
                        name="password"
                        placeholder="Mot de passe" // Texte de placeholder mis à jour
                        required
                        onChange={handleChange}
                        // 🚨 NOUVELLES CLASSES POUR BORDURE LÉGÈRE
                        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#132F13] focus:border-[#132F13] transition duration-150 ease-in-out"
                    />
                </div>
                
                {/* Bouton de Soumission */}
                <div className="text-center">
                    <button 
                        type="submit"
                        // 🚀 Styles de bouton modernes et cohérents avec le thème vert
                        className="w-full text-white font-bold py-3 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-green-500 focus:ring-opacity-50"
                        style={{ backgroundColor: COLOR_PRIMARY, transitionProperty: 'background-color, box-shadow', transitionDuration: '200ms' }}
                    >
                        Se connecter
                    </button>
                </div>
            </form>
        </div>
    );
};

export default FormLogin;
