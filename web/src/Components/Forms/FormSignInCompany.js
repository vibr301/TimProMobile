import { useState } from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom";
// Assurez-vous d'importer ces icônes pour le mécanisme de l'œil
import { FaEye, FaEyeSlash } from 'react-icons/fa';

// Définition de la couleur primaire pour le bouton (Doit être définie ici)
const COLOR_PRIMARY = '#132F13'; // Vert foncé 


const FormSignInCompany = ({ triggerAnimation, toggleAuthView }) => {
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [city, setCity] = useState("");
    const [region, setRegion] = useState("");
    const [password, setPassword] = useState("");
    const [confirmedPassword, setConfirmedPassword] = useState("");
    const [message, setMessage] = useState("");

    // NOUVEAU STATE : Pour gérer l'affichage du mot de passe
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmedPassword, setShowConfirmedPassword] = useState(false);

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[#@$!%*?&])[A-Za-z\d@$!%*?&#]{8,}$/;


    const handleChange = (e) => {
        if (e.target.name === "email") {
            setEmail(e.target.value);
        } else if (e.target.name === "name") {
            setName(e.target.value);
        } else if (e.target.name === "city") {
            setCity(e.target.value);
        } else if (e.target.name === "region") {
            setRegion(e.target.value);
        } else if (e.target.name === "password") {
            setPassword(e.target.value);
        } else if (e.target.name === "confirmed_password") {
            setConfirmedPassword(e.target.value);
        }
    };
    const navigate = useNavigate();


    const handleSubmit = (e) => {
        e.preventDefault();

        if (!passwordRegex.test(password)) {
            return setMessage("back :Le mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial.");
        }

        const data = {
            email,
            name,
            city,
            region,
            password,
        };

        if (password === confirmedPassword) {
            return axios
                .post(`${process.env.REACT_APP_HOST}/company/register`, data)
                .then((res) => {
                    if (res.data.message) {
                        navigate("/")
                        return setMessage(res.data.message);
                    }
                })
                .catch((err) => {
                    setMessage("Erreur lors de la connexion");
                    console.error(err);
                });
        } else {
            setMessage("Veuillez confirmer votre mot de passe");
        }
    };

    // Fonctions de bascule
    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    const toggleConfirmedPasswordVisibility = () => {
        setShowConfirmedPassword(!showConfirmedPassword);
    };

    return (
        <article className="w-full">
            {message && <span className="text-red-600 text-sm mb-4 block text-center font-medium">{message}</span>}
            <form
                className="space-y-4" // Remplacement de la classe non définie par space-y-4
                method="post"
                onSubmit={handleSubmit}
                enctype="multipart/form-data"
            >
                <div className="flex flex-col space-y-4">
                    {/* Email */}
                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Email"
                        required
                        onChange={handleChange}
                        className="w-full p-3 border border-gray-300 rounded-md focus:border-green-600 focus:ring-green-600 focus:ring-1 transition duration-150"
                    />
                    
                    {/* Name */}
                    <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Nom de l'entreprise"
                        required
                        onChange={handleChange}
                        className="w-full p-3 border border-gray-300 rounded-md focus:border-green-600 focus:ring-green-600 focus:ring-1 transition duration-150"
                    />
                    
                    {/* City */}
                    <input
                        type="text"
                        id="city"
                        name="city"
                        placeholder="Ville"
                        required
                        onChange={handleChange}
                        className="w-full p-3 border border-gray-300 rounded-md focus:border-green-600 focus:ring-green-600 focus:ring-1 transition duration-150"
                    />
                    
                    {/* Region */}
                    <input
                        type="text"
                        id="region"
                        name="region"
                        placeholder="Région"
                        required
                        onChange={handleChange}
                        className="w-full p-3 border border-gray-300 rounded-md focus:border-green-600 focus:ring-green-600 focus:ring-1 transition duration-150"
                    />
                    
                    {/* CHAMPS MOT DE PASSE */}
                    <div className="relative">
                        <input
                            // Utilisation de l'état pour basculer entre 'password' et 'text'
                            type={showPassword ? "text" : "password"}
                            id="password"
                            name="password"
                            placeholder="Mot de passe"
                            required
                            onChange={handleChange}
                            // Ajout de padding-right pour faire de la place à l'icône
                            className="w-full p-3 pr-10 border border-gray-300 rounded-md focus:border-green-600 focus:ring-green-600 focus:ring-1 transition duration-150"
                        />
                        <button
                            type="button"
                            onClick={togglePasswordVisibility}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                            aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                        >
                            {/* Affichage de l'icône appropriée */}
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </button>
                    </div>

                    {/* CHAMPS CONFIRMER MOT DE PASSE */}
                    <div className="relative">
                        <input
                            // Utilisation de l'état pour basculer entre 'password' et 'text'
                            type={showConfirmedPassword ? "text" : "password"}
                            id="confirmed_password"
                            name="confirmed_password"
                            placeholder="Confirmer le mot de passe"
                            required
                            onChange={handleChange}
                            // Ajout de padding-right pour faire de la place à l'icône
                            className="w-full p-3 pr-10 border border-gray-300 rounded-md focus:border-green-600 focus:ring-green-600 focus:ring-1 transition duration-150"
                        />
                        <button
                            type="button"
                            onClick={toggleConfirmedPasswordVisibility}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                            aria-label={showConfirmedPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                        >
                            {/* Affichage de l'icône appropriée */}
                            {showConfirmedPassword ? <FaEyeSlash /> : <FaEye />}
                        </button>
                    </div>
                </div>
                
                <div className="pt-4 text-center">
                    <button 
                        // Style harmonisé avec les autres boutons du projet (UserSignup)
                        className="w-full sm:w-auto px-10 py-3 text-lg font-semibold rounded-full text-white transition-colors duration-300 hover:opacity-90 shadow-md hover:shadow-lg"
                        style={{ backgroundColor: COLOR_PRIMARY }}
                        type="submit"
                    >
                        S'inscrire
                    </button>
                </div>
            </form>
        </article>
    );
};

export default FormSignInCompany;
