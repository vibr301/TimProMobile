import Header from "../Header";
import { useNavigate } from "react-router-dom";
import { FaChartBar, FaFileAlt, FaTachometerAlt, FaUser } from "react-icons/fa";

const CompanyLayout = ({ children }) => {
    const navigate = useNavigate();

    const sidebarLinks = [
        { icon: <FaChartBar size={24} />, label: "Statistiques", to: "/company-statistics" },
        { icon: <FaFileAlt size={24} />, label: "Documents", to: "/company-documents" },
        { icon: <FaTachometerAlt size={24} />, label: "Dashboard", to: "/company-dashboard" },
        { icon: <FaUser size={24} />, label: "Profil", to: "/company-profile" },
    ];

    return (
        <div className="p-6 bg-gray-100 min-h-screen">
            <Header />
            <div className="grid grid-cols-12 gap-2.5">
                <div className="col-span-2">
                    <aside className="flex flex-col items-center gap-6 py-6 h-full">
                        {sidebarLinks.map(({ icon, label, to }, idx) => (
                            <div key={idx} className="group relative flex flex-col items-center cursor-pointer">
                                <button
                                    onClick={() => navigate(to)}
                                    className="p-3 bg-white shadow-md rounded-full hover:bg-blue-100 transition"
                                >
                                    {icon}
                                </button>
                                <span
                                    className="absolute left-14 opacity-0 group-hover:opacity-100 bg-gray-800 text-white text-xs rounded px-2 py-1 transition-opacity duration-300 whitespace-nowrap"
                                >
                  {label}
                </span>
                            </div>
                        ))}
                    </aside>
                </div>

                <div className="col-start-3 col-span-10">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default CompanyLayout;
