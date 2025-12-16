import React from "react";
import "../../tailwind.css";
import "./Scroller.css";

const cards = [
    "/assets/TechsFaces/tech1.webp",
    "/assets/TechsFaces/tech2.webp",
    "/assets/TechsFaces/tech3.jpg",
    "/assets/TechsFaces/tech4.jpg",
    "/assets/TechsFaces/tech5.jpg",
];

function Scroller() {
    return (
        <div className="scroller py-6">
            <div className="scroller__inner px-4">
                {/* Premier lot d'images */}
                {cards.map((src, index) => (
                    <img
                        key={`original-${index}`}
                        src={src}
                        alt={`Tech ${index + 1}`}
                        className="px-4 rounded-xl drop-shadow-xl"
                    />
                ))}
                {/* Deuxième lot d'images pour le scroll continu */}
                {cards.map((src, index) => (
                    <img
                        key={`duplicate-${index}`}
                        src={src}
                        alt={`Tech Duplicate ${index + 1}`}
                        className="px-4 rounded-xl drop-shadow-xl"
                    />
                ))}
            </div>
        </div>
    );
}

export default Scroller;
