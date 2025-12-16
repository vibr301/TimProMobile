import React, { useState, useEffect } from 'react';

const CompetencePicker = ({ onRequiredChange, onOptionalChange }) => {
    const [skillsList, setSkillsList] = useState([]);
    const [requiredSkills, setRequiredSkills] = useState([]);
    const [optionalSkills, setOptionalSkills] = useState([]);
    const [requiredInput, setRequiredInput] = useState('');
    const [optionalInput, setOptionalInput] = useState('');

    // Load the skills list
    useEffect(() => {
        fetch('/data_set/skillsList.json')
            .then(res => res.json())
            .then(data => setSkillsList(data))
            .catch(err => console.error("Erreur chargement compétences:", err));
    }, []);

    // Notify parent
    // useEffect(() => {
    //     onRequiredChange(requiredSkills);
    // }, [requiredSkills]);

    // useEffect(() => {
    //     onOptionalChange(optionalSkills);
    // }, [optionalSkills]);

    const addSkill = (type, skill) => {
        if (type === "required" && !requiredSkills.includes(skill)) {
            setRequiredSkills([...requiredSkills, skill]);
            setRequiredInput('');
        }
        if (type === "optional" && !optionalSkills.includes(skill)) {
            setOptionalSkills([...optionalSkills, skill]);
            setOptionalInput('');
        }
    };

    const removeSkill = (type, skill) => {
        if (type === "required") setRequiredSkills(requiredSkills.filter(s => s !== skill));
        else setOptionalSkills(optionalSkills.filter(s => s !== skill));
    };

    const filterSuggestions = (input, selected) => {
        return skillsList.filter(skill =>
            skill.toLowerCase().includes(input.toLowerCase()) && !selected.includes(skill)
        );
    };

    return (
        <div className="space-y-6">
            {["required", "optional"].map(type => {
                const label = type === "required" ? "Compétences Requises" : "Compétences Facultatives";
                const selected = type === "required" ? requiredSkills : optionalSkills;
                const input = type === "required" ? requiredInput : optionalInput;
                const setInput = type === "required" ? setRequiredInput : setOptionalInput;

                return (
                    <div key={type}>
                        <label className="block font-bold mb-1">{label}</label>
                        <div className="relative">
                            <input
                                type="text"
                                value={input}
                                onChange={e => setInput(e.target.value)}
                                className="p-2 border rounded w-full mb-2"
                                placeholder={`Ajouter ${label.toLowerCase()}`}
                            />
                            {input && filterSuggestions(input, selected).length > 0 && (
                                <ul className="absolute bg-white border shadow-md rounded w-full max-h-40 overflow-y-auto z-20">
                                    {filterSuggestions(input, selected).map(skill => (
                                        <li
                                            key={skill}
                                            onClick={() => addSkill(type, skill)}
                                            className="p-2 hover:bg-gray-200 cursor-pointer"
                                        >
                                            {skill}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {selected.map(skill => (
                                <span
                                    key={skill}
                                    onClick={() => removeSkill(type, skill)}
                                    className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm cursor-pointer hover:bg-blue-200"
                                >
                                    {skill} ✕
                                </span>
                            ))}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default CompetencePicker;
