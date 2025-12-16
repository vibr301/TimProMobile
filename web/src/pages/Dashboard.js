import React, { useState } from 'react';
import DashboardHeader from "../Components/Dashboard/DashboardHeader";
import Footer from "../Components/Footer";
import SmallFiche from "../Components/Dashboard/SmallFiche";

function Dashboard() {
    // État pour gérer la visibilité de la section droite
    const [isRightSectionVisible, setRightSectionVisible] = useState(true);
    const [selectedItem, setSelectedItem] = useState(null); // Optionnel : l'élément sélectionné

    const items = Array.from({ length: 20 }, (_, index) => (
        <SmallFiche
            key={index}
            onClick={() => {
                setSelectedItem(index); // Stocke l'élément sélectionné (facultatif)
                setRightSectionVisible(true); // Ouvre la section droite
            }}
        />
    ));

    return (
        <div className="w-screen h-screen">
            <div>
                <DashboardHeader />
            </div>
            <main>
                <h1 className="text-4xl text-purple-600 p-2">Recruitment Dashboard</h1>
                <div
                    className={`grid gap-1 pb-2 ${
                        isRightSectionVisible ? "grid-cols-12" : "grid-cols-9"
                    }`}
                >
                    {/* Gauche */}
                    <div
                        className={`bg-green-800 ${
                            isRightSectionVisible ? "col-span-3" : "col-span-3"
                        } overflow-y-auto max-h-[75vh] p-6 flex flex-col rounded-xl`}
                    >
                        {items.map((item, index) => (
                            <button
                                onClick={() => setRightSectionVisible(true)}
                                key={index}
                                className="p-4 mb-2 bg-blue-100 rounded-md shadow hover:bg-blue-200"
                            >
                                {item}
                            </button>
                        ))}
                    </div>

                    {/* Mid */}
                    <div
                        className={`bg-red-800 ${
                            isRightSectionVisible ? "col-span-6" : "col-span-6"
                        } p-6 rounded-xl`}
                    >
                        <h2 className="text-white">Middle Section</h2>
                        <p>Some content goes here...</p>
                    </div>

                    {/* Droite */}
                    {isRightSectionVisible && (
                        <div className="bg-purple-900 col-span-3 p-6 rounded-xl relative">
                            <button
                                onClick={() => setRightSectionVisible(false)}
                                className="absolute top-2 right-2 text-white bg-red-500 px-2 py-1 rounded hover:bg-red-600"
                            >
                                X
                            </button>
                            <h2 className="text-white text-lg font-semibold">
                                C Fiche Perso
                            </h2>
                            {selectedItem !== null && (
                                <p className="text-gray-300">
                                    Selected Item: {selectedItem + 1}
                                </p>
                            )}
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
}

export default Dashboard;
