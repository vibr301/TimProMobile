import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const FormUpdatePeople = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const storedUser = JSON.parse(localStorage.getItem("user"));
    const token = storedUser?.token;
    const userId = storedUser?.user?.id;
    const isAdmin = storedUser?.user?.isAdmin;
    const effectiveId = isAdmin ? id : userId;

    const [formData, setFormData] = useState({
        email: "",
        name: "",
        surname: "",
        codePostal: "",
        hasDrivingLicense: [],
        hasCaces: [],
        englishLevel: "",
        diplomaHighest: "",
        mobility: "",
        mobilityTravel: "",
        isHandicapped: "",
        handicapDetails: "",
        state: "non existent",
        t4sId: ""
    });

    const [message, setMessage] = useState("");

    useEffect(() => {
        if (token && effectiveId) {
            axios.get(`${process.env.REACT_APP_HOST}/people/get-people/${effectiveId}`, {
                headers: { Authorization: `Bearer ${token}` },
            })
                .then((res) => {
                    setFormData({
                        email: res.data.email || "",
                        name: res.data.name || "",
                        surname: res.data.surname || "",
                        codePostal: res.data.codePostal || "",
                        hasDrivingLicense: res.data.hasDrivingLicense ? JSON.parse(res.data.hasDrivingLicense) : [],
                        hasCaces: res.data.hasCaces ? JSON.parse(res.data.hasCaces) : [],
                        englishLevel: res.data.englishLevel || "",
                        diplomaHighest: res.data.diplomaHighest || "",
                        mobility: res.data.mobility ? "Oui" : "Non",
                        mobilityTravel: res.data.mobilityTravel || "",
                        isHandicapped: res.data.isHandicapped ? "Oui" : "Non",
                        handicapDetails: res.data.handicapDetails || "",
                        state: res.data.state || "non existent",
                        t4sId: res.data.t4sId || ""
                    });
                })
                .catch((error) => {
                    console.error("Erreur lors de la récupération des infos utilisateur:", error);
                    setMessage("Erreur lors de la récupération des données utilisateur");
                });
        }
    }, [token, effectiveId]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleCheckboxGroup = (name, value) => {
        setFormData(prev => {
            const current = prev[name];
            const updated = current.includes(value)
                ? current.filter(v => v !== value)
                : [...current, value];
            return { ...prev, [name]: updated };
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const convertedData = {
            ...formData,
            mobility: formData.mobility === "Oui",
            mobilityTravel: parseInt(formData.mobilityTravel) || 0,
            isHandicapped: formData.isHandicapped === "Oui",
            hasDrivingLicense: JSON.stringify(formData.hasDrivingLicense),
            hasCaces: JSON.stringify(formData.hasCaces)
        };

        try {
            const res = await axios.put(
                `${process.env.REACT_APP_HOST}/people/update-people/${effectiveId}`,
                convertedData,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setMessage("Profil mis à jour avec succès");
            navigate("/tech-dashboard-summary");
        } catch (err) {
            console.error("Erreur mise à jour:", err);
            setMessage("Erreur lors de la mise à jour du profil");
        }
    };

    return (
        <div className="text-gray-900 min-h-screen">
            <div className="p-8">
                <form onSubmit={handleSubmit} className="max-w-5xl mx-auto space-y-6">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                            Mise à jour du profil
                        </h2>
                        <p className="mt-1 tracking-tight text-gray-900 dark:text-white">Complétez ou modifiez vos informations.</p>
                    </div>

                    {message && (
                        <p className="text-center text-sm font-medium text-red-600 bg-red-50 border border-red-200 px-4 py-2 rounded-lg">
                            {message}
                        </p>
                    )}

                    {/* Carte permis */}
                    <div className="bg-white shadow-lg rounded-2xl p-6 dark:text-black">
                        <h3 className="text-xl font-semibold text-black mb-6">Permis</h3>
                        <fieldset className="bg-white border border-gray-500 rounded-lg p-4">
                            <legend className="text-lg text-black">Sélectionnez vos permis</legend>
                            { [
                              ["Permis_A","Permis_B"],
                              ["Permis_C","Permis_D"],
                              ["Permis_CE"]
                            ].map((group, gi) => (
                              <div key={`perm-row-${gi}`} className="flex justify-evenly flex-wrap gap-6 py-2">
                                {group.map((p) => (
                                 <label key={p} className="inline-flex items-center gap-2 text-black">
                                    <input
                                      type="checkbox"
                                      checked={formData.hasDrivingLicense.includes(p)}
                                      onChange={() => handleCheckboxGroup("hasDrivingLicense", p)}
                                     className="h-4 w-4 rounded border-gray-300 text-black focus:ring-black accent-black"
                                    />
                                   <span className="text-sm">{p.replace('_', ' ')}</span>
                                  </label>
                                ))}
                              </div>
                            ))}
                        </fieldset>
                    </div>

                    {/* Carte CACES */}
                    <div className="bg-white shadow-lg rounded-2xl p-6 dark:text-black">
                        <h3 className="text-xl font-semibold text-black mb-6">CACES</h3>
                        <fieldset className="bg-white border border-gray-500 rounded-lg p-4">
                            <legend className="text-lg text-black">Sélectionnez vos CACES</legend>
                            { [
                              ["R.482","R.483","R.484"],
                              ["R.485","R.486A"],
                              ["R.487","R.489","R.490"]
                            ].map((group, gi) => (
                              <div key={`caces-row-${gi}`} className="flex justify-evenly flex-wrap gap-6 py-2">
                                {group.map((c) => (
                                 <label key={c} className="inline-flex items-center gap-2 text-black">
                                    <input
                                    type="checkbox"
                                    checked={formData.hasCaces.includes(c)}
                                    onChange={() => handleCheckboxGroup("hasCaces", c)}
                                    className="h-4 w-4 rounded border-gray-300 text-black focus:ring-black accent-black"
                                    />
                                    <span className="text-sm">{c}</span>
                                  </label>
                                ))}
                              </div>
                            ))}
                        </fieldset>
                    </div>

                    {/* Carte informations complémentaires */}
                    <div className="bg-white shadow-lg rounded-2xl p-6 dark:text-black">
                        <h3 className="text-xl font-semibold text-black mb-6">Informations complémentaires</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1">
                                <label className="text-lg text-black">Niveau d'anglais</label>
                                <select
                                  name="englishLevel"
                                  value={formData.englishLevel}
                                  onChange={handleChange}
                                  className="bg-white border border-gray-500 rounded-lg p-2"
                                >
                                  <option value="">Sélectionnez</option>
                                  <option value="Débutant">Débutant</option>
                                  <option value="Intermédiaire">Intermédiaire</option>
                                  <option value="Avancé">Avancé</option>
                                </select>
                            </div>

                            <div className="flex flex-col gap-1">
                                <label className="text-lg text-black">Diplôme le plus élevé</label>
                                <input
                                  type="text"
                                  name="diplomaHighest"
                                  value={formData.diplomaHighest}
                                  onChange={handleChange}
                                  placeholder="Indiquez votre diplôme le plus élevé"
                                  className="bg-white border border-gray-500 rounded-lg p-2"
                                />
                            </div>  

                            <div className="flex flex-col gap-1">
                                <label className="text-lg text-black">Mobilité</label>
                                <select
                                  name="mobility"
                                  value={formData.mobility}
                                  onChange={handleChange}
                                  className="bg-white border border-gray-500 rounded-lg p-2"
                                >
                                  <option value="">Sélectionnez</option>
                                  <option value="Oui">Oui</option>
                                  <option value="Non">Non</option>
                                </select>
                            </div>

                            {formData.mobility === "Oui" && (
                              <div className="flex flex-col gap-1">
                                <label className="text-lg text-black">Rayon de déplacement</label>
                                <select
                                  name="mobilityTravel"
                                  value={formData.mobilityTravel}
                                  onChange={handleChange}
                                  className="bg-white border border-gray-500 rounded-lg p-2"
                                >
                                  {[10,20,30,40,50,60,70,80,90,100].map(km => (
                                    <option key={km} value={km}>{km} Km</option>
                                  ))}
                                </select>
                              </div>
                            )}


                            <div className="flex flex-col gap-1">
                                <label className="text-lg text-black">Travailleur handicapé</label>
                                <select
                                  name="isHandicapped"
                                  value={formData.isHandicapped}
                                  onChange={handleChange}
                                  className="bg-white border border-gray-500 rounded-lg p-2"
                                >
                                  <option value="">Sélectionnez</option>
                                  <option value="Oui">Oui</option>
                                  <option value="Non">Non</option>
                                </select>
                            </div>

                            {formData.isHandicapped === "Oui" && (
                              <div className="md:col-span-2 flex flex-col gap-1">
                                <label className="text-sm text-gray-700">Détails du handicap</label>
                                <input
                                  type="text"
                                  name="handicapDetails"
                                  value={formData.handicapDetails}
                                  onChange={handleChange}
                                  placeholder="Détails du handicap"
                                  className="input border border-gray-300 rounded-lg p-2"
                                />
                              </div>
                            )}
                        </div>
                    </div>

                    {/* Bouton de soumission */}
                    <div className="flex items-center justify-end">
                      <button
                        type="submit"
                        className="inline-flex items-center px-6 py-3 rounded-lg bg-[#132F13] text-white font-medium shadow-lg focus:outline-none focus:ring-2 focus:ring-[#132F13] focus:ring-offset-2"
                      >
                        Mettre à jour
                      </button>
                    </div>
                </form>
            </div>
        </div>
    );

};

export default FormUpdatePeople;
