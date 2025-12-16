import React, { useState } from "react";
import FormSignInPeople from "./FormSignInTech";
import FormSignInCompany from "./FormSignInCompany";

function SignInSelector() {
    const [selectedOption, setSelectedOption] = useState("");

    const handleSelectChange = (e) => {
        setSelectedOption(e.target.value);
    };

    return (
        <div className="flex flex-col items-center">
            <div className="mb-4">
                <label htmlFor="user-type" className="block text-lg font-semibold mb-2">
                    Select your user type:
                </label>
                <select
                    id="user-type"
                    value={selectedOption}
                    onChange={handleSelectChange}
                    className="px-4 py-2 border rounded-lg"
                    required
                >
                    <option value="">-- Please choose an option --</option>
                    <option value="people">Technicien</option>
                    <option value="company">Entreprise</option>
                </select>
            </div>
            <div className="w-full max-w-md">
                {selectedOption === "people" && <FormSignInPeople />}
                {selectedOption === "company" && <FormSignInCompany />}
                {!selectedOption && (
                    <p className="text-red-500 text-center mt-4">
                        Please select a user type to display the form.
                    </p>
                )}
            </div>
        </div>
    );
}

export default SignInSelector;
