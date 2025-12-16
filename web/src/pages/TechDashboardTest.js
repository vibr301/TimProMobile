import React, { useState } from 'react';
import Sidebar from '../Components/DashboardTech/SidebarTech';
import './style/ErrorPage.css';
import Navbar from '../Components/DashboardTech/NavbarTech';
import Card from '../Components/DashboardTech/Card';
import UserProfile from '../Components/DashboardTech/UserProfile';
import Messagerie from '../Components/DashboardTech/Messagerie';
import Calendar from '../Components/DashboardTech/Calendar';
// import FormUpdatePeople from "../Components/Forms/FormUpdatePeople";
import { FaTasks, FaCalendarAlt, FaMoneyBillAlt, FaEye } from 'react-icons/fa';
import ThemeContextProvider from '../context/ThemeContextProvider';
import TechDashboard from '../Components/DashboardTech/TechDashboard'; // ajout import

function TechDashboardTest() {
  const [activePage, setActivePage] = useState('dashboard');  // Gère l'état de la page active

  // Fonction pour rendre le contenu en fonction de la page active
  const renderContent = () => {
    switch (activePage) {
      case 'dashboard':
        return (
          <div>
            <h2 className="text-2xl mb-4 font-semibold">Mes Stats</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <Card icon={<FaMoneyBillAlt />} title="12-Month Earnings" value="$50,000" />
              <Card icon={<FaEye />} title="Profile Views" value="2,500" />
              <Card icon={<FaTasks />} title="Missions" value="140" />
              <Card icon={<FaCalendarAlt />} title="Agenda" value="120" />
            </div>
          </div>
        );
      case 'calendar':
        return <Calendar />;
      case 'messaging':
        return <Messagerie />;
      case 'notifications':
        return <div>Notifications Content</div>;
      case 'profile':
        return (
            <div>
                <UserProfile />
                <TechDashboard />
                {/* <FormUpdatePeople2 /> */}
            </div>
        );
      case 'settings':
        return <div>Settings Content</div>;
      default:
        return <div>Page Not Found</div>;
    }
  };

  return (
    <ThemeContextProvider>
      <div>
        <div className="flex">
          <Sidebar setActivePage={setActivePage} /> 
          <div className="grow ml-16 md:ml-64 min-h-screen bg-transparent text-gray-900 dark:bg-gray-900 dark:text-white overflow-auto">
            <Navbar />
            <div className="grow p-8">
              {renderContent()}  {/* Affiche le contenu de la page active */}
            </div>
          </div>
        </div>
      </div>
    </ThemeContextProvider>
  );
}

export default TechDashboardTest;
