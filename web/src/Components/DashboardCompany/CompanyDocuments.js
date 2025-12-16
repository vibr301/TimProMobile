import { FaFileAlt } from "react-icons/fa";
import SidebarCompany from "./SidebarCompany";

const CompanyDocuments = () => (
  <div className="flex">
    <SidebarCompany />
    <main className="flex-1 p-0 ml-16 md:ml-64 min-h-screen">
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <FaFileAlt /> Documents de l'entreprise
        </h1>
        <div className="bg-white p-4 rounded shadow">
          <p className="text-gray-600">Aucun document disponible pour le moment.</p>
        </div>
      </div>
    </main>
  </div>
);

export default CompanyDocuments;
