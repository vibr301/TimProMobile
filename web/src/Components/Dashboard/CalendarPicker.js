import React, {useEffect} from 'react';

const WeeklySchedulePicker = ({ workingDays, setWorkingDays }) => {
    const days = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

    const handleDayPartSelect = (e, day, part) => {
        console.log("handleDayPartSelect: " + day + " part :" + part);
        e.stopPropagation(); //  Empêche la propagation du clic vers les parents
        setWorkingDays(prev => ({
            ...prev,
            [day]: prev[day] === part ? "none" : part
        }));
    };
    useEffect(() => {
        console.log("Updated workingDays:", workingDays);
    }, [workingDays]);
    return (
        <div
            className="w-full max-w-fit p-2 border rounded-lg shadow-sm"
            onClick={(e) => e.stopPropagation()} //  Bloque la propagation au niveau du conteneur principal
        >
            <div className="space-y-2">
                {days.map(day => (
                    <div key={day} className="flex items-center gap-2 p-1 border rounded-lg">
                        <div className="w-24 font-medium">{day.charAt(0).toUpperCase() + day.slice(1)}</div>
                        <div className="flex gap-2">
                            {["full", "morning", "afternoon"].map(part => (
                                <div
                                    key={part}
                                    onClick={(e) => handleDayPartSelect(e, day, part)} // ✅ Empêche la propagation
                                    className={`w-24 px-4 py-2 rounded-md ${
                                        workingDays[day] === part
                                            ? "bg-blue-500 text-white"
                                            : "border border-gray-300 hover:bg-gray-50"
                                    }`}
                                >
                                    {part.charAt(0).toUpperCase() + part.slice(1)}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WeeklySchedulePicker;
