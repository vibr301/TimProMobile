import { useState } from "react";
// import axios from "axios";
import { useNavigate } from "react-router-dom";
    
const FormFAQCompany = () => {
  const [openIndexes, setOpenIndexes] = useState([]);
  const navigate = useNavigate();

  const FAQData = [
      {
          question: "Comment modifier mon adresse mail ?",
          answer: "Lorem ipsum dolor sit amet consectetur adipiscing elit. Sit amet consectetur adipiscing elit quisque faucibus ex. Adipiscing elit quisque faucibus ex sapien vitae pellentesque."
      },
      {
          question: "Comment modifier mon mot de passe ?",
          answer: "Lorem ipsum dolor sit amet consectetur adipiscing elit. Sit amet consectetur adipiscing elit quisque faucibus ex. Adipiscing elit quisque faucibus ex sapien vitae pellentesque."
      },
      {
          question: "Comment Fermer ou désactiver un compte ?",
          answer: "Lorem ipsum dolor sit amet consectetur adipiscing elit. Sit amet consectetur adipiscing elit quisque faucibus ex. Adipiscing elit quisque faucibus ex sapien vitae pellentesque."
      },
      {
          question: "Que dois-je faire si je déménage ?",
          answer: "Lorem ipsum dolor sit amet consectetur adipiscing elit. Sit amet consectetur adipiscing elit quisque faucibus ex. Adipiscing elit quisque faucibus ex sapien vitae pellentesque."
      },
      {
          question: "Comment signaler une annonce ?",
          answer: "Lorem ipsum dolor sit amet consectetur adipiscing elit. Sit amet consectetur adipiscing elit quisque faucibus ex. Adipiscing elit quisque faucibus ex sapien vitae pellentesque."
      },
      {
        question: "Peux t-on désactiver les notifications ou alertes par mail ?",
        answer: "Lorem ipsum dolor sit amet consectetur adipiscing elit. Sit amet consectetur adipiscing elit quisque faucibus ex. Adipiscing elit quisque faucibus ex sapien vitae pellentesque."
      },
      {
        question: "Comment créer ou mettre à jour mon CV en ligne ?",
        answer: "Lorem ipsum dolor sit amet consectetur adipiscing elit. Sit amet consectetur adipiscing elit quisque faucibus ex. Adipiscing elit quisque faucibus ex sapien vitae pellentesque."
      }
  ];

  const toggleAnswer = (index) => {
      if (openIndexes.includes(index)) {
          setOpenIndexes(openIndexes.filter((i) => i !== index));
      } else {
          setOpenIndexes([...openIndexes, index]);
      }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6 text-center">Foire aux Questions - Techniciens</h2>
      {FAQData.map((item, index) => (
        <div
          key={index}
          className="mb-4 border border-gray-200 rounded-lg shadow-sm bg-white"
        >
          <div
            className="p-4 cursor-pointer font-semibold text-gray-800 hover:bg-gray-50 transition flex justify-between items-center"
            onClick={() => toggleAnswer(index)}
          >
            <span>{item.question}</span>
            <span>
              {openIndexes.includes(index) ? (
                <span>&#9650;</span> // Flèche vers le haut
              ) : (
                <span>&#9660;</span> // Flèche vers le bas
              )}
            </span>
          </div>
          {openIndexes.includes(index) && (
            <div className="p-4 border-t border-gray-500 text-gray-600 bg-gray-50">
              {item.answer}
            </div>
          )}
        </div>
      ))}

      <div className="text-center mt-6">
        <button
          onClick={() => navigate("/FAQ-Tech-Arbre")}
          className="bg-blue-500 text-white py-2 px-4 my-8 rounded-lg shadow-md hover:bg-blue-600 transition"
        >
          Plus de question
        </button>
      </div>

      <p className="text-2xl font-bold mb-6 text-center">Vous avez une question ou rencontrez un problème qui n'est pas répertorié, veuillez nous contactez</p>

      {/* Bouton pour rediriger vers la page ContactForm */}
      <div className="text-center mt-6">
        <button
          onClick={() => navigate("/contact")}
          className="bg-blue-500 text-white py-2 px-4 mt-7 rounded-lg shadow-md hover:bg-blue-600 transition"
        >
          Contactez-nous
        </button>
      </div>
    </div>
  );
};

export default FormFAQCompany;