import React from "react";
import "../../tailwind.css";


function SmallFiche () {
    return (
        <div className="flex flex-col p-4 bg-white rounded-xl shadow-lg">
            <div className="flex items-center justify-between">
                <div className="flex items-center">
                    <img className="h-10 w-10 rounded-full"
                         src="/assets/TechsFaces/tech1.webp" alt="Technician"/>
                    <div className="ml-2 text-sm font-medium">
                        <a href="#" className="hover:underline">Technician Name</a>
                    </div>
                </div>
                <div className="flex items-center space-x-2">
                    <button className="rounded-md text-white bg-purple-600 hover:bg-purple-700">
                        View Profile
                    </button>
                </div>
            </div>
        </div>
    );
}

export default SmallFiche;