// App.js
/**
 * Fichier principal de l'application React.
 * Définit les routes et gère la navigation entre les différentes pages.
 *
 * Importations principales :
 * - BrowserRouter : Fournit la fonctionnalité de routage SPA.
 * - Routes et Route : Définit les différentes routes.
 * - Composants de page (HomePage, FindTechs, etc.) : Les pages rendues pour chaque route.
 */
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage'; // Page d'accueil
import FindTechs from './pages/FindTechs'; // Page pour trouver des techniciens
import FindWork from './pages/FindWork'; // Page pour trouver du travail
import Dashboard from './pages/Dashboard'; // Dashboard utilisateur
import ErrorPage from "./pages/ErrorPage"; // Page d'erreur 404
import SignUp from "./pages/SignupPage";
import UserLogin from "./pages/UserLogin"; // Page de Login Utilisateur
import TechDashboard from "./Components/DashboardTech/TechDashboard";
import TechDashboardTest from "./pages/TechDashboardTest";
import CompanyDashboard from "./Components/DashboardCompany/CompanyDashboard";
import TenexaDashboard from "./pages/TenexaDashboard";
import ContactForm from "./pages/ContactForm";
import CalendarPicker from "./Components/Dashboard/CalendarPicker";
import CompanyDocuments from "./Components/DashboardCompany/CompanyDocuments";
import CompanyStats from "./Components/DashboardCompany/CompanyStats";
import AdminLoginSignup from "./pages/AdminLogin";
import CompanyProfile from "./Components/DashboardCompany/CompanyProfile";
import TechDashboardSummary from "./pages/TechDashboardSummary";
import TechCandidature from "./pages/TechCandidature";
import CompanyList from './Components/DashboardCompany/CompanyList';
import Confidentiality from './pages/Confidentiality';
import Utilisation from './pages/CGU';
import Admin from './Components/Admin/Admin-dashboard';
import ContractTypeSelector from "./Components/Dashboard/ContractTypeSelector";
import CompanyMessages from './Components/DashboardCompany/CompanyMessages';
import FormFAQTech from "./Components/FAQ/FormFAQTech";
import ArbreTech from "./Components/FAQ/FormArbreTech";
import FAQCompany from "./Components/FAQ/FormFAQCompany";
import ArbreCompany from "./Components/FAQ/FormArbreCompany";
import UserTech from './Components/Admin/User-Tech';
import UserCompany from './Components/Admin/User-Company';
import UserTechId from './Components/Admin/User-TechId';
import UserCompanyId from './Components/Admin/User-CompanyId';
import AdminAnnonces from './Components/Admin/Admin-annonces';
import AdminAnnoncesId from './Components/Admin/Admin-annoncesId';

function App() {
    return (
        <div className="min-h-screen overflow-x-hidden bg-transparent">
        <Router>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/find-techs" element={<FindTechs />} />
                    <Route path="/find-work" element={<FindWork />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/login" element={<UserLogin />} />
                    <Route path="/get-started" element={<SignUp />} />
                    <Route path="/tech-dashboard" element={<TechDashboard/>} />
                    <Route path="/tech-dashboard-test" element={<TechDashboardTest/>} />
                    <Route path="/company-dashboard" element={<CompanyDashboard/>}/>
                    <Route path="/company-documents" element={<CompanyDocuments />} />
                    <Route path="/company-statistics" element={<CompanyStats />} />
                    <Route path="/company-profile" element={<CompanyProfile />} />
                    <Route path="/tenexa-dashboard" element={<TenexaDashboard/>}/>
                    <Route path="/Contact" element={<ContactForm/>}/>
                    <Route path="/test" element={<CalendarPicker/>} />
                    <Route path="/admin-tenexa-connexion-endpoint" element={<AdminLoginSignup/>}/>
                    <Route path="/tech-dashboard-summary" element={<TechDashboardSummary />} />
                    <Route path="/TechCandidature" element={<TechCandidature />} />
                    <Route path="/company-list" element={<CompanyList />} />
                    <Route path="/Confidentialite" element={<Confidentiality />} />
                    <Route path="/CGU" element={<Utilisation />} />
                    <Route path="*" element={<ErrorPage />} />
                    <Route path="/Admin" element={<Admin />} />
                    <Route path="/contract-type-selector" element={<ContractTypeSelector />} />
                    <Route path="/company-messages" element={<CompanyMessages />} /> 
                    <Route path="/adminDashboard" element={<Admin />} />
                    <Route path="/FAQ-Tech" element={<FormFAQTech />} />
                    <Route path="/FAQ-Tech-Arbre" element={<ArbreTech />} />
                    <Route path="/FAQ-Company" element={<FAQCompany />} />
                    <Route path="/FAQ-Company-Arbre" element={<ArbreCompany />} />
                    <Route path="/UserTech" element={<UserTech />} />
                    <Route path="/UserCompany" element={<UserCompany />} />
                    <Route path="/UserTech/:id" element={<UserTechId />} />
                    <Route path="/UserCompany/:id" element={<UserCompanyId />} />
                    <Route path="/AdminAnnonces" element={<AdminAnnonces />} />
                    <Route path="/AdminAnnonces/:id" element={<AdminAnnoncesId />} />
                    <Route path="/company-messages" element={<CompanyMessages />} />
                    
                </Routes>
        </Router>
        </div>
    );
}

export default App;