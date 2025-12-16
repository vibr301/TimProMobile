const cards = [
    "/assets/TechsFaces/tech1.webp",
    "/assets/TechsFaces/tech2.webp",
    "/assets/TechsFaces/tech3.jpg",
    "/assets/TechsFaces/tech4.jpg",
    "/assets/TechsFaces/tech5.jpg",
];

function Scroller() {
    return (
        <div className="scroller overflow-hidden" data-direction="right" data-speed="fast">
            <div className="scroller__inner flex">
                {[...cards, ...cards].map((src, index) => (
                    <img
                        key={index}
                        src={src}
                        alt={`Tech ${index + 1}`}
                        className="w-24 h-24 object-cover rounded-full mx-2"
                    />
                ))}
            </div>
        </div>
    );
}
