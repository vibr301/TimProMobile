import React, { useState } from "react";
import axios from "axios";

const AdminLogin = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(`${process.env.REACT_APP_HOST}/admin/login`, {
                email,
                password,
            });

            localStorage.setItem("user", JSON.stringify({
                token: response.data.token,
                user: response.data.user,
            }));

            setMessage("Connexion réussie !");
            window.location.href = "/admin-dashboard"; // redirection après login
        } catch (error) {
            setMessage("Erreur de connexion. Vérifiez vos identifiants.");
            console.error(error);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <form onSubmit={handleLogin} className="bg-white p-6 rounded shadow-md w-80">
                <h2 className="text-xl font-bold mb-4 text-center">Connexion Admin</h2>
                {message && <p className="text-red-500 mb-4">{message}</p>}
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    required
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-2 mb-3 border rounded"
                />
                <input
                    type="password"
                    placeholder="Mot de passe"
                    value={password}
                    required
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-2 mb-3 border rounded"
                />
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                >
                    Se connecter
                </button>
            </form>
        </div>
    );
};

export default AdminLogin;
