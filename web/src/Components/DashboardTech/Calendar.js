import React, { useState } from 'react';
import Calendar from 'react-calendar'; // Import de la bibliothèque React Calendar
import 'react-calendar/dist/Calendar.css'; // Import du style par défaut
import { IoClose } from 'react-icons/io5'; // Import de l'icône pour fermer la modale
 
const CalendarComponent = () => {
  // État pour la date sélectionnée
  const [date, setDate] = useState(new Date());
 
  // État pour les événements
  const [events, setEvents] = useState({});
 
  // État pour les informations de l'événement
  const [eventDetails, setEventDetails] = useState({ date: '', title: '', description: '', time: '' });
 
  // État pour contrôler l'ouverture/fermeture de la modale
  const [isModalOpen, setIsModalOpen] = useState(false);
 
  // Fonction pour gérer la sélection d'une nouvelle date
  const handleDateChange = (newDate) => {
    setDate(newDate);
    const dateKey = newDate.toISOString().split('T')[0]; // format 'YYYY-MM-DD'
    if (events[dateKey]) {
      setEventDetails(events[dateKey]); // Si un événement existe pour la date sélectionnée, on remplit les détails
    } else {
      setEventDetails({ date: newDate.toISOString().split('T')[0], title: '', description: '', time: '' });
    }
    setIsModalOpen(true); // Ouvre la modale dès qu'une date est sélectionnée
  };
 
  // Fonction pour gérer l'ajout ou la modification d'un événement
  const handleEventSubmit = () => {
    const eventKey = eventDetails.date;
    setEvents({
      ...events,
      [eventKey]: eventDetails,
    });
    resetForm();
    setIsModalOpen(false); // Fermer la modale après soumission
  };
 
  // Fonction pour réinitialiser le formulaire
  const resetForm = () => {
    setEventDetails({ date: '', title: '', description: '', time: '' });
  };
 
  // Fonction pour supprimer un événement
  const handleDeleteEvent = () => {
    const eventKey = eventDetails.date;
    const newEvents = { ...events };
    delete newEvents[eventKey]; // Supprime l'événement de l'état
    setEvents(newEvents);
    resetForm();
    setIsModalOpen(false); // Fermer la modale après suppression
  };
 
  // Fonction pour colorer les dates avec un événement
  const tileClassName = ({ date, view }) => {
    const dateKey = date.toISOString().split('T')[0];
    const isEventDate = events[dateKey];
 
    // Vérification si l'événement existe pour la date
    if (isEventDate) {
      // Si c'est un événement, mettre en gras et ajuster la couleur selon le mode
      const baseClass = 'font-bold';
      const modeClass = document.documentElement.classList.contains('dark') ? 'text-white' : 'text-black';
      return `${baseClass} ${modeClass}`;
    }
    return ''; // Sinon, ne rien ajouter de spécial
  };
 
  return (
    <div className="calendar-container flex justify-center items-center h-screen bg-transparent dark:bg-transparent p-4 w-full max-w-full">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl">
        {/* Calendrier */}
        <h2 className="text-2xl mb-4 font-semibold text-center">Calendrier</h2>
        <Calendar
          onChange={handleDateChange}
          value={date}
          className="react-calendar border border-gray-300 dark:border-gray-600 rounded-lg w-full" // Maximiser la largeur du calendrier
          tileClassName={tileClassName} // Ajouter la coloration des dates
        />
      </div>
 
      {/* Affichage de la modale */}
      {isModalOpen && (
        <div className="modal-overlay fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="modal-content bg-white dark:bg-transparent p-6 rounded-lg shadow-xl w-96 relative">
            {/* Icône pour fermer la modale */}
            <IoClose
              onClick={() => setIsModalOpen(false)}
              className="absolute top-2 right-2 text-gray-600 dark:text-gray-200 cursor-pointer text-2xl"
            />
 
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
              {eventDetails.title ? `Modifier l'événement pour ${date.toLocaleDateString()}` : 'Créer un événement'}
            </h3>
 
            {/* Formulaire dans la modale */}
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="mb-4">
                <label htmlFor="event-title" className="block text-gray-700 dark:text-gray-200">Titre de l'événement</label>
                <input
                  type="text"
                  id="event-title"
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md"
                  value={eventDetails.title}
                  onChange={(e) => setEventDetails({ ...eventDetails, title: e.target.value })}
                />
              </div>
 
              <div className="mb-4">
                <label htmlFor="event-description" className="block text-gray-700 dark:text-gray-200">Description</label>
                <textarea
                  id="event-description"
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md"
                  value={eventDetails.description}
                  onChange={(e) => setEventDetails({ ...eventDetails, description: e.target.value })}
                />
              </div>
 
              <div className="mb-4">
                <label htmlFor="event-time" className="block text-gray-700 dark:text-gray-200">Heure de l'événement</label>
                <input
                  type="time"
                  id="event-time"
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md"
                  value={eventDetails.time}
                  onChange={(e) => setEventDetails({ ...eventDetails, time: e.target.value })}
                />
              </div>
 
              <div className="flex gap-4 justify-end">
                <button
                  type="button"
                  onClick={handleEventSubmit}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md shadow-md transition-all duration-200"
                >
                  {events[eventDetails.date] ? 'Modifier' : 'Créer'} l'événement
                </button>
                <button
                  type="button"
                  onClick={handleDeleteEvent}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md shadow-md transition-all duration-200"
                >
                  Supprimer l'événement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
 
 
export default CalendarComponent;