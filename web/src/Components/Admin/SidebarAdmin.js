import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaTachometerAlt, FaCalendarAlt, FaUserCircle, FaHome, FaRegListAlt, FaUser, FaIndustry} from 'react-icons/fa';
import { IoMdSettings } from "react-icons/io";
import { IoLogOut, IoNotifications, IoMailSharp, IoHelpCircle } from "react-icons/io5";
 
function SidebarAdmin({ setActivePage }) {
    const navigate = useNavigate();
    const handleLogOut = () => {
        localStorage.removeItem('user');
        navigate('/get-started');
    };
    const handleContactUs = () => {
        navigate('/Contact');
    };
    // const handlePageChange = (page) => {
    //   setActivePage(page);
    // };
 
  return (
    <div className="bg-[#132F13] text-gray-100 h-screen px-4 fixed w-16 md:w-64 border-r border-gray-300 dark:border-gray-600 dark:bg-gray-900 dark:text-white">
      <h1 className="text-2xl font-bold hidden md:block mt-4 text-center font-plex italic">Dashboard Admin</h1>
      <ul className="flex flex-col mt-5 text-xl">
        <li
          onClick={() => navigate('/')}
          className="group relative flex items-center justify-center py-3 px-2 hover:cursor-pointer">
          <FaHome className="text-xl md:text-2xl lg:text-3xl" />
          <span className="absolute left-20 md:left-16 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 bg-gray-800 text-white text-xs rounded px-2 py-1 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
            Accueil
          </span>
        </li>

        <li
          onClick={() => navigate('/Admindashboard')}
          className="group relative flex items-center justify-center py-3 px-2 hover:cursor-pointer">
          <FaTachometerAlt className="text-xl md:text-2xl lg:text-3xl" />
          <span className="absolute left-20 md:left-16 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 bg-gray-800 text-white text-xs rounded px-2 py-1 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
            Dashboard
          </span>
        </li>

        <li
          onClick={() => navigate('/Adminannonces')}
          className="group relative flex items-center justify-center py-3 px-2 hover:cursor-pointer">
          <FaRegListAlt className="text-xl md:text-2xl lg:text-3xl" />
          <span className="absolute left-20 md:left-16 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 bg-gray-800 text-white text-xs rounded px-2 py-1 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
            Liste des annonces
          </span>
        </li>

        <li
          onClick={() => navigate('/UserTech')}
          className="group relative flex items-center justify-center py-3 px-2 hover:cursor-pointer">
          <FaUser className="text-xl md:text-2xl lg:text-3xl" />
          <span className="absolute left-20 md:left-16 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 bg-gray-800 text-white text-xs rounded px-2 py-1 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
            Liste des techniciens
          </span>
        </li>

        <li
          onClick={() => navigate('/UserCompany')}
          className="group relative flex items-center justify-center py-3 px-2 hover:cursor-pointer">
          <FaIndustry className="text-xl md:text-2xl lg:text-3xl" />
          <span className="absolute left-20 md:left-16 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 bg-gray-800 text-white text-xs rounded px-2 py-1 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
            Liste des entreprises
          </span>
        </li>

        {/* <li
          onClick={() => { if (typeof setActivePage === 'function') { setActivePage('messaging'); } else { navigate('/tech-messages'); } }}
          className="group relative flex items-center justify-center py-3 px-2 hover:cursor-pointer">
          <IoMailSharp className="text-xl md:text-2xl lg:text-3xl" />
          <span className="absolute left-16 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 bg-gray-800 text-white text-xs rounded px-2 py-1 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
            Messagerie
          </span>
        </li> */}

        {/* <li
          onClick={() => handlePageChange('notifications')}
          className="group relative flex items-center justify-center py-3 px-2 hover:cursor-pointer">
          <IoNotifications className="text-xl md:text-2xl lg:text-3xl" />
          <span className="absolute left-16 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 bg-gray-800 text-white text-xs rounded px-2 py-1 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
            Notifications
          </span>
        </li> */}

        {/* <li
          onClick={() => handlePageChange('calendar')}
          className="group relative flex items-center justify-center py-3 px-2 hover:cursor-pointer">
          <FaCalendarAlt className="text-xl md:text-2xl lg:text-3xl" />
          <span className="absolute left-16 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 bg-gray-800 text-white text-xs rounded px-2 py-1 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
            Calendrier
          </span>
        </li> */}

        {/* <li
          onClick={() => handlePageChange('settings')}
          className="group relative flex items-center justify-center py-3 px-2 hover:cursor-pointer">
          <IoMdSettings className="text-xl md:text-2xl lg:text-3xl" />
          <span className="absolute left-16 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 bg-gray-800 text-white text-xs rounded px-2 py-1 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
            Paramètres
          </span>
        </li> */}

        <li
          onClick={handleLogOut}
          className="group relative flex items-center justify-center py-3 px-2 hover:cursor-pointer">
          <IoLogOut className="text-xl md:text-2xl lg:text-3xl" />
          <span className="absolute left-20 md:left-16 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 bg-gray-800 text-white text-xs rounded px-2 py-1 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
            Déconnexion
          </span>
        </li>

        <hr className="border-t border-gray-300 my-4 dark:border-gray-600"></hr>

        <li
          onClick={() => handleContactUs('contact')}
          className="group relative flex items-center justify-center py-3 px-2 hover:cursor-pointer">
          <IoHelpCircle className="text-xl md:text-2xl lg:text-3xl" />
          <span className="absolute left-20 md:left-16 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 bg-gray-800 text-white text-xs rounded px-2 py-1 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
            Assistance
          </span>
        </li>
      </ul>
    </div>
  );
}
 
export default SidebarAdmin;