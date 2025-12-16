import { useState } from "react";
import { FaEnvelope, FaUser, FaPen, FaPlus, FaQuoteLeft, FaEye, FaEyeSlash, FaMapMarkerAlt} from "react-icons/fa";
import { MdDelete } from "react-icons/md";

export default function UserProfile() {
  const [avatar, setAvatar] = useState("/assets/img/avatar2.jpg");
  const [experiences, setExperiences] = useState([
    { description: "Technicien chez TechCorp", diploma: "BTS Informatique", duration: "2 ans" },
    { description: "Technicien chez DevSoft", diploma: "Master en Informatique", duration: "3 ans" },
  ]);

  // Informations fictives pour le profil
  const [firstName, setFirstName] = useState("John");
  const [lastName, setLastName] = useState("Doe");
  const [email, setEmail] = useState("John.doe@email.com");
  const [codePostal, setCodePostal] = useState("75001");

  // States pour gérer l'affichage des modals
  const [isExperienceModalOpen, setIsExperienceModalOpen] = useState(false);
  const [isEditProfileModalOpen, setIsEditProfileModalOpen] = useState(false);
  const [passwordUpdatedModalOpen, setPasswordUpdatedModalOpen] = useState(false);

  const [newExperience, setNewExperience] = useState({
    description: "",
    diploma: "",
    duration: "",
    durationValue: "",
    durationUnit: "ans", // Par défaut, on choisit "ans"
  });

  // States pour gérer les champs de mot de passe
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Ouvrir la modal pour ajouter une expérience
  const openExperienceModal = () => {
    setIsExperienceModalOpen(true);
  };

  // Fermer la modal
  const closeExperienceModal = () => {
    setIsExperienceModalOpen(false);
  };

  // Ouvrir la modal pour éditer le profil
  const openEditProfileModal = () => {
    setIsEditProfileModalOpen(true);
  };

  // Fermer la modal d'édition de profil
  const closeEditProfileModal = () => {
    setIsEditProfileModalOpen(false);
  };

  // Ajouter une nouvelle expérience
  const handleAddExperience = () => {
    const durationText = `${newExperience.durationValue} ${newExperience.durationUnit}`;
    setExperiences([...experiences, { ...newExperience, duration: durationText }]);
    setNewExperience({ description: "", diploma: "", duration: "", durationValue: "", durationUnit: "ans" }); // Réinitialiser les champs
    closeExperienceModal(); // Fermer la modal après ajout
  };

  // Supprimer une expérience
  const handleDeleteExperience = (index) => {
    const updatedExperiences = experiences.filter((_, i) => i !== index);
    setExperiences(updatedExperiences);
  };

  // Mettre à jour les champs d'une expérience dans la modal
  const handleExperienceChange = (event) => {
    const { name, value } = event.target;
    setNewExperience({ ...newExperience, [name]: value });
  };

  // Mettre à jour les informations du profil dans la modal
  const handleProfileChange = (event) => {
    const { name, value } = event.target;
    if (name === "firstName") setFirstName(value);
    if (name === "lastName") setLastName(value);
    if (name === "email") setEmail(value);
    if (name === "codePostal") setCodePostal(value);
  };

  // Mettre à jour les champs de mot de passe
  const handlePasswordChange = (event) => {
    const { name, value } = event.target;
    if (name === "currentPassword") setCurrentPassword(value);
    if (name === "newPassword") setNewPassword(value);
    if (name === "confirmPassword") setConfirmPassword(value);
  };

  // Gérer la mise à jour du mot de passe
  const handleUpdatePassword = () => {
    // Ici, vous devriez ajouter la logique pour mettre à jour le mot de passe
    // et vérifier que les nouveaux mots de passe correspondent.
    // Pour cet exemple, nous allons simplement afficher une modal de succès.
    setPasswordUpdatedModalOpen(true);
    setIsEditProfileModalOpen(false);
  };

  return (
    <div className="max-w-8xl mx-auto p-6 grid grid-cols-1 gap-6">
      {/* Avatar Card */}
      <div className="bg-white shadow-lg rounded-2xl p-6 text-center w-full">
        <img
          src={avatar}
          alt="Avatar"
          className="w-32 h-32 mx-auto rounded-full border-2 border-gray-300"
        />
        <label className="mt-2 inline-block text-blue-600 cursor-pointer text-sm">
          Changer l'avatar
          <input type="file" className="hidden" onChange={(e) => setAvatar(URL.createObjectURL(e.target.files[0]))} />
        </label>
      </div>

      {/* Information Card */}
      <div className="bg-white shadow-lg rounded-2xl p-6 dark:text-black">
        <h3 className="text-lg font-semibold mb-4 font-plex">Informations du Profil</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <FaUser className="text-gray-500" />
                <span>{firstName}</span>
              </div>
              <div className="flex items-center gap-2">
                <FaUser className="text-gray-500" />
                <span>{lastName}</span>
              </div>
              <div className="flex items-center gap-2">
                <FaEnvelope className="text-gray-500" />
                <span>{email}</span>
              </div>
              <div className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-gray-500" />
                <span>{codePostal}</span>
              </div>
            </div>
            <div className="flex justify-start mt-6">
              <button
                onClick={openEditProfileModal}
                className="flex items-center gap-2 px-6 py-2 bg-[#132F13] text-white rounded-lg"
              >
                <FaPen /> Editer mon profil
              </button>
            </div>
          </div>
          <div>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700">Mot de passe actuel</label>
                <div className="relative">
                  <input
                    type={showCurrentPassword ? "text" : "password"}
                    name="currentPassword"
                    value={currentPassword}
                    onChange={handlePasswordChange}
                    className="border p-2 w-full rounded-lg"
                    placeholder="Mot de passe actuel"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5"
                  >
                    {showCurrentPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-gray-700">Nouveau mot de passe</label>
                <div className="relative">
                  <input
                    type={showNewPassword ? "text" : "password"}
                    name="newPassword"
                    value={newPassword}
                    onChange={handlePasswordChange}
                    className="border p-2 w-full rounded-lg"
                    placeholder="Nouveau mot de passe"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5"
                  >
                    {showNewPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-gray-700">Confirmer le nouveau mot de passe</label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={confirmPassword}
                    onChange={handlePasswordChange}
                    className="border p-2 w-full rounded-lg"
                    placeholder="Confirmer le nouveau mot de passe"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5"
                  >
                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>
            </div>
            <div className="flex justify-center mt-6">
              <button
                onClick={handleUpdatePassword}
                className="bg-[#132F13] text-white px-4 py-2 rounded-lg"
              >
                Valider votre nouveau mot de passe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials Card */}
      <div className=" shadow-lg rounded-2xl p-6 dark:text-black">
        <h3 className="text-lg font-semibold mb-4">Témoignages Clients</h3>
        <div className="text-gray-700 space-y-4">
          <div className="flex gap-2 items-start">
            <FaQuoteLeft className="text-blue-500" />
            <p>John est un excellent Technicien, toujours à l'écoute et efficace.</p>
          </div>
          <div className="flex gap-2 items-start">
            <FaQuoteLeft className="text-blue-500" />
            <p>Super collaboration, très professionnel et réactif !</p>
          </div>
        </div>
      </div>

      {/* Experiences Card */}
      <div className="bg-white shadow-lg rounded-2xl p-6 dark:text-black">
        <h3 className="text-lg font-semibold mb-4">Expériences Passées</h3>
        <ul className="list-disc ml-6 text-gray-700">
          {experiences.map((exp, index) => (
            <li key={index} className="flex justify-between items-center">
              <div>
                <strong>{exp.description}</strong><br />
                <span>{exp.diploma && `Diplôme : ${exp.diploma}`}</span><br />
                <span>{exp.duration && `Durée : ${exp.duration}`}</span>
              </div>
              <MdDelete
                onClick={() => handleDeleteExperience(index)}
                className="text-red-600 cursor-pointer"
              />
            </li>
          ))}
        </ul>
        <button
          onClick={openExperienceModal}
          className="mt-4 px-4 py-2 bg-[#132F13] text-white rounded-lg flex items-center gap-2"
        >
          <FaPlus /> Ajouter une expérience
        </button>
      </div>

      {/* Modal for adding experience */}
      {isExperienceModalOpen && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-50 flex justify-center items-center z-10">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h3 className="text-lg font-semibold mb-4">Ajouter une Expérience</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700">Description</label>
                <input
                  type="text"
                  name="description"
                  value={newExperience.description}
                  onChange={handleExperienceChange}
                  className="border p-2 w-full rounded-lg"
                  placeholder="Développeur Web chez ABC"
                />
              </div>
              <div>
                <label className="block text-gray-700">Diplômes / Certifications (facultatif)</label>
                <input
                  type="text"
                  name="diploma"
                  value={newExperience.diploma}
                  onChange={handleExperienceChange}
                  className="border p-2 w-full rounded-lg"
                  placeholder="BTS Informatique"
                />
              </div>
              <div className="flex gap-4">
                <div className="w-1/2">
                  <label className="block text-gray-700">Durée</label>
                  <input
                    type="number"
                    name="durationValue"
                    value={newExperience.durationValue}
                    onChange={handleExperienceChange}
                    className="border p-2 w-full rounded-lg"
                    placeholder="6"
                    min="0"
                  />
                </div>
                <div className="w-1/2">
                  <label className="block text-gray-700">Période</label>
                  <select
                    name="durationUnit"
                    value={newExperience.durationUnit}
                    onChange={handleExperienceChange}
                    className="border p-2 w-full rounded-lg"
                  >
                    <option value="mois">Mois</option>
                    <option value="ans">An(s)</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="mt-4 flex justify-end gap-4">
              <button onClick={closeExperienceModal} className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg">
                Annuler
              </button>
              <button
                onClick={handleAddExperience}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg"
              >
                Ajouter
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal for editing profile */}
      {isEditProfileModalOpen && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-50 flex justify-center items-center z-10">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h3 className="text-lg font-semibold mb-4">Modifier le Profil</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700">Prénom</label>
                <input
                  type="text"
                  name="firstName"
                  value={firstName}
                  onChange={handleProfileChange}
                  className="border p-2 w-full rounded-lg"
                  placeholder="John"
                />
              </div>
              <div>
                <label className="block text-gray-700">Nom</label>
                <input
                  type="text"
                  name="lastName"
                  value={lastName}
                  onChange={handleProfileChange}
                  className="border p-2 w-full rounded-lg"
                  placeholder="Doe"
                />
              </div>
              <div>
                <label className="block text-gray-700">Email</label>
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={handleProfileChange}
                  className="border p-2 w-full rounded-lg"
                  placeholder="John.Doe@email.com"
                />
              </div>
              <div>
                <label className="block text-gray-700">Code Postal</label>
                <input
                  type="text"
                  name="codePostal"
                  value={codePostal}
                  onChange={handleProfileChange}
                  className="border p-2 w-full rounded-lg"
                  placeholder="75001"
                />
              </div>
            </div>
            <div className="mt-4 flex justify-end gap-4">
              <button onClick={closeEditProfileModal} className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg">
                Annuler
              </button>
              <button
                onClick={closeEditProfileModal}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg"
              >
                Sauvegarder
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal for password updated success */}
      {passwordUpdatedModalOpen && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-50 flex justify-center items-center z-10">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h3 className="text-lg font-semibold mb-4">Mot de passe mis à jour</h3>
            <p>Votre mot de passe a été mis à jour avec succès.</p>
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => setPasswordUpdatedModalOpen(false)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}